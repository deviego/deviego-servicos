import { useState } from "react";
import { motion } from "framer-motion";
import { HOW_IT_WORKS } from "../data/content";
import { SectionHeader } from "./SectionHeader";

export function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section id="como-funciona" className="scroll-mt-28 bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Como funciona"
          before="Do diagnóstico ao"
          italic="faturamento"
          subtext="Sete etapas em sequência, da análise do negócio ao resultado de faturamento."
        />

        <div className="relative rounded-[32px] border border-stroke bg-surface/40 p-5 sm:p-8">
          <div
            className="pointer-events-none absolute bottom-16 left-[2.15rem] top-10 w-px bg-white/25 md:hidden"
            aria-hidden="true"
          />

          <ol className="relative grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-x-8 md:gap-y-10">
            {HOW_IT_WORKS.map((step, index) => {
              const selected = active === index;
              const showArrow = index < HOW_IT_WORKS.length - 1 && index !== 3;
              return (
                <motion.li
                  key={step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
                  viewport={{ once: true, margin: "-40px" }}
                  className="relative"
                >
                  {showArrow ? (
                    <span
                      className="pointer-events-none absolute -right-6 top-1/2 hidden -translate-y-1/2 text-sm text-[rgba(255,255,255,0.92)] md:block"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  ) : null}
                  {index === 4 ? (
                    <span
                      className="pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 text-sm text-[rgba(255,255,255,0.92)] md:block"
                      aria-hidden="true"
                    >
                      ↓
                    </span>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={selected}
                    className={`relative flex w-full items-start gap-4 rounded-3xl border p-4 text-left transition-colors md:min-h-[11.5rem] md:flex-col md:gap-5 ${
                      selected
                        ? "border-white/40 bg-bg"
                        : "border-stroke bg-bg/70 hover:border-white/25"
                    }`}
                  >
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm ${
                        selected ? "bg-[#F5F5F5] text-bg" : "border border-white/25 bg-surface text-[#F5F5F5]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="pt-1.5 text-sm leading-relaxed text-[#F5F5F5] md:pt-0 md:text-base">
                      {step}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ol>

          <p className="relative mt-6 text-sm leading-relaxed text-[rgba(255,255,255,0.92)]" aria-live="polite">
            Etapa {String(active + 1).padStart(2, "0")} — {HOW_IT_WORKS[active]}
          </p>
        </div>
      </div>
    </section>
  );
}
