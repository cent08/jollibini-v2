"use client";

import { motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";

const EASE = [0.23, 1, 0.32, 1] as const;

export function Header() {
  const reduced = useReducedMotion();
  const reveal = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, ease: EASE, delay },
        };

  return (
    <header className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-2 pt-10 text-center sm:pt-16">
      <motion.p
        {...reveal(0)}
        className="glass mx-auto flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-text-mid"
      >
        <Sparkles className="size-3.5 text-gold" aria-hidden />
        Official V2 Campaign · Jul 15 – Aug 31, 2026
      </motion.p>
      <motion.h1
        {...reveal(0.08)}
        className="font-display mt-5 text-4xl font-semibold leading-tight text-text-hi sm:text-6xl"
      >
        Jolli<span className="text-jolli-red-glow">BINI</span>{" "}
        <span className="text-gold">V2</span> Collection
      </motion.h1>
      <motion.p
        {...reveal(0.16)}
        className="mx-auto mt-4 max-w-xl text-balance text-sm leading-relaxed text-text-mid sm:text-base"
      >
        Your digital collector&apos;s album for every official JolliBINI V2
        photocard and bag charm. Tap a card to add it to your collection.
      </motion.p>
    </header>
  );
}
