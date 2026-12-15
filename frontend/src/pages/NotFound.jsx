import { Link } from "react-router-dom";
import { Compass, Home, Mail } from "lucide-react";
import { Seo } from "@/lib/seo";

export default function NotFound() {
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden px-6 py-32" data-testid="not-found">
      <div className="orb left-[20%] top-[20%] h-72 w-72 bg-brand-blue/20" />
      <div className="orb bottom-[10%] right-[15%] h-72 w-72 bg-brand-violet/15" />
      <Seo title="Page Not Found | Digital Broadways" description="The page you are looking for does not exist." path="/404" noindex />
      <div className="relative max-w-lg text-center">
        <p className="font-display text-[7rem] font-bold leading-none text-gradient" data-testid="not-found-code">404</p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-white">This page took a wrong turn.</h1>
        <p className="mt-3 text-ice">The link may be broken or the page may have moved. Let's get you back on track.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link to="/" data-testid="not-found-home" className="btn-primary"><Home size={16} /> Back to home</Link>
          <Link to="/find-solution" data-testid="not-found-finder" className="btn-ghost"><Compass size={16} /> Find your solution</Link>
          <Link to="/contact" data-testid="not-found-contact" className="btn-ghost"><Mail size={16} /> Contact us</Link>
        </div>
      </div>
    </section>
  );
}
