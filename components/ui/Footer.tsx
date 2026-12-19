import Image from "next/image";
import Link from "next/link";
import { album, group, navLinks } from "@/lib/data";
import { platforms } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t-2 border-outline bg-surface">
      {/* Tricolor top accent strip from logo colors */}
      <div className="grid h-1.5 w-full grid-cols-3" aria-hidden="true">
        <div className="bg-sapphire" />
        <div className="bg-crimson" />
        <div className="bg-gold" />
      </div>

      <div className="bg-halftone relative mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Identity */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-outline shadow-cartoon-sm">
                <Image
                  src={group.logo}
                  alt="AGP Music crest"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-ink">
                  {group.fullName}
                </p>
                <span className="mt-1 inline-block rounded-md border border-outline bg-gold px-2 py-0.5 label-meta text-[10px] text-sapphire-deep">
                  {group.shortName}
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-ink-muted">
              <span className="font-bold text-ink">{group.mission}</span>{" "}
              Brotherhood of the Cross and Star (BCS) white garment gospel music
              propagating the Gospel through song.
            </p>
            <p className="mt-3 label-meta text-ink-subtle">
              Est. {group.est} · {group.location}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="label-meta text-sapphire dark:text-gold-light">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm font-semibold text-ink-muted transition-colors hover:text-crimson dark:hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="font-body text-sm font-semibold text-ink-muted transition-colors hover:text-crimson dark:hover:text-gold-light"
                >
                  Book Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Listen & Booking */}
          <div className="md:col-span-4">
            <p className="label-meta text-crimson dark:text-gold-light">
              Listen to {album.title}
            </p>
            <div className="mt-4 flex items-center gap-3">
              {platforms.map((p) => {
                const { Icon, label, brand } = p;
                return (
                  <a
                    key={p.key}
                    href={album.streaming[p.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${album.title} on ${label}`}
                    title={label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-outline bg-card shadow-cartoon-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-cartoon active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                  >
                    <Icon className="h-4 w-4" style={{ color: brand }} aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <div className="mt-6">
              <p className="label-meta text-ink-subtle">Bookings &amp; Inquiries</p>
              <a
                href={`mailto:${group.email}`}
                className="mt-1.5 inline-block font-body text-sm font-bold text-ink underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-crimson dark:hover:text-gold-light"
              >
                {group.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t-2 border-line pt-6 sm:flex-row sm:items-center">
          <p className="label-meta text-ink-subtle">
            © {year} {group.fullName}. All rights reserved.
          </p>
          <p className="label-meta text-ink-subtle">{group.hashtag}</p>
        </div>
      </div>
    </footer>
  );
}
