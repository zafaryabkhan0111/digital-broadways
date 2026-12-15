import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero, { PageSeo } from "@/components/PageHero";
import NotFound from "@/pages/NotFound";
import { Reveal } from "@/components/Reveal";
import { useService } from "@/lib/api";
import { OFFERS } from "@/lib/offers";
import { serviceLd } from "@/lib/seo";

export default function ServiceDetail() {
  const { slug } = useParams();
  const { data: s, isLoading } = useService(slug);

  if (isLoading) return <div className="grid min-h-screen place-items-center bg-navy-900"><span className="animate-pulse-soft text-sm text-ice">Loading…</span></div>;
  if (!s) return <NotFound />;

  const offer = OFFERS[s.offer] || OFFERS.customers;

  return (
    <>
      <PageSeo
        title={`${s.name} in India | Digital Broadways`}
        description={`${s.name}: ${s.tagline} Digital Broadways builds websites, AI automation and custom business systems. Free first consultation.`}
        path={`/services/${s.slug}`}
        crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]}
        jsonLd={[serviceLd(s)]}
      />
      <PageHero
        eyebrow={`Service · ${offer.name}`}
        title={s.name}
        description={s.tagline}
        crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.name }]}
        cta={<Link to={`/contact?service=${encodeURIComponent(s.name)}`} data-testid="service-detail-cta" className="btn-primary">Discuss This Service <ArrowRight size={16} /></Link>}
      />

      <section className="section pt-0" data-testid="service-detail-body">
        <div className="container-x grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="card-line p-7 sm:p-9">
              <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">What this service includes</h2>
              <p className="mt-4 leading-relaxed text-ice">{s.description}</p>

              <h3 className="mt-9 font-display text-lg font-semibold text-white">Business problems it solves</h3>
              <ul className="mt-4 space-y-3">
                {(s.problems || []).map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-ice">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-violet" />{p}
                  </li>
                ))}
              </ul>

              <h3 className="mt-9 font-display text-lg font-semibold text-white">What you can expect</h3>
              <ul className="mt-4 space-y-3">
                {(s.benefits || []).map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-ice">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />{b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.08}>
              <div className="card-line p-7">
                <h3 className="font-display text-base font-semibold text-white">Typical deliverables</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(s.deliverables || []).map((d) => <span key={d} className="chip">{d}</span>)}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <div className={`rounded-3xl border border-line bg-gradient-to-b ${offer.tint} to-navy-800 p-7`}>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-electric">Part of</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">{offer.name}</h3>
                <p className="mt-2 text-sm text-ice">{offer.tagline}</p>
                <Link to="/solutions" data-testid="service-offer-link" className="btn-ghost mt-5 w-full !py-2.5 text-xs">About this offer</Link>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="card-line p-7">
                <h3 className="font-display text-base font-semibold text-white">Free first consultation</h3>
                <p className="mt-2 text-sm leading-relaxed text-ice">Tell us the business problem — we'll recommend the most practical solution and quote a fixed price before work begins.</p>
                <Link to="/contact" data-testid="service-contact-cta" className="btn-primary mt-5 w-full !py-2.5 text-xs">Book a Free Consultation</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
