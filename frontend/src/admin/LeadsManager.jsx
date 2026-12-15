import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Search, Trash2, X, NotebookPen, Download } from "lucide-react";
import { api, formatApiError } from "@/lib/api";

const STATUSES = ["new", "contacted", "qualified", "proposal_sent", "converted", "lost"];
const INDUSTRIES = ["Healthcare & Clinics", "Real Estate", "Coaching & Education", "Restaurants", "Retail & E-commerce", "Professional Services", "Other"];
const SOURCES = { website: "Website", chatbot: "Chatbot", solution_finder: "Solution Finder" };

const fmtDate = (iso) => { try { return new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); } catch { return ""; } };

export default function LeadsManager() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [industry, setIndustry] = useState("");
  const [source, setSource] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState("");
  const [exporting, setExporting] = useState(false);

  const exportCsv = async () => {
    setExporting(true);
    try {
      const p = new URLSearchParams(params);
      p.delete("page");
      p.delete("limit");
      const res = await api.get(`/admin/leads-export?${p.toString()}`, { responseType: "blob" });
      const name = res.headers?.["content-disposition"]?.match(/filename="(.+)"/)?.[1] || "leads.csv";
      const url = URL.createObjectURL(res.data);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Leads spreadsheet downloaded");
    } catch (e) {
      toast.error(formatApiError(e));
    } finally {
      setExporting(false);
    }
  };

  const params = useMemo(() => {
    const p = new URLSearchParams({ page, limit: 20 });
    if (search) p.set("search", search);
    if (status) p.set("status", status);
    if (industry) p.set("industry", industry);
    if (source) p.set("source", source);
    return p.toString();
  }, [search, status, industry, source, page]);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-leads", params],
    queryFn: () => api.get(`/admin/leads?${params}`).then((r) => r.data),
  });

  const refresh = () => { qc.invalidateQueries({ queryKey: ["admin-leads"] }); qc.invalidateQueries({ queryKey: ["admin-stats"] }); };

  const updateStatus = async (id, newStatus) => {
    try {
      await api.patch(`/admin/leads/${id}`, { status: newStatus });
      toast.success("Status updated");
      refresh();
      if (selected?.id === id) setSelected({ ...selected, status: newStatus });
    } catch (e) { toast.error(formatApiError(e)); }
  };

  const addNote = async () => {
    if (!note.trim() || !selected) return;
    try {
      const { data: updated } = await api.patch(`/admin/leads/${selected.id}`, { note: note.trim() });
      setSelected(updated);
      setNote("");
      toast.success("Note added");
      refresh();
    } catch (e) { toast.error(formatApiError(e)); }
  };

  const deleteLead = async (id) => {
    if (!window.confirm("Delete this lead permanently? This cannot be undone.")) return;
    try {
      await api.delete(`/admin/leads/${id}`);
      toast.success("Lead deleted");
      if (selected?.id === id) setSelected(null);
      refresh();
    } catch (e) { toast.error(formatApiError(e)); }
  };

  const totalPages = Math.max(1, Math.ceil((data?.total || 0) / 20));

  return (
    <div data-testid="admin-leads">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-white">Lead Management</h1>
          <p className="mt-1 text-sm text-ice">{data?.total ?? "—"} {data?.total === 1 ? "enquiry" : "enquiries"} captured from the website, chatbot and solution finder.</p>
        </div>
        <button onClick={exportCsv} disabled={exporting || !data?.total} data-testid="admin-leads-export" className="btn-primary !px-5 !py-2.5 text-xs disabled:opacity-50">
          <Download size={15} /> {exporting ? "Preparing…" : (status || industry || source || search) ? "Download filtered leads (CSV)" : "Download all leads (CSV)"}
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3" data-testid="admin-lead-filters">
        <div className="relative min-w-[220px] flex-1">
          <Search size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ice/50" />
          <input data-testid="admin-lead-search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search name, email, phone, service…" className="field !pl-10" aria-label="Search leads" />
        </div>
        <select data-testid="admin-filter-status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="field !w-auto" aria-label="Filter by status">
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
        </select>
        <select data-testid="admin-filter-industry" value={industry} onChange={(e) => { setIndustry(e.target.value); setPage(1); }} className="field !w-auto" aria-label="Filter by industry">
          <option value="">All industries</option>
          {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
        </select>
        <select data-testid="admin-filter-source" value={source} onChange={(e) => { setSource(e.target.value); setPage(1); }} className="field !w-auto" aria-label="Filter by source">
          <option value="">All sources</option>
          {Object.entries(SOURCES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>

      <div className="card-line mt-5 overflow-hidden" data-testid="admin-leads-table">
        {isLoading ? (
          <p className="p-6 text-sm text-ice/60">Loading leads…</p>
        ) : (data?.leads || []).length === 0 ? (
          <p className="p-8 text-center text-sm text-ice/60" data-testid="admin-leads-empty">No leads match these filters.</p>
        ) : (
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[11px] uppercase tracking-wider text-ice/60">
                <th className="px-5 py-3.5 font-semibold">Lead</th>
                <th className="px-5 py-3.5 font-semibold">Service / Industry</th>
                <th className="px-5 py-3.5 font-semibold">Source</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Date</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.leads.map((l) => (
                <tr key={l.id} className="border-b border-line/50 transition-colors hover:bg-navy-700/40" data-testid={`admin-lead-row-${l.id}`}>
                  <td className="cursor-pointer px-5 py-4" onClick={() => setSelected(l)} data-testid={`admin-lead-name-${l.id}`}>
                    <p className="font-semibold text-white">{l.name}</p>
                    <p className="text-xs text-ice/60">{l.email} · {l.phone}</p>
                  </td>
                  <td className="px-5 py-4 text-ice"><p className="text-xs">{l.service || "—"}</p><p className="text-xs text-ice/50">{l.industry || "—"}</p></td>
                  <td className="px-5 py-4"><span className="chip !text-[10px]">{SOURCES[l.source] || l.source}</span></td>
                  <td className="px-5 py-4">
                    <select value={l.status} onChange={(e) => updateStatus(l.id, e.target.value)} data-testid={`admin-lead-status-${l.id}`} className="rounded-lg border border-line bg-navy-800 px-2.5 py-1.5 text-xs capitalize text-white" aria-label={`Status for ${l.name}`}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-4 text-xs text-ice/60">{fmtDate(l.created_at)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => setSelected(l)} data-testid={`admin-lead-view-${l.id}`} aria-label={`View ${l.name}`} className="grid h-8 w-8 place-items-center rounded-lg border border-line text-ice hover:border-electric/50 hover:text-electric"><NotebookPen size={14} /></button>
                      <button onClick={() => deleteLead(l.id)} data-testid={`admin-lead-delete-${l.id}`} aria-label={`Delete ${l.name}`} className="grid h-8 w-8 place-items-center rounded-lg border border-line text-ice hover:border-red-400/50 hover:text-red-300"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between text-xs text-ice" data-testid="admin-leads-pagination">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="btn-ghost !px-4 !py-2 !text-xs disabled:opacity-40">Previous</button>
          <span>Page {page} of {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="btn-ghost !px-4 !py-2 !text-xs disabled:opacity-40">Next</button>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-[80] flex justify-end bg-black/60 backdrop-blur-sm" data-testid="admin-lead-detail" onClick={() => setSelected(null)}>
          <div className="h-full w-full max-w-lg overflow-y-auto border-l border-line bg-navy-900 p-7" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-semibold text-white" data-testid="admin-lead-detail-name">{selected.name}</h2>
                <p className="mt-1 text-xs text-ice/60">Received {fmtDate(selected.created_at)} · via {SOURCES[selected.source] || selected.source}</p>
              </div>
              <button onClick={() => setSelected(null)} data-testid="admin-lead-detail-close" aria-label="Close details" className="grid h-9 w-9 place-items-center rounded-xl border border-line text-ice hover:text-white"><X size={16} /></button>
            </div>

            <dl className="mt-6 space-y-3 text-sm" data-testid="admin-lead-detail-fields">
              {[
                ["Email", selected.email], ["Phone", selected.phone], ["Business", selected.business_name || "—"],
                ["Industry", selected.industry || "—"], ["Service", selected.service || "—"], ["Budget", selected.budget || "—"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line/40 pb-2.5">
                  <dt className="text-ice/60">{k}</dt>
                  <dd className="text-right font-medium text-white break-words" data-testid={`admin-lead-field-${k.toLowerCase()}`}>{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 rounded-2xl border border-line bg-navy-800/70 p-4" data-testid="admin-lead-message">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ice/60">Project description</p>
              <p className="mt-2 text-sm leading-relaxed text-ice">{selected.message || "—"}</p>
            </div>

            <div className="mt-6">
              <label htmlFor="lead-status" className="field-label">Update status</label>
              <select id="lead-status" value={selected.status} onChange={(e) => updateStatus(selected.id, e.target.value)} data-testid="admin-lead-detail-status" className="field">
                {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
              </select>
            </div>

            <div className="mt-6">
              <p className="field-label">Internal notes</p>
              {(selected.notes || []).length === 0 ? (
                <p className="text-xs text-ice/50" data-testid="admin-lead-no-notes">No notes yet.</p>
              ) : (
                <ul className="space-y-2.5" data-testid="admin-lead-notes">
                  {selected.notes.map((n) => (
                    <li key={n.id} className="rounded-xl border border-line bg-navy-800/70 p-3.5">
                      <p className="text-sm text-ice">{n.text}</p>
                      <p className="mt-1.5 text-[10px] text-ice/50">{n.author} · {fmtDate(n.created_at)}</p>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-3 flex gap-2">
                <input value={note} onChange={(e) => setNote(e.target.value)} data-testid="admin-lead-note-input" placeholder="Add an internal note…" className="field" aria-label="New note" onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addNote())} />
                <button onClick={addNote} data-testid="admin-lead-note-add" className="btn-primary shrink-0 !px-4 !text-xs">Add note</button>
              </div>
            </div>

            <button onClick={() => deleteLead(selected.id)} data-testid="admin-lead-detail-delete" className="mt-8 w-full rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-300 transition-colors hover:bg-red-500/20">
              Delete this lead permanently
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
