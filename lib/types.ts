/** The eight BINI members featured in the JolliBINI V2 collection. */
export const MEMBERS = [
  "Aiah",
  "Colet",
  "Maloi",
  "Gwen",
  "Stacey",
  "Mikha",
  "Jhoanna",
  "Sheena",
] as const;

export type Member = (typeof MEMBERS)[number];

export type Category = "Photocard" | "Bag Charm";

/**
 * solo  — single-member photocard
 * pair  — duo photocard (sleeved under one member's official set name)
 * group — the rare OT8 group photocard
 * charm — bag charm
 */
export type Variant = "solo" | "pair" | "group" | "charm";

export type Rarity = "standard" | "rare";

export interface Collectible {
  id: string;
  /** Every member appearing on the collectible. Pair/group cards list all of them. */
  members: Member[];
  category: Category;
  variant: Variant;
  title: string;
  /** Public path to the official image; a styled placeholder renders until the file exists. */
  image: string;
  rarity: Rarity;
}

export type OwnershipFilter = "all" | "owned" | "missing";
export type CategoryFilter = "all" | "photocards" | "bag-charms";
export type SortKey = "member" | "category" | "alphabetical" | "owned";
export type ViewMode = "grid" | "album";
export type MemberFilter = Member | "all";
