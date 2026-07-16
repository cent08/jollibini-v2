"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Header } from "@/components/Header";
import { NotesStrip } from "@/components/NotesStrip";
import { Footer } from "@/components/Footer";
import { ProgressDashboard } from "@/components/ProgressDashboard";
import { StatisticsPanel } from "@/components/StatisticsPanel";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { SortMenu } from "@/components/SortMenu";
import { MemberTabs } from "@/components/MemberTabs";
import { ViewToggle } from "@/components/ViewToggle";
import { GridView } from "@/components/GridView";
import { AlbumView } from "@/components/AlbumView";
import { ImportExportMenu } from "@/components/ImportExportMenu";
import { CelebrationOverlay } from "@/components/CelebrationOverlay";
import { computeProgress, filterAndSort } from "@/lib/collection";
import { CollectionProvider, useCollection } from "@/lib/store";

function TrackerContent({ availableImages }: { availableImages: string[] }) {
  const { hydrated, owned, query, view } = useCollection();

  const items = useMemo(() => filterAndSort(query, owned), [query, owned]);
  const progress = useMemo(() => computeProgress(owned), [owned]);
  const imageSet = useMemo(() => new Set(availableImages), [availableImages]);

  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4">
        <NotesStrip />

        {/* Progress + stats */}
        <div className="mt-8 flex flex-col gap-3">
          <ProgressDashboard progress={progress} />
          <StatisticsPanel progress={progress} />
        </div>

        {/* Sticky control bar */}
        <div className="sticky top-3 z-20 mt-8">
          <div className="glass-strong flex flex-col gap-3 rounded-3xl p-3 sm:p-4">
            <div className="flex flex-wrap items-center gap-2">
              <SearchBar />
              <div className="ml-auto flex items-center gap-2">
                <SortMenu />
                <ViewToggle />
                <ImportExportMenu />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <FilterBar />
              <MemberTabs />
            </div>
          </div>
        </div>

        {/* Collection */}
        <div className="mt-6 min-h-[50vh]">
          {!hydrated ? (
            // Hydration skeleton — avoids server/client markup mismatch
            <div
              aria-hidden
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 xl:grid-cols-6"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[5/7] animate-pulse rounded-xl border border-line-soft bg-bg-raised"
                />
              ))}
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              >
                {view === "grid" ? (
                  <GridView items={items} imageSet={imageSet} />
                ) : (
                  <AlbumView items={items} imageSet={imageSet} />
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </main>

      <Footer />
      <CelebrationOverlay progress={progress} />
    </div>
  );
}

export function TrackerApp({
  availableImages,
}: {
  availableImages: string[];
}) {
  return (
    <CollectionProvider>
      <TrackerContent availableImages={availableImages} />
    </CollectionProvider>
  );
}
