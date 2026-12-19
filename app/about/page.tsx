import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import Section from "@/components/ui/Section";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import QuoteStrip from "@/components/sections/QuoteStrip";
import MembersGrid from "@/components/sections/MembersGrid";
import BookingCTA from "@/components/sections/BookingCTA";
import IllustratedBackdrop from "@/components/ui/IllustratedBackdrop";
import { about, group } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About AGP Music — BCS Gospel Propellers",
  description:
    "Discover the story, mission, and faith convictions of Assemblage of Gospel Propellers (AGP Music), a Brotherhood of the Cross and Star (BCS) white garment gospel music group propagating the Gospel.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={about.heroTitle}
        subtitle={about.heroSubtitle}
      />

      <Section className="bg-canvas">
        <IllustratedBackdrop variant="story" />

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <SectionLabel accent="crimson">{about.storyLabel}</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink sm:text-5xl">
              {about.storyHeading}
            </h2>
            <div className="mt-7 space-y-5">
              {about.story.map((paragraph, i) => (
                <p
                  key={i}
                  className="font-body text-base leading-relaxed text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-5">
            <div className="cartoon-card mx-auto max-w-md overflow-hidden p-4 sm:p-5 lg:max-w-none">
              <div className="relative aspect-square overflow-hidden rounded-xl border-2 border-outline bg-surface">
                <Image
                  src={about.storyImage}
                  alt={`${group.fullName} crest`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover"
                />
              </div>
              <div className="mt-5 border-t-2 border-line pt-4 text-center">
                <p className="font-display text-2xl font-bold italic text-ink">
                  “{group.mission}”
                </p>
                <span className="mt-2 inline-block rounded-lg border-2 border-outline bg-gold px-3 py-0.5 label-meta text-[10px] text-sapphire-deep">
                  {group.shortName} · Est. {group.est}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <QuoteStrip
        label={about.mandate.label}
        quote={about.mandate.scripture}
        cite={about.mandate.reference}
      />

      <Section className="bg-surface">
        <IllustratedBackdrop variant="music" />
        <Reveal className="mb-10">
          <SectionLabel accent="sapphire">{about.membersLabel}</SectionLabel>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            {about.membersHeading}
          </h2>
        </Reveal>
        <MembersGrid />
      </Section>

      <BookingCTA />
    </>
  );
}
