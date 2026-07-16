import { COLLECTIBLES } from "@/lib/data/collectibles";
import type {
  CategoryFilter,
  Collectible,
  MemberFilter,
  OwnershipFilter,
  SortKey,
} from "@/lib/types";
import { MEMBERS } from "@/lib/types";

export interface Query {
  search: string;
  ownership: OwnershipFilter;
  category: CategoryFilter;
  member: MemberFilter;
  sort: SortKey;
}

export const DEFAULT_QUERY: Query = {
  search: "",
  ownership: "all",
  category: "all",
  member: "all",
  sort: "member",
};

const memberRank = new Map(MEMBERS.map((m, i) => [m, i]));

/** Default listing order: Solo PCs → Pair PCs → OT8 → Bag Charms. */
const variantRank = { solo: 0, pair: 1, group: 2, charm: 3 } as const;

export function filterAndSort(
  query: Query,
  owned: ReadonlySet<string>,
): Collectible[] {
  const q = query.search.trim().toLowerCase();

  const filtered = COLLECTIBLES.filter((c) => {
    if (query.ownership === "owned" && !owned.has(c.id)) return false;
    if (query.ownership === "missing" && owned.has(c.id)) return false;
    if (query.category === "photocards" && c.category !== "Photocard")
      return false;
    if (query.category === "bag-charms" && c.category !== "Bag Charm")
      return false;
    if (query.member !== "all" && !c.members.includes(query.member))
      return false;
    if (
      q &&
      !c.title.toLowerCase().includes(q) &&
      !c.members.some((m) => m.toLowerCase().includes(q))
    )
      return false;
    return true;
  });

  const byMember = (a: Collectible, b: Collectible) =>
    (memberRank.get(a.members[0]) ?? 99) - (memberRank.get(b.members[0]) ?? 99);

  const byVariant = (a: Collectible, b: Collectible) =>
    variantRank[a.variant] - variantRank[b.variant];

  return filtered.sort((a, b) => {
    switch (query.sort) {
      case "member":
        return byVariant(a, b) || byMember(a, b) || a.title.localeCompare(b.title);
      case "category":
        return (
          a.category.localeCompare(b.category) ||
          byMember(a, b) ||
          a.title.localeCompare(b.title)
        );
      case "alphabetical":
        return a.title.localeCompare(b.title);
      case "owned": {
        const diff = Number(owned.has(b.id)) - Number(owned.has(a.id));
        return diff || byMember(a, b) || a.title.localeCompare(b.title);
      }
    }
  });
}

export interface Progress {
  total: number;
  owned: number;
  missing: number;
  percent: number;
  photocards: { total: number; owned: number };
  bagCharms: { total: number; owned: number };
}

export function computeProgress(owned: ReadonlySet<string>): Progress {
  let pcOwned = 0;
  let bcOwned = 0;
  let pcTotal = 0;
  let bcTotal = 0;

  for (const c of COLLECTIBLES) {
    const has = owned.has(c.id);
    if (c.category === "Photocard") {
      pcTotal++;
      if (has) pcOwned++;
    } else {
      bcTotal++;
      if (has) bcOwned++;
    }
  }

  const total = COLLECTIBLES.length;
  const ownedCount = pcOwned + bcOwned;
  return {
    total,
    owned: ownedCount,
    missing: total - ownedCount,
    percent: total === 0 ? 0 : Math.round((ownedCount / total) * 100),
    photocards: { total: pcTotal, owned: pcOwned },
    bagCharms: { total: bcTotal, owned: bcOwned },
  };
}
