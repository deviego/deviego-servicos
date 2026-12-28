import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPLORATIONS } from "../data/content";
import { Overlay } from "./Overlay";

type Exploration = (typeof EXPLORATIONS)[number];

export function Explorations() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Exploration | null>(null);
  const close = useCallback(() => setActive(null), []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    if (!section || !pin || !left || !right) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin,
        pinSpacing: false,
        anticipatePin: 1,
      });

      gsap.fromTo(
        left,
        { y: 40 },
        {
          y: -90,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        },
      );

      gsap.fromTo(
        right,
        { y: 120 },
        {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[240vh] overflow-x-clip bg-bg">
      <div ref={pinRef} className="pointer-events-none z-30 flex h-screen items-center justify-center px-5">
        <div className="max-w-xl rounded-[32px] bg-bg/90 px-5 py-8 text-center backdrop-blur-md sm:px-8">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-stroke" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Posicionamento</p>
          </div>
          <h2 className="text-4xl tracking-tight text-text-primary md:text-6xl">
            Engenharia & <span className="font-display italic">estética</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted md:text-base">
            O sistema precisa responder rápido, e a apresentação precisa sustentar o valor da empresa.
            Performance de software e imagem trabalham juntas — do painel interno à fachada vista de
            cima.
          </p>
          <a
            href="#contato"
            className="pointer-events-auto mt-8 inline-flex rounded-full border border-stroke px-5 py-2.5 text-sm text-text-primary transition-colors hover:bg-stroke/60"
          >
            Conversar com o Diego
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20">
        <div ref={leftRef} className="absolute inset-0">
          {EXPLORATIONS.filter((item) => item.side === "left").map((item) => (
            <ExplorationCard key={item.title} item={item} onOpen={() => setActive(item)} />
          ))}
        </div>
        <div ref={rightRef} className="absolute inset-0">
          {EXPLORATIONS.filter((item) => item.side === "right").map((item) => (
            <ExplorationCard key={item.title} item={item} onOpen={() => setActive(item)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <Overlay title={active.title} onClose={close} wide>
            <img src={active.image} alt={active.alt} className="max-h-[70svh] w-full object-cover" />
            <div className="p-6 sm:p-8">
              <h3 className="font-display text-4xl italic text-text-primary">{active.title}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{active.caption}</p>
            </div>
          </Overlay>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function ExplorationCard({ item, onOpen }: { item: Exploration; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Abrir imagem: ${item.title}`}
      className="pointer-events-auto absolute aspect-square w-[28%] max-w-[112px] overflow-hidden rounded-3xl border border-stroke bg-surface shadow-2xl shadow-black/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#89AACC] md:w-[300px] md:max-w-[300px]"
      style={{
        top: item.top,
        left: item.side === "left" ? "4%" : undefined,
        right: item.side === "right" ? "4%" : undefined,
      }}
    >
      <span
        className="block h-full w-full"
        style={{ transform: `rotate(${item.rotate}deg) scale(1.12)` }}
      >
        <img src={item.image} alt="" className="h-full w-full object-cover" />
      </span>
    </button>
  );
}
