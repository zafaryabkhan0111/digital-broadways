import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import PageHero, { PageSeo } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SUBMIT_LEAD, formatApiError, useServices, useSettings } from "@/lib/api";
import { BUDGETS, INDUSTRY_OPTIONS, OFFERS } from "@/lib/offers";

const OFFER_BY_SLUG = Object.fromEntries(Object.entries(OFFERS).map(([k, o]) => [o.slug, o.name]));

export default function Contact() {
  const [params] = useSearchParams();
  const { data: services } = useServices();
  const { data: s } = useSettings();
  const [form, setForm] = useState({ name: "", business_name: "", email: "", phone: "", industry: "", service: "", budget: "", message: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    const offerSlug = params.get("offer");
    const serviceParam = params.get("service");
    const industry = params.get("industry");
    setForm((f) => ({
      ...f,
      service: offerSlug ? OFFER_BY_SLUG[offerSlug] || "" : serviceParam ? serviceParam : f.service,
      industry: industry || f.industry,
    }));
  }, [params]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your full name";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) errs.email = "Please enter a valid email";
    if (form.phone.replace(/\D/g, "").length < 10) errs.phone = "Enter a valid phone number with country code";
    if (!form.industry) errs.industry = "Select your industry";
    if (!form.service) errs.service = "Select the required service";
    if (form.message.trim().length < 10) errs.message = "Tell us a little about your project (min 10 characters)";
    return errs;
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    setServerError("");
    try {
      const res = await SUBMIT_LEAD({ ...form, source: "website" });
      setDone(true);
    } catch (err) {
      setServerError(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  const has = (v) => !!v && String(v).trim() !== "";

  return (
    <>
      <PageSeo
        title="Contact Digital Broadways — Book a Free Consultation"
        description="Tell us what is slowing your business down. Book a free consultation with Digital Broadways — websites, AI automation, CRM and custom business systems. We reply within one business day."
        path="/contact"
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <PageHero
        eyebrow="Contact"
        title="Tell Us What Is Slowing Your Business Down"
        description="Share your requirement — we'll respond within one business day with practical suggestions and a clear, fixed quote. The first consultation is free."
        crumbs={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]}
      />

      <section className="section pt-0" data-testid="contact-section">
        <div className="container-x grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="card-line p-7 sm:p-9">
              {done ? (
                <div className="py-10 text-center" data-testid="contact-success">
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-300"><CheckCircle2 size={30} /></span>
                  <h2 className="mt-6 font-display text-2xl font-semibold text-white">Enquiry received. Thank you!</h2>
                  <p className="mx-auto mt-3 max-w-md text-ice">Our team will get back to you within one business day. Want a faster answer? The Broadways AI assistant (bottom-right) can already suggest a solution.</p>
                  <Link to="/" className="btn-ghost mt-8">Back to home</Link>
                </div>
              ) : (
                <form onSubmit={submit} noValidate data-testid="contact-form">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="field-label">Full Name *</label>
                      <input id="c-name" data-testid="contact-name" className="field" value={form.name} onChange={set("name")} placeholder="Your name" />
                      {errors.name && <p className="mt-1.5 text-xs text-red-400" data-testid="contact-name-error">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-biz" className="field-label">Business Name</label>
                      <input id="c-biz" data-testid="contact-business" className="field" value={form.business_name} onChange={set("business_name")} placeholder="Your business name" />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="field-label">Email *</label>
                      <input id="c-email" data-testid="contact-email" type="email" className="field" value={form.email} onChange={set("email")} placeholder="you@company.com" />
                      {errors.email && <p className="mt-1.5 text-xs text-red-400" data-testid="contact-email-error">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="field-label">Phone *</label>
                      <input id="c-phone" data-testid="contact-phone" type="tel" className="field" value={form.phone} onChange={set("phone")} placeholder="+91 90000 00000" />
                      {errors.phone && <p className="mt-1.5 text-xs text-red-400" data-testid="contact-phone-error">{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-industry" className="field-label">Industry *</label>
                      <select id="c-industry" data-testid="contact-industry" className="field" value={form.industry} onChange={set("industry")}>
                        <option value="">Select industry…</option>
                        {INDUSTRY_OPTIONS.map((i) => <option key={i} value={i}>{i}</option>)}
                      </select>
                      {errors.industry && <p className="mt-1.5 text-xs text-red-400">{errors.industry}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-service" className="field-label">Required Service *</label>
                      <select id="c-service" data-testid="contact-service" className="field" value={form.service} onChange={set("service")}>
                        <option value="">Select service…</option>
                        <optgroup label="Get More Customers">
                          {(services || []).filter((x) => x.offer === "customers").map((x) => <option key={x.slug} value={x.name}>{x.name}</option>)}
                        </optgroup>
                        <optgroup label="Save Time With Automation">
                          {(services || []).filter((x) => x.offer === "automation").map((x) => <option key={x.slug} value={x.name}>{x.name}</option>)}
                        </optgroup>
                        <optgroup label="Build Your Business System">
                          {(services || []).filter((x) => x.offer === "systems").map((x) => <option key={x.slug} value={x.name}>{x.name}</option>)}
                        </optgroup>
                      </select>
                      {errors.service && <p className="mt-1.5 text-xs text-red-400">{errors.service}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="c-budget" className="field-label">Project Budget</label>
                      <select id="c-budget" data-testid="contact-budget" className="field" value={form.budget} onChange={set("budget")}>
                        <option value="">Select budget range…</option>
                        {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="c-msg" className="field-label">Project Description *</label>
                      <textarea id="c-msg" data-testid="contact-message" rows={5} className="field resize-y" value={form.message} onChange={set("message")} placeholder="What problem are you trying to solve? What does your business do?" />
                      {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                    </div>
                  </div>

                  {serverError && <p className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" data-testid="contact-server-error">{serverError}</p>}

                  <button type="submit" data-testid="contact-submit" disabled={busy} className="btn-primary mt-7 w-full sm:w-auto disabled:opacity-60">
                    {busy ? <span className="flex items-center gap-2"><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Sending…</span> : <>Send Enquiry <ArrowRight size={16} /></>}
                  </button>
                  <p className="mt-4 text-xs text-ice/60">Your details are used only to respond to this enquiry. No spam, ever.</p>
                </form>
              )}
            </div>
          </Reveal>

          <div className="space-y-5">
            {has(s?.email) && (
              <Reveal delay={0.06}>
                <div className="card-line flex items-start gap-4 p-6" data-testid="contact-card-email">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-navy-700 text-electric"><Mail size={18} /></span>
                  <div><p className="text-xs font-bold uppercase tracking-wider text-ice/60">Email</p><a href={`mailto:${s.email}`} className="mt-1 block break-all text-sm font-semibold text-white hover:text-electric">{s.email}</a></div>
                </div>
              </Reveal>
            )}
            {has(s?.phone) && (
              <Reveal delay={0.1}>
                <div className="card-line flex items-start gap-4 p-6" data-testid="contact-card-phone">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-navy-700 text-electric"><Phone size={18} /></span>
                  <div><p className="text-xs font-bold uppercase tracking-wider text-ice/60">Phone</p><p className="mt-1 text-sm font-semibold text-white">{s.phone.includes("XXXX") ? <span className="text-ice/70">{s.phone} <em className="text-xs not-italic text-ice/50">(set your number in admin settings)</em></span> : <a href={`tel:${s.phone.replace(/\s+/g, "")}`} className="hover:text-electric">{s.phone}</a>}</p></div>
                </div>
              </Reveal>
            )}
            {has(s?.location) && (
              <Reveal delay={0.14}>
                <div className="card-line flex items-start gap-4 p-6" data-testid="contact-card-location">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-navy-700 text-electric"><MapPin size={18} /></span>
                  <div><p className="text-xs font-bold uppercase tracking-wider text-ice/60">Location</p><p className="mt-1 text-sm font-semibold text-white">{s.location}</p></div>
                </div>
              </Reveal>
            )}
            <Reveal delay={0.18}>
              <div className="rounded-3xl border border-electric/25 bg-gradient-to-b from-navy-700 to-navy-800 p-7">
                <MessageSquare size={22} className="text-electric" />
                <h3 className="mt-3 font-display text-lg font-semibold text-white">Prefer to chat first?</h3>
                <p className="mt-2 text-sm leading-relaxed text-ice">Open the Broadways AI Assistant — it identifies your problem, recommends a service, and books your free consultation in about two minutes.</p>
                <Link to="/find-solution" data-testid="contact-finder-link" className="btn-ghost mt-5 w-full !py-2.5 text-xs">Or try the Solution Finder</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
