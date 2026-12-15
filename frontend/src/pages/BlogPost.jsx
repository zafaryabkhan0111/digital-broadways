import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import PageHero, { PageSeo } from "@/components/PageHero";
import NotFound from "@/pages/NotFound";
import { Reveal } from "@/components/Reveal";
import { usePost, useBlog } from "@/lib/api";
import { articleLd } from "@/lib/seo";

const fmt = (iso) => { try { return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }); } catch { return ""; } };

const inline = (text) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  );

const Markdown = ({ content }) =>
  (content || "").split(/\n\s*\n/).flatMap((block, i) => {
    const t = block.trim();
    if (!t) return [];
    if (!t.startsWith("## ")) return [<p key={i}>{inline(t)}</p>];
    const [heading, ...rest] = t.split("\n");
    const body = rest.join(" ").trim();
    return [<h2 key={`${i}h`}>{heading.slice(3)}</h2>, body && <p key={`${i}p`}>{inline(body)}</p>].filter(Boolean);
  });

export default function BlogPost() {
  const { slug } = useParams();
  const { data: p, isLoading } = usePost(slug);
  const { data: all } = useBlog();

  if (isLoading) return <div className="grid min-h-screen place-items-center bg-navy-900"><span className="animate-pulse-soft text-sm text-ice">Loading…</span></div>;
  if (!p) return <NotFound />;
  const others = (all || []).filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <PageSeo
        title={p.seo_title || `${p.title} | Digital Broadways`}
        description={p.meta_description || ""}
        path={`/blog/${p.slug}`}
        crumbs={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]}
        jsonLd={[articleLd(p)]}
        image={p.featured_image}
      />

      <article data-testid="blog-article">
        <section className="relative overflow-hidden pb-10 pt-36 sm:pt-44">
          <div className="orb -top-24 left-[20%] h-72 w-72 bg-brand-violet/15" />
          <div className="container-x relative max-w-3xl">
            <Reveal>
              <nav aria-label="Breadcrumb" className="text-xs text-ice/70" data-testid="article-breadcrumb">
                <Link to="/" className="hover:text-electric">Home</Link> <span className="mx-1.5">/</span> <Link to="/blog" className="hover:text-electric">Blog</Link> <span className="mx-1.5">/</span> <span className="text-electric">{p.title}</span>
              </nav>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {(p.tags || []).map((t) => <span key={t} className="chip !text-[10px]">{t}</span>)}
              </div>
              <h1 className="mt-5 font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">{p.title}</h1>
              <p className="mt-5 flex flex-wrap items-center gap-4 text-sm text-ice/70">
                <span>By <strong className="font-semibold text-ice">{p.author}</strong></span>
                <span className="flex items-center gap-1.5"><CalendarDays size={14} /> {fmt(p.published_at)}</span>
                <span className="flex items-center gap-1.5"><Clock3 size={14} /> {p.read_time}</span>
              </p>
            </Reveal>
          </div>
        </section>

        <div className="container-x max-w-3xl">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-line">
              <img src={p.featured_image} alt={p.title} className="aspect-[16/8] w-full object-cover" />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="prose-dbx mt-10" data-testid="article-content">
              <Markdown content={p.content} />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-12 rounded-3xl border border-electric/25 bg-gradient-to-b from-navy-700 to-navy-800 p-8 text-center" data-testid="article-cta">
              <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">Want this working in your business?</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ice">Book a free consultation — we'll map the problem and suggest the most practical solution.</p>
              <Link to="/contact" data-testid="article-cta-button" className="btn-primary mt-6">Book a Free Consultation <ArrowRight size={16} /></Link>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <Link to="/blog" data-testid="article-back" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-ice hover:text-electric">
              <ArrowLeft size={15} /> Back to all articles
            </Link>
          </Reveal>

          {others.length > 0 && (
            <section className="mt-16 pb-24" data-testid="article-related">
              <h2 className="font-display text-xl font-semibold text-white">Keep reading</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {others.map((o) => (
                  <Link key={o.slug} to={`/blog/${o.slug}`} data-testid={`article-related-${o.slug}`} className="card-line group p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/40">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-electric/80">{(o.tags || [])[0]}</p>
                    <p className="mt-2 text-sm font-semibold leading-snug text-white group-hover:text-electric">{o.title}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
