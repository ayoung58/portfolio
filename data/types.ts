import type { Topic } from "./topics";

// Kept as an alias so existing project data keeps working.
export type ProjectTag = Topic;

export type ProjectImage = { src: string; alt: string };

export type Project = {
  id: string;
  title: string;
  summary: string; // one line, shown on cards
  longDescription: string; // short paragraph, shown in featured card / modal intro
  tags: ProjectTag[]; // a project can have several
  tech: string[];
  images: ProjectImage[]; // empty array => a clearly marked placeholder is shown
  links: { demo?: string; github?: string }; // missing links are hidden in the UI
  featured: boolean;
  /** true => no thumbnail/placeholder anywhere (compact text-only card, no media in the modal). */
  hideMedia?: boolean;
  period?: string;
  /** Modal write-up. Use "TODO: ..." for anything not yet supplied. */
  writeup?: { problem: string; built: string[]; outcome: string };
  /** Optional headline numbers (only ones that come from the resume). */
  metrics?: { value: string; label: string }[];
};
