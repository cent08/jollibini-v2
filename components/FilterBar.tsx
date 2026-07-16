"use client";

import { motion } from "motion/react";
import { useCollection } from "@/lib/store";
import type { CategoryFilter, OwnershipFilter } from "@/lib/types";
import { cn } from "@/lib/utils";

type Pill =
  | { label: string; kind: "ownership"; value: OwnershipFilter }
  | { label: string; kind: "category"; value: CategoryFilter };

const PILLS: Pill[] = [
  { label: "All", kind: "ownership", value: "all" },
  { label: "Owned", kind: "ownership", value: "owned" },
  { label: "Missing", kind: "ownership", value: "missing" },
  { label: "Photocards", kind: "category", value: "photocards" },
  { label: "Bag Charms", kind: "category", value: "bag-charms" },
];

export function FilterBar() {
  const { query, setQuery } = useCollection();

  const isActive = (pill: Pill) => {
    if (pill.kind === "ownership")
      return pill.value === "all"
        ? query.ownership === "all" && query.category === "all"
        : query.ownership === pill.value;
    return query.category === pill.value;
  };

  const activate = (pill: Pill) => {
    if (pill.kind === "ownership") {
      if (pill.value === "all") setQuery({ ownership: "all", category: "all" });
      else
        setQuery({
          ownership: query.ownership === pill.value ? "all" : pill.value,
        });
    } else {
      setQuery({
        category: query.category === pill.value ? "all" : pill.value,
      });
    }
  };

  return (
    <div
      role="group"
      aria-label="Filter collectibles"
      className="flex flex-wrap items-center gap-1.5"
    >
      {PILLS.map((pill) => {
        const active = isActive(pill);
        return (
          <button
            key={`${pill.kind}-${pill.value}`}
            type="button"
            onClick={() => activate(pill)}
            aria-pressed={active}
            className={cn(
              "relative h-9 rounded-full px-4 text-sm font-medium transition-colors duration-200",
              active ? "text-cream" : "text-text-mid hover:text-text-hi",
            )}
          >
            {active && (
              <motion.span
                layoutId={`filter-pill-${pill.kind}`}
                className={cn(
                  "absolute inset-0 rounded-full",
                  pill.kind === "ownership" ? "bg-primary" : "bg-jolli-red-deep",
                )}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              />
            )}
            <span className="relative">{pill.label}</span>
          </button>
        );
      })}
    </div>
  );
}
