import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Seo, breadcrumbLd, SITE } from "@/lib/seo";

export default function PageHero({ eyebrow, title, description, crumbs = [], cta = null }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div className="orb -top-32 left-1/4 h-72 w-72 bg-brand-blue/20" />
      <div className="orb top-10 right-0 h-80 w-80 bg-brand-violet/15" />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" data-testid="breadcrumb-nav">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ice/70">
            {crumbs.map((c, i) => (
              <li key={`${c.name}-${i}`} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={12} className="text-ice/40" />}
                {c.path && i < crumbs.length - 1 ? (
                  <Link to={c.path} data-testid={`breadcrumb-${c.name.toLowerCase().replace(/\s+/g, "-")}`} className="transition-colors hover:text-electric">{c.name}</Link>
                ) : (
                  <span className="text-electric">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Reveal>
          {eyebrow && <span className="eyebrow mt-6">{eyebrow}</span>}
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-ice sm:text-lg">{description}</p>}
          {cta && <div className="mt-8">{cta}</div>}
        </Reveal>
      </div>
    </section>
  );
}

export const PageSeo = ({ title, description, path, crumbs, jsonLd = [] }) => (
  <Seo
    title={title}
    description={description}
    path={path}
    jsonLd={[breadcrumbLd([{ name: "Home", path: "/" }, ...crumbs.map((c) => ({ name: c.name, path: c.path || path }))]), ...jsonLd]}
  />
);
