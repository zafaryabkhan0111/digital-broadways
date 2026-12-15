import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import PageHero, { PageSeo } from "@/components/PageHero";
import FinalCta from "@/components/home/FinalCta";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { useBlog } from "@/lib/api";

const fmt = (iso) => { try { return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); } catch { return ""; } };

export default function Blog() {
  const { data: posts } = useBlog();
  const [featured, ...rest] = posts || [];

  return (
    <>
      <PageSeo
        title="Blog — Websites, AI Automation & Business Systems | Digital Broadways"
        description="Practical guides for business owners: choosing websites, AI automation, CRM systems, chatbots, follow-up automation and why business websites fail to generate leads."
        path="/blog"
        crumbs={[{ name: "Blog", path: "/blog" }]}
      />
      <PageHero
        eyebrow="Blog"
        title="Practical Reading for Business Owners"
        description="No fluff — straight answers on websites, automation, CRM systems and getting real value from technology."
        crumbs={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]}
      />

      <section className="section pt-0" data-testid="blog-list">
        <div className="container-x">
          {featured && (
            <Reveal>
              <Link to={`/blog/${featured.slug}`} data-testid="blog-featured" className="card-line group mb-10 grid overflow-hidden transition-all duration-300 hover:border-electric/40 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="relative h-64 overflow-hidden lg:h-auto">
                  <img src={featured.featured_image} alt={featured.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy-900/40 lg:bg-gradient-to-r lg:from-transparent lg:to-navy-800" />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <span className="chip w-fit border-electric/40 text-electric">Latest article</span>
                  <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">{featured.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-ice">{featured.meta_description || ""}</p>
                  <p className="mt-5 flex flex-wrap items-center gap-4 text-xs text-ice/70">
                    <span className="flex items-center gap-1.5"><CalendarDays size={13} /> {fmt(featured.published_at)}</span>
                    <span className="flex items-center gap-1.5"><Clock3 size={13} /> {featured.read_time}</span>
                    <span className="flex items-center gap-1.5">By {featured.author}</span>
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-electric">Read article <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          )}

          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.07}>
            {(rest || []).map((p) => (
              <StaggerItem key={p.slug} className="h-full">
                <Link to={`/blog/${p.slug}`} data-testid={`blog-card-${p.slug}`} className="card-line group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-electric/40">
                  <div className="relative h-44 overflow-hidden">
                    <img src={p.featured_image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/10 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap gap-1.5">
                      {(p.tags || []).map((t) => <span key={t} className="chip !text-[10px]">{t}</span>)}
                    </div>
                    <h2 className="mt-3 font-display text-base font-semibold leading-snug text-white">{p.title}</h2>
                    <p className="mt-4 flex items-center gap-3 text-[11px] text-ice/60">
                      <span className="flex items-center gap-1"><CalendarDays size={12} /> {fmt(p.published_at)}</span>
                      <span className="flex items-center gap-1"><Clock3 size={12} /> {p.read_time}</span>
                    </p>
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
