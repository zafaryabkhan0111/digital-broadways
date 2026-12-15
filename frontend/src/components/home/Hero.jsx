import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Compass, Globe, Users, Bot, Zap, BarChart3, Activity, ShieldCheck } from "lucide-react";
import { EASE } from "@/components/Reveal";
import { useSettings } from "@/lib/api";

const DEFAULT_HEADLINE = ["Your Business Has Problems.", "We Build the Technology", "to Solve Them."];

const NODES = [
  { icon: Globe, label: "Website", cls: "left-[2%] top-[6%]", delay: "0s" },
  { icon: Users, label: "CRM", cls: "right-[2%] top-[14%]", delay: "0.8s" },
  { icon: Bot, label: "AI Chatbot", cls: "left-[4%] bottom-[10%]", delay: "1.6s" },
  { icon: Zap, label: "Automation", cls: "right-[6%] bottom-[2%]", delay: "0.4s" },
  { icon: BarChart3, label: "Analytics", cls: "right-[16%] top-[46%]", delay: "1.2s" },
];

function Ecosystem() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 60, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 60, damping: 15 });

  return (
    <div
      className="relative [perspective:1400px]"
      data-testid="hero-ecosystem-visual"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative mx-auto aspect-[4/3.6] w-full max-w-[560px]">
        <svg viewBox="0 0 400 360" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {[[200, 180, 60, 60], [200, 180, 340, 90], [200, 180, 60, 300], [200, 180, 330, 330], [200, 180, 300, 190]].map(([x1, y1, x2, y2], i) => (
            <path key={i} d={`M${x1},${y1} Q${(x1 + x2) / 2 + (i % 2 ? 40 : -40)},${(y1 + y2) / 2} ${x2},${y2}`} fill="none" stroke="url(#line-g)" strokeWidth="1.4" strokeDasharray="5 7" className="animate-dash" opacity="0.55" />
          ))}
          <defs>
            <linearGradient id="line-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#38BDF8" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>

        {NODES.map(({ icon: Icon, label, cls, delay }) => (
          <div key={label} className={`absolute ${cls} animate-float`} style={{ animationDelay: delay, transform: "translateZ(40px)" }}>
            <div className="glass flex items-center gap-2 rounded-2xl px-3.5 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
              <Icon size={16} className="text-electric" />
              <span className="text-xs font-bold text-white">{label}</span>
            </div>
          </div>
        ))}

        <div className="glass absolute left-1/2 top-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-3xl p-5 shadow-[0_30px_80px_rgba(0,0,0,0.55)]" style={{ transform: "translate(-50%,-50%) translateZ(70px)" }}>
          <div className="flex items-center justify-between">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-electric">Business OS</p>
            <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
              <Activity size={11} /> Live
            </span>
          </div>
          <p className="mt-2 text-lg font-bold leading-tight text-white">One connected system for your entire business</p>
          <div className="mt-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-ice/60">New enquiries</p>
              <p className="font-display text-2xl font-semibold text-white">128</p>
            </div>
            <svg viewBox="0 0 120 36" className="h-9 w-28" aria-hidden="true">
              <path d="M2,30 L18,26 L34,28 L50,18 L66,21 L82,10 L98,13 L118,4" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="chip !text-[10px]">Auto follow-up on</span>
            <span className="chip !text-[10px]">WhatsApp connected</span>
          </div>
        </div>

        <span className="chip absolute left-1/2 top-[2%] -translate-x-1/2 !text-[10px] italic" style={{ transform: "translateX(-50%) translateZ(30px)" }}>Illustrative preview</span>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const { data: s } = useSettings();
  const headline = s?.home?.hero_headline?.length ? s.home.hero_headline : DEFAULT_HEADLINE;
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40 lg:min-h-screen lg:pt-0" data-testid="home-hero">
      <div className="absolute inset-0">
        <div className="orb left-[-10%] top-[10%] h-[480px] w-[480px] bg-brand-blue/25" />
        <div className="orb right-[-8%] top-[30%] h-[420px] w-[420px] bg-brand-violet/20" />
        <div className="orb bottom-[-20%] left-[30%] h-[380px] w-[380px] bg-brand-electric/10" />
        <div className="absolute inset-0 opacity-[0.13]" style={{ backgroundImage: "linear-gradient(rgba(56,189,248,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.14) 1px, transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(ellipse 90% 70% at 50% 30%, black, transparent)" }} />
      </div>

      <div className="container-x relative grid items-center gap-14 lg:min-h-screen lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
        <div className="max-w-2xl">
          <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="eyebrow">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-electric" />
            {s?.home?.hero_label || "AI-POWERED DIGITAL SOLUTIONS FOR MODERN BUSINESSES"}
          </motion.span>

          <h1 className="mt-7 font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]" data-testid="hero-headline">
            {headline.map((line, i) => (
              <span className="mask-line" key={i}>
                <motion.span initial={{ y: "112%" }} animate={{ y: 0 }} transition={{ duration: 1.05, delay: 0.2 + i * 0.15, ease: EASE }}>
                  {i === 1 ? <span className="text-gradient">{line}</span> : line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7, ease: EASE }} className="mt-6 max-w-xl text-base leading-relaxed text-ice sm:text-lg" data-testid="hero-subline">
            {s?.home?.hero_subline || "From websites that generate enquiries to AI-powered systems that automate daily operations, Digital Broadways helps businesses work smarter, serve customers better, and grow faster."}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.85, ease: EASE }} className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/contact" data-testid="hero-cta-discuss" className="btn-primary">
              Discuss Your Business Problem
              <ArrowRight size={17} />
            </Link>
            <Link to="/solutions" data-testid="hero-cta-explore" className="btn-ghost">
              <Compass size={17} />
              Explore Our Solutions
            </Link>
          </motion.div>

          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.05 }} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold tracking-wide text-ice/80" data-testid="hero-trust-line">
            {["Web Development", "AI Automation", "Custom Software", "Business Solutions"].map((t, i) => (
              <li key={t} className="flex items-center gap-2">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-electric/60" />}
                {t}
              </li>
            ))}
            <li className="flex items-center gap-1.5 text-emerald-300/90">
              <ShieldCheck size={13} /> Free first consultation
            </li>
          </motion.ul>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.5, ease: EASE }}>
          <Ecosystem />
        </motion.div>
      </div>
    </section>
  );
}
