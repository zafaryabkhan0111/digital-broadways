import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import PageHero, { PageSeo } from "@/components/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { OFFER_LIST } from "@/lib/offers";

const MISSION = [
  "Generate more qualified enquiries.",
  "Reduce repetitive manual work.",
  "Improve customer experiences.",
  "Organize business operations.",
  "Automate repetitive workflows.",
  "Build a professional online presence.",
  "Improve operational efficiency.",
  "Scale using modern technology.",
];

const AUDIENCE = ["Small & medium businesses", "Local business owners", "Healthcare & clinics", "Real estate agencies", "Coaching & education", "Restaurants", "Retail & e-commerce", "Consultants & professionals", "Startups & entrepreneurs"];

export default function About() {
  return (
    <>
      <PageSeo
        title="About Digital Broadways — AI-Powered Digital Solutions Agency"
        description="Digital Broadways helps local businesses, startups and growing companies solve real business problems with websites, AI automation, custom software and business systems. Based in Lucknow, Uttar Pradesh."
        path="/about"
        crumbs={[{ name: "About", path: "/about" }]}
      />
      <PageHero
        eyebrow="About us"
        title="We Build Digital Systems That Solve Real Business Problems."
        description="Digital Broadways helps local businesses, entrepreneurs, startups and growing companies solve real business challenges — through professional websites, AI-powered automation, custom software, CRM systems and intelligent business solutions."
        crumbs={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]}
      />

      <section className="section pt-0" data-testid="about-body">
        <div className="container-x grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="card-line h-full p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-white">Our mission</h2>
              <p className="mt-4 leading-relaxed text-ice">
                Technology should do more than look good — it should move numbers that matter: enquiries answered, hours saved, customers served better. We work problem-first: understand what is slowing your business down, then design the simplest system that fixes it.
              </p>
              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {MISSION.map((m) => (
                  <li key={m} className="flex items-start gap-2.5 text-sm text-ice">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-brand-electric to-brand-violet" />{m}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.08}>
              <div className={`relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-navy-700 to-navy-900 p-8`}>
                <Quote size={40} className="text-electric/40" />
                <p className="mt-4 font-display text-xl font-medium leading-relaxed text-white">We don't just build websites. We build digital systems that solve real business problems.</p>
                <p className="mt-4 text-sm text-ice">— Our positioning</p>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="card-line p-8">
                <h3 className="font-display text-lg font-semibold text-white">Who we work with</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {AUDIENCE.map((a) => <span key={a} className="chip">{a}</span>)}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-ice">Based in Lucknow, Uttar Pradesh — working with businesses across India and internationally.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section pt-0" data-testid="about-offers">
        <div className="container-x">
          <Reveal><h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">How we help, in three offers</h2></Reveal>
          <Stagger className="mt-10 grid gap-5 lg:grid-cols-3" gap={0.08}>
            {OFFER_LIST.map((o) => (
              <StaggerItem key={o.key} className="h-full">
                <div className="card-line flex h-full flex-col p-7" data-testid={`about-offer-${o.key}`}>
                  <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-electric">{o.name}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ice">{o.tagline}</p>
                  <Link to={`/solutions#${o.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-electric hover:underline">
                    Learn more <ArrowRight size={13} />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
