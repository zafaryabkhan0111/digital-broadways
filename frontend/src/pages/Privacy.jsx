import PageHero, { PageSeo } from "@/components/PageHero";
import { useSettings } from "@/lib/api";

export function LegalPage({ title, intro, path, crumb, sections }) {
  const { data: s } = useSettings();
  return (
    <>
      <PageSeo title={`${title} | Digital Broadways`} description={`${title} for Digital Broadways — AI-powered digital solutions agency.`} path={path} crumbs={[{ name: crumb, path }]} />
      <PageHero eyebrow="Legal" title={title} description={intro} crumbs={[{ name: "Home", path: "/" }, { name: crumb, path }]} />
      <section className="section pt-0 pb-24">
        <div className="container-x max-w-3xl space-y-8" data-testid="legal-content">
          {sections.map((sec) => (
            <Reveal key={sec.h} delay={0.04}>
              <div className="card-line p-7">
                <h2 className="font-display text-lg font-semibold text-white">{sec.h}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ice">{sec.p}</p>
              </div>
            </Reveal>
          ))}
          <p className="rounded-2xl border border-line bg-navy-800/60 p-5 text-xs leading-relaxed text-ice/70">
            Questions about this policy? Contact us at {s?.email || "our contact page"} or through the details on our Contact page. Last updated: {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}.
          </p>
        </div>
      </section>
    </>
  );
}

import { Reveal } from "@/components/Reveal";

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      crumb="Privacy Policy"
      path="/privacy-policy"
      intro="How Digital Broadways collects, uses and protects the information you share with us through this website."
      sections={[
        { h: "Information we collect", p: "When you submit an enquiry, use the Solution Finder or chat with our assistant, we collect the details you provide: your name, business name, email address, phone number, industry and information about your project. We collect nothing else, and we do not use tracking advertising profiles." },
        { h: "How we use your information", p: "We use your information for one purpose: responding to your enquiry and contacting you about the services you asked about. Your details are stored securely in our database and are visible only to authorized team members through our protected admin system." },
        { h: "What we never do", p: "We never sell, rent or share your personal information with third parties for marketing. We never send spam. Your enquiry data is not used for any purpose other than replying to you and managing our communication with you." },
        { h: "Cookies", p: "This website uses only technical cookies required for security and basic functionality (such as keeping administrators signed in). We do not run advertising trackers." },
        { h: "Data retention and deletion", p: "We keep enquiry records only as long as needed to handle your request and any follow-up work. You may ask us to delete your enquiry data at any time by writing to us using the contact details on our Contact page, and we will do so promptly." },
        { h: "Security", p: "All form submissions are transmitted securely and stored with access restricted to authorized administrators. Passwords on our systems are stored only as secure hashes." },
      ]}
    />
  );
}
