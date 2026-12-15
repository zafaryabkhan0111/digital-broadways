import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, Settings as SettingsIcon, LogOut, KeyRound, FileText, Building2, LayoutGrid, HelpCircle, Newspaper, Globe, Loader2 } from "lucide-react";
import { Toaster } from "sonner";
import { api, getToken, setToken, formatApiError } from "@/lib/api";
import Overview from "@/admin/Overview";
import LeadsManager from "@/admin/LeadsManager";
import CollectionEditor from "@/admin/CollectionEditor";
import SettingsForm from "@/admin/SettingsForm";
import AccountPage from "@/admin/AccountPage";

export const NAV = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/leads", label: "Leads", icon: Users },
  { to: "/admin/content/services", label: "Services", icon: LayoutGrid },
  { to: "/admin/content/industries", label: "Industry Solutions", icon: Building2 },
  { to: "/admin/content/portfolio", label: "Portfolio", icon: FileText },
  { to: "/admin/content/faqs", label: "FAQs", icon: HelpCircle },
  { to: "/admin/content/blog", label: "Blog Posts", icon: Newspaper },
  { to: "/admin/settings", label: "Website Settings", icon: SettingsIcon },
  { to: "/admin/account", label: "Account & Password", icon: KeyRound },
];

export default function AdminApp() {
  const nav = useNavigate();
  const [state, setState] = useState("checking");
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    if (!getToken()) { setState("anon"); return; }
    api.get("/auth/me")
      .then(({ data }) => { setAdmin(data); setState("authed"); })
      .catch((e) => {
        if (e?.response?.status === 401) { setToken(null); setState("anon"); }
        else setState("error");
      });
  }, []);

  const logout = async () => {
    try { await api.post("/auth/logout"); } catch {}
    setToken(null);
    nav("/admin/login", { replace: true });
  };

  if (state === "checking") {
    return <div className="grid min-h-screen place-items-center bg-navy-900" data-testid="admin-loading"><Loader2 size={26} className="animate-spin text-electric" /></div>;
  }
  if (state === "anon") return <Navigate to="/admin/login" replace />;
  if (state === "error") {
    return <div className="grid min-h-screen place-items-center bg-navy-900 text-center text-ice" data-testid="admin-error">Could not reach the server.<button onClick={() => window.location.reload()} className="btn-ghost mt-4 !py-2 text-xs">Retry</button></div>;
  }

  return (
    <div className="grain min-h-screen bg-navy-900" data-testid="admin-shell">
      <div className="mx-auto flex max-w-[1400px]">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-navy-950/70 p-5 lg:flex" data-testid="admin-sidebar">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-electric">Digital Broadways</p>
          <p className="mt-1 text-[11px] text-ice/50">Admin Portal</p>
          <nav className="mt-8 flex-1 space-y-1" aria-label="Admin navigation">
            {NAV.map(({ to, label, icon: Icon, end }) => (
              button({
                key: label, to, label, Icon, end, nav,
              })
            ))}
          </nav>
          <div className="border-t border-line pt-4">
            <p className="truncate text-xs text-ice/70" data-testid="admin-user-email">{admin?.email}</p>
            <button onClick={logout} data-testid="admin-logout" className="mt-3 flex w-full items-center gap-2 rounded-xl border border-line bg-navy-800 px-4 py-2.5 text-sm font-semibold text-ice transition-colors hover:border-red-400/40 hover:text-red-300">
              <LogOut size={15} /> Sign out
            </button>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-line bg-navy-900/85 px-5 py-4 backdrop-blur-xl lg:hidden">
            <p className="font-display text-sm font-semibold text-white">Admin Portal</p>
            <button onClick={logout} data-testid="admin-logout-mobile" className="flex items-center gap-1.5 rounded-lg border border-line bg-navy-800 px-3 py-2 text-xs font-semibold text-ice"><LogOut size={14} /> Sign out</button>
          </header>
          <div className="overflow-x-auto px-4 py-6 sm:px-6 lg:px-8">
            <nav className="mb-6 flex gap-2 overflow-x-auto pb-1 lg:hidden" aria-label="Admin navigation mobile">
              {NAV.map(({ to, label, end }) => (
                <button key={to} onClick={() => nav(to, { replace: false })} data-testid={`admin-mobile-nav-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="whitespace-nowrap rounded-full border border-line bg-navy-800 px-4 py-2 text-xs font-semibold text-ice">{label}</button>
              ))}
            </nav>
            <Routes>
              <Route index element={<Overview admin={admin} />} />
              <Route path="leads" element={<LeadsManager />} />
              <Route path="content/:collection" element={<CollectionEditor />} />
              <Route path="settings" element={<SettingsForm admin={admin} />} />
              <Route path="account" element={<AccountPage admin={admin} />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </div>
        </div>
      </div>
      <Toaster theme="dark" position="top-right" richColors />
    </div>
  );
}

function button({ to, label, Icon, end, nav }) {
  return (
    <button
      key={label}
      onClick={() => nav(to)}
      data-testid={`admin-nav-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
      className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-ice transition-colors hover:bg-navy-800 hover:text-white"
    >
      <Icon size={16} /> {label}
    </button>
  );
}
