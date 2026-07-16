"use client";

import { Archive, CheckCircle2, CircleDashed, Images, Gem, Percent } from "lucide-react";
import type { Progress } from "@/lib/collection";

export function StatisticsPanel({ progress }: { progress: Progress }) {
  const stats = [
    { label: "Total", value: `${progress.total}`, icon: Archive },
    { label: "Owned", value: `${progress.owned}`, icon: CheckCircle2 },
    { label: "Missing", value: `${progress.missing}`, icon: CircleDashed },
    { label: "Complete", value: `${progress.percent}%`, icon: Percent },
    {
      label: "Photocards",
      value: `${progress.photocards.owned}/${progress.photocards.total}`,
      icon: Images,
    },
    {
      label: "Bag charms",
      value: `${progress.bagCharms.owned}/${progress.bagCharms.total}`,
      icon: Gem,
    },
  ];

  return (
    <section aria-label="Collection statistics">
      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 sm:gap-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-2xl border border-line-soft bg-bg-raised/70 px-4 py-3"
          >
            <Icon className="size-4 shrink-0 text-gold" aria-hidden />
            <div className="min-w-0">
              <dd className="font-display text-lg font-medium leading-tight text-text-hi tabular-nums">
                {value}
              </dd>
              <dt className="truncate text-[0.7rem] uppercase tracking-wider text-text-low">
                {label}
              </dt>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
