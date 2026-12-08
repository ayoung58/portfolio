import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

type Props = {
  id: string;
  title?: string;
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
};

/** Consistent section shell: max ~960px, one vertical spacing scale, labelled heading. */
export function Section({ id, title, eyebrow, children, className }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={title ? `${id}-heading` : undefined}
      className={cn("mx-auto w-full max-w-content px-5 py-20 sm:px-8 sm:py-28", className)}
    >
      {title && (
        <Reveal className="mb-10 sm:mb-14">
          {eyebrow && <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent-text">{eyebrow}</p>}
          <h2 id={`${id}-heading`} className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </Reveal>
      )}
      {children}
    </section>
  );
}
