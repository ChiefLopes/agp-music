"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import IllustratedBackdrop from "@/components/ui/IllustratedBackdrop";
import { easeEditorial } from "@/lib/motion";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export default function PageHero({ eyebrow, title, subtitle }: Props) {
  const reduce = useReducedMotion();

  const variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 12 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: easeEditorial, delay: i * 0.06 },
    }),
  };

  return (
    <section className="relative overflow-hidden border-b-2 border-outline bg-surface pb-14 pt-28 sm:pb-20 sm:pt-36">
      <IllustratedBackdrop variant="subpage" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {eyebrow && (
          <motion.div custom={0} variants={variants} initial="hidden" animate="show">
            <SectionLabel accent="gold">{eyebrow}</SectionLabel>
          </motion.div>
        )}
        <motion.h1
          custom={eyebrow ? 1 : 0}
          variants={variants}
          initial="hidden"
          animate="show"
          className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink text-balance sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            custom={eyebrow ? 2 : 1}
            variants={variants}
            initial="hidden"
            animate="show"
            className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
