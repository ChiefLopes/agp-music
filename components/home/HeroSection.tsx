"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiPlay } from "react-icons/fi";
import { album, group } from "@/lib/data";
import { useSpotifyPlayer } from "@/components/ui/PersistentSpotifyPlayer";

export default function HeroSection() {
  const { openPlayer } = useSpotifyPlayer();

  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gold" aria-hidden="true" />
            <p className="eyebrow text-ink-muted">
              {group.fullName} · Est. {group.est}
            </p>
          </div>

          <h1 className="mt-7 font-display text-[clamp(2.6rem,5.8vw,4.9rem)] font-normal leading-[1.03] tracking-tightDisplay text-ink text-balance">
            Worship crafted to carry{" "}
            <em className="italic text-sapphire dark:text-gold-light">
              the Gospel
            </em>{" "}
            forward.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Rooted in Brotherhood of the Cross and Star (BCS) white garment
            worship. Our debut album,{" "}
            <strong className="font-semibold text-ink">{album.title}</strong>,
            brings together eight original songs of reverence, proclamation, and
            hope.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button type="button" onClick={openPlayer} className="btn-primary">
              <FiPlay className="h-3.5 w-3.5" aria-hidden="true" />
              Listen to Album
            </button>
            <Link href="/contact" className="btn-secondary">
              Book Ministry
              <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Subtle Metadata Ledger */}
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
            <div>
              <dt className="eyebrow text-ink-subtle">Release</dt>
              <dd className="mt-1.5 font-display text-xl font-medium text-ink">
                {album.year}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-ink-subtle">Tracks</dt>
              <dd className="mt-1.5 font-display text-xl font-medium text-ink">
                {String(album.trackCount).padStart(2, "0")}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-ink-subtle">Tradition</dt>
              <dd className="mt-1.5 font-display text-xl font-medium text-ink">
                BCS
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Museum-Framed Artwork */}
        <div className="lg:col-span-5">
          <figure className="mx-auto max-w-md lg:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-surface shadow-frame">
              <Image
                src={album.coverArt}
                alt={`${album.title} — debut album cover artwork`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 480px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between border-b border-line pb-3 text-xs text-ink-subtle">
              <span className="font-medium text-ink">{album.title}</span>
              <span className="uppercase tracking-refined">
                Debut Album · {album.year}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
