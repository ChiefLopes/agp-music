"use client";

import { motion, useReducedMotion } from "framer-motion";
import { missionPillars } from "@/lib/data";
import { PillarIllustration } from "@/components/ui/CartoonDecor";
import { easeEditorial, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

const pillarStyles: Record<string, { badge: string; bar: string }> = {
  gospel: { badge: "bg-crimson text-cream", bar: "bg-crimson" },
  music: { badge: "bg-sapphire text-cream", bar: "bg-sapphire" },
  mission: { badge: "bg-gold text-sapphire-deep", bar: "bg-gold" },
};

/** 3 illustrated cartoon cards with bold logo colors. */
export default function MissionPillars() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={staggerContainer}
      className="grid gap-6 md:grid-cols-3"
    >
      {missionPillars.map((pillar) => {
        const style = pillarStyles[pillar.id] ?? pillarStyles.gospel;
        return (
          <motion.article
            key={pillar.id}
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
            <div className={cn("h-2.5 w-full border-b-2 border-outline", style.bar)} aria-hidden="true" />
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <PillarIllustration id={pillar.id} />
                <span
                  className={cn(
                    "label-meta rounded-lg border-2 border-outline px-2.5 py-1 tabular-nums shadow-cartoon-sm",
                    style.badge,
                  )}
                >
                  {pillar.numeral}
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                {pillar.title}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted">
                {pillar.body}
              </p>
            </div>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
