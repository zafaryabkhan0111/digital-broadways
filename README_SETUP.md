# Digital Broadways — Setup Guide

Website (React) + server and admin portal (FastAPI + MongoDB).

## Folders
- `frontend/` — the public website and admin portal (React)
- `backend/` — the API server: leads, admin login, content, CSV export (FastAPI)
- `scripts/` — tools that export the site as static HTML files

## 1. Server (backend)
1. Install Python 3.11+ and MongoDB (or use MongoDB Atlas).
2. Copy `backend/.env.example` to `backend/.env` and fill in your values.
3. Install and run:
   ```
   cd backend
   pip install -r requirements.txt
   uvicorn server:app --host 0.0.0.0 --port 8001
   ```
4. On first start with an empty database, the server creates the admin account from
   `ADMIN_EMAIL` / `ADMIN_PASSWORD` and loads all starter content (services, industries,
   FAQs, blog posts, demo projects). Change the password later in Admin → Account & Password.

## 2. Website (frontend)
1. Install Node.js 18+ and Yarn.
2. Copy `frontend/.env.example` to `frontend/.env` and set `REACT_APP_BACKEND_URL`
   to the address where the server runs (all API routes are under `/api`).
3. Install and build:
   ```
   cd frontend
   yarn install
   yarn build
   ```
4. Upload the `frontend/build` folder to any static host. Configure the host to serve
   `index.html` for all routes (single-page app).

## 3. After going live
- Update `frontend/public/robots.txt` and `frontend/public/sitemap.xml` with your real domain.
- Add your real phone, WhatsApp and social links in Admin → Website Settings.
- Admin portal: `https://your-domain.com/admin/login`
