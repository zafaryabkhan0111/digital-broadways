import { useQuery } from "@tanstack/react-query";
import { Inbox, Users, PhoneCall, BadgeCheck, Target, XCircle, Clock3 } from "lucide-react";
import { api } from "@/lib/api";

const CARDS = [
  { key: "total", label: "Total Leads", icon: Inbox, color: "text-electric" },
  { key: "new", label: "New Leads", icon: Clock3, color: "text-sky-300" },
  { key: "contacted", label: "Contacted", icon: PhoneCall, color: "text-amber-300" },
  { key: "qualified", label: "Qualified", icon: BadgeCheck, color: "text-emerald-300" },
  { key: "converted", label: "Converted", icon: Target, color: "text-violet-300" },
  { key: "lost", label: "Lost", icon: XCircle, color: "text-red-300" },
];

const SRC_LABEL = { website: "Website", chatbot: "Chatbot", solution_finder: "Solution Finder" };

export default function Overview({ admin }) {
  const { data, isLoading } = useQuery({ queryKey: ["admin-stats"], queryFn: () => api.get("/admin/stats").then((r) => r.data), refetchInterval: 30000 });

  return (
    <div data-testid="admin-overview">
      <h1 className="font-display text-2xl font-semibold text-white">Welcome back{admin?.name ? `, ${admin.name}` : ""}</h1>
      <p className="mt-1 text-sm text-ice">Here's how your pipeline is doing.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6" data-testid="admin-stat-cards">
        {CARDS.map(({ key, label, icon: Icon, color }) => (
          <div key={key} className="card-line p-5" data-testid={`admin-stat-${key}`}>
            <Icon size={18} className={color} />
            <p className="mt-3 font-display text-3xl font-semibold text-white">{isLoading ? "—" : data?.counts?.[key] ?? 0}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-ice/60">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="card-line p-6" data-testid="admin-recent-leads">
          <h2 className="font-display text-base font-semibold text-white">Recent leads</h2>
          {isLoading ? (
            <p className="mt-4 text-sm text-ice/60">Loading…</p>
          ) : (data?.recent || []).length === 0 ? (
            <p className="mt-4 text-sm text-ice/60" data-testid="admin-no-leads">No leads yet. Enquiries from the website, chatbot and solution finder will appear here.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line/60">
              {data.recent.map((l) => (
                <li key={l.id} className="flex flex-wrap items-center justify-between gap-2 py-3" data-testid={`admin-recent-lead-${l.id}`}>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{l.name}</p>
                    <p className="truncate text-xs text-ice/60">{l.service || "General enquiry"} · {l.industry || "—"}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="chip !text-[10px]">{SRC_LABEL[l.source] || l.source}</span>
                    <span className="chip !text-[10px] capitalize">{(l.status || "new").replace("_", " ")}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card-line p-6" data-testid="admin-leads-by-source">
          <h2 className="font-display text-base font-semibold text-white">Leads by source</h2>
          <ul className="mt-4 space-y-3">
            {Object.entries(SRC_LABEL).map(([k, label]) => (
              <li key={k}>
                <div className="flex items-center justify-between text-xs text-ice">
                  <span>{label}</span>
                  <span className="font-bold text-white">{isLoading ? "—" : data?.by_source?.[k] ?? 0}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-navy-700">
                  <div className="h-full rounded-full bg-gradient-to-r from-brand-electric to-brand-violet" style={{ width: `${isLoading ? 0 : Math.min(100, ((data?.by_source?.[k] || 0) / Math.max(1, data?.counts?.total || 1)) * 100)}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-xl border border-line bg-navy-800/70 p-4 text-[11px] leading-relaxed text-ice/60">
            Users: {admin?.email} · Data refreshes automatically every 30 seconds.
          </p>
        </div>
      </div>
    </div>
  );
}
