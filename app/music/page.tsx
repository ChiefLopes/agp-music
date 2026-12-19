import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Section from "@/components/ui/Section";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import AlbumCard from "@/components/sections/AlbumCard";
import SpotifyEmbed from "@/components/sections/SpotifyEmbed";
import TrackList from "@/components/sections/TrackList";
import IllustratedBackdrop from "@/components/ui/IllustratedBackdrop";
import { album } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Music — Prophecy Fulfilled Album",
  description:
    "Stream 'Prophecy Fulfilled' by AGP Music (Assemblage of Gospel Propellers) — eight Brotherhood of the Cross and Star (BCS) white garment gospel songs on Spotify, Apple Music, and YouTube Music.",
  path: "/music",
});

export default function MusicPage() {
  return (
    <>
      <PageHero
        eyebrow="Discography"
        title="Our Music"
        subtitle="Songs of worship and proclamation from surrendered hearts."
      />

      <Section className="bg-canvas">
        <IllustratedBackdrop variant="story" />
        <Reveal>
          <AlbumCard />
        </Reveal>
      </Section>

      <Section className="border-t-2 border-outline bg-surface">
        <IllustratedBackdrop variant="music" />
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel accent="sapphire">Listen Now</SectionLabel>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-ink sm:text-4xl">
                Stream {album.title}
              </h2>
              <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted">
                Preview all eight tracks directly in the player below or open your
                preferred streaming platform.
              </p>
            </Reveal>
            <div className="mt-6">
              <SpotifyEmbed />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <SectionLabel accent="gold">Tracklist</SectionLabel>
              <span className="label-meta tabular-nums text-ink-subtle">
                {album.trackCount} Tracks
              </span>
            </div>
            <TrackList />
          </div>
        </div>
      </Section>
    </>
  );
}
