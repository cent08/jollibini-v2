import { ImageOff, Save } from "lucide-react";

/** Short heads-up notes shown under the header. */
export function NotesStrip() {
  return (
    <aside
      aria-label="Notes"
      className="glass mx-auto mt-6 flex w-full max-w-3xl flex-col gap-2 rounded-2xl px-4 py-3 text-left text-xs leading-relaxed text-text-mid sm:text-[0.8rem]"
    >
      <p className="flex items-start gap-2">
        <ImageOff className="mt-0.5 size-3.5 shrink-0 text-gold" aria-hidden />
        <span>
          <span className="font-medium text-text-hi">Draft photos.</span>{" "}
          Collectible images are temporary crops from fan reference photos and
          will be updated once better images are available.
        </span>
      </p>
      <p className="flex items-start gap-2">
        <Save className="mt-0.5 size-3.5 shrink-0 text-gold" aria-hidden />
        <span>
          <span className="font-medium text-text-hi">Saving progress.</span>{" "}
          Your collection saves automatically in this browser. To back it up or
          move to another device, open{" "}
          <span className="font-medium text-text-hi">Tools → Export collection (JSON)</span>{" "}
          and use <span className="font-medium text-text-hi">Import collection</span> to
          load it back.
        </span>
      </p>
    </aside>
  );
}
