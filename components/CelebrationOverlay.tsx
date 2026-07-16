"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { motion, useReducedMotion } from "motion/react";
import { Trophy } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCollection } from "@/lib/store";
import type { Progress } from "@/lib/collection";

const PALETTE = ["#e31837", "#e6b84f", "#fff4e4", "#f6bfc9"];

function fireCelebration() {
  const end = Date.now() + 1600;
  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.7 },
      colors: PALETTE,
      disableForReducedMotion: true,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.7 },
      colors: PALETTE,
      disableForReducedMotion: true,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
  confetti({
    particleCount: 140,
    spread: 100,
    startVelocity: 34,
    origin: { x: 0.5, y: 0.6 },
    colors: PALETTE,
    disableForReducedMotion: true,
  });
}

export function CelebrationOverlay({ progress }: { progress: Progress }) {
  const { celebrationVisible, dismissCelebration } = useCollection();
  const reducedMotion = useReducedMotion();

  // Confetti side effect only — visibility itself is store-driven,
  // set by whichever action completed the collection.
  useEffect(() => {
    if (celebrationVisible && !reducedMotion) fireCelebration();
  }, [celebrationVisible, reducedMotion]);

  return (
    <Dialog
      open={celebrationVisible}
      onOpenChange={(open) => {
        if (!open) dismissCelebration();
      }}
    >
      <DialogContent className="glass max-w-md rounded-3xl border-line text-center">
        <DialogHeader className="items-center">
          <motion.div
            initial={reducedMotion ? false : { scale: 0, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
            className="foil-border mx-auto flex size-20 items-center justify-center rounded-full"
          >
            <Trophy className="size-9 text-gold" aria-hidden />
          </motion.div>
          <DialogTitle className="font-display pt-2 text-2xl">
            Congratulations!
          </DialogTitle>
          <DialogDescription className="text-base text-text-mid">
            You&apos;ve completed your JolliBINI V2 Collection! All{" "}
            {progress.total} photocards and bag charms are yours, BLOOM. 🌸
          </DialogDescription>
        </DialogHeader>
        <Button
          onClick={dismissCelebration}
          className="mx-auto mt-2 rounded-full bg-primary px-6 text-cream hover:bg-jolli-red-deep"
        >
          Back to the album
        </Button>
      </DialogContent>
    </Dialog>
  );
}
