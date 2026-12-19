"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { album, group } from "@/lib/data";
import Button from "@/components/ui/Button";
import StreamingButton from "@/components/ui/StreamingButton";
import IllustratedBackdrop from "@/components/ui/IllustratedBackdrop";
import {
  CartoonWaveDivider,
  HandDrawnUnderline,
  VinylDiscIllustration,
} from "@/components/ui/CartoonDecor";
import { platforms } from "@/components/ui/icons";
import { easeEditorial } from "@/lib/motion";

export default function HeroSection() {
  const reduce = useReducedMotion();

  const rise = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: easeEditorial, delay: i * 0.06 },
    }),
  };

  return (
    <section className="relative overflow-hidden bg-canvas pt-28 sm:pt-36">
      <IllustratedBackdrop variant="hero" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-14 sm:px-8 sm:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left expressive editorial column */}
          <div className="lg:col-span-7">
            <motion.div
              custom={0}
              variants={rise}
              initial="hidden"
              animate="show"
              className="inline-block -rotate-2"
            >
              <span className="label-meta inline-flex items-center gap-2 rounded-full border-2 border-outline bg-gold px-4 py-1.5 text-sapphire-deep shadow-cartoon-sm">
                <span aria-hidden="true">★</span>
                Debut Album Out Now · {album.trackCount} Tracks
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={rise}
              initial="hidden"
              animate="show"
              className="mt-6 font-display text-[2.75rem] font-extrabold leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-[4.35rem]"
            >
              Assemblage of{" "}
              <span className="relative inline-block italic text-crimson dark:text-crimson-light">
                Gospel
                <HandDrawnUnderline className="mt-0.5" />
              </span>{" "}
              <span className="text-sapphire dark:text-gold-light">Propellers</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={rise}
              initial="hidden"
              animate="show"
              className="mt-6 max-w-xl font-body text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              <span className="font-bold text-ink">{group.mission}</span>{" "}
              Carrying the Gospel of Jesus Christ from the sanctuary to the streets
              through vibrant worship and song.
            </motion.p>

            <motion.div
              custom={3}
              variants={rise}
              initial="hidden"
              animate="show"
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button href="/music" variant="primary">
                Listen to {album.title}
              </Button>
              <Button href="/contact" variant="sapphire">
                Book AGP Music
              </Button>
            </motion.div>

            <motion.div
              custom={4}
              variants={rise}
              initial="hidden"
              animate="show"
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <span className="label-meta mr-1 text-ink-subtle">Stream On:</span>
              {platforms.map((p) => (
                <StreamingButton
                  key={p.key}
                  platformKey={p.key}
                  href={album.streaming[p.key]}
                  subject={album.title}
                />
              ))}
            </motion.div>
          </div>

          {/* Right album sleeve + peeking spinning vinyl record */}
          <motion.div
            custom={2}
            variants={rise}
            initial="hidden"
            animate="show"
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:mr-4">
              {/* Peeking spinning vinyl illustration */}
              <div className="pointer-events-none absolute -right-12 top-1/2 hidden w-56 -translate-y-1/2 sm:block lg:-right-14 lg:w-64">
                <VinylDiscIllustration />
              </div>

              {/* Framed album sleeve */}
              <div className="relative z-10 -rotate-1 rounded-2xl border-2 border-outline bg-card p-2.5 shadow-cartoon-lg transition-transform duration-200 hover:rotate-0">
                <div className="relative aspect-square overflow-hidden rounded-xl border-2 border-outline bg-surface">
                  <Image
                    src={album.coverArt}
                    alt={`${album.title} — debut album artwork by ${group.fullName}`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2 px-1.5 pb-1">
                  <span className="rounded-lg border-2 border-outline bg-crimson px-2.5 py-0.5 label-meta text-[10px] text-cream">
                    {album.title}
                  </span>
                  <span className="label-meta tabular-nums text-ink-muted">
                    {album.year} · {album.trackCount} Tracks
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <CartoonWaveDivider fillClass="fill-surface" />
    </section>
  );
}
