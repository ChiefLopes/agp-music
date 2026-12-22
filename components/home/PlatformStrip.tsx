import { FaApple, FaSpotify } from "react-icons/fa";
import { SiYoutubemusic } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";
import { album } from "@/lib/data";

export default function PlatformStrip() {
  const platforms = [
    { label: "Spotify", href: album.streaming.spotify, Icon: FaSpotify },
    { label: "Apple Music", href: album.streaming.appleMusic, Icon: FaApple },
    {
      label: "YouTube Music",
      href: album.streaming.youtubeMusic,
      Icon: SiYoutubemusic,
    },
  ];

  return (
    <section className="border-y border-line bg-surface/60">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-5 px-5 py-6 sm:px-8 md:flex-row md:items-center">
        <p className="eyebrow text-ink-subtle">Stream {album.title} on</p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {platforms.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-muted transition-colors hover:text-ink"
            >
              <Icon
                className="h-4 w-4 text-sapphire transition-colors group-hover:text-crimson dark:text-gold-light"
                aria-hidden="true"
              />
              <span>{label}</span>
              <FiArrowUpRight
                className="h-3.5 w-3.5 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
