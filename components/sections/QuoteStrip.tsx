import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Props = {
  label?: string;
  quote: string;
  cite?: string;
  className?: string;
};

/** Vibrant Royal Sapphire & Gold scripture banner — high contrast in both light & dark modes. */
export default function QuoteStrip({ label, quote, cite, className }: Props) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-y-2 border-outline bg-sapphire px-5 py-20 text-cream dark:bg-sapphire-dark sm:px-8 sm:py-28",
        className,
      )}
    >
      {/* Logo-color ambient glow + halftone texture */}
      <div
        className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-crimson/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-gold/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="bg-halftone pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <Reveal className="relative z-10 mx-auto max-w-4xl text-center">
        {label && (
          <span className="label-meta inline-flex items-center gap-2 rounded-full border-2 border-gold bg-sapphire-deep px-4 py-1 text-gold-light shadow-cartoon-sm">
            {label}
          </span>
        )}

        <div className="mt-6 font-display text-5xl leading-none text-gold-light" aria-hidden="true">
          “
        </div>

        <blockquote className="mt-2 font-display text-3xl font-bold italic leading-tight text-cream text-balance sm:text-4xl lg:text-5xl">
          {quote}
        </blockquote>

        {cite && (
          <div className="mt-8 inline-block rotate-1">
            <cite className="not-italic label-meta rounded-xl border-2 border-sapphire-deep bg-gold px-4 py-1.5 text-sapphire-deep shadow-cartoon-sm">
              {cite}
            </cite>
          </div>
        )}
      </Reveal>
    </section>
  );
}
