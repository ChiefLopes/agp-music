import { cn } from "@/lib/utils";

type Variant = "hero" | "music" | "story" | "subpage";

type Props = {
  variant?: Variant;
  className?: string;
};

/**
 * Multi-layered illustrated background combining all logo brand colors
 * (Sapphire, Crimson, Gold) with halftone dots, vinyl grooves, musical staff curves,
 * and floating cartoon-outlined music notes & sparkles.
 */
export default function IllustratedBackdrop({ variant = "hero", className }: Props) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      {/* Multi-color radial logo washes */}
      {variant === "hero" && (
        <>
          <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-sapphire/15 blur-3xl dark:bg-sapphire-light/20" />
          <div className="absolute -right-20 top-12 h-[380px] w-[380px] rounded-full bg-crimson/15 blur-3xl dark:bg-crimson/25" />
          <div className="absolute bottom-0 left-1/3 h-[340px] w-[460px] rounded-full bg-gold/20 blur-3xl dark:bg-gold/15" />
        </>
      )}

      {variant === "music" && (
        <>
          <div className="absolute -left-16 bottom-0 h-[360px] w-[360px] rounded-full bg-gold/20 blur-3xl dark:bg-gold/15" />
          <div className="absolute -right-20 top-0 h-[380px] w-[380px] rounded-full bg-sapphire/15 blur-3xl dark:bg-sapphire-light/20" />
          <div className="absolute left-1/2 top-1/3 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-crimson/12 blur-3xl dark:bg-crimson/20" />
        </>
      )}

      {variant === "story" && (
        <>
          <div className="absolute -right-16 -top-16 h-[340px] w-[340px] rounded-full bg-gold/20 blur-3xl dark:bg-gold/15" />
          <div className="absolute -bottom-16 -left-16 h-[340px] w-[340px] rounded-full bg-crimson/12 blur-3xl dark:bg-crimson/20" />
        </>
      )}

      {variant === "subpage" && (
        <>
          <div className="absolute -left-16 -top-20 h-[300px] w-[300px] rounded-full bg-sapphire/15 blur-3xl dark:bg-sapphire-light/20" />
          <div className="absolute -right-12 top-0 h-[280px] w-[280px] rounded-full bg-gold/20 blur-3xl dark:bg-gold/15" />
        </>
      )}

      {/* Comic halftone dot texture */}
      <div className="bg-halftone absolute inset-0 opacity-80" />

      {/* Concentric vinyl groove rings (echoing AGPLogo.jpeg) */}
      <svg
        viewBox="0 0 420 420"
        className="absolute -right-28 -top-28 h-[360px] w-[360px] opacity-25 dark:opacity-20 sm:h-[460px] sm:w-[460px]"
        fill="none"
      >
        <circle cx="210" cy="210" r="190" stroke="#E5A922" strokeWidth="2" strokeDasharray="8 10" />
        <circle cx="210" cy="210" r="158" stroke="#1D44A8" strokeWidth="2" />
        <circle cx="210" cy="210" r="126" stroke="#C81D35" strokeWidth="2" strokeDasharray="14 8" />
        <circle cx="210" cy="210" r="94" stroke="#E5A922" strokeWidth="1.5" />
      </svg>

      {/* Sweeping musical staff ribbon */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-8 h-36 w-full opacity-20 dark:opacity-25 sm:h-44"
        fill="none"
      >
        <path
          d="M-40 160 C 260 60, 520 220, 860 120 C 1120 44, 1300 130, 1480 80"
          stroke="#1D44A8"
          strokeWidth="2.5"
        />
        <path
          d="M-40 182 C 260 82, 520 242, 860 142 C 1120 66, 1300 152, 1480 102"
          stroke="#E5A922"
          strokeWidth="2"
        />
        <path
          d="M-40 204 C 260 104, 520 264, 860 164 C 1120 88, 1300 174, 1480 124"
          stroke="#C81D35"
          strokeWidth="1.8"
          strokeDasharray="10 8"
        />
      </svg>

      {/* Floating cartoon-outlined musical note (left margin) */}
      <svg
        viewBox="0 0 72 72"
        className="animate-note-float absolute left-4 top-28 hidden h-12 w-12 opacity-85 lg:block xl:left-10"
        fill="none"
      >
        <path
          d="M30 50V18l24-5v29"
          stroke="var(--border-ink)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M30 24l24-5"
          stroke="#E5A922"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <ellipse cx="22" cy="52" rx="9" ry="7" fill="#C81D35" stroke="var(--border-ink)" strokeWidth="3" />
        <ellipse cx="46" cy="45" rx="9" ry="7" fill="#1D44A8" stroke="var(--border-ink)" strokeWidth="3" />
      </svg>

      {/* Floating 4-point gold comic sparkle (right/lower) */}
      <svg
        viewBox="0 0 48 48"
        className="animate-note-float absolute bottom-24 right-8 hidden h-10 w-10 opacity-90 md:block"
        style={{ animationDelay: "1.4s" }}
        fill="none"
      >
        <path
          d="M24 3 L28.5 19.5 L45 24 L28.5 28.5 L24 45 L19.5 28.5 L3 24 L19.5 19.5 Z"
          fill="#F7C948"
          stroke="var(--border-ink)"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </svg>

      {/* Floating single eighth note (upper middle-right) */}
      {variant === "hero" && (
        <svg
          viewBox="0 0 56 56"
          className="animate-note-float absolute right-[10%] top-28 hidden h-9 w-9 opacity-85 lg:block"
          style={{ animationDelay: "2.3s" }}
          fill="none"
        >
          <path
            d="M28 40V12c5 4 11 5 13 11"
            stroke="var(--border-ink)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx="21" cy="41" rx="8" ry="6.5" fill="#E5A922" stroke="var(--border-ink)" strokeWidth="3" />
        </svg>
      )}
    </div>
  );
}

