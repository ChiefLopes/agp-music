import type { IconType } from "react-icons";
import { SiSpotify, SiApplemusic, SiYoutubemusic } from "react-icons/si";
import { FaInstagram, FaYoutube, FaFacebookF } from "react-icons/fa6";

/* ------------------------------------------------------------------ */
/* Streaming platform metadata                                         */
/* ------------------------------------------------------------------ */

export type PlatformKey = "spotify" | "appleMusic" | "youtubeMusic";

export type Platform = {
  key: PlatformKey;
  label: string;
  Icon: IconType;
  /** Brand colour used for the icon glyph. */
  brand: string;
};

export const platforms: Platform[] = [
  { key: "spotify", label: "Spotify", Icon: SiSpotify, brand: "#1DB954" },
  { key: "appleMusic", label: "Apple Music", Icon: SiApplemusic, brand: "#FA57C1" },
  { key: "youtubeMusic", label: "YouTube Music", Icon: SiYoutubemusic, brand: "#FF0000" },
];

/** Lookup by key — lets client components resolve a platform from a string. */
export const platformMap: Record<PlatformKey, Platform> = {
  spotify: platforms[0],
  appleMusic: platforms[1],
  youtubeMusic: platforms[2],
};

/* Social icons keyed for the footer / contact page. */
export const socialIcons = {
  instagram: { label: "Instagram", Icon: FaInstagram },
  youtube: { label: "YouTube", Icon: FaYoutube },
  facebook: { label: "Facebook", Icon: FaFacebookF },
} as const;

/* ------------------------------------------------------------------ */
/* Inline mission icons (cross / music note / flame)                   */
/* ------------------------------------------------------------------ */

type SvgProps = React.SVGProps<SVGSVGElement>;

export function CrossIcon(props: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M10 2.5h4v5.5h5.5v4H14V21.5h-4V12H4.5V8H10V2.5Z" />
    </svg>
  );
}

export function NoteIcon(props: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </svg>
  );
}

export function FlameIcon(props: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 2.5c.5 3-1.5 4.5-3 6.5C7.3 11.2 6.5 13 6.5 15a5.5 5.5 0 0 0 11 0c0-2.2-1-4-2.5-5.5-.4 1-1.1 1.6-2 1.8.7-2.2.2-5-1-8.8Z" />
      <path d="M12 19.5a2.6 2.6 0 0 1-2.6-2.6c0-1 .6-1.9 1.4-2.6.5 1 1.2 1.3 2 1.6-.3 1 .1 2 .9 2.8a2.6 2.6 0 0 1-1.7.8Z" />
    </svg>
  );
}

export const missionIcons = {
  cross: CrossIcon,
  note: NoteIcon,
  flame: FlameIcon,
} as const;
