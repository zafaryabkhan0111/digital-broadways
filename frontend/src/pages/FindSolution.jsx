import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, PartyPopper } from "lucide-react";
import PageHero, { PageSeo } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SUBMIT_LEAD, formatApiError } from "@/lib/api";
import { BUDGETS, INDUSTRY_OPTIONS, OFFERS } from "@/lib/offers";

const BUSINESS_TYPES = INDUSTRY_OPTIONS.filter((i) => i !== "Other").concat(["Other"]);
const PROBLEMS = [
  { label: "Not getting enough enquiries / customers", offer: "customers" },
  { label: "No professional website or weak online presence", offer: "customers" },
  { label: "Too much repetitive manual work", offer: "automation" },
  { label: "Missing follow-ups with potential customers", offer: "automation" },
  { label: "Disorganized data, spreadsheets everywhere", offer: "systems" },
  { label: "Off-the-shelf software doesn't fit our process", offer: "systems" },
  { label: "Visitors come to our website but don't enquire", offer: "customers" },
  { label: "Not sure — something is holding us back", offer: "automation" },
];
const HELP = [
  { label: "Website / online presence that generates enquiries", offer: "customers" },
  { label: "Automation — chatbots, follow-ups, WhatsApp workflows", offer: "automation" },
  { label: "Custom software, CRM or dashboard", offer: "systems" },
  { label: "Not sure — recommend for me", offer: null },
];

export default function FindSolution() {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState({ biz: "", problem: "", help: "", budget: "", name: "", business: "", phone: "", email: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const pick = (k, v, next) => { setAns((a) => ({ ...a, [k]: v })); setStep(next); };

  const recommendedKey =
    HELP.find((h) => h.label === ans.help)?.offer ||
    PROBLEMS.find((p) => p.label === ans.problem)?.offer ||
    "customers";
  const rec = OFFERS[recommendedKey];

  const submit = async (e) => {
    e.preventDefault();
    if (ans.name.trim().length < 2) return setError("Please enter your name");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ans.email.trim())) return setError("Please enter a valid email");
    if (ans.phone.replace(/\D/g, "").length < 10) return setError("Please enter a valid phone number");
    setError("");
    setBusy(true);
    try {
      await SUBMIT_LEAD({
        name: ans.name, business_name: ans.business, email: ans.email, phone: ans.phone,
        industry: ans.biz, service: rec.name, budget: ans.budget, source: "solution_finder",
        message: `Solution Finder — problem: ${ans.problem}. Looking for: ${ans.help}.`,
      });
      setDone(true);
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  const Questions = [
    { q: "What type of business do you operate?", k: "biz", options: BUSINESS_TYPES, k2: null },
    { q: "What is your biggest business problem?", k: "problem", options: PROBLEMS.map((p) => p.label), k2: null },
    { q: "What kind of help are you looking for?", k: "help", options: HELP.map((h) => h.label), k2: null },
    { q: "What is your approximate project budget?", k: "budget", options: BUDGETS, k2: null },
  ];

  return (
    <>
      <PageSeo
        title="Find the Right Digital Solution for Your Business | Digital Broadways"
        description="Answer four quick questions and get a customized recommendation: customer-generating websites, AI automation, or a custom business system. Free consultation included."
        path="/find-solution"
        crumbs={[{ name: "Solution Finder", path: "/find-solution" }]}
      />
      <PageHero
        eyebrow="Solution finder"
        title="Find the Right Digital Solution for Your Business"
        description="Four quick questions. One clear recommendation. No jargon, no obligation."
        crumbs={[{ name: "Home", path: "/" }, { name: "Solution Finder", path: "/find-solution" }]}
      />

      <section className="section pt-0 pb-24" data-testid="solution-finder">
        <div className="container-x max-w-3xl">
          {done ? (
            <Reveal>
              <div className="card-line p-8 text-center sm:p-12" data-testid="finder-success">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-300"><PartyPopper size={28} /></span>
                <h2 className="mt-6 font-display text-2xl font-semibold text-white sm:text-3xl">Your recommendation is ready!</h2>
                <p className="mt-3 text-ice">We've saved your details and will reach out within one business day to schedule your free consultation.</p>
                <div className={`mx-auto mt-8 max-w-md rounded-3xl border border-line bg-gradient-to-b ${rec.tint} to-navy-800 p-7 text-left`}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-electric">Recommended offer</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white">{rec.name}</h3>
                  <p className="mt-2 text-sm text-ice">{rec.tagline}</p>
                  <ul className="mt-4 space-y-2">
                    {rec.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-[13px] text-ice"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />{b}</li>
                    ))}
                  </ul>
                  <Link to="/solutions" className="btn-ghost mt-5 w-full !py-2.5 text-xs">About this offer</Link>
                </div>
                <Link to="/" className="btn-ghost mt-8">Back to home</Link>
              </div>
            </Reveal>
          ) : (
            <Reveal>
              <div className="card-line p-7 sm:p-10" data-testid="finder-quiz">
                <div className="flex items-center justify-between text-xs font-bold text-ice/60">
                  <span className="flex items-center gap-2"><Compass size={14} className="text-electric" /> Step {Math.min(step + 1, 4)} of 4</span>
                  <span>{Math.round((Math.min(step, 4) / 4) * 100)}%</span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-navy-700" data-testid="finder-progress">
                  <div className="h-full rounded-full bg-gradient-to-r from-brand-electric to-brand-violet transition-all duration-500" style={{ width: `${(Math.min(step, 4) / 4) * 100}%` }} />
                </div>

                {step < 4 ? (
                  <div key={step} className="mt-8">
                    <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">{Questions[step].q}</h2>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2" data-testid="finder-options">
                      {Questions[step].options.map((opt) => (
                        <button
                          key={opt}
                          data-testid="finder-option"
                          onClick={() => pick(Questions[step].k, opt, step + 1)}
                          className="rounded-2xl border border-line bg-navy-800/80 px-5 py-4 text-left text-sm font-medium text-ice transition-all duration-200 hover:-translate-y-0.5 hover:border-electric/50 hover:bg-navy-700 hover:text-white"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {step > 0 && (
                      <button onClick={() => setStep(step - 1)} data-testid="finder-back" className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ice/70 hover:text-electric">
                        <ArrowLeft size={13} /> Previous question
                      </button>
                    )}
                  </div>
                ) : (
                  <form onSubmit={submit} className="mt-8" data-testid="finder-lead-form">
                    <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">Almost done — where should we send your recommendation?</h2>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div><label className="field-label" htmlFor="f-name">Full Name *</label><input id="f-name" data-testid="finder-name" className="field" value={ans.name} onChange={(e) => setAns((a) => ({ ...a, name: e.target.value }))} placeholder="Your name" /></div>
                      <div><label className="field-label" htmlFor="f-biz">Business Name</label><input id="f-biz" data-testid="finder-business" className="field" value={ans.business} onChange={(e) => setAns((a) => ({ ...a, business: e.target.value }))} placeholder="Your business name" /></div>
                      <div><label className="field-label" htmlFor="f-phone">Phone *</label><input id="f-phone" data-testid="finder-phone" type="tel" className="field" value={ans.phone} onChange={(e) => setAns((a) => ({ ...a, phone: e.target.value }))} placeholder="+91 90000 00000" /></div>
                      <div><label className="field-label" htmlFor="f-email">Email *</label><input id="f-email" data-testid="finder-email" type="email" className="field" value={ans.email} onChange={(e) => setAns((a) => ({ ...a, email: e.target.value }))} placeholder="you@company.com" /></div>
                    </div>
                    {error && <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" data-testid="finder-error">{error}</p>}
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <button type="submit" data-testid="finder-submit" disabled={busy} className="btn-primary disabled:opacity-60">
                        {busy ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <>Get My Recommendation <ArrowRight size={16} /></>}
                      </button>
                      <button type="button" onClick={() => setStep(3)} className="text-xs font-semibold text-ice/70 hover:text-electric">Back to budget</button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
