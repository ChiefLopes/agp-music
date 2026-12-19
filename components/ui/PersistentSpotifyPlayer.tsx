"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { album } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Enough vertical space for the Spotify album header + all 8 tracks with zero scroll. */
const INLINE_IFRAME_HEIGHT = 680;
const HEADER_BAR_HEIGHT = 44;
/** Total reserved slot height including 2px top + 2px bottom cartoon border. */
export const INLINE_SLOT_HEIGHT = INLINE_IFRAME_HEIGHT + HEADER_BAR_HEIGHT + 4;

const FLOATING_COMPACT_HEIGHT = 152;
const FLOATING_EXPANDED_HEIGHT = 560;

type SlotRect = {
  top: number;
  left: number;
  width: number;
};

type SpotifyPlayerContextValue = {
  registerSlot: (el: HTMLDivElement | null) => void;
  isOpen: boolean;
  toggleOpen: () => void;
  isDockedInline: boolean;
  dockToSlot: () => void;
};

const SpotifyPlayerContext = createContext<SpotifyPlayerContextValue>({
  registerSlot: () => {},
  isOpen: false,
  toggleOpen: () => {},
  isDockedInline: false,
  dockToSlot: () => {},
});

export function useSpotifyPlayer() {
  return useContext(SpotifyPlayerContext);
}

/**
 * Mounts ONE single persistent Spotify <iframe> at the root layout level so
 * music never stops or reloads when navigating across pages.
 *
 * - On mobile (<768px) on mount: anchored cleanly at bottom-right as a bold
 *   toggle pill (`♪ Play Music`) that expands upward when tapped.
 * - On desktop (>=768px) on mount: immediately visible and accessible at the
 *   bottom-right (`w-[400px]`) with `All 8` / `Mini` and Hide controls, plus a
 *   `♪ Player` toggle button in the Navbar.
 * - When `<SpotifyPlayerSlot />` scrolls into view on `/` or `/music` (and the
 *   user hasn't minimized or pinned floating), the exact same iframe docks
 *   inline at full 8-track height (680px) with zero scrolling.
 */
export function SpotifyPlayerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const [slotEl, setSlotEl] = useState<HTMLDivElement | null>(null);
  const [slotRect, setSlotRect] = useState<SlotRect | null>(null);
  const [slotInView, setSlotInView] = useState(false);

  const [mounted, setMounted] = useState(false);
  const [minimized, setMinimized] = useState(true);
  const [playerActivated, setPlayerActivated] = useState(false);
  const [floatingMode, setFloatingMode] = useState<"compact" | "expanded">(
    "compact",
  );
  const [forceFloating, setForceFloating] = useState(false);

  // Viewport-aware initial state after mount to prevent hydration mismatch.
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    setMinimized(isMobile);
    setMounted(true);
  }, []);

  // Reset floating override on route navigation so /music & / can dock naturally.
  useEffect(() => {
    setForceFloating(false);
  }, [pathname]);

  const registerSlot = useCallback((el: HTMLDivElement | null) => {
    setSlotEl(el);
    if (!el) {
      setSlotRect(null);
      setSlotInView(false);
    }
  }, []);

  // Measure slot position relative to the layout wrapper.
  useLayoutEffect(() => {
    if (!slotEl || !containerRef.current) {
      setSlotRect(null);
      return;
    }

    const measure = () => {
      if (!slotEl || !containerRef.current) return;
      const s = slotEl.getBoundingClientRect();
      const c = containerRef.current.getBoundingClientRect();
      if (s.width <= 0) return;
      setSlotRect({
        top: s.top - c.top,
        left: s.left - c.left,
        width: s.width,
      });
    };

    measure();

    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro) {
      ro.observe(slotEl);
      ro.observe(containerRef.current);
    }

    window.addEventListener("resize", measure);
    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    return () => {
      cancelled = true;
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [slotEl, pathname]);

  // Track whether the inline slot is currently visible on screen.
  useEffect(() => {
    if (!slotEl) {
      setSlotInView(false);
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      setSlotInView(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        setSlotInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.12 },
    );
    io.observe(slotEl);

    return () => io.disconnect();
  }, [slotEl]);

  const isInline = Boolean(
    mounted && slotEl && slotRect && slotInView && !minimized && !forceFloating,
  );
  const isFloating = !isInline;
  const isOpen = mounted && !minimized;

  const toggleOpen = useCallback(() => {
    setMinimized((prev) => {
      if (prev) setPlayerActivated(true);
      return !prev;
    });
  }, []);

  const dockToSlot = useCallback(() => {
    setForceFloating(false);
    setMinimized(false);
    setPlayerActivated(true);
  }, []);

  const iframeHeight = isInline
    ? INLINE_IFRAME_HEIGHT
    : floatingMode === "expanded"
      ? FLOATING_EXPANDED_HEIGHT
      : FLOATING_COMPACT_HEIGHT;

  const wrapperStyle: React.CSSProperties | undefined = isInline
    ? {
        position: "absolute",
        top: slotRect!.top,
        left: slotRect!.left,
        width: slotRect!.width,
        zIndex: 20,
      }
    : undefined;

  return (
    <SpotifyPlayerContext.Provider
      value={{
        registerSlot,
        isOpen,
        toggleOpen,
        isDockedInline: isInline,
        dockToSlot,
      }}
    >
      <div
        ref={containerRef}
        className="relative flex min-h-[100dvh] flex-col"
      >
        {children}

        {/* Single persistent Spotify player — never unmounts on route change */}
        <div
          style={wrapperStyle}
          className={cn(
            "cartoon-card overflow-hidden transition-opacity duration-150",
            !mounted && "pointer-events-none fixed bottom-4 right-4 z-40 opacity-0",
            mounted &&
              isFloating &&
              minimized &&
              "fixed bottom-4 right-4 z-40 w-auto rounded-full md:bottom-6 md:right-6",
            mounted &&
              isFloating &&
              !minimized &&
              "fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] max-w-[380px] md:bottom-6 md:right-6 md:w-[400px] md:max-w-[400px]",
          )}
        >
          {/* Header bar */}
          {isFloating && minimized ? (
            <button
              type="button"
              onClick={() => {
                setPlayerActivated(true);
                setMinimized(false);
              }}
              className="flex h-12 items-center gap-2.5 bg-gold px-4 pr-5 text-left text-sapphire-deep transition-colors hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
              aria-label={`Open ${album.title} music player`}
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-outline bg-crimson text-xs font-extrabold text-cream"
                aria-hidden="true"
              >
                ♪
              </span>
              <span className="label-meta whitespace-nowrap text-[11px] sm:hidden">
                Play Music
              </span>
              <span className="label-meta hidden whitespace-nowrap text-[11px] sm:inline">
                {album.title} · Player
              </span>
            </button>
          ) : (
            <div className="flex h-[44px] items-center justify-between gap-2 border-b-2 border-outline bg-surface px-3.5">
              <div className="flex min-w-0 items-center gap-2">
                <div
                  className="flex shrink-0 items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="h-2.5 w-2.5 rounded-full border border-outline bg-crimson" />
                  <span className="h-2.5 w-2.5 rounded-full border border-outline bg-gold" />
                  <span className="h-2.5 w-2.5 rounded-full border border-outline bg-sapphire" />
                </div>
                <span className="label-meta truncate text-[10px] text-ink-muted">
                  Now Playing · {album.title}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {isInline ? (
                  <button
                    type="button"
                    onClick={() => setForceFloating(true)}
                    aria-label="Float player at bottom right"
                    title="Float player"
                    className="flex h-7 items-center rounded-md border border-outline bg-card px-2 label-meta text-[10px] text-ink transition-colors hover:bg-gold hover:text-sapphire-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    Float
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setFloatingMode((m) =>
                        m === "compact" ? "expanded" : "compact",
                      )
                    }
                    aria-label={
                      floatingMode === "compact"
                        ? "Expand all 8 tracks"
                        : "Switch to mini player"
                    }
                    title={
                      floatingMode === "compact"
                        ? "Expand all 8 tracks"
                        : "Switch to mini player"
                    }
                    className="flex h-7 items-center rounded-md border border-outline bg-card px-2 label-meta text-[10px] text-ink transition-colors hover:bg-gold hover:text-sapphire-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {floatingMode === "compact" ? "All 8" : "Mini"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  aria-label="Minimize player"
                  title="Minimize player"
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-outline bg-card text-xs font-bold text-ink transition-colors hover:bg-crimson hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  —
                </button>
              </div>
            </div>
          )}

          {/* Iframe container — collapses visually when minimized without unmounting */}
          <div
            className={cn(
              "w-full bg-sapphire-deep",
              isFloating &&
                minimized &&
                "pointer-events-none h-0 w-0 overflow-hidden opacity-0",
            )}
            style={
              isFloating && minimized
                ? undefined
                : {
                    height: iframeHeight,
                    maxHeight: isFloating ? "calc(100dvh - 8.5rem)" : undefined,
                  }
            }
          >
            {playerActivated ? (
              <iframe
                title={`${album.title} — Spotify player`}
                src={album.spotifyEmbedUrl}
                width="100%"
                height={iframeHeight}
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="block w-full bg-sapphire-deep"
                style={{
                  height: iframeHeight,
                  maxHeight: isFloating ? "calc(100dvh - 8.5rem)" : undefined,
                }}
              />
            ) : (
              <div
                className="flex w-full flex-col items-center justify-center gap-3 bg-sapphire-deep p-5 text-center text-cream"
                style={{
                  height: iframeHeight,
                  maxHeight: isFloating ? "calc(100dvh - 8.5rem)" : undefined,
                }}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={album.coverArt}
                    alt={`${album.title} cover art`}
                    width={isInline ? 120 : 64}
                    height={isInline ? 120 : 64}
                    className="rounded-lg border-2 border-gold object-cover"
                  />
                  {!isInline && (
                    <div className="min-w-0 text-left">
                      <p className="truncate font-display text-sm font-bold text-cream">
                        {album.title}
                      </p>
                      <p className="label-meta text-[10px] text-gold">
                        8 Tracks · Spotify
                      </p>
                    </div>
                  )}
                </div>
                {isInline && (
                  <div>
                    <p className="font-display text-2xl font-extrabold text-cream">
                      {album.title}
                    </p>
                    <p className="mt-1 label-meta text-xs text-gold">
                      8 Tracks · Stream on Spotify
                    </p>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setPlayerActivated(true)}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-outline bg-gold px-5 py-2 label-meta text-xs font-extrabold text-sapphire-deep transition-colors hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                >
                  <span aria-hidden="true">▶</span>
                  Load Spotify Player
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </SpotifyPlayerContext.Provider>
  );
}

/**
 * Reserves exact full-height space inside `/` and `/music` where the single
 * persistent Spotify player docks inline when scrolled into view.
 */
export function SpotifyPlayerSlot() {
  const { registerSlot, isDockedInline, dockToSlot } = useSpotifyPlayer();
  const slotRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = slotRef.current;
    registerSlot(el);
    return () => registerSlot(null);
  }, [registerSlot]);

  return (
    <div
      ref={slotRef}
      style={{ height: INLINE_SLOT_HEIGHT }}
      className="flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-outline/40 bg-card/60 p-8 text-center"
    >
      {!isDockedInline && (
        <div className="max-w-xs space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-outline bg-gold text-2xl font-extrabold text-sapphire-deep shadow-cartoon-sm">
            ♪
          </div>
          <h3 className="font-display text-2xl font-extrabold text-ink">
            {album.title} Player
          </h3>
          <p className="font-body text-sm leading-relaxed text-ink-muted">
            The music player is floating or minimized so you can listen across
            every page.
          </p>
          <button
            type="button"
            onClick={dockToSlot}
            className="inline-flex items-center justify-center rounded-xl border-2 border-outline bg-crimson px-5 py-2.5 label-meta text-cream shadow-cartoon-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-crimson-light hover:shadow-cartoon active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            Dock Full 8-Track Player Here
          </button>
        </div>
      )}
    </div>
  );
}
