import PageHero, { PageSeo } from "@/components/PageHero";
import FinalCta from "@/components/home/FinalCta";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { usePortfolio } from "@/lib/api";
import { FlaskConical } from "lucide-react";

export default function Projects() {
  const { data: projects } = usePortfolio();

  return (
    <>
      <PageSeo
        title="Projects & Demo Portfolio | Digital Broadways"
        description="Demonstration projects from Digital Broadways: clinic appointment website, real estate lead CRM, coaching admission landing page, business automation workflow and analytics dashboard. All clearly labelled demo work."
        path="/projects"
        crumbs={[{ name: "Projects", path: "/projects" }]}
      />
      <PageHero
        eyebrow="Projects"
        title="How We Approach Business Problems — Shown Through Demo Builds"
        description="These are demonstration projects that show our approach to real business scenarios. They are clearly labelled as demo work — we never invent clients or fake results."
        crumbs={[{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }]}
      />

      <section className="section pt-0" data-testid="projects-grid">
        <div className="container-x">
          <Stagger className="grid gap-6 md:grid-cols-2" gap={0.08}>
            {(projects || []).map((p) => (
              <StaggerItem key={p.slug} className="h-full">
                <article className="card-line group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-electric/40" data-testid={`projects-page-card-${p.slug}`}>
                  <div className="relative h-60 overflow-hidden">
                    <img src={p.image} alt={`${p.title} — demonstration project by Digital Broadways`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/20 to-transparent" />
                    <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-navy-900/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      <FlaskConical size={11} /> Demo project
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-electric">{p.category}</p>
                    <h2 className="mt-2 font-display text-xl font-semibold text-white">{p.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-ice">{p.description}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {(p.features || []).map((f) => <span key={f} className="chip !text-[10.5px]">{f}</span>)}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal>
            <p className="mt-10 rounded-2xl border border-line bg-navy-800/60 p-5 text-center text-sm text-ice" data-testid="projects-disclaimer">
              Looking for something similar? These demo builds can be adapted to your business — <a href="/contact" className="font-bold text-electric hover:underline">start with a free consultation</a>.
            </p>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
