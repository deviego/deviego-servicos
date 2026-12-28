import { motion } from "framer-motion";
import { SERVICES } from "../data/content";
import { SectionHeader } from "./SectionHeader";

export function Services() {
  return (
    <section id="servicos" className="scroll-mt-28 bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Especialização"
          before="O que"
          italic="automatizamos"
          subtext="Tecnologia aplicada diretamente na rotina comercial e operacional da sua empresa."
        />

        <div className="flex flex-col gap-4">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={{ once: true, margin: "-60px" }}
              className="flex flex-col gap-4 rounded-[32px] border border-stroke bg-surface/30 p-4 transition-colors hover:bg-surface sm:flex-row sm:items-center sm:gap-6 sm:rounded-full sm:p-4 sm:pr-8"
            >
              <img
                src={service.image}
                alt={service.alt}
                className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-20 sm:w-20"
              />
              <div className="min-w-0">
                <h3 className="text-base text-text-primary sm:text-lg">{service.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{service.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
