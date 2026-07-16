"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CollectibleCard } from "@/components/CollectibleCard";
import { useCollection } from "@/lib/store";
import type { Collectible } from "@/lib/types";

/** Binder pockets per page — 3×3 like a real trading card binder. */
const PAGE_SIZE = 9;

export function AlbumView({
  items,
  imageSet,
}: {
  items: Collectible[];
  imageSet: ReadonlySet<string>;
}) {
  const { owned, toggleOwned } = useCollection();
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  // Derived clamp — keeps the page in range when filters shrink the list.
  const safePage = Math.min(page, pageCount - 1);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <SearchX className="size-8 text-text-low" aria-hidden />
        <p className="font-display text-lg text-text-mid">
          This binder page is empty.
        </p>
        <p className="text-sm text-text-low">
          Try clearing the search or switching filters.
        </p>
      </div>
    );
  }

  const pageItems = items.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  const turn = (delta: number) => {
    setDirection(delta);
    setPage(Math.min(Math.max(safePage + delta, 0), pageCount - 1));
  };

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Binder spread */}
      <div className="relative w-full max-w-4xl">
        {/* binder cover edge */}
        <div
          aria-hidden
          className="absolute -inset-3 rounded-[1.75rem] border border-line-soft bg-bg-overlay/40 sm:-inset-5"
        />
        {/* spiral rings */}
        <div
          aria-hidden
          className="absolute -left-1.5 top-1/2 hidden -translate-y-1/2 flex-col gap-3 sm:flex"
        >
          {Array.from({ length: 7 }).map((_, i) => (
            <span
              key={i}
              className="block h-4 w-3 rounded-full border-2 border-line bg-bg-base"
            />
          ))}
        </div>

        <div className="relative overflow-hidden rounded-3xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.ul
              key={safePage}
              custom={direction}
              initial={{ opacity: 0, x: direction * 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -48 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              className="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 sm:gap-4 sm:p-6"
            >
              {pageItems.map((c) => (
                <li key={c.id} className="sleeve relative rounded-2xl p-2 sm:p-3">
                  <CollectibleCard
                    collectible={c}
                    owned={owned.has(c.id)}
                    onToggle={toggleOwned}
                    imageAvailable={imageSet.has(c.image)}
                    compact
                  />
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>

      {/* Page navigation */}
      <nav
        aria-label="Album pages"
        className="glass flex items-center gap-3 rounded-full px-2 py-1"
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={() => turn(-1)}
          disabled={safePage === 0}
          aria-label="Previous page"
          className="size-9 rounded-full text-text-mid hover:text-text-hi disabled:opacity-30"
        >
          <ChevronLeft className="size-5" />
        </Button>
        <span className="text-sm tabular-nums text-text-mid">
          Page {safePage + 1}{" "}
          <span className="text-text-low">of {pageCount}</span>
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => turn(1)}
          disabled={safePage >= pageCount - 1}
          aria-label="Next page"
          className="size-9 rounded-full text-text-mid hover:text-text-hi disabled:opacity-30"
        >
          <ChevronRight className="size-5" />
        </Button>
      </nav>
    </div>
  );
}
