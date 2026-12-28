import { PILLARS } from "../data/content";

export function Pillars() {
  return (
    <section className="bg-bg py-16 md:py-24" aria-labelledby="pilares-titulo">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <h2 id="pilares-titulo" className="sr-only">
          Pilares de entrega
        </h2>
        <div className="grid grid-cols-1 border border-stroke md:grid-cols-3">
          {PILLARS.map((pillar, index) => (
            <article
              key={pillar.title}
              className="border-b border-stroke p-8 last:border-b-0 md:border-b-0 md:border-r md:p-12 md:last:border-r-0"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-muted">0{index + 1}</p>
              <h3 className="mt-8 font-display text-4xl italic text-text-primary md:text-5xl">{pillar.title}</h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted md:text-base">{pillar.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
