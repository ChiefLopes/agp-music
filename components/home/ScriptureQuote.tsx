import { commission } from "@/lib/data";

export default function ScriptureQuote() {
  return (
    <section className="border-t border-line bg-surface/50">
      <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 sm:py-24">
        <span
          aria-hidden="true"
          className="mx-auto block h-[1px] w-12 bg-gold"
        />
        <blockquote className="mt-8 font-display text-2xl font-normal italic leading-snug text-ink sm:text-4xl">
          “{commission.scripture}”
        </blockquote>
        <p className="mt-6 eyebrow text-ink-subtle">
          {commission.label} · {commission.reference}
        </p>
      </div>
    </section>
  );
}
