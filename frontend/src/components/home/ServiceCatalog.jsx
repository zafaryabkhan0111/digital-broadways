import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useServices } from "@/lib/api";
import { OFFERS, OFFER_ORDER } from "@/lib/offers";

export default function ServiceCatalog() {
  const { data: services } = useServices();

  return (
    <section className="section relative bg-navy-950/50" data-testid="home-service-catalog">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="eyebrow">Service catalogue</span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl">
              Everything We Build, <span className="text-gradient">Organized by Offer</span>
            </h2>
          </div>
          <Link to="/services" data-testid="catalog-view-all" className="btn-ghost !px-5 !py-2.5 text-xs">
            View all services <ArrowUpRight size={15} />
          </Link>
        </Reveal>

        <div className="mt-14 space-y-12">
          {OFFER_ORDER.map((key, gi) => {
            const offer = OFFERS[key];
            const list = (services || []).filter((s) => s.offer === key);
            if (!list.length) return null;
            return (
              <Reveal key={key} delay={gi * 0.06}>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-mono text-sm text-electric/70">0{gi + 1}</span>
                  <h3 className="font-display text-2xl font-semibold text-white">{offer.name}</h3>
                  <p className="text-sm text-ice/70">{offer.tagline}</p>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      data-testid={`catalog-service-${s.slug}`}
                      className="card-line group flex items-center justify-between gap-3 px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/40 hover:bg-navy-700"
                    >
                      <span>
                        <span className="block text-sm font-bold text-white">{s.name}</span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-ice/70">{s.tagline}</span>
                      </span>
                      <ArrowUpRight size={16} className="shrink-0 text-ice/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric" />
                    </Link>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
