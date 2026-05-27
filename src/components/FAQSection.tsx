import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQs } from "../data";
import { HelpCircle, ArrowRight, ShieldCheck, Heart, Sparkles, Compass } from "lucide-react";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const steps = [
    {
      phase: "01",
      title: "Interactive Conceptualization",
      description: "Our senior design architect conducts a virtual or gallery conceptual meeting. We draft multiple 2D optimal spacing configurations to align layout targets with your functional requirements.",
      timeline: "Week 1 - 2"
    },
    {
      phase: "02",
      title: "Material Selection & 3DR",
      description: "You browse real-world granite, timber grain, glass opacity counters, and custom profile handles in our experience gallery. We finalize stunning high-resolution 3D renders matching your precise palette.",
      timeline: "Week 3 - 4"
    },
    {
      phase: "03",
      title: "CNC Factory Fabrication",
      description: "We translate approved renders to precision millwork diagrams. All cabinets are fabricated on German computerized numerical control (CNC) equipment, ensuring zero structural deviances.",
      timeline: "Week 5 - 8"
    },
    {
      phase: "04",
      title: "On-site Fitting & Gifting",
      description: "We ship flatpacks in cushioned cargo crates. Over the following weeks, our certified carpenters install systems with laser-alignment precision, followed by heavy deep-cleaning and premium styling.",
      timeline: "Week 9 - 12"
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white relative overflow-hidden">
      
      {/* Absolute decorative watermark */}
      <div className="absolute left-[-5%] bottom-5 text-[#2D6A6A]/3 font-serif text-[10vw] font-bold tracking-widest uppercase select-none pointer-events-none">
        LEGACY
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Block: Design Timeline & Delivery (Columns 6) */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-semibold block mb-3 font-medium">
                Our Signature Protocol
              </span>
              <h2 className="font-serif text-3.5xl lg:text-5xl font-medium tracking-tight text-[#1C1C1C] mb-6">
                A Turnkey Legacy
              </h2>
              <div className="h-[1px] w-20 bg-[#C9A84C] mb-6"></div>
              <p className="font-sans text-sm text-[#1C1C1C]/70 leading-relaxed max-w-lg">
                Craft is organized structure. We divide execution into four distinct, laser-monitored milestones so there are zero surprises regarding schedules, pricing adjustments, or build defects.
              </p>
            </div>

            {/* Staggered Timeline blocks */}
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={step.phase} className="flex gap-4 relative group">
                  
                  {/* Subtle connecting vertical line */}
                  {index !== steps.length - 1 && (
                    <div className="absolute left-5.5 top-12 bottom-[-24px] w-[1px] bg-gradient-to-b from-[#C9A84C]/50 to-[#FAF8F5]"></div>
                  )}

                  {/* Circle number tag */}
                  <div className="w-11 h-11 shrink-0 rounded-full border border-[#C9A84C]/45 bg-[#FAF8F5] text-[#2D6A6A] font-serif text-[13px] font-bold flex items-center justify-center shadow-xs">
                    {step.phase}
                  </div>

                  {/* Text panel */}
                  <div className="bg-white p-5 rounded-sm border border-natural-border flex-1 hover:shadow-md transition-shadow duration-500">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-serif text-sm md:text-base font-bold text-[#1C1C1C]">
                        {step.title}
                      </h4>
                      <span className="font-sans text-[10px] uppercase font-bold text-[#C9A84C] tracking-wide bg-white border border-[#C9A84C]/30 px-2.5 py-0.5 rounded-sm">
                        {step.timeline}
                      </span>
                    </div>
                    <p className="font-sans text-[11px] sm:text-xs text-[#1C1C1C]/70 mt-2 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                </div>
              ))}
            </div>

          </div>

          {/* Right Block: Dynamic FAQs (Columns 6) */}
          <div className="lg:col-span-6 space-y-8 lg:sticky lg:top-24">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#C9A84C] font-semibold block mb-3 font-medium">
                Information Board
              </span>
              <h2 className="font-serif text-2xl lg:text-3.5xl font-medium tracking-tight text-[#1C1C1C] mb-6">
                Frequently Answered
              </h2>
              <div className="h-[1px] w-12 bg-[#C9A84C] mb-6"></div>
              <p className="font-sans text-xs sm:text-sm text-[#1C1C1C]/65 leading-relaxed">
                Clear guidelines prevent communication divides. If you have a custom query not detailed below, contact our customer concierge desks directly.
              </p>
            </div>

            {/* Accordion panel */}
            <div className="space-y-3.5">
              {FAQs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`border rounded-sm transition-all duration-500 overflow-hidden ${
                      isOpen 
                        ? "border-[#2D6A6A] bg-white shadow-xs" 
                        : "border-natural-border bg-transparent"
                    }`}
                  >
                    {/* Header bar button */}
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-serif font-bold text-[#1C1C1C] focus:outline-none hover:text-[#2D6A6A] transition-colors duration-300"
                    >
                      <span className="text-xs sm:text-sm leading-snug">{faq.question}</span>
                      <span className={`text-[#C9A84C] text-[10px] transform transition-transform duration-500 shrink-0 ${isOpen ? "rotate-180" : ""}`}>
                        ▼
                      </span>
                    </button>

                    {/* Collapsible Answer */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="px-5 pb-5 pt-1 font-sans text-[11px] sm:text-xs text-[#1C1C1C]/75 leading-relaxed border-t border-dashed border-[#1C1C1C]/5">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Support Trust Panel */}
            <div className="p-5 rounded-sm bg-[#2D6A6A] text-[#FAF8F5] border border-[#C9A84C]/25 flex items-center gap-4 shadow-md">
              <Compass className="w-10 h-10 text-[#C9A84C] shrink-0 stroke-[1.2]" />
              <div>
                <h4 className="font-serif font-bold text-xs sm:text-sm tracking-tight text-[#FAF8F5]">
                  Need a Direct Architectural Audit?
                </h4>
                <p className="font-sans text-[10px] text-[#FAF8F5]/75 mt-1 leading-normal">
                  Schedule an on-site physical diagnostic audit of your Gurugram property. Book a complimentary slot using our inquiry board below.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
