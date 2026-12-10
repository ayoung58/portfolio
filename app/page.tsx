import type { ComponentType } from "react";
import { sections, type SectionId } from "@/data/layout";
import { Section } from "@/components/section";
import { Hero } from "@/components/hero";
import { FeaturedProject } from "@/components/featured-project";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { SkillsSection } from "@/components/skills-section";
import { BeyondCodeSection } from "@/components/beyond-code-section";
import { ContactSection } from "@/components/contact-section";

function Placeholder({ id, label }: { id: string; label: string }) {
  return (
    <Section id={id} title={label} eyebrow="Coming in a later stage">
      <p className="text-muted">Content for this section arrives in a later stage.</p>
    </Section>
  );
}

// Map each section id to its component. Order comes from data/layout.ts.
const registry: Partial<Record<SectionId, ComponentType>> = {
  about: Hero,
  featured: FeaturedProject,
  projects: ProjectsSection,
  experience: ExperienceSection,
  skills: SkillsSection,
  beyond: BeyondCodeSection,
  contact: ContactSection,
};

export default function Home() {
  return (
    <>
      {sections.map((s) => {
        const C = registry[s.id];
        return C ? <C key={s.id} /> : <Placeholder key={s.id} id={s.id} label={s.label} />;
      })}
    </>
  );
}
