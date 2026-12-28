import { RESULTS } from "../data/content";
import { SectionHeader } from "./SectionHeader";

export function Pillars() {
  return (
    <section id="resultados" className="scroll-mt-28 bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Resultados"
          before="Credenciais"
          italic="reais"
          subtext="Tecnologia, IA e automação existem para destravar e escalar o faturamento real das empresas."
        />
        <div className="grid grid-cols-1 border border-stroke md:grid-cols-3">
          {RESULTS.map((result, index) => (
            <article
              key={result.value}
              className="border-b border-stroke p-8 last:border-b-0 md:border-b-0 md:border-r md:p-12 md:last:border-r-0"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-muted">0{index + 1}</p>
              <h3 className="mt-8 font-display text-4xl italic leading-tight text-text-primary md:text-5xl">
                {result.value}
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted md:text-base">{result.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
