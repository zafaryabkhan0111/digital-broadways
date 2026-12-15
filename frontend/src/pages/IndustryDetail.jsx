import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero, { PageSeo } from "@/components/PageHero";
import NotFound from "@/pages/NotFound";
import { Reveal } from "@/components/Reveal";
import { useIndustry, useServices } from "@/lib/api";
import { industryImage } from "@/lib/images";

export default function IndustryDetail() {
  const { slug } = useParams();
  const { data: ind, isLoading } = useIndustry(slug);
  const { data: services } = useServices();

  if (isLoading) return <div className="grid min-h-screen place-items-center bg-navy-900"><span className="animate-pulse-soft text-sm text-ice">Loading…</span></div>;
  if (!ind) return <NotFound />;

  return (
    <>
      <PageSeo
        title={`${ind.name} — Digital Solutions & Automation | Digital Broadways`}
        description={`${ind.name}: ${ind.tagline} Digital Broadways builds websites, automation and custom systems for your industry. Free first consultation.`}
        path={`/industries/${ind.slug}`}
        crumbs={[{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: ind.name, path: `/industries/${ind.slug}` }]}
      />
      <section className="relative overflow-hidden pb-14 pt-36 sm:pt-44">
        <div className="orb -top-24 right-[15%] h-80 w-80 bg-brand-blue/20" />
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Reveal>
              <nav aria-label="Breadcrumb" className="text-xs text-ice/70" data-testid="industry-breadcrumb">
                <Link to="/" className="hover:text-electric">Home</Link> <span className="mx-1.5">/</span> <Link to="/industries" className="hover:text-electric">Industries</Link> <span className="mx-1.5">/</span> <span className="text-electric">{ind.name}</span>
              </nav>
              <span className="eyebrow mt-6">Industry solutions</span>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">{ind.name}</h1>
              <p className="mt-4 max-w-xl text-lg text-ice">{ind.description}</p>
              <Link to={`/contact?industry=${encodeURIComponent(ind.name)}`} data-testid="industry-detail-cta" className="btn-primary mt-8">
                Discuss a {ind.name.split(" ")[0]} Project <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-3xl border border-line">
              <img src={ind.image || industryImage(ind.slug)} alt={`${ind.name} — digital solutions by Digital Broadways`} className="aspect-[4/3] w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section pt-4" data-testid="industry-solutions">
        <div className="container-x">
          <Reveal><h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">What we build for {ind.name.toLowerCase()}</h2></Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {(ind.solutions || []).map((sol, i) => (
              <Reveal key={sol.t} delay={i * 0.07}>
                <div className="card-line h-full p-6" data-testid={`industry-solution-${i + 1}`}>
                  <span className="font-mono text-sm text-electric/70">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white">{sol.t}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ice">{sol.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="card-line h-full p-7">
                <h3 className="font-display text-lg font-semibold text-white">Benefits for your business</h3>
                <ul className="mt-4 space-y-3">
                  {(ind.benefits || []).map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-ice">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />{b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card-line h-full p-7">
                <h3 className="font-display text-lg font-semibold text-white">Recommended services</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(services || []).slice(0, 8).map((s) => (
                    <Link key={s.slug} to={`/services/${s.slug}`} data-testid={`industry-service-link-${s.slug}`} className="chip transition-colors hover:border-electric/50 hover:text-white">{s.name}</Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
