import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
};

/** Standard page section with generous vertical rhythm and relative positioning for backdrops. */
export default function Section({ children, className, innerClassName, id }: Props) {
  return (
    <section
      id={id}
      className={cn("relative overflow-hidden px-5 py-16 sm:px-8 sm:py-24", className)}
    >
      <div className={cn("relative z-10 mx-auto max-w-6xl", innerClassName)}>
        {children}
      </div>
    </section>
  );
}
