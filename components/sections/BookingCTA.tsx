import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import IllustratedBackdrop from "@/components/ui/IllustratedBackdrop";
import { group } from "@/lib/data";

/** Closing booking invitation inside a lively cartoon poster card. */
export default function BookingCTA() {
  return (
    <section className="relative overflow-hidden bg-canvas px-5 py-20 sm:px-8 sm:py-28">
      <IllustratedBackdrop variant="story" />

      <Reveal className="relative z-10 mx-auto max-w-3xl">
        <div className="cartoon-card overflow-hidden shadow-cartoon-lg">
          <div className="grid h-3 w-full grid-cols-3 border-b-2 border-outline" aria-hidden="true">
            <div className="bg-sapphire" />
            <div className="bg-crimson" />
            <div className="bg-gold" />
          </div>

          <div className="p-8 text-center sm:p-12">
            <div className="flex justify-center">
              <SectionLabel accent="crimson">Ministry &amp; Bookings</SectionLabel>
            </div>

            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink text-balance sm:text-5xl">
              Bring the sound to your gathering.
            </h2>

            <p className="mx-auto mt-4 max-w-lg font-body text-sm leading-relaxed text-ink-muted sm:text-base">
              Invite AGP Music for your next church service, concert, conference, or
              festival. Share your event details and our team will respond promptly.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact" variant="primary">
                Book AGP Music
              </Button>
              <Button href="/music" variant="gold">
                Explore the Album
              </Button>
            </div>

            <p className="mt-8 font-body text-xs font-medium text-ink-subtle">
              Direct email:{" "}
              <a
                href={`mailto:${group.email}`}
                className="font-bold text-sapphire underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-crimson dark:text-gold-light"
              >
                {group.email}
              </a>
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
