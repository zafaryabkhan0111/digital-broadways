import asyncio
import csv
import hashlib
import io
import logging
import os
import re
import uuid
from contextlib import suppress
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Optional

import bcrypt
import jwt
from dotenv import load_dotenv
from fastapi import APIRouter, Depends, FastAPI, HTTPException, Query, Request, Response
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, field_validator
from pymongo import ASCENDING, DESCENDING, IndexModel
from bson import ObjectId
from starlette.middleware.cors import CORSMiddleware

from seed_data import BLOG_POSTS, FAQS, INDUSTRIES, PORTFOLIO, SERVICES, SETTINGS

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("digital-broadways")

JWT_ALGORITHM = "HS256"
STATUSES = ["new", "contacted", "qualified", "proposal_sent", "converted", "lost"]
SOURCES = ["website", "chatbot", "solution_finder"]
CONTENT_COLLECTIONS = {
    "services": ["slug", "name", "offer", "tagline", "description", "problems", "benefits", "deliverables", "order", "image"],
    "industries": ["slug", "name", "tagline", "description", "solutions", "benefits", "order", "image"],
    "portfolio": ["slug", "title", "category", "offer", "description", "features", "image", "order"],
    "faqs": ["q", "a", "order"],
    "blog_posts": ["slug", "title", "seo_title", "meta_description", "tags", "featured_image", "read_time", "status", "published_at", "author", "content"],
}

INDEXES = {
    "admin_users": [IndexModel([("email", ASCENDING)], name="email_unique", unique=True)],
    "login_attempts": [IndexModel([("identifier", ASCENDING)], name="identifier")],
    "leads": [
        IndexModel([("status", ASCENDING)], name="status"),
        IndexModel([("created_at", DESCENDING)], name="created_desc"),
        IndexModel([("industry", ASCENDING)], name="industry"),
        IndexModel([("source", ASCENDING)], name="source"),
    ],
    "services": [IndexModel([("slug", ASCENDING)], name="slug_unique", unique=True)],
    "industries": [IndexModel([("slug", ASCENDING)], name="slug_unique", unique=True)],
    "blog_posts": [IndexModel([("slug", ASCENDING)], name="slug_unique", unique=True)],
}


async def ensure_indexes():
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logger.error("ensure_indexes(%s): %s", collection, exc)


def now() -> datetime:
    return datetime.now(timezone.utc)


def clean(doc: dict) -> dict:
    if not doc:
        return doc
    out = {}
    for k, v in doc.items():
        if k == "_id":
            out["id"] = str(v)
        elif k == "password_hash":
            continue
        else:
            out[k] = v
    return out


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", (text or "").lower()).strip("-")
    return slug or str(uuid.uuid4())[:8]


def parse_id(raw: str) -> ObjectId:
    try:
        return ObjectId(raw)
    except Exception:
        raise HTTPException(status_code=404, detail="Record not found")


# ---------- auth helpers ----------

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))
    except ValueError:
        return False


def create_token(admin: dict, token_type: str, minutes: int) -> str:
    payload = {"sub": admin["id"], "email": admin["email"], "type": token_type,
               "exp": now() + timedelta(minutes=minutes)}
    return jwt.encode(payload, os.environ["JWT_SECRET"], algorithm=JWT_ALGORITHM)


async def get_current_admin(request: Request) -> dict:
    token = None
    auth_header = request.headers.get("Authorization", "")
    if auth_header.startswith("Bearer "):
        token = auth_header[7:]
    if not token:
        token = request.cookies.get("access_token")
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise jwt.InvalidTokenError("wrong type")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Session expired, please log in again")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid session, please log in again")
    admin = await db.admin_users.find_one({"_id": parse_id(payload["sub"])})
    if not admin:
        raise HTTPException(status_code=401, detail="Account not found")
    admin["_id"] = str(admin["_id"])
    return clean(admin)


# ---------- models ----------

class LoginRequest(BaseModel):
    email: str
    password: str

    @field_validator("email")
    @classmethod
    def lower(cls, v):
        return (v or "").strip().lower()


class LeadCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    business_name: str = Field(default="", max_length=160)
    email: str = Field(min_length=5, max_length=160)
    phone: str = Field(min_length=7, max_length=30)
    industry: str = Field(default="", max_length=80)
    service: str = Field(default="", max_length=160)
    budget: str = Field(default="", max_length=40)
    message: str = Field(default="", max_length=3000)
    source: str = "website"

    @field_validator("email")
    @classmethod
    def valid_email(cls, v):
        v = (v or "").strip().lower()
        if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", v):
            raise ValueError("Please enter a valid email address")
        return v

    @field_validator("phone")
    @classmethod
    def valid_phone(cls, v):
        digits = re.sub(r"\D", "", v or "")
        if digits.startswith("00"):
            digits = digits[2:]
        if len(digits) < 10 or len(digits) > 15:
            raise ValueError("Please enter a valid phone number with country code")
        return v.strip()

    @field_validator("source")
    @classmethod
    def valid_source(cls, v):
        return v if v in SOURCES else "website"


class LeadUpdate(BaseModel):
    status: Optional[str] = None
    note: Optional[str] = Field(default=None, max_length=2000)

    @field_validator("status")
    @classmethod
    def valid_status(cls, v):
        if v is not None and v not in STATUSES:
            raise ValueError("Invalid status")
        return v


# ---------- seeding ----------

async def seed_admin():
    email = os.environ.get("ADMIN_EMAIL", "").strip().lower()
    password = os.environ.get("ADMIN_PASSWORD", "")
    if not email or not password:
        logger.warning("ADMIN_EMAIL/ADMIN_PASSWORD not configured; skipping admin seed")
        return
    existing = await db.admin_users.find_one({"email": email})
    if existing:
        return
    await db.admin_users.insert_one({
        "email": email, "password_hash": hash_password(password),
        "name": "Administrator", "role": "admin", "created_at": now(),
    })
    logger.info("Seeded initial admin account")


async def seed_collection(name: str, docs: list):
    if await db[name].count_documents({}) > 0:
        return
    if docs:
        await db[name].insert_many(docs)
        logger.info("Seeded %s documents into %s", len(docs), name)


async def seed_settings():
    if await db.settings.count_documents({"key": "site"}) == 0:
        await db.settings.insert_one({**SETTINGS, "updated_at": now()})


# ---------- app ----------

app = FastAPI(title="Digital Broadways API", docs_url=None, redoc_url=None)

frontend_origin = os.environ.get("CORS_ORIGINS", "*")
origins = [o.strip() for o in frontend_origin.split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["Content-Disposition"],
)

router = APIRouter(prefix="/api")


@router.get("/")
async def root():
    return {"message": "Digital Broadways API is running"}


# ---- auth ----

@router.post("/auth/login")
async def admin_login(body: LoginRequest, request: Request, response: Response):
    ip = request.headers.get("x-forwarded-for", request.client.host if request.client else "local").split(",")[0].strip()
    identifier = f"{ip}:{body.email}"
    attempt = await db.login_attempts.find_one({"identifier": identifier})
    if attempt and attempt.get("count", 0) >= 5 and now() < attempt.get("locked_until", now()):
        raise HTTPException(status_code=429, detail="Too many failed attempts. Try again in 15 minutes.")

    admin = await db.admin_users.find_one({"email": body.email})
    if not admin or not verify_password(body.password, admin.get("password_hash", "")):
        await db.login_attempts.update_one(
            {"identifier": identifier},
            {"$inc": {"count": 1},
             "$set": {"locked_until": now() + timedelta(minutes=15), "updated_at": now()}},
            upsert=True)
        raise HTTPException(status_code=401, detail="Invalid email or password")

    await db.login_attempts.delete_one({"identifier": identifier})
    admin["_id"] = str(admin["_id"])
    admin_clean = clean(admin)
    access = create_token(admin_clean, "access", 60 * 12)
    refresh = create_token(admin_clean, "refresh", 60 * 24 * 7)
    response.set_cookie(key="access_token", value=access, httponly=True, secure=True, samesite="none", max_age=43200, path="/")
    response.set_cookie(key="refresh_token", value=refresh, httponly=True, secure=True, samesite="none", max_age=604800, path="/")
    return {"admin": admin_clean, "token": access}


@router.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"ok": True}


@router.get("/auth/me")
async def me(admin: dict = Depends(get_current_admin)):
    return admin


class ChangePasswordRequest(BaseModel):
    current_password: str = Field(min_length=1, max_length=128)
    new_password: str = Field(min_length=10, max_length=128)


@router.post("/auth/change-password")
async def change_password(body: ChangePasswordRequest, admin: dict = Depends(get_current_admin)):
    doc = await db.admin_users.find_one({"_id": parse_id(admin["id"])})
    if not doc or not verify_password(body.current_password, doc.get("password_hash", "")):
        raise HTTPException(status_code=400, detail="Current password is incorrect")
    if body.current_password == body.new_password:
        raise HTTPException(status_code=400, detail="New password must be different from the current one")
    await db.admin_users.update_one(
        {"_id": doc["_id"]},
        {"$set": {"password_hash": hash_password(body.new_password), "password_changed_at": now()}},
    )
    return {"ok": True, "message": "Password updated"}


# ---- public content ----

@router.get("/settings")
async def get_settings():
    doc = await db.settings.find_one({"key": "site"})
    if not doc:
        return {**SETTINGS, "id": "site"}
    return clean(doc)


@router.get("/services")
async def list_services():
    docs = await db.services.find({}, {"_id": 0, "description": 0}).sort("order", ASCENDING).to_list(100)
    return docs


@router.get("/services/{slug}")
async def get_service(slug: str):
    doc = await db.services.find_one({"slug": slug})
    if not doc:
        raise HTTPException(status_code=404, detail="Service not found")
    return clean(doc)


@router.get("/industries")
async def list_industries():
    docs = await db.industries.find({}, {"_id": 0, "description": 0}).sort("order", ASCENDING).to_list(100)
    return docs


@router.get("/industries/{slug}")
async def get_industry(slug: str):
    doc = await db.industries.find_one({"slug": slug})
    if not doc:
        raise HTTPException(status_code=404, detail="Industry not found")
    return clean(doc)


@router.get("/portfolio")
async def list_portfolio():
    docs = await db.portfolio.find({}, {"_id": 0}).sort("order", ASCENDING).to_list(100)
    return docs


@router.get("/faqs")
async def list_faqs():
    docs = await db.faqs.find({}, {"_id": 0}).sort("order", ASCENDING).to_list(100)
    return docs


@router.get("/blog")
async def list_blog():
    docs = await db.blog_posts.find(
        {"status": "published"},
        {"_id": 0, "content": 0, "seo_title": 0},
    ).sort("published_at", DESCENDING).to_list(100)
    return docs


@router.get("/blog/{slug}")
async def get_blog(slug: str):
    doc = await db.blog_posts.find_one({"slug": slug, "status": "published"})
    if not doc:
        raise HTTPException(status_code=404, detail="Article not found")
    return clean(doc)


# ---- leads (public submission) ----

@router.post("/leads")
async def create_lead(body: LeadCreate):
    window = now() - timedelta(minutes=10)
    fingerprint = hashlib.sha256(f"{body.email}|{body.phone}|{body.message[:200]}".encode()).hexdigest()
    dup = await db.leads.find_one({"fingerprint": fingerprint, "created_at": {"$gte": window}})
    if dup:
        raise HTTPException(status_code=409, detail="We have already received this enquiry. Our team will contact you shortly.")

    doc = body.model_dump()
    doc.update({
        "status": "new", "notes": [], "fingerprint": fingerprint,
        "created_at": now(), "updated_at": now(),
    })
    result = await db.leads.insert_one(doc)
    return {"ok": True, "id": str(result.inserted_id), "message": "Thank you! Your enquiry has been received. Our team will get back to you within one business day."}


# ---- admin: leads ----

def lead_query(status, industry, source, search):
    query = {}
    if status in STATUSES:
        query["status"] = status
    if industry:
        query["industry"] = industry
    if source in SOURCES:
        query["source"] = source
    if search:
        rx = {"$regex": re.escape(search.strip()), "$options": "i"}
        query["$or"] = [{"name": rx}, {"email": rx}, {"phone": rx}, {"business_name": rx}, {"service": rx}]
    return query


@router.get("/admin/leads")
async def admin_leads(
    status: Optional[str] = None, industry: Optional[str] = None, source: Optional[str] = None,
    search: Optional[str] = None, page: int = Query(1, ge=1), limit: int = Query(20, ge=1, le=100),
    admin: dict = Depends(get_current_admin),
):
    query = lead_query(status, industry, source, search)

    total = await db.leads.count_documents(query)
    docs = await db.leads.find(query).sort("created_at", DESCENDING).skip((page - 1) * limit).limit(limit).to_list(limit)
    return {"total": total, "page": page, "limit": limit, "leads": [clean(d) for d in docs]}


CSV_COLUMNS = [("Received", "created_at"), ("Name", "name"), ("Business", "business_name"), ("Email", "email"),
               ("Phone", "phone"), ("Industry", "industry"), ("Service", "service"), ("Budget", "budget"),
               ("Source", "source"), ("Status", "status"), ("Project description", "message"), ("Internal notes", "notes")]
SOURCE_LABELS = {"website": "Website", "chatbot": "Chatbot", "solution_finder": "Solution Finder"}


def csv_cell(value, key="") -> str:
    text = str(value or "")
    if key == "phone" and re.fullmatch(r"[+\d\s\-()]+", text):
        return f'="{text}"'
    return "'" + text if text[:1] in ("=", "+", "-", "@", "\t", "\r") else text


@router.get("/admin/leads-export")
async def admin_leads_export(
    status: Optional[str] = None, industry: Optional[str] = None, source: Optional[str] = None,
    search: Optional[str] = None, admin: dict = Depends(get_current_admin),
):
    docs = await db.leads.find(lead_query(status, industry, source, search)).sort("created_at", DESCENDING).to_list(10000)
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow([c[0] for c in CSV_COLUMNS])
    for d in docs:
        created = d.get("created_at")
        row = {
            **d,
            "created_at": created.strftime("%Y-%m-%d %H:%M UTC") if isinstance(created, datetime) else created,
            "source": SOURCE_LABELS.get(d.get("source"), d.get("source")),
            "status": (d.get("status") or "").replace("_", " ").title(),
            "notes": " | ".join(n.get("text", "") for n in d.get("notes") or []),
        }
        writer.writerow([csv_cell(row.get(key), key) for _, key in CSV_COLUMNS])
    filename = f"digital-broadways-leads-{now().strftime('%Y-%m-%d')}.csv"
    return Response(content="\ufeff" + buf.getvalue(), media_type="text/csv; charset=utf-8",
                    headers={"Content-Disposition": f'attachment; filename="{filename}"'})


@router.get("/admin/stats")
async def admin_stats(admin: dict = Depends(get_current_admin)):
    counts = {s: await db.leads.count_documents({"status": s}) for s in STATUSES}
    counts["total"] = await db.leads.count_documents({})
    by_source = {s: await db.leads.count_documents({"source": s}) for s in SOURCES}
    recent = await db.leads.find({}, {"_id": 1, "name": 1, "service": 1, "industry": 1, "source": 1, "status": 1, "created_at": 1}) \
        .sort("created_at", DESCENDING).limit(8).to_list(8)
    return {"counts": counts, "by_source": by_source, "recent": [clean(d) for d in recent]}


@router.get("/admin/leads/{lead_id}")
async def admin_lead_detail(lead_id: str, admin: dict = Depends(get_current_admin)):
    doc = await db.leads.find_one({"_id": parse_id(lead_id)})
    if not doc:
        raise HTTPException(status_code=404, detail="Lead not found")
    return clean(doc)


@router.patch("/admin/leads/{lead_id}")
async def admin_lead_update(lead_id: str, body: LeadUpdate, admin: dict = Depends(get_current_admin)):
    update = {"$set": {"updated_at": now()}}
    if body.status:
        update["$set"]["status"] = body.status
    if body.note and body.note.strip():
        update["$push"] = {"notes": {"id": str(uuid.uuid4()), "text": body.note.strip(), "author": admin["email"], "created_at": now()}}
    result = await db.leads.find_one_and_update({"_id": parse_id(lead_id)}, update, return_document=True)
    if not result:
        raise HTTPException(status_code=404, detail="Lead not found")
    return clean(result)


@router.delete("/admin/leads/{lead_id}")
async def admin_lead_delete(lead_id: str, admin: dict = Depends(get_current_admin)):
    result = await db.leads.delete_one({"_id": parse_id(lead_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    return {"ok": True}


# ---- admin: content CRUD ----

async def validate_content_payload(collection: str, payload: dict, doc_id: Optional[str] = None) -> dict:
    fields = CONTENT_COLLECTIONS[collection]
    clean_data = {k: payload.get(k) for k in fields if k in payload}
    if collection in ("services", "industries", "blog_posts", "portfolio"):
        title = clean_data.get("title") or clean_data.get("name")
        slug = clean_data.get("slug") or (slugify(title) if title else None)
        if not slug:
            raise HTTPException(status_code=422, detail="A title or name is required")
        clean_data["slug"] = slugify(slug)
        query = {"slug": clean_data["slug"]}
        if doc_id:
            query["_id"] = {"$ne": parse_id(doc_id)}
        if await db[collection].count_documents(query):
            raise HTTPException(status_code=409, detail=f"The slug '{clean_data['slug']}' is already in use")
    if collection == "faqs" and not clean_data.get("q"):
        raise HTTPException(status_code=422, detail="A question is required")
    return clean_data


@router.get("/admin/content/{collection}")
async def admin_content_list(collection: str, admin: dict = Depends(get_current_admin)):
    if collection not in CONTENT_COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown collection")
    sort_by = "order" if collection != "blog_posts" else "published_at"
    docs = await db[collection].find({}).sort(sort_by, ASCENDING).to_list(500)
    return [clean(d) for d in docs]


@router.post("/admin/content/{collection}")
async def admin_content_create(collection: str, payload: dict, admin: dict = Depends(get_current_admin)):
    if collection not in CONTENT_COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown collection")
    data = await validate_content_payload(collection, payload)
    data["created_at"] = now()
    data["updated_at"] = now()
    if collection == "blog_posts":
        data.setdefault("status", "draft")
        data.setdefault("author", "Digital Broadways Team")
        data.setdefault("published_at", now().isoformat())
    result = await db[collection].insert_one(data)
    doc = await db[collection].find_one({"_id": result.inserted_id})
    return clean(doc)


@router.put("/admin/content/{collection}/{doc_id}")
async def admin_content_update(collection: str, doc_id: str, payload: dict, admin: dict = Depends(get_current_admin)):
    if collection not in CONTENT_COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown collection")
    data = await validate_content_payload(collection, payload, doc_id=doc_id)
    data["updated_at"] = now()
    result = await db[collection].find_one_and_update({"_id": parse_id(doc_id)}, {"$set": data}, return_document=True)
    if not result:
        raise HTTPException(status_code=404, detail="Item not found")
    return clean(result)


@router.delete("/admin/content/{collection}/{doc_id}")
async def admin_content_delete(collection: str, doc_id: str, admin: dict = Depends(get_current_admin)):
    if collection not in CONTENT_COLLECTIONS:
        raise HTTPException(status_code=404, detail="Unknown collection")
    result = await db[collection].delete_one({"_id": parse_id(doc_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"ok": True}


# ---- admin: settings ----

SETTINGS_FIELDS = ["company_name", "tagline", "description", "email", "phone", "whatsapp_number",
                   "whatsapp_message", "location", "social", "seo", "home"]


@router.put("/admin/settings")
async def admin_update_settings(payload: dict, admin: dict = Depends(get_current_admin)):
    data = {k: payload[k] for k in SETTINGS_FIELDS if k in payload}
    data["updated_at"] = now()
    doc = await db.settings.find_one_and_update({"key": "site"}, {"$set": data}, return_document=True)
    if not doc:
        doc_data = {**SETTINGS, **data, "key": "site", "updated_at": now()}
        await db.settings.insert_one(doc_data)
        doc = await db.settings.find_one({"key": "site"})
    return clean(doc)


app.include_router(router)


@app.on_event("startup")
async def startup():
    task = asyncio.create_task(ensure_indexes())
    try:
        await seed_admin()
        await seed_settings()
        await seed_collection("services", SERVICES)
        await seed_collection("industries", INDUSTRIES)
        await seed_collection("portfolio", PORTFOLIO)
        await seed_collection("faqs", FAQS)
        await seed_collection("blog_posts", BLOG_POSTS)
    except Exception as exc:
        logger.error("Seeding failed: %s", exc)
    app.state.index_task = task


@app.on_event("shutdown")
async def shutdown():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
