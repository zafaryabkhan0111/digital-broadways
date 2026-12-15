import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { OFFER_LIST } from "@/lib/offers";

export default function Offers() {
  return (
    <section className="section relative" id="offers" data-testid="home-offers">
      <div className="orb left-[-6%] top-[20%] h-96 w-96 bg-brand-violet/10" />
      <div className="container-x relative">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">Three ways we solve it</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Pick the Problem. <span className="text-gradient">We Bring the System.</span>
          </h2>
          <p className="mt-4 text-ice sm:text-lg">Everything we build falls under three clear offers. Find the one that matches your situation.</p>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 lg:grid-cols-3" gap={0.12}>
          {OFFER_LIST.map((o) => (
            <StaggerItem key={o.key} className="h-full">
              <article className={`relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-gradient-to-b ${o.tint} to-navy-800 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/40 hover:shadow-[0_24px_70px_rgba(37,99,235,0.18)]`} data-testid={`offer-card-${o.key}`}>
                <span className="pointer-events-none absolute -right-4 -top-8 font-display text-[7rem] font-bold leading-none text-white/[0.05]">{o.num}</span>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-electric">{o.name}</p>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-white">{o.tagline}</h3>

                <p className="mt-5 text-[13px] leading-relaxed text-ice">
                  <strong className="font-bold text-white">The problem: </strong>{o.problem}
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-ice">
                  <strong className="font-bold text-white">Our solution: </strong>{o.solution}
                </p>

                <div className="mt-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ice/50">Services included</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {o.services.slice(0, 6).map((sv) => <span key={sv} className="chip !text-[10.5px]">{sv}</span>)}
                  </div>
                </div>

                <ul className="mt-6 space-y-2">
                  {o.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[13px] text-ice">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <Link to={`/contact?offer=${o.slug}`} data-testid={`offer-cta-${o.key}`} className="btn-primary w-full !px-5">
                    {o.cta}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
