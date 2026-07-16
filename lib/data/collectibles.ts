import type { Collectible, Member } from "@/lib/types";

/* ============================================================
   OFFICIAL JOLLIBINI V2 COLLECTION (Season 2)
   Jollibee x BINI campaign, July 15 – August 31, 2026.

   VERIFIED (official Jollibee promo page, press releases, and
   photos of the physical collectibles/packaging in /reference):
   - 8 members, each with an official pun-named collectible set
     printed on the red "JolliBINI Collectibles" sleeve:
       Aiah    → AiahmBurger
       Colet   → ChoColet Sundae
       Maloi   → Peach Maloi Pie
       Gwen    → Jolly SpaGwentti
       Stacey  → BurgerStaku
       Mikha   → Mikhatdog
       Jhoanna → ChickenJho
       Sheena  → SheeNuggets
   - Photocards: 8 solo + 8 pair (duo) + 1 rare OT8 group = 17.
     Each pair card is sleeved under one member's set name.
   - Bag charms: 8 (chibi member art + food charm + JolliBINI
     logo charm), one per set.
   - Each random Collectible Set = 1 bag charm + 1 photocard.
     Bundle A ₱269 (1 set) / Bundle B ₱399 (2 sets).

   UNVERIFIED (edit in place once confirmed):
   - The partner member on each pair photocard. Pair cards
     currently list only their anchor member in `members`; add
     the partner to the array once identified and member
     filtering/search will pick it up automatically.
   - memberColors are fan-associated accents used for
     placeholder art, not confirmed official colors.

   IMAGES: drop real scans into /public/assets/images using the
   exact filenames below and they appear with no code changes.
   Until a file exists, a styled placeholder renders instead.

   Current photocard images are crops from fan reference photos in
   /reference (low resolution — replace with proper scans anytime).
   Solo cards + OT8 come from a labeled guide sheet (unambiguous).
   Pair cards were matched to set names via the labeled sleeve
   packaging photos; pc_gwen_pair was assigned by elimination.
   Bag charm images are crops of each charm cluster hanging next
   to its labeled sleeve (unambiguous mapping); a few include the
   source photo's black scribble mark.
   ============================================================ */

/** Official collectible set name per member (verified from packaging). */
export const SET_NAMES: Record<Member, string> = {
  Aiah: "AiahmBurger",
  Colet: "ChoColet Sundae",
  Maloi: "Peach Maloi Pie",
  Gwen: "Jolly SpaGwentti",
  Stacey: "BurgerStaku",
  Mikha: "Mikhatdog",
  Jhoanna: "ChickenJho",
  Sheena: "SheeNuggets",
};

/** Fan-associated member accent colors (unofficial), used for placeholder art. */
export const MEMBER_COLORS: Record<Member, string> = {
  Aiah: "#7cc3e8",
  Colet: "#8fd6a2",
  Maloi: "#f2d478",
  Gwen: "#f2a26a",
  Stacey: "#f490b5",
  Mikha: "#ef8080",
  Jhoanna: "#8aa3e8",
  Sheena: "#b79ae0",
};

const slug = (m: Member) => m.toLowerCase();

const soloPhotocards: Collectible[] = (Object.keys(SET_NAMES) as Member[]).map(
  (member) => ({
    id: `pc_${slug(member)}_solo`,
    members: [member],
    category: "Photocard",
    variant: "solo",
    title: `${SET_NAMES[member]} — Solo Photocard`,
    image: `/assets/images/photocards/pc_${slug(member)}_solo.jpg`,
    rarity: "standard",
  }),
);

// Pair partners unverified — see header note. Add the second member
// to `members` once confirmed, e.g. members: ["Aiah", "Maloi"].
const pairPhotocards: Collectible[] = (Object.keys(SET_NAMES) as Member[]).map(
  (member) => ({
    id: `pc_${slug(member)}_pair`,
    members: [member],
    category: "Photocard",
    variant: "pair",
    title: `${SET_NAMES[member]} — Pair Photocard`,
    image: `/assets/images/photocards/pc_${slug(member)}_pair.jpg`,
    rarity: "standard",
  }),
);

const groupPhotocard: Collectible = {
  id: "pc_group_ot8",
  members: [
    "Aiah",
    "Colet",
    "Maloi",
    "Gwen",
    "Stacey",
    "Mikha",
    "Jhoanna",
    "Sheena",
  ],
  category: "Photocard",
  variant: "group",
  title: "JolliBINI OT8 Group Photocard",
  image: "/assets/images/photocards/pc_group_ot8.jpg",
  rarity: "rare",
};

const bagCharms: Collectible[] = (Object.keys(SET_NAMES) as Member[]).map(
  (member) => ({
    id: `bc_${slug(member)}`,
    members: [member],
    category: "Bag Charm",
    variant: "charm",
    title: `${SET_NAMES[member]} Bag Charm`,
    image: `/assets/images/bag-charms/bc_${slug(member)}.jpg`,
    rarity: "standard",
  }),
);

/** The complete V2 collection: 17 photocards + 8 bag charms = 25 collectibles. */
export const COLLECTIBLES: Collectible[] = [
  ...soloPhotocards,
  ...pairPhotocards,
  groupPhotocard,
  ...bagCharms,
];

export const TOTAL_COUNT = COLLECTIBLES.length;
export const PHOTOCARD_COUNT = COLLECTIBLES.filter(
  (c) => c.category === "Photocard",
).length;
export const BAG_CHARM_COUNT = COLLECTIBLES.filter(
  (c) => c.category === "Bag Charm",
).length;
