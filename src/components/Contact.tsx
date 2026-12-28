import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { MARQUEE_PHRASE } from "../data/content";
import { GITHUB_URL, whatsappUrl } from "../lib/site";
import { CtaLink } from "./CtaLink";
import { HlsBackground } from "./HlsBackground";

export function Contact() {
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 40,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, []);

  const line = MARQUEE_PHRASE.repeat(10);

  return (
    <>
      <section id="contato" className="relative scroll-mt-28 overflow-hidden bg-bg">
        <HlsBackground flip />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.22)_48%,rgba(0,0,0,0.58)_100%)]" />

        <div className="relative z-10">
          <div className="overflow-hidden py-10 md:py-16">
            <div ref={trackRef} className="flex w-max">
              <p className="whitespace-nowrap font-display text-4xl italic text-[#F5F5F5] md:text-6xl">{line}</p>
              <p className="whitespace-nowrap font-display text-4xl italic text-[#F5F5F5] md:text-6xl" aria-hidden="true">
                {line}
              </p>
            </div>
          </div>

          <div className="mx-auto max-w-3xl px-6 pb-20 pt-4 text-center md:pb-28">
            <p className="text-xs uppercase tracking-[0.3em] text-[#F5F5F5] [text-shadow:0_1px_2px_rgba(0,0,0,0.85)]">Contato</p>
            <h2 className="mt-6 font-display text-5xl italic leading-[0.95] text-[#F5F5F5] [text-shadow:0_2px_20px_rgba(0,0,0,0.55)] md:text-7xl">
              Fale direto com o Diego.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[rgba(255,255,255,0.92)] [text-shadow:0_1px_2px_rgba(0,0,0,0.85)] md:text-base">
              Fundador da deviego serviços. Uma conversa objetiva com donos de negócio sobre automação
              com IA, sistemas legados, tráfego pago e o faturamento que a tecnologia precisa destravar.
            </p>
            <div className="mt-10 flex justify-center">
              <CtaLink href={whatsappUrl()} variant="solid" external>
                Chamar no WhatsApp
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-stroke bg-bg">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center md:px-10 lg:px-16">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors hover:text-text-primary"
          >
            GitHub · deviego
          </a>
          <p className="flex items-center gap-2 text-sm text-muted">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Disponível para novos projetos
          </p>
        </div>
      </footer>
    </>
  );
}
