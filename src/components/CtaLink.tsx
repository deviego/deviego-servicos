import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant: "solid" | "outline";
  external?: boolean;
};

export function CtaLink({ href, children, variant, external = false }: Props) {
  const inner =
    variant === "solid"
      ? "bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary"
      : "border-2 border-white/35 bg-bg/80 text-[#F5F5F5] group-hover:border-transparent";

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group relative inline-flex rounded-full text-sm transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#89AACC]"
    >
      <span className="pointer-events-none absolute -inset-[2px] rounded-full accent-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className={`relative rounded-full px-7 py-3.5 transition-colors duration-300 ${inner}`}>{children}</span>
    </a>
  );
}
