"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { members } from "@/lib/data";
import { easeEditorial, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

const memberAccents = [
  { badge: "bg-sapphire text-cream", bar: "bg-sapphire" },
  { badge: "bg-crimson text-cream", bar: "bg-crimson" },
  { badge: "bg-gold text-sapphire-deep", bar: "bg-gold" },
  { badge: "bg-sapphire-light text-cream", bar: "bg-sapphire-light" },
];

/**
 * Renders portraits when member photos exist, or lively logo-colored cartoon role cards.
 */
export default function MembersGrid() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={staggerContainer}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {members.map((member, i) => {
        const accent = memberAccents[i % memberAccents.length];
        return (
          <motion.article
            key={member.id}
            variants={{
              hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 14 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.4, ease: easeEditorial },
              },
            }}
            className="cartoon-card-interactive flex flex-col overflow-hidden"
          >
            <div className={cn("h-2.5 w-full border-b-2 border-outline", accent.bar)} aria-hidden="true" />

            {member.image ? (
              <div className="relative aspect-[4/5] w-full overflow-hidden border-b-2 border-outline">
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            ) : null}

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span
                  className={cn(
                    "inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-outline font-display text-lg font-extrabold tabular-nums shadow-cartoon-sm",
                    accent.badge,
                  )}
                >
                  {member.initials}
                </span>

                <h3 className="mt-5 font-display text-2xl font-extrabold text-ink">
                  {member.name}
                </h3>
                <p className="mt-1 label-meta text-crimson dark:text-gold-light">
                  {member.role}
                </p>
              </div>

              <p className="mt-5 border-t-2 border-line pt-4 font-body text-sm leading-relaxed text-ink-muted">
                {member.focus}
              </p>
            </div>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
