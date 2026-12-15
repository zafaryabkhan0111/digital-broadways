import { TrendingDown, Repeat2, Globe, BellOff, Layers, MousePointerClick, Search, Wrench, TrendingUp, CircleAlert } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

const PROBLEMS = [
  { icon: TrendingDown, title: "Losing Potential Customers", problem: "Potential customers enquire, but your team responds too late — and they go elsewhere.", cause: "No structured lead management or follow-up process.", solution: "CRM and automated lead follow-up workflow.", benefit: "Better enquiry organization and faster customer responses." },
  { icon: Repeat2, title: "Too Much Manual Work", problem: "Hours are lost every week copying data, sending reminders and updating spreadsheets.", cause: "Disconnected tools and manual handoffs between them.", solution: "Business process automation connecting forms, CRM and notifications.", benefit: "Hours returned to your team weekly, with fewer errors." },
  { icon: Globe, title: "No Professional Online Presence", problem: "Customers search online and find nothing — or an outdated page that undersells you.", cause: "No website, or one that no longer reflects the business.", solution: "A professional, conversion-focused business website.", benefit: "Credibility and enquiries around the clock." },
  { icon: BellOff, title: "Missing Customer Follow-ups", problem: "Quotes and enquiries are read once, then quietly forgotten in busy days.", cause: "Follow-up depends on memory, not a system.", solution: "Automated follow-up sequences with reminders.", benefit: "Consistent follow-up until every enquiry is won or closed." },
  { icon: Layers, title: "Disorganized Business Operations", problem: "Information is scattered across spreadsheets, chats and apps nobody can consolidate.", cause: "No centralized system for customers or operations.", solution: "Custom CRM, dashboard or internal tool built around your process.", benefit: "One clear, live view of the whole business." },
  { icon: MousePointerClick, title: "Poor Website Conversions", problem: "Visitors come to your website but rarely enquire or buy.", cause: "Unclear messaging, slow pages and weak calls-to-action.", solution: "Conversion optimization and landing page redesign.", benefit: "Same traffic, noticeably more enquiries." },
];

const ROWS = [
  { icon: CircleAlert, label: "Problem" },
  { icon: Search, label: "Root cause" },
  { icon: Wrench, label: "Solution" },
  { icon: TrendingUp, label: "Benefit" },
];

export default function Problems() {
  return (
    <section className="section relative" data-testid="home-problems">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">Sound familiar?</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Where Is Your Business Losing <span className="text-gradient">Time, Leads, or Money?</span>
          </h2>
          <p className="mt-4 text-ice sm:text-lg">Six business challenges we hear from owners every week — each one traceable to a root cause, and each one solvable with the right digital system.</p>
        </Reveal>

        <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3" gap={0.07}>
          {PROBLEMS.map((p, idx) => (
            <StaggerItem key={p.title}>
              <article className="card-line group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric/40 hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)]" data-testid={`problem-card-${idx + 1}`}>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-navy-700 text-electric transition-colors group-hover:border-electric/50">
                    <p.icon size={19} />
                  </span>
                  <h3 className="font-display text-lg font-semibold leading-snug text-white">{p.title}</h3>
                </div>
                <dl className="mt-5 space-y-3.5 border-t border-line/70 pt-5">
                  {[
                    ["Problem", p.problem], ["Root cause", p.cause], ["Solution", p.solution], ["Expected benefit", p.benefit],
                  ].map(([label, text]) => (
                    <div key={label}>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-electric/80">{label}</dt>
                      <dd className="mt-1 text-[13px] leading-relaxed text-ice">{text}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
