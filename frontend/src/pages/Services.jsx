import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHero, { PageSeo } from "@/components/PageHero";
import FinalCta from "@/components/home/FinalCta";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { useServices } from "@/lib/api";
import { OFFERS, OFFER_ORDER } from "@/lib/offers";

export default function Services() {
  const { data: services } = useServices();

  return (
    <>
      <PageSeo
        title="Website Development, AI Automation & Custom Software Services | Digital Broadways"
        description="Website development, landing page design, AI automation, CRM development, chatbots, WhatsApp integration and custom software — organized under three clear offers. Based in Lucknow, serving all of India."
        path="/services"
        crumbs={[{ name: "Services", path: "/services" }]}
      />
      <PageHero
        eyebrow="Services"
        title="Digital Services That Solve Business Problems"
        description="Fourteen focused services across three offers: getting you more customers, removing repetitive work through automation, and building custom systems around your operations."
        crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]}
        cta={<Link to="/find-solution" data-testid="services-finder-cta" className="btn-ghost">Not sure what you need? Find your solution</Link>}
      />

      <section className="section pt-0" data-testid="services-list">
        <div className="container-x space-y-16">
          {OFFER_ORDER.map((key, gi) => {
            const offer = OFFERS[key];
            const list = (services || []).filter((s) => s.offer === key);
            if (!list.length) return null;
            return (
              <div key={key}>
                <Reveal>
                  <div className="flex flex-wrap items-baseline gap-x-4">
                    <span className="font-mono text-sm text-electric/70">0{gi + 1}</span>
                    <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">{offer.name}</h2>
                    <p className="text-sm text-ice/70">{offer.tagline}</p>
                  </div>
                </Reveal>
                <Stagger className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" gap={0.06}>
                  {list.map((s) => (
                    <StaggerItem key={s.slug} className="h-full">
                      <Link to={`/services/${s.slug}`} data-testid={`services-page-card-${s.slug}`} className="card-line group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric/40 hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)]">
                        <h3 className="font-display text-lg font-semibold text-white">{s.name}</h3>
                        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ice">{s.tagline}</p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-electric">
                          View service <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </Link>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            );
          })}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
