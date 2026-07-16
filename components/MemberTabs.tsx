"use client";

import { motion } from "motion/react";
import { MEMBER_COLORS } from "@/lib/data/collectibles";
import { useCollection } from "@/lib/store";
import { MEMBERS, type MemberFilter } from "@/lib/types";
import { cn } from "@/lib/utils";

const TABS: MemberFilter[] = ["all", ...MEMBERS];

export function MemberTabs() {
  const { query, setQuery } = useCollection();

  return (
    <div
      role="tablist"
      aria-label="Filter by member"
      className="scrollbar-none -mx-4 flex gap-1 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {TABS.map((tab) => {
        const active = query.member === tab;
        const label = tab === "all" ? "All members" : tab;
        return (
          <button
            key={tab}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => setQuery({ member: tab })}
            className={cn(
              "relative flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-sm transition-colors duration-200",
              active
                ? "font-medium text-text-hi"
                : "text-text-mid hover:text-text-hi",
            )}
          >
            {active && (
              <motion.span
                layoutId="member-tab-bg"
                className="glass absolute inset-0 rounded-full"
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              />
            )}
            {tab !== "all" && (
              <span
                aria-hidden
                className="relative size-2 rounded-full"
                style={{ background: MEMBER_COLORS[tab] }}
              />
            )}
            <span className="relative">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
