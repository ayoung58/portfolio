import { featuredProject as p } from "@/data/projects";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ProjectMedia, projectShowsMedia } from "@/components/project-media";
import { ProjectLinks } from "@/components/project-links";
import { TagList } from "@/components/tag-list";

export function FeaturedProject() {
  return (
    <Section id="featured" title="Featured project" eyebrow="Spotlight">
      <Reveal>
        <article className="gradient-border group overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-all duration-[var(--duration)] hover:-translate-y-1 hover:shadow-[0_20px_60px_-24px_var(--glow)]">
          {projectShowsMedia(p) && <ProjectMedia project={p} className="aspect-[16/9] sm:aspect-[21/9]" />}

          <div className="p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>
              {p.period && <span className="font-mono text-xs text-muted">{p.period}</span>}
            </div>
            <p className="mt-4 max-w-2xl text-muted">{p.longDescription}</p>

            {p.metrics && (
              <dl className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {p.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col-reverse">
                    <dt className="text-sm text-muted">{m.label}</dt>
                    <dd className="text-3xl font-semibold tracking-tight text-gradient">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <TagList items={p.tech} className="mt-7" />
            <div className="mt-7">
              <ProjectLinks links={p.links} />
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
