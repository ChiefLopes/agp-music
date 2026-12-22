import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { galleryShowcase, quotes } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Gallery — AGP Music Visuals & Crest",
  description:
    "Explore the official artwork, debut album visuals, and crest of Assemblage of Gospel Propellers (AGP Music).",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Visual Archive"
        title="Official Artwork & Identity"
        subtitle="The emblem, debut album imagery, and visual identity of Assemblage of Gospel Propellers."
      />

      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 md:grid-cols-2 md:gap-14">
          {galleryShowcase.map((item) => (
            <figure key={item.id}>
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 560px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-5 border-t border-line pt-4">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl font-normal text-ink">
                    {item.title}
                  </h2>
                  <span className="eyebrow shrink-0 text-ink-subtle">
                    {item.category} · {item.year}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-24 border-t border-line pt-16 text-center">
          <blockquote className="mx-auto max-w-2xl font-display text-2xl font-normal italic text-ink sm:text-3xl">
            “{quotes.gallery}”
          </blockquote>
          <p className="mt-4 eyebrow text-ink-subtle">{quotes.galleryRef}</p>
          <Link href="/contact" className="btn-secondary mt-8">
            Request Press or Event Coverage
          </Link>
        </div>
      </section>
    </>
  );
}
