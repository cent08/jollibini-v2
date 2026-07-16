"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCollection } from "@/lib/store";

export function SearchBar() {
  const { query, setQuery } = useCollection();

  return (
    <div className="relative w-full sm:max-w-xs">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-low"
        aria-hidden
      />
      <Input
        type="search"
        value={query.search}
        onChange={(e) => setQuery({ search: e.target.value })}
        placeholder="Search member or collectible…"
        aria-label="Search collectibles by member or name"
        className="h-10 rounded-full border-line bg-bg-overlay/60 pl-9 pr-9 text-sm text-text-hi placeholder:text-text-low"
      />
      {query.search && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setQuery({ search: "" })}
          aria-label="Clear search"
          className="absolute right-1 top-1/2 size-8 -translate-y-1/2 rounded-full text-text-low hover:text-text-hi"
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}
