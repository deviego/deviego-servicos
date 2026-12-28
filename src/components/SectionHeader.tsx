import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  before: string;
  italic: string;
  subtext: string;
};

export function SectionHeader({ eyebrow, before, italic, subtext }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className="mb-10 md:mb-14"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-8 bg-stroke" aria-hidden="true" />
        <p className="text-xs uppercase tracking-[0.3em] text-muted">{eyebrow}</p>
      </div>
      <h2 className="text-4xl tracking-tight text-text-primary md:text-6xl">
        {before} <span className="font-display italic">{italic}</span>
      </h2>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base">{subtext}</p>
    </motion.div>
  );
}
