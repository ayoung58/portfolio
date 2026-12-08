"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, projectFilters } from "@/data/projects";
import type { Project } from "@/data/types";
import { Section } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { ProjectModal } from "@/components/project-modal";
import { cn } from "@/lib/utils";

type Filter = (typeof projectFilters)[number];

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null); // restores focus when the modal closes

  const visible = projects.filter((p) => filter === "All" || p.tags.includes(filter));

  return (
    <Section id="projects" title="Projects" eyebrow="Selected work">
      <div role="group" aria-label="Filter projects by category" className="-mx-1 mb-8 flex flex-wrap gap-2">
        {projectFilters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-all duration-300 active:scale-95",
                active
                  ? "border-transparent bg-gradient-to-r from-accent-from to-accent-to font-medium text-[#05080a]"
                  : "border-border bg-surface text-muted hover:-translate-y-0.5 hover:border-accent-to hover:text-foreground",
              )}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Announces filter results to screen readers */}
      <p className="sr-only" role="status" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        {filter !== "All" ? ` in ${filter}` : ""}
      </p>

      <motion.ul layout className="grid gap-5 sm:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <ProjectCard project={p} onOpen={(proj, el) => {
                  triggerRef.current = el;
                  setSelected(proj);
                }} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <ProjectModal project={selected} onClose={() => setSelected(null)} returnFocusTo={triggerRef} />
    </Section>
  );
}
