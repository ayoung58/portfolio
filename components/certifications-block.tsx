import { ExternalLink, Headset, Network, ShieldCheck } from "lucide-react";
import { certifications, type Certification } from "@/data/certifications";

const icons = { shield: ShieldCheck, network: Network, support: Headset } as const;

function CertCard({ cert }: { cert: Certification }) {
  const Icon = icons[cert.icon];
  return (
    <article
      id={`cert-${cert.id}`}
      className="gradient-border group relative flex h-full scroll-mt-6 flex-col gap-4 rounded-[var(--radius-card)] border border-border bg-surface p-5 transition-all duration-[var(--duration)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-20px_var(--glow)] active:scale-[0.99]"
    >
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface-2 text-accent-text transition-colors duration-300 group-hover:border-accent-to">
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <h4 className="font-semibold leading-snug">
            {cert.url ? (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
              >
                {cert.issuer} {cert.name}
                <span className="sr-only"> (opens Credly in a new tab)</span>
              </a>
            ) : (
              <>
                {cert.issuer} {cert.name}
              </>
            )}
          </h4>
          <p className="font-mono text-xs text-muted">{cert.date}</p>
        </div>
      </div>

      <ul aria-label="Skills" className="flex flex-wrap gap-1.5">
        {cert.skills.map((s) => (
          <li key={s} className="rounded-md border border-border bg-surface-2 px-2 py-0.5 text-xs text-muted">
            {s}
          </li>
        ))}
      </ul>

      {cert.url && (
        <p className="mt-auto inline-flex items-center gap-1.5 text-sm text-accent-text" aria-hidden>
          {cert.linkLabel ?? "View credential"} <ExternalLink className="size-3.5" />
        </p>
      )}
    </article>
  );
}

export function CertificationsBlock() {
  return (
    <div className="mt-14">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">Certifications</h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => (
          <li key={c.id}>
            <CertCard cert={c} />
          </li>
        ))}
      </ul>
    </div>
  );
}