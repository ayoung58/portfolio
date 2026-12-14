import { ExternalLink } from "lucide-react";
import { hobbies, youtube } from "@/data/hobbies";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { PhotoCarousel } from "@/components/photo-carousel";
import { Youtube } from "@/components/icons";

export function BeyondCodeSection() {
  return (
    <Section id="beyond" title="Beyond code" eyebrow="Off the keyboard">
      <Reveal>
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {hobbies.map((h) => (
            <li key={h.id} className="border-l border-border pl-4 transition-colors duration-300 hover:border-accent-to">
              <h3 className="font-semibold">{h.name}</h3>
              {h.blurb && <p className="mt-0.5 text-sm text-muted">{h.blurb}</p>}
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Add this back if I want to show photos */}
      {/* <Reveal className="mt-12">
        <PhotoCarousel />
      </Reveal> */}

      <Reveal className="mt-10">
        {youtube.url ? (
          <a
            href={youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-border group relative flex items-center gap-4 rounded-[var(--radius-card)] border border-border bg-surface p-4 transition-all duration-[var(--duration)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-20px_var(--glow)]"
          >
            <Youtube className="size-6 shrink-0 text-accent-text" />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{youtube.label}</span>
              <span className="block text-sm text-muted">{youtube.description}</span>
            </span>
            <ExternalLink className="size-4 text-muted" aria-hidden />
          </a>
        ) : (
          <div className="flex items-center gap-4 rounded-[var(--radius-card)] border border-dashed border-border p-4">
            <Youtube className="size-6 shrink-0 text-muted" />
            <p className="text-sm text-muted">
              <span className="font-mono text-xs uppercase tracking-widest">TODO:</span> add your YouTube channel URL in
              data/hobbies.ts
            </p>
          </div>
        )}
      </Reveal>
    </Section>
  );
}
