import Image from "next/image";
import { album } from "@/lib/data";
import { platforms } from "@/components/ui/icons";
import StreamingButton from "@/components/ui/StreamingButton";
import SectionLabel from "@/components/ui/SectionLabel";
import { VinylDiscIllustration } from "@/components/ui/CartoonDecor";

/**
 * Album feature card for the /music page.
 */
export default function AlbumCard() {
  return (
    <div className="cartoon-card grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-14">
      <div className="relative lg:col-span-5">
        <div className="pointer-events-none absolute -right-8 top-1/2 hidden w-44 -translate-y-1/2 sm:block">
          <VinylDiscIllustration />
        </div>
        <div className="relative z-10 mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl border-2 border-outline bg-surface shadow-cartoon lg:max-w-none">
          <Image
            src={album.coverArt}
            alt={`${album.title} — album cover`}
            fill
            sizes="(max-width: 1024px) 90vw, 440px"
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="lg:col-span-7">
        <SectionLabel accent="crimson">
          Debut Album · {album.year} · {album.trackCount} Tracks
        </SectionLabel>
        <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          {album.title}
        </h2>
        <p className="mt-4 max-w-prose font-body text-base leading-relaxed text-ink-muted">
          {album.description}
        </p>

        <div className="mt-8 border-t-2 border-line pt-6">
          <p className="label-meta text-ink-subtle">Stream Everywhere</p>
          <div className="mt-4 flex flex-wrap gap-3">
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
      </div>
    </div>
  );
}
