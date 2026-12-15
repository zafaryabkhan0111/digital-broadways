import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { api, formatApiError } from "@/lib/api";

const EMPTY = {
  company_name: "", tagline: "", description: "", email: "", phone: "",
  whatsapp_number: "", whatsapp_message: "", location: "",
  social: { linkedin: "", twitter: "", instagram: "", facebook: "", youtube: "" },
  seo: { title: "", description: "" },
  home: { hero_label: "", hero_headline: [], hero_subline: "" },
};

export default function SettingsForm({ admin }) {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["settings-admin"], queryFn: () => api.get("/settings").then((r) => r.data) });
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (data) setForm({ ...EMPTY, ...data, social: { ...EMPTY.social, ...(data.social || {}) }, seo: { ...EMPTY.seo, ...(data.seo || {}) }, home: { ...EMPTY.home, ...(data.home || {}) } });
  }, [data]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const setSoc = (k) => (e) => setForm((f) => ({ ...f, social: { ...f.social, [k]: e.target.value } }));
  const setSeo = (k) => (e) => setForm((f) => ({ ...f, seo: { ...f.seo, [k]: e.target.value } }));
  const setHome = (k) => (e) => setForm((f) => ({ ...f, home: { ...f.home, [k]: e.target.value } }));

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    const payload = {
      ...form,
      home: {
        ...form.home,
        hero_headline: (form.home.hero_headline || []).filter((l) => l && l.trim()).slice(0, 3),
      },
    };
    try {
      await api.put("/admin/settings", payload);
      toast.success("Website settings saved");
      qc.invalidateQueries({ queryKey: ["settings"] });
      qc.invalidateQueries({ queryKey: ["settings-admin"] });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={save} data-testid="admin-settings" className="max-w-3xl">
      <h1 className="font-display text-2xl font-semibold text-white">Website Settings</h1>
      <p className="mt-1 text-sm text-ice">Contact details, social links and homepage text shown across the public website. Signed in as {admin?.email}.</p>

      <div className="mt-8 space-y-5">
        <div className="card-line p-6" data-testid="settings-company">
          <h2 className="font-display text-base font-semibold text-white">Company</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><label className="field-label" htmlFor="s-name">Company name</label><input id="s-name" data-testid="settings-company-name" className="field" value={form.company_name} onChange={set("company_name")} /></div>
            <div><label className="field-label" htmlFor="s-tag">Tagline</label><input id="s-tag" data-testid="settings-tagline" className="field" value={form.tagline} onChange={set("tagline")} /></div>
            <div className="sm:col-span-2"><label className="field-label" htmlFor="s-desc">Brand description (footer)</label><textarea id="s-desc" rows={3} data-testid="settings-description" className="field resize-y" value={form.description} onChange={set("description")} /></div>
          </div>
        </div>

        <div className="card-line p-6" data-testid="settings-contact">
          <h2 className="font-display text-base font-semibold text-white">Contact details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><label className="field-label" htmlFor="s-email">Email</label><input id="s-email" type="email" data-testid="settings-email" className="field" value={form.email} onChange={set("email")} /></div>
            <div><label className="field-label" htmlFor="s-phone">Phone</label><input id="s-phone" data-testid="settings-phone" className="field" value={form.phone} onChange={set("phone")} placeholder="+91 95489 85413" /></div>
            <div><label className="field-label" htmlFor="s-wa">WhatsApp number (with country code — enables the WhatsApp button)</label><input id="s-wa" data-testid="settings-whatsapp" className="field" value={form.whatsapp_number} onChange={set("whatsapp_number")} placeholder="+91 90000 00000" /></div>
            <div><label className="field-label" htmlFor="s-wam">WhatsApp pre-filled message</label><input id="s-wam" data-testid="settings-whatsapp-message" className="field" value={form.whatsapp_message} onChange={set("whatsapp_message")} /></div>
            <div className="sm:col-span-2"><label className="field-label" htmlFor="s-loc">Location</label><input id="s-loc" data-testid="settings-location" className="field" value={form.location} onChange={set("location")} /></div>
          </div>
        </div>

        <div className="card-line p-6" data-testid="settings-social">
          <h2 className="font-display text-base font-semibold text-white">Social links</h2>
          <p className="mt-1 text-xs text-ice/60">Leave blank to hide a network from the footer.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[["linkedin", "LinkedIn URL"], ["twitter", "X / Twitter URL"], ["instagram", "Instagram URL"], ["facebook", "Facebook URL"], ["youtube", "YouTube URL"]].map(([k, label]) => (
              <div key={k}><label className="field-label" htmlFor={`soc-${k}`}>{label}</label><input id={`soc-${k}`} data-testid={`settings-social-${k}`} className="field" value={form.social[k]} onChange={setSoc(k)} placeholder="https://…" /></div>
            ))}
          </div>
        </div>

        <div className="card-line p-6" data-testid="settings-seo">
          <h2 className="font-display text-base font-semibold text-white">SEO defaults</h2>
          <div className="mt-4 space-y-4">
            <div><label className="field-label" htmlFor="s-seot">Default SEO title</label><input id="s-seot" data-testid="settings-seo-title" className="field" value={form.seo.title} onChange={setSeo("title")} /></div>
            <div><label className="field-label" htmlFor="s-seod">Default meta description</label><textarea id="s-seod" rows={3} data-testid="settings-seo-description" className="field resize-y" value={form.seo.description} onChange={setSeo("description")} /></div>
          </div>
        </div>

        <div className="card-line p-6" data-testid="settings-home">
          <h2 className="font-display text-base font-semibold text-white">Homepage hero text</h2>
          <div className="mt-4 space-y-4">
            <div><label className="field-label" htmlFor="s-hl">Hero label (small text above headline)</label><input id="s-hl" data-testid="settings-hero-label" className="field" value={form.home.hero_label} onChange={setHome("hero_label")} /></div>
            <div><label className="field-label" htmlFor="s-hh">Hero headline (exactly 3 lines, one per line)</label><textarea id="s-hh" rows={3} data-testid="settings-hero-headline" className="field resize-y font-mono !text-[13px]" value={(form.home.hero_headline || []).join("\n")} onChange={(e) => setForm((f) => ({ ...f, home: { ...f.home, hero_headline: e.target.value.split("\n") } }))} /></div>
            <div><label className="field-label" htmlFor="s-hs">Hero supporting copy</label><textarea id="s-hs" rows={3} data-testid="settings-hero-subline" className="field resize-y" value={form.home.hero_subline} onChange={setHome("hero_subline")} /></div>
          </div>
        </div>
      </div>

      <button type="submit" data-testid="settings-save" disabled={busy} className="btn-primary mt-8 disabled:opacity-60">
        <Save size={16} /> {busy ? "Saving…" : "Save settings"}
      </button>
    </form>
  );
}
