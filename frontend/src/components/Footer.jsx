import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Facebook, Youtube } from "lucide-react";
import Logo from "@/components/Logo";
import { useSettings } from "@/lib/api";

const OFFER_LINKS = [
  { to: "/solutions#get-more-customers", label: "Get More Customers" },
  { to: "/solutions#save-time-with-automation", label: "Save Time With Automation" },
  { to: "/solutions#build-your-business-system", label: "Build Your Business System" },
];

const SOCIALS = [
  { key: "linkedin", icon: Linkedin },
  { key: "twitter", icon: Twitter },
  { key: "instagram", icon: Instagram },
  { key: "facebook", icon: Facebook },
  { key: "youtube", icon: Youtube },
];

export default function Footer() {
  const { data: s } = useSettings();
  const social = s?.social || {};
  const has = (v) => !!v && String(v).trim() !== "";

  return (
    <footer className="border-t border-line bg-navy-950" data-testid="site-footer">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ice">
            {s?.description || "Digital Broadways builds websites, AI automation and custom business systems that solve real business problems."}
          </p>
          <div className="mt-6 flex gap-2">
            {SOCIALS.filter((x) => has(social[x.key])).map(({ key, icon: Icon }) => (
              <a
                key={key}
                href={social[key]}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`footer-social-${key}`}
                aria-label={`Digital Broadways on ${key}`}
                className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-navy-800 text-ice transition-all duration-200 hover:border-electric/50 hover:text-electric"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Company</h3>
          <ul className="mt-5 space-y-3 text-sm text-ice">
            {[["Home", "/"], ["Services", "/services"], ["Solutions", "/solutions"], ["Industries", "/industries"], ["Projects", "/projects"], ["About", "/about"], ["Blog", "/blog"], ["Contact", "/contact"]].map(([label, to]) => (
              <li key={to}>
                <Link to={to} data-testid={`footer-link-${label.toLowerCase().replace(/\s+/g, "-")}`} className="transition-colors hover:text-electric">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Primary offers">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Offers</h3>
          <ul className="mt-5 space-y-3 text-sm text-ice">
            {OFFER_LINKS.map((o) => (
              <li key={o.label}>
                <Link to={o.to} data-testid={`footer-offer-${o.label.toLowerCase().replace(/\s+/g, "-")}`} className="transition-colors hover:text-electric">{o.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/find-solution" data-testid="footer-find-solution" className="transition-colors hover:text-electric">Find Your Solution</Link>
            </li>
          </ul>
          <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Legal</h3>
          <ul className="mt-5 space-y-3 text-sm text-ice">
            <li><Link to="/privacy-policy" data-testid="footer-privacy" className="transition-colors hover:text-electric">Privacy Policy</Link></li>
            <li><Link to="/terms" data-testid="footer-terms" className="transition-colors hover:text-electric">Terms & Conditions</Link></li>
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm text-ice">
            {has(s?.email) && (
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-electric" />
                <a href={`mailto:${s.email}`} data-testid="footer-email" className="break-all transition-colors hover:text-electric">{s.email}</a>
              </li>
            )}
            {has(s?.phone) && !s.phone.includes("XXXX") && (
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-electric" />
                <a href={`tel:${s.phone.replace(/\s+/g, "")}`} data-testid="footer-phone" className="transition-colors hover:text-electric">{s.phone}</a>
              </li>
            )}
            {has(s?.phone) && s.phone.includes("XXXX") && (
              <li className="flex items-start gap-3 text-ice/70" data-testid="footer-phone-placeholder">
                <Phone size={16} className="mt-0.5 shrink-0 text-electric" />
                <span>Phone: {s.phone} <span className="text-xs">(update in admin settings)</span></span>
              </li>
            )}
            {has(s?.location) && (
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-electric" />
                <span data-testid="footer-location">{s.location}</span>
              </li>
            )}
          </ul>
          <p className="mt-6 rounded-xl border border-line bg-navy-800/60 p-4 text-xs leading-relaxed text-ice/80">
            Free first consultation — tell us what is slowing your business down and we will suggest a practical digital solution.
          </p>
        </div>
      </div>

      <div className="border-t border-line/60">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-ice/70 sm:flex-row">
          <p data-testid="footer-copyright">© {new Date().getFullYear()} Digital Broadways. All rights reserved.</p>
          <p className="font-display tracking-wide">{s?.tagline || "Build Smarter. Automate Faster. Grow Better."}</p>
        </div>
      </div>
    </footer>
  );
}
