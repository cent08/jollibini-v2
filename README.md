# JolliBINI V2 Collection Tracker

A premium digital collector's album for the official **JolliBINI V2** collectibles — the Jollibee x BINI Season 2 campaign (July 15 – August 31, 2026). Track which photocards and bag charms you own, no login needed; everything saves to your browser.

## The collection (25 collectibles)

- **17 photocards**: 8 solo + 8 pair + 1 rare OT8 group photocard
- **8 bag charms**: one per member

Official set names (verified from packaging): AiahmBurger (Aiah), ChoColet Sundae (Colet), Peach Maloi Pie (Maloi), Jolly SpaGwentti (Gwen), BurgerStaku (Stacey), Mikhatdog (Mikha), ChickenJho (Jhoanna), SheeNuggets (Sheena).

Pair photocards use their duo ship names — AiahCey, JhoCey, MaloShee, MaColet, MikAiah, MikGwen, JhoLet, Hambebe — and both members on a card count for member filtering. The full dataset lives in [lib/data/collectibles.ts](lib/data/collectibles.ts).

## Collectible images

All 25 collectibles currently use crops extracted from the fan reference photos in `/reference` (low resolution; a few charm shots include the source photo's scribble mark). To replace any image with a proper scan, drop the file into `public/assets/images/` with the exact filename — no code changes needed:

```
public/assets/images/photocards/pc_<member>_solo.jpg   e.g. pc_aiah_solo.jpg
public/assets/images/photocards/pc_<member>_pair.jpg   e.g. pc_mikha_pair.jpg
public/assets/images/photocards/pc_group_ot8.jpg
public/assets/images/bag-charms/bc_<member>.jpg        e.g. bc_sheena.jpg
```

Members: `aiah colet maloi gwen stacey mikha jhoanna sheena`. `.png`, `.webp`, and `.avif` also work if you update the `image` path in the dataset. Reference photos of the physical collectibles are kept in `/reference` (not shipped).

## Features

- Grid view and binder-style Album view with page turns
- Owned toggle with reveal animation, sparkle burst, and gold glow
- Rare OT8 card with gold-foil border and holo sheen
- Progress ring + per-category bars, statistics panel
- Instant search, ownership/category filters, member tabs, four sort orders
- Export/import collection as JSON, mark all owned/missing, reset with confirmation
- 100% completion celebration (confetti + trophy)
- localStorage persistence, keyboard navigation, screen-reader labels, `prefers-reduced-motion` support

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

Stack: Next.js (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui · Motion (Framer Motion) · Lucide icons.

---

Unofficial fan project. Not affiliated with Jollibee Foods Corporation or BINI. Collectible names and artwork belong to their respective owners.
