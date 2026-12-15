import { Link } from "react-router-dom";
import { ArrowRight, Crosshair, Bot, Code2, Target, Scaling, MessagesSquare, LifeBuoy } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

const POINTS = [
  { icon: Crosshair, title: "Problem-first strategy", desc: "We start with what is broken in your business, not with a technology we want to sell you." },
  { icon: Bot, title: "AI-powered solutions", desc: "Practical AI where it helps — chatbots, automation, intelligent workflows — never gimmicks." },
  { icon: Code2, title: "Custom development", desc: "Software shaped around your operations instead of forcing your operations into generic tools." },
  { icon: Target, title: "Business-focused approach", desc: "Every deliverable is measured by one question: does this help the business get more or waste less?" },
  { icon: Scaling, title: "Scalable technology", desc: "Systems that grow with your business — built on modern, maintainable technology." },
  { icon: MessagesSquare, title: "Transparent communication", desc: "Clear quotes, honest timelines and plain-language updates throughout the project." },
  { icon: LifeBuoy, title: "Ongoing technical support", desc: "We stay after launch — maintenance, improvements and a real person to call when you need one." },
];

export default function WhyUs() {
  return (
    <section className="section" data-testid="home-why-us">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">Why Digital Broadways</span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
              A Technology Partner, <span className="text-gradient">Not Just a Vendor</span>
            </h2>
            <p className="mt-4 max-w-md text-ice sm:text-lg">We don't just build websites. We build digital systems that solve real business problems — and we take responsibility for the result.</p>
            <Link to="/contact" data-testid="why-us-cta" className="btn-primary mt-8">
              Book a Free Consultation <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>

        <Stagger className="space-y-3" gap={0.06}>
          {POINTS.map((p) => (
            <StaggerItem key={p.title}>
              <div className="card-line group flex items-start gap-4 p-5 transition-all duration-300 hover:border-electric/40 hover:bg-navy-700" data-testid="why-us-point">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-navy-700 text-electric transition-colors group-hover:border-electric/50">
                  <p.icon size={18} />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ice">{p.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
