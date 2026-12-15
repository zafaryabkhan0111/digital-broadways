import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export default function FinalCta() {
  return (
    <section className="section" data-testid="home-final-cta">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-navy-800 px-6 py-16 text-center sm:px-12 lg:py-24">
            <div className="orb left-[10%] top-[-30%] h-72 w-72 bg-brand-blue/30" />
            <div className="orb bottom-[-40%] right-[10%] h-80 w-80 bg-brand-violet/25" />
            <div className="absolute inset-0 opacity-[0.1]" style={{ backgroundImage: "linear-gradient(rgba(56,189,248,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.2) 1px, transparent 1px)", backgroundSize: "48px 48px", maskImage: "radial-gradient(ellipse 70% 80% at 50% 50%, black, transparent)" }} />

            <div className="relative mx-auto max-w-3xl">
              <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl" data-testid="final-cta-headline">
                Let's Solve Your Business Problems <span className="text-gradient">With Technology.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-ice sm:text-lg" data-testid="final-cta-desc">
                Tell us what is slowing your business down. We'll help you identify a practical digital solution.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Link to="/contact" data-testid="final-cta-start" className="btn-primary">
                  Start Your Project <ArrowRight size={17} />
                </Link>
                <Link to="/find-solution" data-testid="final-cta-finder" className="btn-ghost">
                  <Compass size={17} /> Not sure? Find your solution
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
