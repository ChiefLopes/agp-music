"use client";

import { cn } from "@/lib/utils";
import { platformMap, type PlatformKey } from "./icons";

type Props = {
  platformKey: PlatformKey;
  href: string;
  subject?: string;
  compact?: boolean;
  className?: string;
};

/**
 * Tactile cartoon streaming platform button (Spotify / Apple Music / YouTube Music).
 */
export default function StreamingButton({
  platformKey,
  href,
  subject,
  compact = false,
  className,
}: Props) {
  const { Icon, label, brand } = platformMap[platformKey];
  const ariaLabel = subject ? `Listen to ${subject} on ${label}` : `Open on ${label}`;

  if (compact) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        title={label}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-xl border-2 border-outline bg-card shadow-cartoon-sm transition-all duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-surface hover:shadow-cartoon active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
          className,
        )}
      >
        <Icon className="h-4 w-4" style={{ color: brand }} aria-hidden="true" />
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-xl border-2 border-outline bg-card px-4 py-2.5 shadow-cartoon-sm transition-all duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-surface hover:shadow-cartoon active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
        className,
      )}
    >
      <Icon className="h-4 w-4 shrink-0" style={{ color: brand }} aria-hidden="true" />
      <span className="font-body text-xs sm:text-sm font-bold text-ink">{label}</span>
    </a>
  );
}
