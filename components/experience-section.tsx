"use client";

import { experience } from "@/data/experience";
import { experienceConfig } from "@/data/layout";
import { Section } from "@/components/section";
import { ExperienceMedia } from "@/components/experience-media";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience" eyebrow="Work and teams">
      <div className="@container">
        <ol className="relative ml-2 border-l border-border @2xl:ml-0 @2xl:border-l-0 @2xl:before:absolute @2xl:before:inset-y-0 @2xl:before:left-1/2 @2xl:before:w-px @2xl:before:bg-border">
          {experience.map((job, i) => {
            const descLeft =
              experienceConfig.layout === "description-left" ||
              (experienceConfig.layout === "alternate" && i % 2 === 0);
            return (
              <li
                key={job.id}
                id={`exp-${job.id}`}
                className="relative scroll-mt-6 pb-14 pl-7 last:pb-0 @2xl:grid @2xl:grid-cols-[1fr_3.5rem_1fr] @2xl:pl-0"
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute -left-[5px] top-2.5 z-10 size-[9px] rounded-full ring-4 ring-background @2xl:left-1/2 @2xl:-translate-x-1/2",
                    job.kind === "technical" ? "bg-gradient-to-br from-accent-from to-accent-to" : "bg-muted",
                  )}
                />

                <div className={cn("@2xl:row-start-1", descLeft ? "@2xl:col-start-1 @2xl:pr-8" : "@2xl:col-start-3 @2xl:pl-8")}>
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
                      <li
                        key={b}
                        className="relative pl-4 text-[15px] text-foreground/90 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-2 before:bg-accent-text"
                      >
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
                </div>

                <div className={cn("mt-6 @2xl:row-start-1 @2xl:mt-0", descLeft ? "@2xl:col-start-3 @2xl:pl-8" : "@2xl:col-start-1 @2xl:pr-8")}>
                  <ExperienceMedia job={job} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}