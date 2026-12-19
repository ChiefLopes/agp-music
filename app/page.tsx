import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import HomeAlbumSection from "@/components/sections/HomeAlbumSection";
import MissionPillars from "@/components/sections/MissionPillars";
import QuoteStrip from "@/components/sections/QuoteStrip";
import BookingCTA from "@/components/sections/BookingCTA";
import Section from "@/components/ui/Section";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import IllustratedBackdrop from "@/components/ui/IllustratedBackdrop";
import { commission, group } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AGP Music — Assemblage of Gospel Propellers | BCS Gospel Music",
  description:
    "Official site of AGP Music (Assemblage of Gospel Propellers) — Brotherhood of the Cross and Star (BCS) white garment gospel music propagating and propelling the Gospel through song. Stream 'Prophecy Fulfilled' now.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <HomeAlbumSection />

      {/* Calling & Convictions */}
      <Section className="bg-canvas">
        <IllustratedBackdrop variant="story" />

        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel accent="crimson">Our Calling</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
              Three pillars.{" "}
              <span className="italic text-sapphire dark:text-gold-light">One sound.</span>
            </h2>
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ink-muted">
              {group.fullName} began as a conviction before it was ever a sound — a
              Brotherhood of the Cross and Star (BCS) white garment gospel collective set
              apart to propagate and propel the message of Christ from the sanctuary into
              every place it reaches.
            </p>
          </div>

          <Button href="/about" variant="gold" className="shrink-0 self-start md:self-auto">
            Read Our Story
          </Button>
        </Reveal>

        <div className="mt-10">
          <MissionPillars />
        </div>
      </Section>

      {/* Scripture Commission */}
      <QuoteStrip
        label={commission.label}
        quote={commission.scripture}
        cite={commission.reference}
      />

      <BookingCTA />
    </>
  );
}
