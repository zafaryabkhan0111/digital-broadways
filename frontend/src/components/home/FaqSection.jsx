import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useFaqs } from "@/lib/api";
import { faqLd } from "@/lib/seo";

export default function FaqSection() {
  const { data: faqs } = useFaqs();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="section relative" data-testid="home-faq">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl">
              Questions, <span className="text-gradient">Answered Honestly</span>
            </h2>
            <p className="mt-4 max-w-sm text-ice">Pricing, timelines, AI, maintenance and how we work. If your question isn't here, ask us directly — the consultation is free.</p>
          </div>
        </Reveal>

        <div className="space-y-3" data-testid="faq-list">
          {(faqs || []).map((f, i) => {
            const open = openIdx === i;
            return (
              <Reveal key={f.q} delay={Math.min(i * 0.04, 0.3)}>
                <div className={`card-line overflow-hidden transition-colors duration-300 ${open ? "border-electric/40" : ""}`} data-testid={`faq-item-${i + 1}`}>
                  <button
                    onClick={() => setOpenIdx(open ? -1 : i)}
                    data-testid={`faq-toggle-${i + 1}`}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-[15px] font-semibold text-white sm:text-base">{f.q}</span>
                    <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.3 }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-electric">
                      <Plus size={15} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                        <p className="px-6 pb-6 text-sm leading-relaxed text-ice">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        {faqs?.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(faqs)) }} />}
      </div>
    </section>
  );
}
