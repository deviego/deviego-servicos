import { useEffect, useState } from "react";
import { NAV_LINKS } from "../data/content";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["inicio", "projetos", "servicos", "como-funciona", "contato"];
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex justify-center px-3 pt-4 md:px-4 md:pt-6">
      <nav
        aria-label="Navegação principal"
        className={`inline-flex max-w-full items-center rounded-full border border-white/10 bg-surface px-1.5 py-1.5 backdrop-blur-md sm:px-2 sm:py-2 ${
          scrolled ? "shadow-md shadow-black/10" : ""
        }`}
      >
        <a
          href="#inicio"
          aria-label="deviego serviços — início"
          className="group relative grid h-9 w-9 shrink-0 place-items-center transition-transform duration-300 hover:scale-110"
        >
          <span className="absolute inset-0 rounded-full accent-gradient transition-transform duration-500 group-hover:-scale-x-100" />
          <span className="relative grid h-[calc(100%-3px)] w-[calc(100%-3px)] place-items-center rounded-full bg-bg font-display text-[13px] italic text-text-primary">
            DS
          </span>
        </a>

        <span className="mx-1 hidden h-5 w-px bg-stroke sm:block" aria-hidden="true" />

        <div className="flex items-center">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-2 py-1.5 text-[11px] transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                  link.id === "como-funciona" ? "hidden lg:inline-flex" : ""
                } ${
                  isActive
                    ? "bg-stroke/50 text-text-primary"
                    : "text-muted hover:bg-stroke/50 hover:text-text-primary"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <span className="mx-1 hidden h-5 w-px bg-stroke sm:block" aria-hidden="true" />

        <a
          href="#contato"
          className="group relative ml-0.5 inline-flex shrink-0 rounded-full text-[11px] sm:text-sm"
        >
          <span className="pointer-events-none absolute -inset-[2px] rounded-full accent-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative whitespace-nowrap rounded-full bg-surface px-2.5 py-1.5 text-text-primary backdrop-blur-md sm:px-4 sm:py-2">
            Falar agora <span aria-hidden="true">↗</span>
          </span>
        </a>
      </nav>
    </header>
  );
}
