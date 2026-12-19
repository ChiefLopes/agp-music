"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Song } from "@/lib/data";
import { platforms } from "@/components/ui/icons";
import StreamingButton from "@/components/ui/StreamingButton";
import { easeEditorial } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  song: Song;
  index: number;
};

const badgeColors = [
  "bg-sapphire text-cream",
  "bg-crimson text-cream",
  "bg-gold text-sapphire-deep",
];

/**
 * Single cartoon track row with logo-colored track number pill and streaming buttons.
 */
export default function SongCard({ song, index }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.li
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 10 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.35, ease: easeEditorial },
        },
      }}
      className="rounded-xl border-2 border-outline bg-card px-3.5 py-3 shadow-cartoon-sm transition-all duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-cartoon sm:px-4"
    >
      <div className="flex items-center gap-3.5 sm:gap-4">
        <span
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-outline font-display text-base font-extrabold tabular-nums",
            badgeColors[index % badgeColors.length],
          )}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="min-w-0 flex-1">
          <p className="truncate font-body text-sm font-bold text-ink sm:text-base">
            {song.title}
          </p>
          {song.duration && (
            <p className="mt-0.5 font-body text-xs font-medium tabular-nums text-ink-subtle">
              {song.duration}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {platforms.map((p) => (
            <StreamingButton
              key={p.key}
              platformKey={p.key}
              href={song.streaming[p.key]}
              subject={song.title}
              compact
            />
          ))}
        </div>
      </div>
    </motion.li>
  );
}
