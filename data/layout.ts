// LAYOUT CONFIG: reorder sections, rename sidebar links, or hide links here.
// - Order of `sections` = order on the page AND order in the sidebar.
// - `inNav: false` hides a section from the sidebar (it still shows on the page).
// To add a section: add an entry here and map its id in app/page.tsx.
// Sizes, spacing and colours live as CSS variables at the top of app/globals.css.

export const sections = [
  { id: "about", label: "Home", inNav: true },
  { id: "featured", label: "Featured", inNav: true },
  { id: "projects", label: "Projects", inNav: true },
  { id: "experience", label: "Experience", inNav: true },
  { id: "skills", label: "Skills", inNav: true },
  { id: "beyond", label: "Beyond Code", inNav: true },
  { id: "contact", label: "Contact", inNav: true },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const sidebarConfig = {
  startOpen: false, // true = sidebar starts expanded on desktop
  collapsedWidth: "3.5rem", // the thin rail
  expandedWidth: "20rem", // open panel on laptop (lg)
  expandedWidthXl: "24rem", // wider when there is room (xl+)
};

export const experienceConfig = {
  // Which side the description sits on (media goes on the other side).
  //   "alternate" = zig-zag, "description-left", or "description-right"
  // On narrow screens everything stacks: description first, media below.
  layout: "alternate" as "alternate" | "description-left" | "description-right",
};

export const heroConfig = {
  cursorGlow: true, // cursor-reactive gradient in the hero
};
