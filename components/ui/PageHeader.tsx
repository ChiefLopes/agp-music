type PageHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  tone?: "light" | "dark";
};

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  tone = "light",
}: PageHeaderProps) {
  const isDark = tone === "dark";

  return (
    <section
      className={
        isDark
          ? "border-b border-cream/10 bg-sapphire-deep text-cream"
          : "border-b border-line bg-surface/50 text-ink"
      }
    >
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-10 bg-gold" aria-hidden="true" />
          <p
            className={`eyebrow ${
              isDark ? "text-gold-light" : "text-ink-subtle"
            }`}
          >
            {eyebrow}
          </p>
        </div>
        <h1 className="mt-6 max-w-3xl font-display text-4xl font-normal leading-[1.06] tracking-tightDisplay sm:text-6xl">
          {title}
        </h1>
        <p
          className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${
            isDark ? "text-cream/75" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
