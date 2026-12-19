import { cn } from "@/lib/utils";

/**
 * Sculpted cartoon wave divider transitioning cleanly between surface colors.
 */
export function CartoonWaveDivider({
  fillClass = "fill-surface",
  className,
}: {
  fillClass?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative w-full overflow-hidden leading-none", className)} aria-hidden="true">
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14"
      >
        <path
          d="M0,32 C240,68 480,4 720,34 C960,64 1200,12 1440,36 L1440,72 L0,72 Z"
          className={fillClass}
        />
        <path
          d="M0,32 C240,68 480,4 720,34 C960,64 1200,12 1440,36"
          fill="none"
          stroke="var(--border-ink)"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
}

/**
 * Playful hand-drawn wavy accent underline under headline words.
 */
export function HandDrawnUnderline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 18"
      preserveAspectRatio="none"
      className={cn("pointer-events-none block h-3 w-full", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 11 C 42 3, 76 16, 114 9 C 152 2, 184 15, 217 7"
        stroke="#E5A922"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M3 11 C 42 3, 76 16, 114 9 C 152 2, 184 15, 217 7"
        stroke="#C81D35"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="12 10"
      />
    </svg>
  );
}

/**
 * Illustrated cartoon vinyl record peeking out from behind an album sleeve.
 */
export function VinylDiscIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={cn("animate-vinyl-spin select-none", className)}
      fill="none"
      aria-hidden="true"
    >
      {/* Outer vinyl disc */}
      <circle cx="120" cy="120" r="114" fill="#102357" stroke="var(--border-ink)" strokeWidth="4" />
      {/* Groove rings */}
      <circle cx="120" cy="120" r="98" stroke="#3B6AE8" strokeWidth="2" strokeDasharray="18 10" />
      <circle cx="120" cy="120" r="82" stroke="#E5A922" strokeWidth="1.5" opacity="0.65" />
      <circle cx="120" cy="120" r="66" stroke="#3B6AE8" strokeWidth="1.5" strokeDasharray="24 12" />
      {/* Crimson center label */}
      <circle cx="120" cy="120" r="44" fill="#C81D35" stroke="var(--border-ink)" strokeWidth="3.5" />
      <circle cx="120" cy="120" r="34" stroke="#F7C948" strokeWidth="2" strokeDasharray="6 5" />
      {/* Center spindle */}
      <circle cx="120" cy="120" r="10" fill="#FBF6EC" stroke="var(--border-ink)" strokeWidth="3" />
    </svg>
  );
}

/**
 * Custom bold-outlined cartoon illustrations for the 3 Mission Pillars.
 */
export function PillarIllustration({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  if (id === "gospel") {
    return (
      <svg viewBox="0 0 64 64" className={cn("h-14 w-14", className)} fill="none" aria-hidden="true">
        {/* Starburst rays */}
        <path
          d="M32 4v7M32 53v7M8 26h7M49 26h7M14 11l5 5M45 11l-5 5"
          stroke="#E5A922"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Bold outlined cross */}
        <path
          d="M27 12h10v11h11v10H37v19H27V33H16V23h11V12Z"
          fill="#C81D35"
          stroke="var(--border-ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "music") {
    return (
      <svg viewBox="0 0 64 64" className={cn("h-14 w-14", className)} fill="none" aria-hidden="true">
        {/* Soundwave arcs */}
        <path
          d="M11 22c-3 4-3 10 0 14M53 20c3 4 3 10 0 14"
          stroke="#C81D35"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Double beamed note */}
        <path
          d="M24 44V16l22-5v27"
          stroke="var(--border-ink)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M24 22l22-5" stroke="#E5A922" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="18" cy="46" rx="8" ry="6" fill="#1D44A8" stroke="var(--border-ink)" strokeWidth="3" />
        <ellipse cx="40" cy="40" rx="8" ry="6" fill="#E5A922" stroke="var(--border-ink)" strokeWidth="3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className={cn("h-14 w-14", className)} fill="none" aria-hidden="true">
      {/* Globe */}
      <circle cx="32" cy="34" r="20" fill="#1D44A8" stroke="var(--border-ink)" strokeWidth="3" />
      <ellipse cx="32" cy="34" rx="9" ry="20" stroke="#F7C948" strokeWidth="2.4" />
      <path d="M13 34h38M16 25h32M16 43h32" stroke="#F7C948" strokeWidth="2.2" />
      {/* Flame spark at crest */}
      <path
        d="M32 6c2 4-2 6-2 9 0 2 1.8 3.5 3.5 3.5 2.5 0 4-2.5 2.5-6.5 3 2 5 5 5 8.5a9 9 0 0 1-18 0C23 15 27 10 32 6Z"
        fill="#E5A922"
        stroke="var(--border-ink)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

