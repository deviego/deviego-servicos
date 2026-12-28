import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HERO_ROLES } from "../data/content";
import { CtaLink } from "./CtaLink";
import { HlsBackground } from "./HlsBackground";

type Props = {
  ready: boolean;
};

export function Hero({ ready }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % HERO_ROLES.length);
    }, 2000);
    return () => window.clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    if (!ready || !rootRef.current) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set([".name-reveal", ".blur-in"], { opacity: 1, y: 0, filter: "none" });
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline.fromTo(
        ".name-reveal",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.1 },
      );
      timeline.fromTo(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1, delay: 0.3 },
        0,
      );
    }, rootRef);

    return () => ctx.revert();
  }, [ready]);

  const role = HERO_ROLES[roleIndex];

  return (
    <section
      id="inicio"
      ref={rootRef}
      className="relative flex min-h-[100svh] scroll-mt-28 items-center justify-center overflow-hidden"
    >
      <HlsBackground />
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.28)_48%,rgba(0,0,0,0.5)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_34%,rgba(0,0,0,0.42)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-20 pt-20 text-center sm:px-6 md:pb-16 md:pt-24 [@media(max-height:800px)]:pb-14 [@media(max-height:800px)]:pt-16">
        <p className="blur-in mb-4 max-w-[22rem] text-[11px] uppercase leading-relaxed tracking-[0.22em] text-[#F5F5F5] [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_2px_18px_rgba(0,0,0,0.75)] sm:mb-5 sm:max-w-none sm:text-xs sm:tracking-[0.3em]">
          ESPECIALIZAÇÃO TECNOLÓGICA · IA & SISTEMAS
        </p>

        <h1 className="name-reveal mb-4 font-display text-6xl italic leading-[0.9] tracking-tight text-[#F5F5F5] [text-shadow:0_2px_24px_rgba(0,0,0,0.55)] md:mb-5 md:text-7xl lg:text-8xl [@media(max-height:800px)]:text-5xl [@media(max-height:800px)]:md:text-6xl [@media(max-height:800px)]:lg:text-7xl">
          <span className="block">deviego</span>
          <span className="block">serviços</span>
        </h1>

        <p className="blur-in mb-3 max-w-xl text-sm leading-relaxed text-[rgba(255,255,255,0.92)] [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_2px_16px_rgba(0,0,0,0.75)] sm:text-lg md:mb-4 md:text-xl">
          Por Diego, Fundador —{" "}
          <span
            key={roleIndex}
            className="inline-block max-w-full font-display italic text-[#F5F5F5] animate-role-fade-in"
          >
            {role}
          </span>{" "}
          para empresas.
        </p>

        <p className="blur-in mb-6 max-w-md text-sm leading-relaxed text-[rgba(255,255,255,0.92)] [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_2px_16px_rgba(0,0,0,0.75)] md:mb-7 md:text-base">
          Modernizamos e automatizamos empresas com inteligência artificial, sistemas sob medida e
          experiências digitais de alto padrão.
        </p>

        <div className="blur-in flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <CtaLink href="#projetos" variant="solid">
            Ver projetos
          </CtaLink>
          <CtaLink href="#contato" variant="outline">
            Falar com o Diego
          </CtaLink>
        </div>
      </div>

      <div className="blur-in absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-6 [@media(max-height:760px)]:hidden">
        <span className="text-xs uppercase tracking-[0.2em] text-[#F5F5F5]">SCROLL</span>
        <span className="relative block h-10 w-px overflow-hidden bg-stroke">
          <span className="absolute left-0 top-0 h-3 w-full accent-gradient animate-scroll-down" />
        </span>
      </div>
    </section>
  );
}
