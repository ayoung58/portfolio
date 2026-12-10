import type { Topic } from "./topics";

// Kept as an alias so existing project data keeps working.
export type ProjectTag = Topic;

export type ProjectImage = { src: string; alt: string };

/** Omit a URL and that button is hidden. Optional `demoLabel` / `githubLabel` override the default text. */
export type ProjectLinks = {
  demo?: string;
  demoLabel?: string;
  github?: string;
  githubLabel?: string;
};

export type Project = {
  id: string;
  title: string;
  summary: string; // one line, shown on cards
  longDescription: string; // short paragraph, shown in featured card / modal intro
  tags: ProjectTag[]; // a project can have several
  tech: string[];
  images: ProjectImage[]; // empty => compact card: title, summary, and skills only
  links: ProjectLinks;
  featured: boolean;
  /** true => compact text-only card even if images exist (no media in the modal). */
  hideMedia?: boolean;
  period?: string;
  /** Modal write-up. Use "TODO: ..." for anything not yet supplied. */
  writeup?: { problem: string; built: string[]; outcome: string };
  /** Optional headline numbers (only ones that come from the resume). */
  metrics?: { value: string; label: string }[];
};
