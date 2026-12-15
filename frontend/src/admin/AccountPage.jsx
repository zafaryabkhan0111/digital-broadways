import { useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { api, formatApiError } from "@/lib/api";

const PasswordField = ({ id, label, value, onChange, show, testid }) => (
  <div>
    <label htmlFor={id} className="field-label">{label}</label>
    <input id={id} type={show ? "text" : "password"} data-testid={testid} className="field" value={value} onChange={onChange} autoComplete={id === "pw-current" ? "current-password" : "new-password"} />
  </div>
);

export default function AccountPage({ admin }) {
  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.current) return setError("Enter your current password");
    if (form.next.length < 10) return setError("New password must be at least 10 characters");
    if (form.next !== form.confirm) return setError("The new passwords don't match");
    if (form.next === form.current) return setError("New password must be different from the current one");
    setBusy(true);
    try {
      await api.post("/auth/change-password", { current_password: form.current, new_password: form.next });
      toast.success("Password updated. Use it next time you sign in.");
      setForm({ current: "", next: "", confirm: "" });
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="max-w-xl" data-testid="admin-account">
      <h1 className="font-display text-2xl font-semibold text-white">Account & Password</h1>
      <p className="mt-1 text-sm text-ice">Signed in as <span className="font-semibold text-white" data-testid="account-email">{admin?.email}</span></p>

      <div className="card-line mt-8 space-y-4 p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-navy-700 text-electric"><KeyRound size={17} /></span>
          <h2 className="font-display text-base font-semibold text-white">Change password</h2>
        </div>
        <PasswordField id="pw-current" label="Current password" value={form.current} onChange={set("current")} show={show} testid="account-current-password" />
        <PasswordField id="pw-new" label="New password (at least 10 characters)" value={form.next} onChange={set("next")} show={show} testid="account-new-password" />
        <PasswordField id="pw-confirm" label="Confirm new password" value={form.confirm} onChange={set("confirm")} show={show} testid="account-confirm-password" />
        <button type="button" onClick={() => setShow((v) => !v)} data-testid="account-toggle-show" className="flex items-center gap-1.5 text-xs font-semibold text-ice/70 hover:text-electric">
          {show ? <EyeOff size={14} /> : <Eye size={14} />} {show ? "Hide passwords" : "Show passwords"}
        </button>
        {error && <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" data-testid="account-error">{error}</p>}
        <button type="submit" disabled={busy} data-testid="account-save" className="btn-primary disabled:opacity-60">
          {busy ? "Updating…" : "Update password"}
        </button>
      </div>
    </form>
  );
}
