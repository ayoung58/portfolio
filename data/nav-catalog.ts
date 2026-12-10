// Categories in the sidebar: each topic lists every project, role and certification tagged with it.
// Anchor ids must match the `id` on the corresponding element in the page (project-*, exp-*, cert-*).
import { projects } from "./projects";
import { experience } from "./experience";
import { certifications } from "./certifications";
import { topics, type Topic } from "./topics";

export type NavEntryKind = "project" | "experience" | "certification";

export type NavEntry = {
  anchor: string;
  label: string;
  kind: NavEntryKind;
};

const kindOrder: Record<NavEntryKind, number> = { project: 0, experience: 1, certification: 2 };

function sortEntries(a: NavEntry, b: NavEntry) {
  return kindOrder[a.kind] - kindOrder[b.kind] || a.label.localeCompare(b.label);
}

/** Entries grouped by topic, sorted projects → experience → certifications. */
export function entriesByTopic(): Record<Topic, NavEntry[]> {
  const map = Object.fromEntries(topics.map((t) => [t, [] as NavEntry[]])) as Record<Topic, NavEntry[]>;

  for (const p of projects) {
    const entry: NavEntry = { anchor: `#project-${p.id}`, label: p.title, kind: "project" };
    for (const t of p.tags) map[t].push(entry);
  }
  for (const e of experience) {
    if (!e.topics.length) continue;
    const shortOrg = e.org.length > 28 ? `${e.org.slice(0, 25)}…` : e.org;
    const entry: NavEntry = { anchor: `#exp-${e.id}`, label: `${e.title} — ${shortOrg}`, kind: "experience" };
    for (const t of e.topics) map[t].push(entry);
  }
  for (const c of certifications) {
    const entry: NavEntry = { anchor: `#cert-${c.id}`, label: `${c.issuer} ${c.name}`, kind: "certification" };
    for (const t of c.topics) map[t].push(entry);
  }

  for (const t of topics) map[t].sort(sortEntries);
  return map;
}