import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import ContactInfo from "@/components/sections/ContactInfo";
import IllustratedBackdrop from "@/components/ui/IllustratedBackdrop";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Book AGP Music — Contact & Ministry Invitations",
  description:
    "Book AGP Music (Assemblage of Gospel Propellers) for Brotherhood of the Cross and Star (BCS) events, white garment gospel services, concerts, conferences, and gospel festivals.",
  path: "/contact",
  extraKeywords: ["Book AGP Music", "BCS Event Booking", "Gospel Concert Booking"],
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Bookings"
        title="Book AGP Music for your gathering."
        subtitle="Share the details of your church service, concert, conference, or festival and our team will be in touch."
      />

      <Section className="bg-canvas">
        <IllustratedBackdrop variant="story" />
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-5">
            <ContactInfo />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
