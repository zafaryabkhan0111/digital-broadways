import { useEffect } from "react";

export const SITE = typeof window !== "undefined" ? window.location.origin : "https://digitalbroadways.com";

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export const Seo = ({ title, description, path = "/", jsonLd = [], image, noindex }) => {
  const ldKey = JSON.stringify(jsonLd);
  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", `${SITE}${path}`);
    upsertMeta("property", "og:type", "website");
    if (image) upsertMeta("property", "og:image", image);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = `${SITE}${path}`;

    document.querySelectorAll("script[data-dynamic-seo]").forEach((s) => s.remove());
    JSON.parse(ldKey).filter(Boolean).forEach((obj) => {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.setAttribute("data-dynamic-seo", "1");
      s.text = JSON.stringify(obj);
      document.head.appendChild(s);
    });
  }, [title, description, path, ldKey, image, noindex]);
  return null;
};

export const breadcrumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const faqLd = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const serviceLd = (s) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  description: s.description || s.tagline,
  serviceType: s.name,
  provider: { "@type": "ProfessionalService", name: "Digital Broadways" },
  areaServed: "India",
});

export const articleLd = (p) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: p.title,
  description: p.meta_description,
  image: p.featured_image,
  author: { "@type": "Organization", name: p.author || "Digital Broadways" },
  publisher: { "@type": "Organization", name: "Digital Broadways" },
  datePublished: p.published_at,
  mainEntityOfPage: `${SITE}/blog/${p.slug}`,
});
