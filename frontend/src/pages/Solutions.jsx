import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero, { PageSeo } from "@/components/PageHero";
import FinalCta from "@/components/home/FinalCta";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { useServices } from "@/lib/api";
import { OFFER_LIST } from "@/lib/offers";

export default function Solutions() {
  const { data: services } = useServices();

  return (
    <>
      <PageSeo
        title="Business Solutions — Get Customers, Automate Work, Build Systems | Digital Broadways"
        description="Three complete digital solutions: Get More Customers (websites & landing pages), Save Time With Automation (AI, CRM, chatbots, WhatsApp) and Build Your Business System (custom software & dashboards)."
        path="/solutions"
        crumbs={[{ name: "Solutions", path: "/solutions" }]}
      />
      <PageHero
        eyebrow="Solutions"
        title="Three Offers. Every Solution Your Business Needs."
        description="We don't sell dozens of unrelated services. Every project we take on falls under one of three clear offers — pick the problem you want solved."
        crumbs={[{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }]}
      />

      <section className="section pt-0">
        <div className="container-x space-y-8">
          {OFFER_LIST.map((o, i) => {
            const list = (services || []).filter((s) => s.offer === o.key);
            return (
              <Reveal key={o.key} delay={i * 0.05}>
                <article id={o.slug} data-testid={`solution-section-${o.key}`} className="relative scroll-mt-28 overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-navy-700/80 via-navy-800 to-navy-900 p-7 sm:p-10">
                  <span className="pointer-events-none absolute -right-6 -top-10 font-display text-[10rem] font-bold leading-none text-white/[0.04]">{o.num}</span>
                  <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                      <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-electric">{o.name}</p>
                      <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">{o.tagline}</h2>
                      <p className="mt-6 text-[15px] leading-relaxed text-ice"><strong className="text-white">The problem: </strong>{o.problem}</p>
                      <p className="mt-4 text-[15px] leading-relaxed text-ice"><strong className="text-white">Our solution: </strong>{o.solution}</p>
                      <ul className="mt-6 space-y-2.5">
                        {o.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm text-ice">
                            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />{b}
                          </li>
                        ))}
                      </ul>
                      <Link to={`/contact?offer=${o.slug}`} data-testid={`solution-cta-${o.key}`} className="btn-primary mt-8">
                        {o.cta} <ArrowRight size={16} />
                      </Link>
                    </div>
                    <div className="card-line self-start p-6">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ice/50">Services in this offer</p>
                      <ul className="mt-4 space-y-1">
                        {list.map((s) => (
                          <li key={s.slug}>
                            <Link to={`/services/${s.slug}`} data-testid={`solution-service-${s.slug}`} className="flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-ice transition-colors hover:bg-navy-700 hover:text-white">
                              {s.name}
                              <ArrowRight size={14} className="text-ice/40" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x">
          <Stagger>
            <Reveal>
              <div className="rounded-3xl border border-electric/25 bg-navy-800/60 p-8 text-center sm:p-12">
                <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">Not sure which offer fits your situation?</h2>
                <p className="mx-auto mt-3 max-w-lg text-ice">Answer four quick questions and we'll recommend the right digital solution for your business.</p>
                <Link to="/find-solution" data-testid="solutions-finder-cta" className="btn-primary mt-7">Find the Right Solution <ArrowRight size={16} /></Link>
              </div>
            </Reveal>
          </Stagger>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
