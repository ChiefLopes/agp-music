import { missionPillars } from "@/lib/data";

export default function BentoStorySection() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mb-14 max-w-2xl">
        <p className="eyebrow text-sapphire dark:text-gold-light">
          Foundations
        </p>
        <h2 className="mt-3 font-display text-3xl font-normal leading-tight tracking-tightDisplay text-ink sm:text-5xl">
          Built on faith, shaped by sound, sent with purpose.
        </h2>
      </div>

      {/* Pure Editorial Hairline Columns — zero boxed card clutter */}
      <div className="grid gap-12 md:grid-cols-3 md:gap-10">
        {missionPillars.map((pillar) => (
          <div
            key={pillar.id}
            className="border-t border-line-strong pt-7"
          >
            <span className="text-xs font-semibold tabular-nums text-crimson dark:text-gold-light">
              {pillar.numeral}
            </span>
            <h3 className="mt-4 font-display text-2xl font-normal text-ink">
              {pillar.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {pillar.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
