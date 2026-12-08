import Image from "next/image";
import type { Project } from "@/data/types";
import { cn } from "@/lib/utils";

/** Thumbnail for a project: first image, or a clearly marked placeholder. */
export function ProjectMedia({
  project,
  priority = false,
  sizes = "(min-width: 960px) 900px, 100vw",
  className,
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const img = project.images[0];
  return (
    <div className={cn("relative aspect-[16/9] w-full overflow-hidden bg-surface-2", className)}>
      {img ? (
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div
          role="img"
          aria-label={`Screenshot placeholder for ${project.title}`}
          className="flex size-full flex-col items-center justify-center gap-1 border-b border-dashed border-border text-center"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-muted">TODO: screenshot</span>
          <span className="text-sm text-muted">Add images to data/projects.ts</span>
        </div>
      )}
    </div>
  );
}
