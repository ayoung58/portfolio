import { ExternalLink } from "lucide-react";
import { Github } from "@/components/icons";
import type { Project } from "@/data/types";
import { Button } from "@/components/ui/button";

/** Renders only the links that exist. */
export function ProjectLinks({ links }: { links: Project["links"] }) {
  if (!links.demo && !links.github) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {links.demo && (
        <Button asChild variant="primary" size="sm">
          <a href={links.demo} target="_blank" rel="noopener noreferrer">
            <ExternalLink /> Live demo
          </a>
        </Button>
      )}
      {links.github && (
        <Button asChild variant="outline" size="sm">
          <a href={links.github} target="_blank" rel="noopener noreferrer">
            <Github /> GitHub
          </a>
        </Button>
      )}
    </div>
  );
}
