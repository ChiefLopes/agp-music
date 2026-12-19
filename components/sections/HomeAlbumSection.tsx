import Link from "next/link";
import { album } from "@/lib/data";
import { platforms } from "@/components/ui/icons";
import Section from "@/components/ui/Section";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import StreamingButton from "@/components/ui/StreamingButton";
import IllustratedBackdrop from "@/components/ui/IllustratedBackdrop";
import { CartoonWaveDivider } from "@/components/ui/CartoonDecor";
import SpotifyEmbed from "@/components/sections/SpotifyEmbed";
import TrackList from "@/components/sections/TrackList";

/**
 * Home page album showcase: playful cartoon player frame + 8-track list.
 */
export default function HomeAlbumSection() {
  return (
    <div className="relative bg-surface">
      <Section className="pb-14 pt-12 sm:pb-20 sm:pt-16">
        <IllustratedBackdrop variant="music" />

        <Reveal>
          <div className="relative z-10 flex flex-col gap-6 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel accent="sapphire">
                Debut Release · {album.year}
              </SectionLabel>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {album.title}
              </h2>
              <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-ink-muted sm:text-base">
                {album.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {platforms.map((p) => (
                <StreamingButton
                  key={p.key}
                  platformKey={p.key}
                  href={album.streaming[p.key]}
                  subject={album.title}
                />
              ))}
            </div>
          </div>
        </Reveal>

        <div className="relative z-10 mt-6 grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SpotifyEmbed />
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="label-meta text-ink-subtle">
                Tracklist · {album.trackCount} Songs
              </span>
              <Link
                href="/music"
                className="label-meta rounded-lg border-2 border-outline bg-gold px-3 py-1 text-sapphire-deep shadow-cartoon-sm transition-transform hover:-translate-y-0.5"
              >
                Full Music Page →
              </Link>
            </div>
            <TrackList />
          </div>
        </div>
      </Section>

      <CartoonWaveDivider fillClass="fill-canvas" />
    </div>
  );
}
