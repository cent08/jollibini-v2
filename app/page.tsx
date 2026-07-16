import { readdirSync } from "node:fs";
import { join } from "node:path";
import { TrackerApp } from "@/components/TrackerApp";

/**
 * Collect the collectible images that actually exist in /public so the
 * client only requests real files and renders styled placeholders for
 * the rest. Re-evaluated on every build (and every refresh in dev), so
 * dropping a scan into /public/assets/images makes it appear with no
 * code changes.
 */
function availableImages(): string[] {
  const found: string[] = [];
  for (const dir of ["photocards", "bag-charms"]) {
    try {
      for (const file of readdirSync(
        join(process.cwd(), "public", "assets", "images", dir),
      )) {
        if (/\.(jpe?g|png|webp|avif)$/i.test(file)) {
          found.push(`/assets/images/${dir}/${file}`);
        }
      }
    } catch {
      // Folder missing — every card falls back to its placeholder.
    }
  }
  return found;
}

export const dynamic = "force-static";

export default function Home() {
  return <TrackerApp availableImages={availableImages()} />;
}
