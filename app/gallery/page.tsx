import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Section from "@/components/ui/Section";
import GalleryGrid from "@/components/sections/GalleryGrid";
import QuoteStrip from "@/components/sections/QuoteStrip";
import IllustratedBackdrop from "@/components/ui/IllustratedBackdrop";
import { quotes } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Gallery — Visual Archive & Releases",
  description:
    "Official album artwork, emblem, and visual archive of AGP Music — Brotherhood of the Cross and Star (BCS) white garment gospel music.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Visual Archive"
        title="Moments & Releases"
        subtitle="Official artwork, brand emblems, and visual records of AGP Music."
      />

      <Section className="bg-canvas">
        <IllustratedBackdrop variant="story" />
        <GalleryGrid />
      </Section>

      <QuoteStrip quote={quotes.gallery} cite={quotes.galleryRef} />
    </>
  );
}
