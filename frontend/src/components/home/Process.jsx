import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

const STEPS = [
  { num: "01", title: "Discover", desc: "Understand your business and its problems — goals, workflows, bottlenecks and the customers you are missing." },
  { num: "02", title: "Strategize", desc: "Identify the most appropriate technology solution. Sometimes it is a website; sometimes automation; sometimes both." },
  { num: "03", title: "Build", desc: "Design, develop, integrate and test — with your review at every milestone, not just at the end." },
  { num: "04", title: "Launch & Improve", desc: "Deploy, support and optimize. We track what works and keep improving after go-live." },
];

export default function Process() {
  return (
    <section className="section relative bg-navy-950/50" data-testid="home-process">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">How we work</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl">
            A Process Built Around <span className="text-gradient">Your Business Problem</span>
          </h2>
        </Reveal>

        <Stagger className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6" gap={0.12}>
          <div className="absolute left-0 right-0 top-7 hidden border-t border-dashed border-line lg:block" aria-hidden="true" />
          {STEPS.map((s) => (
            <StaggerItem key={s.num} className="relative">
              <div className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl border border-line bg-navy-800 font-display text-lg font-bold text-electric shadow-[0_0_0_6px_rgba(8,13,27,1)]">
                {s.num}
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ice">{s.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
