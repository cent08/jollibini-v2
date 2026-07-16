"use client";

import { motion } from "motion/react";
import { LayoutGrid, BookOpen } from "lucide-react";
import { useCollection } from "@/lib/store";
import type { ViewMode } from "@/lib/types";
import { cn } from "@/lib/utils";

const VIEWS: { value: ViewMode; label: string; icon: typeof LayoutGrid }[] = [
  { value: "grid", label: "Grid view", icon: LayoutGrid },
  { value: "album", label: "Album view", icon: BookOpen },
];

export function ViewToggle() {
  const { view, setView } = useCollection();

  return (
    <div
      role="group"
      aria-label="Collection layout"
      className="flex h-10 items-center rounded-full border border-line bg-bg-overlay/60 p-1"
    >
      {VIEWS.map(({ value, label, icon: Icon }) => {
        const active = view === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setView(value)}
            aria-pressed={active}
            aria-label={label}
            className={cn(
              "relative flex h-8 items-center gap-1.5 rounded-full px-3 text-sm transition-colors duration-200",
              active ? "text-cream" : "text-text-low hover:text-text-hi",
            )}
          >
            {active && (
              <motion.span
                layoutId="view-toggle-bg"
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              />
            )}
            <Icon className="relative size-4" />
            <span className="relative hidden md:inline">
              {value === "grid" ? "Grid" : "Album"}
            </span>
          </button>
        );
      })}
    </div>
  );
}
