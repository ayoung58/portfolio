import { Headset, Network, ShieldCheck } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { certifications, type Certification } from "@/data/certifications";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

const icons = { shield: ShieldCheck, network: Network, support: Headset } as const;

function CertBadge({ cert }: { cert: Certification }) {
  const Icon = icons[cert.icon];
  const body = (
    <>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface-2 text-accent-text transition-colors duration-300 group-hover:border-accent-to">
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold leading-snug">
          {cert.issuer} {cert.name}
        </span>
        <span className="block font-mono text-xs text-muted">{cert.date}</span>
        {cert.note && <span className="mt-1 block text-sm text-muted">{cert.note}</span>}
      </span>
    </>
  );
  const cls =
    "gradient-border group relative flex h-full items-start gap-3 rounded-[var(--radius-card)] border border-border bg-surface p-4 transition-all duration-[var(--duration)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-20px_var(--glow)]";
  return cert.url ? (
    <a href={cert.url} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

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

      <Reveal className="mt-14">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">Certifications</h3>
        <ul className="grid gap-4 sm:grid-cols-3">
          {certifications.map((c) => (
            <li key={c.id}>
              <CertBadge cert={c} />
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
