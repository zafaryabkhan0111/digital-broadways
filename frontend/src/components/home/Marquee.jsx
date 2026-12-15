const ITEMS = ["Web Development", "AI Automation", "Custom Software", "CRM Systems", "Business Chatbots", "WhatsApp Integration", "Lead Generation", "Business Dashboards", "Landing Pages", "Workflow Automation"];

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center" aria-hidden={hidden}>
    {ITEMS.map((item) => (
      <span key={item} className="flex items-center">
        <span className="whitespace-nowrap px-8 font-display text-xl font-medium tracking-wide text-ice/70 sm:text-2xl">{item}</span>
        <span className="h-2 w-2 rotate-45 bg-gradient-to-br from-brand-electric to-brand-violet" />
      </span>
    ))}
  </div>
);

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-line bg-navy-950/70 py-6" data-testid="home-marquee">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
