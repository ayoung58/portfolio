import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Github, Linkedin } from "@/components/icons";

export function ContactSection() {
  return (
    <Section id="contact" title="Get in touch" eyebrow="Contact">
      <Reveal>
        <p className="max-w-xl text-lg text-muted">
          Whether it&apos;s about an opportunity or just to chat, I&apos;d love to talk with you! Feel free to reach out via email or connect with me on LinkedIn.
        </p>
        <p className="mt-6">
          <a
            href={`mailto:${site.email}`}
            className="break-all text-2xl font-semibold tracking-tight underline decoration-border decoration-2 underline-offset-8 transition-colors duration-300 hover:decoration-accent-to sm:text-3xl"
          >
            {site.email}
          </a>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="primary">
            <a href={`mailto:${site.email}`}>
              <Mail /> Email me
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={site.links.github} target="_blank" rel="noopener noreferrer">
              <Github /> GitHub
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin /> LinkedIn
            </a>
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
