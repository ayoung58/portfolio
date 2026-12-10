"use client";

import { useRef, useState } from "react";
import { projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { Section } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { ProjectModal } from "@/components/project-modal";

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  return (
    <Section id="projects" title="Projects" eyebrow="Selected work">
      <ul className="grid gap-5 sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.id}>
            <ProjectCard
              project={p}
              onOpen={(proj, el) => {
                triggerRef.current = el;
                setSelected(proj);
              }}
            />
          </li>
        ))}
      </ul>

      <ProjectModal project={selected} onClose={() => setSelected(null)} returnFocusTo={triggerRef} />
    </Section>
  );
}