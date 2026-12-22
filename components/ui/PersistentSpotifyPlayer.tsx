"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import Image from "next/image";
import { FiDisc, FiMaximize2, FiMinimize2, FiPlay, FiX } from "react-icons/fi";
import { album } from "@/lib/data";
import { cn } from "@/lib/utils";

type SpotifyPlayerContextValue = {
  isOpen: boolean;
  toggleOpen: () => void;
  openPlayer: () => void;
};

const SpotifyPlayerContext = createContext<SpotifyPlayerContextValue>({
  isOpen: false,
  toggleOpen: () => {},
  openPlayer: () => {},
});

export function useSpotifyPlayer() {
  return useContext(SpotifyPlayerContext);
}

/**
 * Refined persistent Spotify player drawer.
 * Defers loading the heavy Spotify <iframe> until activated so initial load stays fast.
 */
export function SpotifyPlayerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activated, setActivated] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const openPlayer = useCallback(() => {
    setActivated(true);
    setIsOpen(true);
  }, []);

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => {
      if (!prev) setActivated(true);
      return !prev;
    });
  }, []);

  const iframeHeight = expanded ? 500 : 152;

  return (
    <SpotifyPlayerContext.Provider value={{ isOpen, toggleOpen, openPlayer }}>
      {children}

      {!isOpen && (
        <button
          type="button"
          onClick={openPlayer}
          aria-label={`Listen to ${album.title}`}
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 items-center gap-2.5 rounded-full border border-gold/40 bg-sapphire-deep/95 px-5 text-[11px] font-semibold uppercase tracking-refined text-cream shadow-frame backdrop-blur-md transition-all duration-200 hover:border-gold hover:bg-sapphire focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <FiDisc className="h-4 w-4 text-gold-light" aria-hidden="true" />
          <span>Listen</span>
        </button>
      )}

      <div
        className={cn(
          "fixed bottom-5 right-5 z-40 w-[calc(100vw-2.5rem)] max-w-[380px] overflow-hidden rounded-2xl border border-gold/30 bg-sapphire-deep text-cream shadow-frame transition-all duration-200",
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none h-0 translate-y-4 opacity-0 border-0 shadow-none",
        )}
        aria-hidden={!isOpen}
      >
        <div className="flex h-11 items-center justify-between gap-2 border-b border-cream/12 px-4">
          <div className="flex min-w-0 items-center gap-2">
            <FiDisc className="h-3.5 w-3.5 shrink-0 text-gold-light" aria-hidden="true" />
            <span className="truncate text-[11px] font-semibold uppercase tracking-refined text-cream/90">
              {album.title}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-label={expanded ? "Compact player" : "Expand all tracks"}
              title={expanded ? "Compact player" : "Expand all tracks"}
              className="flex h-7 w-7 items-center justify-center rounded-full text-cream/70 transition-colors hover:bg-cream/10 hover:text-cream"
            >
              {expanded ? (
                <FiMinimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <FiMaximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close player"
              className="flex h-7 w-7 items-center justify-center rounded-full text-cream/70 transition-colors hover:bg-cream/10 hover:text-cream"
            >
              <FiX className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="w-full bg-sapphire-night"
          style={{
            height: isOpen ? iframeHeight : 0,
            maxHeight: "calc(100dvh - 7rem)",
          }}
        >
          {activated ? (
            <iframe
              title={`${album.title} — Spotify player`}
              src={album.spotifyEmbedUrl}
              width="100%"
              height={iframeHeight}
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="block w-full bg-sapphire-night"
              style={{
                height: iframeHeight,
                maxHeight: "calc(100dvh - 7rem)",
              }}
            />
          ) : (
            <div className="flex h-full items-center justify-between gap-4 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-cream/15">
                  <Image
                    src={album.coverArt}
                    alt={`${album.title} cover art`}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-medium text-cream">
                    {album.title}
                  </p>
                  <p className="text-xs text-cream/60">8 Tracks · Spotify</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActivated(true)}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-gold px-4 text-[11px] font-semibold uppercase tracking-refined text-sapphire-deep hover:bg-gold-light"
              >
                <FiPlay className="h-3 w-3" aria-hidden="true" />
                Load
              </button>
            </div>
          )}
        </div>
      </div>
    </SpotifyPlayerContext.Provider>
  );
}
