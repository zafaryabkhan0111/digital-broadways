import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { api, formatApiError } from "@/lib/api";

const FIELD_SETS = {
  services: {
    title: "Services", nameKey: "name",
    fields: [
      { k: "name", label: "Service name", type: "text", req: true },
      { k: "slug", label: "Slug (auto-generated if blank)", type: "text" },
      { k: "offer", label: "Primary offer", type: "select", options: [["customers", "Get More Customers"], ["automation", "Save Time With Automation"], ["systems", "Build Your Business System"]] },
      { k: "tagline", label: "Short tagline", type: "text" },
      { k: "description", label: "Full description", type: "textarea" },
      { k: "problems", label: "Problems solved (one per line)", type: "lines" },
      { k: "benefits", label: "Benefits (one per line)", type: "lines" },
      { k: "deliverables", label: "Deliverables (one per line)", type: "lines" },
      { k: "order", label: "Display order", type: "number" },
    ],
  },
  industries: {
    title: "Industry Solutions", nameKey: "name",
    fields: [
      { k: "name", label: "Industry name", type: "text", req: true },
      { k: "slug", label: "Slug (auto)", type: "text" },
      { k: "tagline", label: "Tagline", type: "text" },
      { k: "description", label: "Description", type: "textarea" },
      { k: "solutions", label: "Solutions", type: "kv", help: "One per line as: Title | Description" },
      { k: "benefits", label: "Benefits (one per line)", type: "lines" },
      { k: "image", label: "Image URL", type: "text" },
      { k: "order", label: "Display order", type: "number" },
    ],
  },
  portfolio: {
    title: "Portfolio (Demo Projects)", nameKey: "title",
    fields: [
      { k: "title", label: "Project title", type: "text", req: true },
      { k: "slug", label: "Slug (auto)", type: "text" },
      { k: "category", label: "Category", type: "text" },
      { k: "offer", label: "Related offer", type: "select", options: [["customers", "Get More Customers"], ["automation", "Save Time With Automation"], ["systems", "Build Your Business System"]] },
      { k: "description", label: "Description", type: "textarea" },
      { k: "features", label: "Features (one per line)", type: "lines" },
      { k: "image", label: "Image URL", type: "text" },
      { k: "order", label: "Display order", type: "number" },
    ],
  },
  faqs: {
    title: "FAQs", nameKey: "q",
    fields: [
      { k: "q", label: "Question", type: "text", req: true },
      { k: "a", label: "Answer", type: "textarea" },
      { k: "order", label: "Display order", type: "number" },
    ],
  },
  blog_posts: {
    title: "Blog Posts", nameKey: "title",
    fields: [
      { k: "title", label: "Title", type: "text", req: true },
      { k: "slug", label: "Slug (auto)", type: "text" },
      { k: "seo_title", label: "SEO title", type: "text" },
      { k: "meta_description", label: "Meta description", type: "textarea" },
      { k: "featured_image", label: "Featured image URL", type: "text" },
      { k: "tags", label: "Tags (one per line)", type: "lines" },
      { k: "author", label: "Author", type: "text" },
      { k: "read_time", label: "Read time (e.g. 4 min)", type: "text" },
      { k: "status", label: "Status", type: "select", options: [["published", "Published"], ["draft", "Draft"]] },
      { k: "published_at", label: "Publication date (ISO)", type: "text" },
      { k: "content", label: "Article content (Markdown: ## headings, **bold**)", type: "textarea", rows: 14 },
    ],
  },
};

const toLines = (v) => (Array.isArray(v) ? (v.every((x) => typeof x === "string") ? v.join("\n") : v.map((x) => (typeof x === "string" ? x : [x.t, x.d].filter(Boolean).join(" | "))).join("\n")) : v || "");
const fromLines = (v) => v.split("\n").map((x) => x.trim()).filter(Boolean);

export default function CollectionEditor() {
  const { collection } = useParams();
  const cfg = FIELD_SETS[collection];
  const qc = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(null);
  const [busy, setBusy] = useState(false);

  const { data: items, isLoading } = useQuery({
    queryKey: ["admin-content", collection],
    queryFn: () => api.get(`/admin/content/${collection}`).then((r) => r.data),
    enabled: !!cfg,
  });

  if (!cfg) return <p className="text-ice">Unknown content type.</p>;

  const openNew = () => {
    const blank = {};
    cfg.fields.forEach((f) => (blank[f.k] = f.type === "select" ? (f.options[0]?.[0] ?? "") : f.type === "lines" || f.type === "kv" ? "" : ""));
    setForm(blank);
    setEditing("new");
  };

  const openEdit = (item) => {
    const data = {};
    cfg.fields.forEach((f) => (data[f.k] = f.type === "lines" || f.type === "kv" ? toLines(item[f.k]) : item[f.k] ?? ""));
    setForm(data);
    setEditing(item.id);
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    const payload = { ...form };
    cfg.fields.forEach((f) => {
      if (f.type === "lines") payload[f.k] = fromLines(payload[f.k] || "");
      else if (f.type === "kv") payload[f.k] = fromLines(payload[f.k] || "").map((line) => { const [t, ...rest] = line.split("|"); return { t: t.trim(), d: rest.join("|").trim() }; });
      else if (f.type === "number") payload[f.k] = Number(payload[f.k]) || 0;
      else if (f.k === "slug" && !payload.slug) delete payload.slug;
    });
    try {
      if (editing === "new") await api.post(`/admin/content/${collection}`, payload);
      else await api.put(`/admin/content/${collection}/${editing}`, payload);
      toast.success("Saved");
      setEditing(null);
      qc.invalidateQueries({ queryKey: ["admin-content", collection] });
      qc.invalidateQueries({ queryKey: ["services"] });
      qc.invalidateQueries({ queryKey: ["industries"] });
      qc.invalidateQueries({ queryKey: ["portfolio"] });
      qc.invalidateQueries({ queryKey: ["faqs"] });
      qc.invalidateQueries({ queryKey: ["blog"] });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this item permanently?")) return;
    try {
      await api.delete(`/admin/content/${collection}/${id}`);
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["admin-content", collection] });
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  const setF = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div data-testid={`admin-editor-${collection}`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-white">{cfg.title}</h1>
          <p className="mt-1 text-sm text-ice">Changes appear on the public website immediately.</p>
        </div>
        <button onClick={openNew} data-testid={`admin-add-${collection}`} className="btn-primary !px-5 !py-2.5 text-xs"><Plus size={15} /> Add new</button>
      </div>

      {isLoading ? (
        <p className="mt-8 text-sm text-ice/60">Loading…</p>
      ) : (
        <div className="mt-6 space-y-3" data-testid={`admin-list-${collection}`}>
          {(items || []).map((item) => (
            <div key={item.id} className="card-line flex flex-wrap items-center justify-between gap-3 px-5 py-4" data-testid={`admin-item-${item.id}`}>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{item[cfg.nameKey] || item.slug}</p>
                <p className="truncate text-xs text-ice/60">{item.slug ? `/${collection === "blog_posts" ? "blog" : collection}/${item.slug}` : ""}{item.status ? ` · ${item.status}` : ""}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(item)} data-testid={`admin-edit-${item.id}`} aria-label="Edit" className="grid h-9 w-9 place-items-center rounded-lg border border-line text-ice hover:border-electric/50 hover:text-electric"><Pencil size={14} /></button>
                <button onClick={() => remove(item.id)} data-testid={`admin-delete-${item.id}`} aria-label="Delete" className="grid h-9 w-9 place-items-center rounded-lg border border-line text-ice hover:border-red-400/50 hover:text-red-300"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
          {(items || []).length === 0 && <p className="text-sm text-ice/60">No items yet — click "Add new" to create the first one.</p>}
        </div>
      )}

      {form && (
        <div className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm" data-testid="admin-editor-modal" onClick={() => setEditing(null)}>
          <form onSubmit={save} className="my-8 w-full max-w-2xl rounded-3xl border border-line bg-navy-900 p-7" onClick={(e) => e.stopPropagation()} data-testid="admin-editor-form">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-white">{editing === "new" ? `New ${cfg.title.replace(/s$/, "")}` : "Edit item"}</h2>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close editor" className="grid h-9 w-9 place-items-center rounded-xl border border-line text-ice hover:text-white"><X size={16} /></button>
            </div>
            <div className="mt-5 max-h-[65vh] space-y-4 overflow-y-auto pr-1">
              {cfg.fields.map((f) => (
                <div key={f.k}>
                  <label htmlFor={`f-${f.k}`} className="field-label">{f.label}{f.req ? " *" : ""}</label>
                  {f.type === "textarea" ? (
                    <textarea id={`f-${f.k}`} rows={f.rows || 4} data-testid={`admin-field-${f.k}`} className="field resize-y font-mono !text-[13px]" value={form[f.k]} onChange={setF(f.k)} />
                  ) : f.type === "select" ? (
                    <select id={`f-${f.k}`} data-testid={`admin-field-${f.k}`} className="field" value={form[f.k]} onChange={setF(f.k)}>
                      {(f.options || []).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                    </select>
                  ) : f.type === "kv" ? (
                    <>
                      <textarea id={`f-${f.k}`} rows={5} data-testid={`admin-field-${f.k}`} className="field resize-y font-mono !text-[13px]" value={form[f.k]} onChange={setF(f.k)} placeholder={"Title | Description"} />
                      {f.help && <p className="mt-1 text-[11px] text-ice/50">{f.help}</p>}
                    </>
                  ) : (
                    <input id={`f-${f.k}`} type={f.type === "number" ? "number" : "text"} data-testid={`admin-field-${f.k}`} className="field" value={form[f.k]} onChange={setF(f.k)} />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <button type="submit" data-testid="admin-editor-save" disabled={busy} className="btn-primary flex-1 disabled:opacity-60">{busy ? "Saving…" : "Save changes"}</button>
              <button type="button" onClick={() => setEditing(null)} className="btn-ghost flex-1">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
