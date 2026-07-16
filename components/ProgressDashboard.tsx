"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import type { Progress } from "@/lib/collection";

const EASE = [0.23, 1, 0.32, 1] as const;

/** Animated counter that eases toward its target value. */
function Count({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const mv = useMotionValue(value);
  const rounded = useTransform(mv, (v) => Math.round(v));
  const first = useRef(true);

  useEffect(() => {
    if (reduced || first.current) {
      first.current = false;
      mv.set(value);
      return;
    }
    const controls = animate(mv, value, { duration: 0.5, ease: EASE });
    return controls.stop;
  }, [value, mv, reduced]);

  return <motion.span>{rounded}</motion.span>;
}

function CategoryBar({
  label,
  owned,
  total,
  barClass,
}: {
  label: string;
  owned: number;
  total: number;
  barClass: string;
}) {
  const pct = total === 0 ? 0 : (owned / total) * 100;
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-4">
        <span className="text-sm text-text-mid">{label}</span>
        <span className="font-display text-sm tabular-nums text-text-hi">
          <Count value={owned} /> <span className="text-text-low">/ {total}</span>
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={`${label} collected`}
        aria-valuenow={owned}
        aria-valuemin={0}
        aria-valuemax={total}
        className="h-2 overflow-hidden rounded-full bg-bg-overlay"
      >
        <motion.div
          className={`h-full origin-left rounded-full ${barClass}`}
          initial={false}
          animate={{ scaleX: pct / 100 }}
          transition={{ duration: 0.6, ease: EASE }}
          style={{ width: "100%" }}
        />
      </div>
    </div>
  );
}

const RING_R = 52;
const RING_C = 2 * Math.PI * RING_R;

export function ProgressDashboard({ progress }: { progress: Progress }) {
  return (
    <section
      aria-label="Collection progress"
      className="glass flex flex-col items-center gap-6 rounded-3xl p-6 sm:flex-row sm:gap-10 sm:p-8"
    >
      {/* Circular overall progress */}
      <div className="relative shrink-0">
        <svg width="136" height="136" viewBox="0 0 136 136" aria-hidden>
          <circle
            cx="68"
            cy="68"
            r={RING_R}
            fill="none"
            stroke="var(--bg-overlay)"
            strokeWidth="10"
          />
          <motion.circle
            cx="68"
            cy="68"
            r={RING_R}
            fill="none"
            stroke="url(#ring-gradient)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={RING_C}
            initial={false}
            animate={{
              strokeDashoffset: RING_C * (1 - progress.percent / 100),
            }}
            transition={{ duration: 0.7, ease: EASE }}
            transform="rotate(-90 68 68)"
          />
          <defs>
            <linearGradient id="ring-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--jolli-red)" />
              <stop offset="60%" stopColor="var(--jolli-red-glow)" />
              <stop offset="100%" stopColor="var(--gold)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-semibold text-text-hi">
            <Count value={progress.percent} />
            <span className="text-lg text-text-mid">%</span>
          </span>
          <span className="text-[0.65rem] uppercase tracking-widest text-text-low">
            Complete
          </span>
        </div>
        {/* Screen-reader live announcement of overall progress */}
        <p aria-live="polite" className="sr-only">
          Collection {progress.percent} percent complete. {progress.owned} of{" "}
          {progress.total} collectibles owned.
        </p>
      </div>

      {/* Category bars */}
      <div className="flex w-full flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl font-medium text-text-hi">
            Collection Progress
          </h2>
          <span className="font-display text-sm tabular-nums text-text-mid">
            <Count value={progress.owned} />{" "}
            <span className="text-text-low">/ {progress.total} overall</span>
          </span>
        </div>
        <CategoryBar
          label="Photocards"
          owned={progress.photocards.owned}
          total={progress.photocards.total}
          barClass="bg-gradient-to-r from-jolli-red to-jolli-red-glow"
        />
        <CategoryBar
          label="Bag Charms"
          owned={progress.bagCharms.owned}
          total={progress.bagCharms.total}
          barClass="bg-gradient-to-r from-gold-deep to-gold"
        />
      </div>
    </section>
  );
}
