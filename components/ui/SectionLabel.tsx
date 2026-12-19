import { cn } from "@/lib/utils";

type Accent = "gold" | "crimson" | "sapphire";

type Props = {
  children: React.ReactNode;
  accent?: Accent;
  className?: string;
};

const accentStyles: Record<Accent, string> = {
  gold: "bg-gold text-sapphire-deep",
  crimson: "bg-crimson text-cream",
  sapphire: "bg-sapphire text-cream",
};

/** Lively cartoon sticker badge for section kickers. */
export default function SectionLabel({
  children,
  accent = "gold",
  className,
}: Props) {
  return (
    <span
      className={cn(
        "label-meta inline-flex items-center gap-2 rounded-full border-2 border-outline px-3.5 py-1 shadow-cartoon-sm",
        accentStyles[accent],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" aria-hidden="true" />
      {children}
    </span>
  );
}
