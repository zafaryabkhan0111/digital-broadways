import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { useIndustries } from "@/lib/api";

export default function IndustryGrid() {
  const { data: industries } = useIndustries();

  return (
    <section className="section" data-testid="home-industries">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">Industry solutions</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Built for Your Industry, <span className="text-gradient">Not Just Your Website</span>
          </h2>
          <p className="mt-4 text-ice sm:text-lg">Different industries lose time and leads in different ways. These solution sets are designed around how your industry actually works.</p>
        </Reveal>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.07}>
          {(industries || []).map((ind) => (
            <StaggerItem key={ind.slug} className="h-full">
              <Link to={`/industries/${ind.slug}`} data-testid={`industry-card-${ind.slug}`} className="card-line group block h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-electric/40 hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)]">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={ind.image}
                    alt={`${ind.name} digital solutions by Digital Broadways`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-white">{ind.name}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ice">{ind.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-electric">
                    Explore solutions
                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
