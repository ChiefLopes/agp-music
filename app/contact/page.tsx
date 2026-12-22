import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ContactFormClient from "@/components/contact/ContactFormClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Book AGP Music — Contact & Ministry Inquiries",
  description:
    "Invite Assemblage of Gospel Propellers (AGP Music) for church services, concerts, conferences, and gospel worship events.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Bookings & Inquiries"
        title="Bring AGP Music to your gathering."
        subtitle="For church services, worship concerts, conferences, and ministry invitations worldwide."
      />

      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <ContactFormClient />
      </section>
    </>
  );
}
