"use client";

import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiPlay } from "react-icons/fi";
import { album, songs } from "@/lib/data";
import { useSpotifyPlayer } from "@/components/ui/PersistentSpotifyPlayer";

export default function TrackShowcase({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { openPlayer } = useSpotifyPlayer();

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-line pb-8 md:flex-row md:items-end">
        <div>
          <p className="eyebrow text-sapphire dark:text-gold-light">
            Tracklist · {album.trackCount} Recordings
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal tracking-tightDisplay text-ink sm:text-5xl">
            {album.title}
          </h2>
        </div>
        {compact && (
          <Link
            href="/music"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-refined text-ink-muted transition-colors hover:text-ink"
          >
            Full Album Details
            <FiArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>

      {/* Clean Editorial Hairline Ledger */}
      <ol className="divide-y divide-line border-b border-line">
        {songs.map((song) => (
          <li
            key={song.id}
            className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-surface/60 sm:px-3"
          >
            <div className="flex min-w-0 items-baseline gap-5 sm:gap-8">
              <span className="w-6 shrink-0 font-body text-xs font-semibold tabular-nums text-ink-subtle">
                {String(song.id).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-xl font-normal text-ink sm:text-2xl">
                  {song.title}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-4 sm:gap-6">
              {song.duration && (
                <span className="hidden text-xs font-medium tabular-nums text-ink-subtle sm:inline">
                  {song.duration}
                </span>
              )}
              <button
                type="button"
                onClick={openPlayer}
                aria-label={`Play ${song.title}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-all hover:border-sapphire hover:bg-sapphire hover:text-cream dark:hover:border-gold dark:hover:bg-gold dark:hover:text-sapphire-deep"
              >
                <FiPlay className="ml-0.5 h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <a
                href={song.streaming.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1 text-[11px] font-semibold uppercase tracking-refined text-ink-subtle transition-colors hover:text-ink sm:inline-flex"
              >
                Spotify
                <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
