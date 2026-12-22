import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { group } from "@/lib/data";

export default function FeatureBand() {
  return (
    <section className="bg-sapphire-deep text-cream">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-square max-w-[340px] overflow-hidden rounded-2xl border border-gold/25 bg-cream p-3 shadow-frame lg:mx-0">
            <div className="relative h-full w-full overflow-hidden rounded-xl">
              <Image
                src={group.logo}
                alt={`${group.fullName} official emblem`}
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gold" aria-hidden="true" />
            <p className="eyebrow text-gold-light">Our Calling</p>
          </div>
          <h2 className="mt-6 font-display text-3xl font-normal leading-tight tracking-tightDisplay text-cream sm:text-5xl">
            “{group.mission}”
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
            Assemblage of Gospel Propellers began as a conviction before it was
            ever a sound. Within the Brotherhood of the Cross and Star (BCS), we
            gather around a single aim: carrying the message of Jesus Christ
            from the sanctuary into every heart willing to listen.
          </p>
          <div className="mt-10 flex flex-wrap gap-6">
            <Link
              href="/about"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-gold px-7 text-xs font-semibold uppercase tracking-refined text-sapphire-deep transition-colors hover:bg-gold-light"
            >
              Read Our Story
              <FiArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex h-12 items-center rounded-full border border-cream/25 px-7 text-xs font-semibold uppercase tracking-refined text-cream transition-colors hover:border-gold hover:text-gold-light"
            >
              View Archive
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
