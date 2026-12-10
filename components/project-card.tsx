import type { Project } from "@/data/types";
import { ProjectMedia, projectShowsMedia } from "@/components/project-media";
import { cn } from "@/lib/utils";

/**
 * Card with a "stretched button": the title is the real, focusable button and its
 * ::after covers the whole card, so the entire card is clickable without invalid nested markup.
 * Projects with no image are text only: title, summary, and skills.
 */
export function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project, trigger: HTMLElement) => void }) {
  const showMedia = projectShowsMedia(project);
  return (
    <article
      id={`project-${project.id}`}
      className="gradient-border group relative flex h-full scroll-mt-6 flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-all duration-[var(--duration)] hover:-translate-y-1 hover:shadow-[0_18px_48px_-24px_var(--glow)] active:translate-y-0 active:scale-[0.99]"
    >
      {showMedia && (
        <ProjectMedia project={project} sizes="(min-width: 640px) 440px, 100vw" className="aspect-[16/10]" />
      )}
      <div className={cn("flex flex-1 flex-col", showMedia ? "p-5 sm:p-6" : "p-4 sm:p-5")}>
        <h3 className="text-lg font-semibold leading-snug tracking-tight">
          <button
            type="button"
            onClick={(e) => onOpen(project, e.currentTarget)}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-2 text-sm text-muted">{project.summary}</p>
        <ul aria-label="Tech" className="mt-4 flex flex-wrap gap-1.5 pt-1">
          {project.tech.slice(0, 4).map((t) => (
            <li key={t} className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted">
              {t}
            </li>
          ))}
          {project.tech.length > 4 && (
            <li className="px-1 py-0.5 font-mono text-[11px] text-muted">+{project.tech.length - 4}</li>
          )}
        </ul>
      </div>
    </article>
  );
}
