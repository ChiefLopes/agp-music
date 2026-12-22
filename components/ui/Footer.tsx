import Link from "next/link";
import Image from "next/image";
import { FaApple, FaFacebookF, FaInstagram, FaSpotify, FaYoutube } from "react-icons/fa";
import { SiYoutubemusic } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";
import { album, group, isRealUrl, navLinks, socialLinks } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  const streamingItems = [
    { label: "Spotify", href: album.streaming.spotify, Icon: FaSpotify },
    { label: "Apple Music", href: album.streaming.appleMusic, Icon: FaApple },
    {
      label: "YouTube Music",
      href: album.streaming.youtubeMusic,
      Icon: SiYoutubemusic,
    },
  ];

  const socials = [
    { label: "Instagram", href: socialLinks.instagram, Icon: FaInstagram },
    { label: "YouTube", href: socialLinks.youtube, Icon: FaYoutube },
    { label: "Facebook", href: socialLinks.facebook, Icon: FaFacebookF },
  ].filter((s) => isRealUrl(s.href));

  return (
    <footer className="mt-auto border-t border-line bg-sapphire-deep text-cream">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top Inquiry Strip */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-cream/12 py-16 md:flex-row md:items-end md:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold-light">Ministry & Bookings</p>
            <h2 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tightDisplay text-cream sm:text-5xl">
              Invite AGP Music to your next service, concert, or conference.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-gold px-7 text-xs font-semibold uppercase tracking-refined text-sapphire-deep transition-colors hover:bg-gold-light"
          >
            Inquire Now
            <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <span className="relative h-11 w-11 overflow-hidden rounded-full border border-gold/40 bg-cream">
                <Image
                  src={group.logo}
                  alt={`${group.shortName} emblem`}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-display text-xl font-semibold text-cream">
                  {group.shortName}
                </p>
                <p className="text-xs text-cream/65">{group.fullName}</p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              {group.tagline} Rooted in Brotherhood of the Cross and Star (BCS)
              white garment gospel worship.
            </p>
            <a
              href={`mailto:${group.email}`}
              className="mt-5 inline-block border-b border-gold/50 pb-0.5 text-sm font-medium text-gold-light transition-colors hover:border-cream hover:text-cream"
            >
              {group.email}
            </a>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow text-cream/45">Navigate</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/80 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-cream/80 transition-colors hover:text-gold-light"
                >
                  Bookings
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow text-cream/45">Streaming</h3>
            <ul className="mt-5 space-y-3">
              {streamingItems.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-sm text-cream/80 transition-colors hover:text-gold-light"
                  >
                    <Icon className="h-3.5 w-3.5 text-gold/80" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow text-cream/45">Presence</h3>
            <p className="mt-5 text-sm text-cream/80">{group.location}</p>
            <p className="mt-1 text-xs text-cream/50">Est. {group.est}</p>
            {socials.length > 0 && (
              <div className="mt-5 flex items-center gap-2.5">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/20 text-cream/75 transition-colors hover:border-gold hover:text-gold-light"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/12 py-6 text-xs text-cream/50 sm:flex-row">
          <p>
            © {year} {group.fullName}. All rights reserved.
          </p>
          <p className="italic font-serif text-cream/60">
            “{group.mission}”
          </p>
        </div>
      </div>
    </footer>
  );
}
