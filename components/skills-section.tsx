import { skillGroups } from "@/data/skills";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { CertificationsBlock } from "@/components/certifications-block";

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills and certifications" eyebrow="Toolbox">
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {skillGroups.map((g, i) => (
          <Reveal key={g.id} delay={Math.min(i, 3) * 0.05}>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">{g.title}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground/90 transition-colors duration-300 hover:border-accent-to"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <CertificationsBlock />
    </Section>
  );
}
