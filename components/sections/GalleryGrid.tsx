"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { galleryShowcase, liveArchiveItems } from "@/lib/data";
import { easeEditorial, staggerContainer, viewportOnce } from "@/lib/motion";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * Visual archive showcasing authentic AGP Music artwork & brand emblem
 * inside cartoon poster frames.
 */
export default function GalleryGrid() {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-12">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="grid gap-8 lg:grid-cols-12"
      >
        {galleryShowcase.map((item, idx) => (
          <motion.figure
            key={item.id}
            variants={{
              hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 14 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, ease: easeEditorial },
              },
            }}
            className={cn(
              "cartoon-card-interactive overflow-hidden p-3 sm:p-4",
              idx === 0 ? "lg:col-span-7" : "lg:col-span-5",
            )}
          >
            <div className="relative aspect-square overflow-hidden rounded-xl border-2 border-outline bg-surface">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
                priority={idx === 0}
              />
            </div>

            <figcaption className="mt-4 px-1 pb-1">
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "label-meta rounded-lg border-2 border-outline px-2.5 py-0.5 text-[10px]",
                    idx === 0 ? "bg-crimson text-cream" : "bg-sapphire text-cream",
                  )}
                >
                  {item.category}
                </span>
                <span className="label-meta tabular-nums text-ink-subtle">{item.year}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-ink">
                {item.title}
              </h2>
              <p className="mt-1.5 font-body text-sm leading-relaxed text-ink-muted">
                {item.caption}
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>

      {liveArchiveItems.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {liveArchiveItems.map((item) => (
            <figure key={item.id} className="cartoon-card-interactive overflow-hidden p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border-2 border-outline">
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 px-1 font-body text-sm font-semibold text-ink-muted">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="cartoon-card flex flex-col items-start justify-between gap-6 bg-surface p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <span className="label-meta rounded-full border-2 border-outline bg-gold px-3 py-1 text-sapphire-deep">
              Live Ministry Archive
            </span>
            <h3 className="mt-4 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Concert &amp; studio photography coming soon.
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink-muted">
              As AGP Music ministers across churches, conferences, and gatherings, new
              live moments will be archived here.
            </p>
          </div>
          <Button href="/contact" variant="primary" className="shrink-0">
            Invite AGP Music
          </Button>
        </div>
      )}
    </div>
  );
}
