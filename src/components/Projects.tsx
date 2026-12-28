import { useCallback, useState, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import { PROJECTS, type Project } from "../data/content";
import { Overlay } from "./Overlay";
import { SectionHeader } from "./SectionHeader";

function CardShell({
  project,
  onOpen,
  children,
}: {
  project: Project;
  onOpen: () => void;
  children: ReactNode;
}) {
  const className = `group relative block w-full overflow-hidden rounded-3xl border border-stroke bg-surface text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#89AACC] ${project.span} ${project.aspect}`;

  if (project.href) {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={`Abrir ${project.title}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onOpen} className={className} aria-label={`Ver detalhes de ${project.title}`}>
      {children}
    </button>
  );
}

function scrollTo(hash: string) {
  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);

  const go = (hash: string) => {
    setActive(null);
    window.setTimeout(() => scrollTo(hash), 40);
  };

  return (
    <section id="projetos" className="scroll-mt-28 bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Cases & Produtos"
          before="Trabalhos"
          italic="reais"
          subtext="Cases oficiais da operação e produtos digitais que já estão no ar."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {PROJECTS.map((project) => (
            <CardShell key={project.title} project={project} onOpen={() => setActive(project)}>
              <img
                src={project.image}
                alt={project.alt}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span
                className="pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply"
                style={{
                  backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                  backgroundSize: "4px 4px",
                }}
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent p-5 pt-16 md:p-6 md:pt-20">
                <span className="block text-xs uppercase leading-relaxed tracking-[0.14em] text-[#F5F5F5] [text-shadow:0_1px_2px_rgba(0,0,0,0.95),0_2px_12px_rgba(0,0,0,0.8)]">
                  {project.tag}
                </span>
                <span className="mt-2 block text-lg leading-snug text-[#F5F5F5] [text-shadow:0_1px_2px_rgba(0,0,0,0.9)] md:text-2xl">
                  {project.title}
                </span>
              </span>
              <span className="absolute inset-0 flex items-center justify-center bg-bg/70 p-4 opacity-0 backdrop-blur-lg transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="relative inline-flex max-w-full">
                  <span className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient-shift" />
                  <span className="relative rounded-full bg-white px-4 py-2 text-center text-sm leading-snug text-neutral-950 sm:px-5">
                    Abrir — <span className="font-display italic">{project.title}</span>
                  </span>
                </span>
              </span>
            </CardShell>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active?.detail ? (
          <Overlay title={active.title} onClose={close}>
            <img src={active.image} alt={active.alt} className="h-48 w-full object-cover sm:h-56" />
            <div className="p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[rgba(255,255,255,0.92)]">{active.tag}</p>
              <h3 className="mt-3 font-display text-3xl italic leading-tight text-text-primary sm:text-4xl">{active.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-[rgba(255,255,255,0.92)]">{active.detail.lead}</p>
              <ul className="mt-5 space-y-3">
                {active.detail.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-text-primary">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full accent-gradient" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              {active.detail.links?.length ? (
                <div className="mt-6 flex flex-col gap-3">
                  {active.detail.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-stroke px-5 py-2.5 text-center text-sm text-text-primary transition-colors hover:bg-stroke/60"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => go("#contato")}
                  className="rounded-full bg-text-primary px-5 py-2.5 text-sm text-bg transition-transform hover:scale-105"
                >
                  Falar com o Diego
                </button>
                <button
                  type="button"
                  onClick={() => go("#servicos")}
                  className="rounded-full border border-stroke px-5 py-2.5 text-sm text-text-primary transition-colors hover:bg-stroke/60"
                >
                  Ver especialidades
                </button>
              </div>
            </div>
          </Overlay>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
