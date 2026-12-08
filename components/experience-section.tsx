import { experience } from "@/data/experience";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience" eyebrow="Work and teams">
      <ol className="relative ml-2 border-l border-border sm:ml-3">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.id} delay={Math.min(i, 3) * 0.05} className="relative pb-12 pl-7 last:pb-0 sm:pl-10">
            {/* Timeline dot */}
            <span
              aria-hidden
              className={cn(
                "absolute -left-[5px] top-2.5 size-[9px] rounded-full ring-4 ring-background",
                job.kind === "technical" ? "bg-gradient-to-br from-accent-from to-accent-to" : "bg-muted",
              )}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{job.title}</h3>
              <p className="font-mono text-xs text-muted">{job.dates}</p>
            </div>
            <p className="mt-1 text-muted">
              {job.org}
              {job.location ? `, ${job.location}` : ""}
            </p>

            <ul className="mt-4 space-y-2.5">
              {job.bullets.map((b) => (
                <li key={b} className="relative pl-4 text-[15px] text-foreground/90 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-2 before:bg-accent-text">
                  {b}
                </li>
              ))}
            </ul>

            {job.tech && (
              <ul aria-label="Tools" className="mt-4 flex flex-wrap gap-1.5">
                {job.tech.map((t) => (
                  <li key={t} className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
