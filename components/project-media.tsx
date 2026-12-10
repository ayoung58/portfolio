import Image from "next/image";
import type { Project } from "@/data/types";
import { cn } from "@/lib/utils";

/** True when the project should show a screenshot (card, featured, or modal). */
export function projectShowsMedia(project: Project) {
  return !project.hideMedia && project.images.length > 0;
}

/** First project image. Renders nothing when the project has no screenshot. */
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
  if (!img) return null;
  return (
    <div className={cn("relative aspect-[16/9] w-full overflow-hidden bg-surface-2", className)}>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
