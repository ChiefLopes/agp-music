import type { Metadata } from "next";
import Image from "next/image";
import { FaApple, FaSpotify } from "react-icons/fa";
import { SiYoutubemusic } from "react-icons/si";
import PageHeader from "@/components/ui/PageHeader";
import TrackShowcase from "@/components/home/TrackShowcase";
import { album } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Music — Prophecy Fulfilled Debut Album",
  description:
    "Stream Prophecy Fulfilled, the eight-track debut album from Assemblage of Gospel Propellers (AGP Music), on Spotify, Apple Music, and YouTube Music.",
  path: "/music",
});

export default function MusicPage() {
  return (
    <>
      <PageHeader
        eyebrow={`Debut Album · ${album.year}`}
        title={album.title}
        subtitle={album.description}
        tone="dark"
      />

      <section className="mx-auto max-w-[1280px] px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="grid items-center gap-12 border-b border-line pb-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-2xl border border-line bg-surface shadow-frame lg:mx-0">
              <Image
                src={album.coverArt}
                alt={`${album.title} album artwork`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow text-ink-subtle">
              Available Worldwide · {album.trackCount} Tracks
            </p>
            <h2 className="mt-4 font-display text-3xl font-normal tracking-tightDisplay text-ink sm:text-5xl">
              Listen on your preferred platform.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
              Every song on <strong className="font-semibold text-ink">{album.title}</strong> is
              available to stream across major platforms, or select any track
              below to open the persistent player as you browse.
            </p>

            <div className="mt-9 flex flex-wrap gap-3.5">
              <a
                href={album.streaming.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <FaSpotify className="h-4 w-4" aria-hidden="true" />
                Spotify
              </a>
              <a
                href={album.streaming.appleMusic}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaApple className="h-4 w-4" aria-hidden="true" />
                Apple Music
              </a>
              <a
                href={album.streaming.youtubeMusic}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <SiYoutubemusic className="h-4 w-4" aria-hidden="true" />
                YouTube Music
              </a>
            </div>
          </div>
        </div>
      </section>

      <TrackShowcase />
    </>
  );
}
