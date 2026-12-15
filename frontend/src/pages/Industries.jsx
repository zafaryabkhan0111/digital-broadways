import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHero, { PageSeo } from "@/components/PageHero";
import FinalCta from "@/components/home/FinalCta";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { useIndustries } from "@/lib/api";
import { industryImage } from "@/lib/images";

export default function Industries() {
  const { data: industries } = useIndustries();

  return (
    <>
      <PageSeo
        title="Industry Solutions — Healthcare, Real Estate, Education, Retail & More | Digital Broadways"
        description="Industry-specific digital solutions: clinic websites and appointment workflows, real estate CRMs, coaching admission systems, restaurant websites, e-commerce and professional service automation."
        path="/industries"
        crumbs={[{ name: "Industries", path: "/industries" }]}
      />
      <PageHero
        eyebrow="Industries"
        title="Solutions Designed Around How Your Industry Works"
        description="Every industry loses time and leads differently. These solution sets target the specific problems clinics, agents, institutes, restaurants, retailers and service firms face."
        crumbs={[{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }]}
      />

      <section className="section pt-0" data-testid="industries-grid">
        <div className="container-x">
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" gap={0.07}>
            {(industries || []).map((ind) => (
              <StaggerItem key={ind.slug} className="h-full">
                <Link to={`/industries/${ind.slug}`} data-testid={`industries-page-card-${ind.slug}`} className="card-line group block h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-electric/40">
                  <div className="relative h-48 overflow-hidden">
                    <img src={ind.image || industryImage(ind.slug)} alt={`${ind.name} digital solutions by Digital Broadways`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-lg font-semibold text-white">{ind.name}</h2>
                    <p className="mt-2 text-[13px] leading-relaxed text-ice">{ind.tagline}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-electric">
                      View industry solutions <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
