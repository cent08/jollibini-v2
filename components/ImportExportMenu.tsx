"use client";

import { useRef, useState } from "react";
import {
  Settings2,
  Download,
  Upload,
  RotateCcw,
  CheckCheck,
  EyeOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCollection } from "@/lib/store";

interface ExportPayload {
  app: "jollibini-v2-tracker";
  version: 1;
  exportedAt: string;
  owned: string[];
}

export function ImportExportMenu() {
  const { owned, markAll, resetCollection, importOwned } = useCollection();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const announce = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 4000);
  };

  const handleExport = () => {
    const payload: ExportPayload = {
      app: "jollibini-v2-tracker",
      version: 1,
      exportedAt: new Date().toISOString(),
      owned: Array.from(owned),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jollibini-v2-collection-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    announce("Collection exported as JSON.");
  };

  const handleImportFile = async (file: File) => {
    try {
      const parsed = JSON.parse(await file.text()) as Partial<ExportPayload>;
      if (!Array.isArray(parsed.owned)) {
        announce("Import failed: that file has no owned list.");
        return;
      }
      const count = importOwned(parsed.owned.filter((v) => typeof v === "string"));
      announce(`Imported ${count} owned collectible${count === 1 ? "" : "s"}.`);
    } catch {
      announce("Import failed: not valid JSON.");
    }
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="h-10 rounded-full border-line bg-bg-overlay/60 px-4 text-sm text-text-mid hover:text-text-hi"
            aria-label="Collection tools"
          >
            <Settings2 className="size-4" />
            <span className="hidden sm:inline">Tools</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="glass w-56 rounded-xl">
          <DropdownMenuItem onSelect={handleExport} className="gap-2">
            <Download className="size-4" /> Export collection (JSON)
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => fileInputRef.current?.click()}
            className="gap-2"
          >
            <Upload className="size-4" /> Import collection…
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => markAll(true)} className="gap-2">
            <CheckCheck className="size-4" /> Mark all owned
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => markAll(false)} className="gap-2">
            <EyeOff className="size-4" /> Mark all missing
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => setConfirmReset(true)}
            className="gap-2"
          >
            <RotateCcw className="size-4" /> Reset collection…
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Hidden file picker for import */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        aria-hidden
        tabIndex={-1}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleImportFile(file);
          e.target.value = "";
        }}
      />

      {/* Reset confirmation */}
      <Dialog open={confirmReset} onOpenChange={setConfirmReset}>
        <DialogContent className="glass rounded-2xl border-line">
          <DialogHeader>
            <DialogTitle className="font-display">
              Reset your collection?
            </DialogTitle>
            <DialogDescription>
              This clears all {owned.size} owned collectible
              {owned.size === 1 ? "" : "s"} and cannot be undone. Export a JSON
              backup first if you want to keep a copy.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setConfirmReset(false)}
              className="rounded-full"
            >
              Keep collection
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                resetCollection();
                setConfirmReset(false);
                announce("Collection reset.");
              }}
              className="rounded-full"
            >
              Reset everything
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Toast-style notice */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {notice && (
          <span className="glass rounded-full px-5 py-2.5 text-sm text-text-hi shadow-lg">
            {notice}
          </span>
        )}
      </div>
    </>
  );
}
