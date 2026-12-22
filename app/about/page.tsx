import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import { about, group, members } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About AGP Music — BCS Gospel Propellers",
  description:
    "Discover the story, mission, and faith convictions of Assemblage of Gospel Propellers (AGP Music), a Brotherhood of the Cross and Star (BCS) white garment gospel music group.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title={about.heroTitle}
        subtitle={about.heroSubtitle}
      />

      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow text-sapphire dark:text-gold-light">
              {about.storyLabel}
            </p>
            <h2 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tightDisplay text-ink sm:text-5xl">
              {about.storyHeading}
            </h2>
            <div className="mt-8 space-y-6 text-base leading-[1.75] text-ink-muted">
              {about.story.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <figure className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface p-4 shadow-soft">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-cream">
                <Image
                  src={about.storyImage}
                  alt={`${group.fullName} crest`}
                  fill
                  sizes="(max-width: 1024px) 85vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-5 border-t border-line pt-4">
              <p className="font-display text-xl italic text-ink">
                “{group.mission}”
              </p>
              <p className="mt-1 eyebrow text-ink-subtle">
                {group.shortName} · Est. {group.est}
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-y border-line bg-sapphire-deep text-cream">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8">
          <p className="eyebrow text-gold-light">{about.mandate.label}</p>
          <blockquote className="mt-6 font-display text-2xl font-normal italic leading-snug text-cream sm:text-4xl">
            “{about.mandate.scripture}”
          </blockquote>
          <p className="mt-6 eyebrow text-cream/55">
            {about.mandate.reference}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-12">
          <p className="eyebrow text-sapphire dark:text-gold-light">
            {about.membersLabel}
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal tracking-tightDisplay text-ink sm:text-5xl">
            {about.membersHeading}
          </h2>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member) => (
            <div key={member.id} className="border-t border-line-strong pt-6">
              <span className="text-xs font-semibold tabular-nums text-crimson dark:text-gold-light">
                {member.initials}
              </span>
              <h3 className="mt-3 font-display text-xl font-normal text-ink">
                {member.name}
              </h3>
              <p className="mt-1 eyebrow text-ink-subtle">{member.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {member.focus}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
