"use client";

import { memo, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import confetti from "canvas-confetti";
import { Lock, Sparkles, Users, User, Star, Gem } from "lucide-react";
import { MEMBER_COLORS } from "@/lib/data/collectibles";
import type { Collectible } from "@/lib/types";
import { cn } from "@/lib/utils";

interface CollectibleCardProps {
  collectible: Collectible;
  owned: boolean;
  onToggle: (id: string) => void;
  /** Whether the official image file exists in /public; placeholder art renders otherwise. */
  imageAvailable?: boolean;
  /** Album view renders the card inside a sleeve pocket with tighter chrome. */
  compact?: boolean;
}

const EASE = [0.23, 1, 0.32, 1] as const;

function sparkleBurst(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  confetti({
    particleCount: 26,
    spread: 70,
    startVelocity: 18,
    gravity: 0.7,
    scalar: 0.7,
    ticks: 90,
    origin: {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    },
    colors: ["#e6b84f", "#fff4e4", "#f6bfc9", "#e31837"],
    disableForReducedMotion: true,
  });
}

/**
 * Premium placeholder shown until a real image file exists at the
 * collectible's `image` path. Styled after the official red
 * "JolliBINI Collectibles" sleeve with the member's accent color.
 */
function PlaceholderArt({ collectible }: { collectible: Collectible }) {
  const accent =
    collectible.variant === "group"
      ? "var(--gold)"
      : MEMBER_COLORS[collectible.members[0]];
  const initials =
    collectible.variant === "group"
      ? "OT8"
      : collectible.members.map((m) => m[0]).join("·");

  return (
    <div
      aria-hidden
      className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(120% 90% at 50% -20%, color-mix(in srgb, ${accent} 32%, transparent), transparent 60%),
          linear-gradient(165deg, var(--jolli-red) 0%, var(--jolli-red-deep) 78%)`,
      }}
    >
      {/* dotted flower texture, echoes the sleeve print */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `radial-gradient(color-mix(in srgb, var(--cream) 45%, transparent) 1px, transparent 1.5px)`,
          backgroundSize: "14px 14px",
        }}
      />
      <span className="font-display text-[0.6rem] uppercase tracking-[0.28em] text-cream/70">
        JolliBINI
      </span>
      <span
        className="font-display mt-1 text-4xl font-semibold leading-none text-cream drop-shadow-sm"
        style={{ color: `color-mix(in srgb, ${accent} 55%, var(--cream))` }}
      >
        {initials}
      </span>
      <span className="mt-2 flex items-center gap-1 text-[0.6rem] uppercase tracking-widest text-cream/60">
        {collectible.variant === "charm" ? (
          <Gem className="size-3" />
        ) : collectible.variant === "solo" ? (
          <User className="size-3" />
        ) : collectible.variant === "pair" ? (
          <Users className="size-3" />
        ) : (
          <Star className="size-3" />
        )}
        {collectible.variant === "charm" ? "Bag Charm" : "Photocard"}
      </span>
    </div>
  );
}

function CollectibleCardInner({
  collectible,
  owned,
  onToggle,
  imageAvailable = false,
  compact = false,
}: CollectibleCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const cardRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const rare = collectible.rarity === "rare";

  const handleToggle = () => {
    if (!owned && !reducedMotion && cardRef.current) {
      sparkleBurst(cardRef.current);
    }
    onToggle(collectible.id);
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      layout
      onClick={handleToggle}
      aria-pressed={owned}
      aria-label={`${collectible.title} — ${owned ? "owned. Press to mark as missing" : "missing. Press to mark as owned"}`}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.25, ease: EASE }}
      className={cn(
        "group/card relative flex w-full cursor-pointer flex-col overflow-hidden rounded-xl text-left",
        "bg-bg-raised transition-shadow duration-300",
        rare ? "foil-border" : "border border-line-soft",
        owned && "owned-glow",
      )}
    >
      {/* Artwork — 5:7 photocard ratio */}
      <div className="relative aspect-[5/7] w-full overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{
            filter: owned
              ? "grayscale(0) blur(0px)"
              : "grayscale(1) blur(2px)",
            opacity: owned ? 1 : 0.45,
            scale: owned ? 1 : 1.04,
          }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {!imageAvailable || imageFailed ? (
            <PlaceholderArt collectible={collectible} />
          ) : (
            <Image
              src={collectible.image}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              className="object-cover"
              onError={() => setImageFailed(true)}
            />
          )}
        </motion.div>

        {/* Lock overlay while missing */}
        <motion.div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center"
          animate={{ opacity: owned ? 0 : 1 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <span className="glass flex size-10 items-center justify-center rounded-full text-text-mid">
            <Lock className="size-4" />
          </span>
        </motion.div>

        {/* Owned badge */}
        <motion.span
          aria-hidden
          className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full bg-gold text-bg-base shadow-md"
          initial={false}
          animate={{
            scale: owned ? 1 : 0,
            rotate: owned ? 0 : -90,
          }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <Sparkles className="size-3.5" />
        </motion.span>

        {rare && <span className="holo-sheen" aria-hidden />}
      </div>

      {/* Caption — bag charms render image-only (title stays in the aria-label) */}
      {collectible.variant === "charm" ? null : (
      <div className={cn("flex flex-col gap-0.5 px-3 pb-3 pt-2.5", compact && "px-2 pb-2 pt-1.5")}>
        <span
          className={cn(
            "font-display font-medium leading-snug text-text-hi",
            compact ? "text-xs" : "text-sm",
          )}
        >
          {collectible.title}
        </span>
        <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.65rem] uppercase tracking-wider text-text-low">
          <span>
            {collectible.variant === "group"
              ? "All members"
              : collectible.members.join(" · ")}
            <span aria-hidden> • </span>
            {collectible.category}
          </span>
          {rare && (
            <span className="rounded-full bg-gold/15 px-1.5 py-px font-medium normal-case tracking-normal text-gold">
              Rare
            </span>
          )}
        </span>
      </div>
      )}
    </motion.button>
  );
}

export const CollectibleCard = memo(CollectibleCardInner);
