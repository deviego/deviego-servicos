import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LOADING_WORDS } from "../data/content";

type Props = {
  onComplete: () => void;
};

export function LoadingScreen({ onComplete }: Props) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(100);
      onComplete();
      return;
    }

    let cancelled = false;
    let frame = 0;
    let finishTimer = 0;
    const started = performance.now();
    const duration = 2700;

    const finish = (delay: number) => {
      if (cancelled) return;
      cancelled = true;
      cancelAnimationFrame(frame);
      finishTimer = window.setTimeout(() => {
        onComplete();
      }, delay);
    };

    const tick = (now: number) => {
      if (cancelled) return;
      const progress = Math.min(1, (now - started) / duration);
      setCount(Math.round(progress * 100));
      if (progress >= 1) {
        finish(400);
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    const safety = window.setTimeout(() => finish(0), 4200);

    const skip = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        finish(0);
      }
    };
    window.addEventListener("keydown", skip);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(safety);
      window.clearTimeout(finishTimer);
      window.removeEventListener("keydown", skip);
    };
  }, [onComplete]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIndex((index) => (index + 1) % LOADING_WORDS.length);
    }, 900);
    return () => window.clearInterval(id);
  }, []);

  const skipNow = () => onComplete();

  return (
    <div className="fixed inset-0 z-[9999] bg-bg" role="status" aria-live="polite" aria-label="Carregando deviego serviços">
      <motion.p
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute left-5 top-6 max-w-[70%] text-xs uppercase tracking-[0.3em] text-muted md:left-10 md:top-10"
      >
        deviego serviços
      </motion.p>

      <div className="absolute inset-0 grid place-items-center px-6">
        <div className="relative h-16 w-full max-w-xl md:h-24">
          <AnimatePresence mode="wait">
            <motion.p
              key={LOADING_WORDS[wordIndex]}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute inset-0 grid place-items-center font-display text-4xl italic text-text-primary/80 md:text-6xl lg:text-7xl"
            >
              {LOADING_WORDS[wordIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <button
        type="button"
        onClick={skipNow}
        className="absolute bottom-8 left-5 text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-text-primary md:left-10"
      >
        Pular
      </button>

      <p className="absolute bottom-8 right-5 font-display text-6xl tabular-nums text-text-primary md:bottom-10 md:right-10 md:text-8xl lg:text-9xl">
        {String(count).padStart(3, "0")}
      </p>

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-stroke/50">
        <div
          className="h-full origin-left accent-gradient"
          style={{
            transform: `scaleX(${count / 100})`,
            boxShadow: "0 0 8px rgba(137, 170, 204, 0.35)",
          }}
        />
      </div>
    </div>
  );
}
