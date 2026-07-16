"use client";

import { AnimatePresence, motion } from "motion/react";
import { SearchX } from "lucide-react";
import { CollectibleCard } from "@/components/CollectibleCard";
import { useCollection } from "@/lib/store";
import type { Collectible } from "@/lib/types";

export function GridView({
  items,
  imageSet,
}: {
  items: Collectible[];
  imageSet: ReadonlySet<string>;
}) {
  const { owned, toggleOwned } = useCollection();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <SearchX className="size-8 text-text-low" aria-hidden />
        <p className="font-display text-lg text-text-mid">
          No collectibles match your filters.
        </p>
        <p className="text-sm text-text-low">
          Try clearing the search or switching filters.
        </p>
      </div>
    );
  }

  return (
    <motion.ul
      layout
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 xl:grid-cols-6"
    >
      <AnimatePresence mode="popLayout">
        {items.map((c) => (
          <motion.li
            key={c.id}
            layout
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            <CollectibleCard
              collectible={c}
              owned={owned.has(c.id)}
              onToggle={toggleOwned}
              imageAvailable={imageSet.has(c.image)}
            />
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
