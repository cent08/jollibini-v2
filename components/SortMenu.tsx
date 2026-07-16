"use client";

import { ArrowUpDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCollection } from "@/lib/store";
import type { SortKey } from "@/lib/types";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "member", label: "Default order" },
  { value: "category", label: "By category" },
  { value: "alphabetical", label: "Alphabetical" },
  { value: "owned", label: "Owned first" },
];

export function SortMenu() {
  const { query, setQuery } = useCollection();
  const current = SORT_OPTIONS.find((o) => o.value === query.sort);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-10 rounded-full border-line bg-bg-overlay/60 px-4 text-sm text-text-mid hover:text-text-hi"
          aria-label={`Sort: ${current?.label ?? ""}`}
        >
          <ArrowUpDown className="size-4" />
          <span className="hidden sm:inline">{current?.label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="glass rounded-xl">
        {SORT_OPTIONS.map((opt) => (
          <DropdownMenuItem
            key={opt.value}
            onSelect={() => setQuery({ sort: opt.value })}
            className="gap-2"
          >
            <Check
              className={`size-4 ${query.sort === opt.value ? "opacity-100 text-gold" : "opacity-0"}`}
            />
            {opt.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
