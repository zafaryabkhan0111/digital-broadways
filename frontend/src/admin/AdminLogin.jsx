import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Lock, Mail, ShieldCheck } from "lucide-react";
import LogoDefault from "@/components/Logo";

import { api, setToken, formatApiError } from "@/lib/api";

export default function AdminLogin() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/auth/login", { email, password }, { withCredentials: true });
      setToken(data.token);
      nav("/admin", { replace: true });
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grain relative grid min-h-screen place-items-center overflow-hidden bg-navy-900 px-4" data-testid="admin-login-page">
      <div className="orb left-[15%] top-[15%] h-80 w-80 bg-brand-blue/20" />
      <div className="orb bottom-[10%] right-[15%] h-80 w-80 bg-brand-violet/15" />
      <div className="relative w-full max-w-md">
        <div className="mb-8 flex justify-center"><LogoDefault size={40} /></div>
        <div className="glass rounded-3xl p-8" data-testid="admin-login-card">
          <div className="mb-6 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-navy-700 text-electric"><ShieldCheck size={18} /></span>
            <div>
              <h1 className="font-display text-xl font-semibold text-white">Admin Portal</h1>
              <p className="text-xs text-ice/70">Authorized access only</p>
            </div>
          </div>
          <form onSubmit={submit} data-testid="admin-login-form">
            <label htmlFor="a-email" className="field-label">Email</label>
            <div className="relative">
              <Mail size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ice/50" />
              <input id="a-email" data-testid="admin-login-email" type="email" required autoComplete="email" className="field !pl-10" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@yourcompany.com" />
            </div>
            <label htmlFor="a-pass" className="field-label mt-4">Password</label>
            <div className="relative">
              <Lock size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ice/50" />
              <input id="a-pass" data-testid="admin-login-password" type="password" required autoComplete="current-password" className="field !pl-10" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••••" />
            </div>
            {error && <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" data-testid="admin-login-error">{error}</p>}
            <button type="submit" data-testid="admin-login-submit" disabled={busy} className="btn-primary mt-6 w-full disabled:opacity-60">
              {busy ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : "Sign in securely"}
            </button>
          </form>
          <p className="mt-6 text-center text-[11px] leading-relaxed text-ice/50">No public registration. Access is limited to site administrators.<br />Sessions expire automatically after 12 hours.</p>
        </div>
        <p className="mt-6 text-center text-xs text-ice/50">
          <Link to="/" data-testid="admin-back-to-site" className="hover:text-electric">← Back to website</Link>
        </p>
      </div>
    </div>
  );
}
