import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { SendHorizonal, Minus, X, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { SUBMIT_LEAD, formatApiError } from "@/lib/api";
import { OFFERS } from "@/lib/offers";

const BIZ_TYPES = ["Clinic / Healthcare", "Real Estate", "Coaching / Education", "Restaurant / Food", "Retail / E-commerce", "Professional Services", "Other"];

const CHALLENGES = [
  { label: "Not getting enough enquiries", offer: "customers" },
  { label: "Too much manual / repetitive work", offer: "automation" },
  { label: "No website or weak online presence", offer: "customers" },
  { label: "Disorganized operations & data", offer: "systems" },
  { label: "Visitors not converting into customers", offer: "customers" },
  { label: "Something else", offer: null },
];

const RECO = {
  customers: `${OFFERS.customers.name} — a conversion-focused website system: business websites, landing pages, lead capture and optimization that turn your visitors into enquiries.`,
  automation: `${OFFERS.automation.name} — AI automation, CRM integration, chatbots, WhatsApp workflows and automated follow-ups that remove the repetitive work from your day.`,
  systems: `${OFFERS.systems.name} — a custom CRM, dashboard or internal tool designed around how your business actually runs, so everything works from one place.`,
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [quicks, setQuicks] = useState([]);
  const [step, setStep] = useState("idle");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [lead, setLead] = useState({});
  const [error, setError] = useState("");
  const scroller = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setSeen(true), 4000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, quicks, busy]);

  const botSay = (text, nextQuicks = [], nextStep = null) => {
    setBusy(true);
    setQuicks([]);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text }]);
      setQuicks(nextQuicks);
      if (nextStep) setStep(nextStep);
      setBusy(false);
    }, 700);
  };

  const start = () => {
    setOpen(true);
    setSeen(true);
    if (msgs.length === 0) {
      botSay(
        "Namaste! I'm the Broadways AI Assistant. I help business owners find the right digital solution — a website that generates enquiries, automation that saves time, or a custom business system.\n\nFirst: what type of business do you run?",
        BIZ_TYPES,
        "biz"
      );
    }
  };

  const reset = () => {
    setOpen(false);
    setMsgs([]);
    setQuicks([]);
    setStep("idle");
    setLead({});
    setError("");
  };

  const userPick = (label, handler) => {
    setMsgs((m) => [...m, { from: "user", text: label }]);
    setQuicks([]);
    handler(label);
  };

  const handleBiz = (label) => {
    const next = { ...lead, bizType: label };
    setLead(next);
    botSay(`Great — ${label === "Other" ? "got it" : label}. And what is your biggest business challenge right now?`, CHALLENGES.map((c) => c.label).concat(["Not sure yet"]), "challenge");
  };

  const handleChallenge = (label) => {
    const found = CHALLENGES.find((c) => c.label === label);
    const offer = found?.offer || "customers";
    const next = { ...lead, challenge: label, offer };
    setLead(next);
    botSay(`Based on that, my recommendation is:\n\n${RECO[offer]}\n\nWould you like a free consultation to discuss it?`, ["Yes — book my free consultation", "Not right now"], "consult");
  };

  const handleConsult = (label) => {
    if (label.startsWith("Yes")) {
      botSay("Excellent! It's free and without obligation. May I have your name?", [], "name");
    } else {
      botSay("No problem at all. You can also explore our solutions or send an enquiry anytime — we reply within one business day.", [{ label: "Contact page", to: "/contact" }, { label: "View solutions", to: "/solutions" }], "browsing");
    }
  };

  const submitLead = async (data) => {
    setBusy(true);
    setError("");
    try {
      await SUBMIT_LEAD({
        name: data.name, phone: data.phone, email: data.email,
        business_name: "", industry: data.bizType || "", service: OFFERS[data.offer]?.name || "",
        budget: "", source: "chatbot",
        message: `Chatbot consultation request. Challenge: ${data.challenge || "general enquiry"}. Recommended offer: ${OFFERS[data.offer]?.name || "General"}.`,
      });
      setMsgs((m) => [...m, { from: "bot", text: `Thank you, ${data.name.split(" ")[0]}! Your consultation request has been received. Our team will contact you within one business day.\n\nIn the meantime, feel free to tell us more about your project on the contact page.` }]);
      setQuicks([{ label: "Go to contact page", to: "/contact" }]);
      setStep("done");
    } catch (e) {
      const msg = formatApiError(e);
      setBusy(false);
      if (e?.response?.status === 409) {
        setMsgs((m) => [...m, { from: "bot", text: "We already have your request — our team will contact you within one business day." }]);
        setStep("done");
      } else if (/phone/i.test(msg)) {
        botSay("That phone number didn't go through. Please re-enter it with country code, e.g. +91 98765 43210.", [], "phone");
      } else if (/email/i.test(msg)) {
        botSay("That email didn't go through — could you re-enter it?", [], "email");
      } else {
        setError(msg);
        setStep("email");
      }
      return;
    }
    setBusy(false);
  };

  const handleText = (e) => {
    e.preventDefault();
    const val = input.trim();
    if (!val || busy) return;
    setMsgs((m) => [...m, { from: "user", text: val }]);
    setInput("");
    if (step === "biz") return handleBiz(val);
    if (step === "challenge") return handleChallenge(val);
    if (step === "name") {
      if (val.length < 2) return botSay("Could you share your full name? At least 2 characters, please.", [], "name");
      const next = { ...lead, name: val };
      setLead(next);
      return botSay(`Thanks, ${val.split(" ")[0]}. What's the best phone number to reach you? (with country code, e.g. +91...)`, [], "phone");
    }
    if (step === "phone") {
      const digits = val.replace(/\D/g, "").replace(/^00/, "");
      if (digits.length < 10 || digits.length > 15) return botSay("That number doesn't look right — please enter your full number with country code, e.g. +91 98765 43210.", [], "phone");
      const next = { ...lead, phone: val };
      setLead(next);
      return botSay("And your email address?", [], "email");
    }
    if (step === "email") {
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val)) return botSay("That email doesn't look valid — could you check it once more?", [], "email");
      const next = { ...lead, email: val };
      setLead(next);
      return submitLead(next);
    }
  };

  const inputEnabled = ["biz", "challenge", "name", "phone", "email"].includes(step);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.aside
            data-testid="chatbot-window"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-4 z-[70] flex h-[560px] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-line bg-navy-800/95 shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:right-5"
          >
            <header className="flex items-center gap-3 border-b border-line/70 bg-navy-900/80 px-4 py-3.5">
              <div className="relative">
                <LogoMark size={38} />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-navy-900 bg-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="font-display text-sm font-semibold text-white">Broadways AI Assistant</p>
                <p className="text-[11px] text-ice/70">Digital business consultant · replies instantly</p>
              </div>
              <button data-testid="chatbot-minimize" onClick={() => setOpen(false)} aria-label="Minimize chat" className="grid h-8 w-8 place-items-center rounded-lg text-ice hover:bg-navy-700 hover:text-white">
                <Minus size={16} />
              </button>
              <button data-testid="chatbot-close" onClick={reset} aria-label="Close chat" className="grid h-8 w-8 place-items-center rounded-lg text-ice hover:bg-navy-700 hover:text-white">
                <X size={16} />
              </button>
            </header>

            <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" data-testid="chatbot-messages">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${m.from === "user" ? "rounded-br-md bg-brand-blue text-white" : "rounded-bl-md border border-line bg-navy-700/80 text-ice"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {busy && (
                <div className="flex justify-start">
                  <div className="flex gap-1.5 rounded-2xl rounded-bl-md border border-line bg-navy-700/80 px-4 py-3">
                    {[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-electric" style={{ animationDelay: `${d * 0.25}s` }} />)}
                  </div>
                </div>
              )}
              {quicks.length > 0 && !busy && (
                <div className="flex flex-wrap gap-2 pt-1" data-testid="chatbot-quick-replies">
                  {quicks.map((q) => {
                    const item = typeof q === "string" ? { label: q } : q;
                    return item.to ? (
                      <Link key={item.label} to={item.to} data-testid="chatbot-quick-link" onClick={() => setOpen(false)} className="rounded-full border border-electric/40 bg-navy-700 px-3.5 py-2 text-xs font-semibold text-electric transition-colors hover:bg-navy-600">
                        {item.label}
                      </Link>
                    ) : (
                      <button key={item.label} data-testid="chatbot-quick-reply" onClick={() => userPick(item.label, step === "biz" ? handleBiz : step === "challenge" ? handleChallenge : handleConsult)} className="rounded-full border border-line bg-navy-700 px-3.5 py-2 text-xs font-medium text-ice transition-all hover:border-electric/50 hover:text-white">
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}
              {error && <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300" data-testid="chatbot-error">{error}</p>}
            </div>

            <form onSubmit={handleText} className="border-t border-line/70 bg-navy-900/80 p-3">
              <div className="flex items-center gap-2">
                <input
                  data-testid="chatbot-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={inputEnabled ? "Type your answer…" : "Pick an option above to continue"}
                  disabled={!inputEnabled || busy}
                  className="flex-1 rounded-xl border border-line bg-navy-800 px-4 py-2.5 text-sm text-white placeholder:text-ice/40 focus:border-electric/60 focus:outline-none disabled:opacity-50"
                  aria-label="Chat message"
                />
                <button type="submit" data-testid="chatbot-send" disabled={!inputEnabled || busy} aria-label="Send message" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-violet text-white transition-transform hover:scale-105 disabled:opacity-40">
                  <SendHorizonal size={17} />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-ice/40">Guided assistant with quick replies · your details are saved securely for a callback</p>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      <button
        data-testid="chatbot-launcher"
        onClick={() => (open ? setOpen(false) : start())}
        aria-label="Open Broadways AI Assistant chat"
        className="group fixed bottom-5 right-4 z-[70] flex items-center gap-2.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-violet py-3.5 pl-4 pr-5 text-white shadow-[0_10px_36px_rgba(37,99,235,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(139,92,246,0.5)] sm:right-5"
      >
        <LogoMark size={24} />
        <span className="hidden text-sm font-bold sm:inline">Chat with Digital Broadways AI</span>
        {!open && !seen && (
          <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-electric text-[10px] font-bold text-navy-900">
            <Sparkles size={11} />
          </span>
        )}
      </button>
    </>
  );
}
