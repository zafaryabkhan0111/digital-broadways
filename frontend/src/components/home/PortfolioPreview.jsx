import { Link } from "react-router-dom";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { usePortfolio } from "@/lib/api";

export default function PortfolioPreview() {
  const { data: projects } = usePortfolio();

  return (
    <section className="section relative bg-navy-950/50" data-testid="home-projects">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="eyebrow">Projects & portfolio</span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl">
              Demonstration Work, <span className="text-gradient">Clearly Labelled</span>
            </h2>
            <p className="mt-4 text-ice sm:text-lg">
              <span className="mr-2 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-bold text-amber-300 align-middle">
                <FlaskConical size={12} /> Demo projects
              </span>
              The builds below are demonstration projects that show how we approach real business problems. We never invent clients or results.
            </p>
          </div>
          <Link to="/projects" data-testid="projects-view-all" className="btn-ghost !px-5 !py-2.5 text-xs">
            View all projects <ArrowUpRight size={15} />
          </Link>
        </Reveal>

        <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3" gap={0.08}>
          {(projects || []).slice(0, 3).map((p) => (
            <StaggerItem key={p.slug} className="h-full">
              <Link to="/projects" data-testid={`project-card-${p.slug}`} className="card-line group block h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-electric/40">
                <div className="relative h-48 overflow-hidden">
                  <img src={p.image} alt={`${p.title} — demo project by Digital Broadways`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/20 to-transparent" />
                  <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-navy-900/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    <FlaskConical size={11} /> Demo project
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-electric">{p.category}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-ice">{p.description}</p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
