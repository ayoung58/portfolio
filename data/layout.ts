// LAYOUT CONFIG: reorder sections, rename nav links, or hide links here.
// - Order of `sections` = order on the page AND order in the nav.
// - `desktopNav` / `mobileNav` control where each link appears.
// To add a section: add an entry here and map its id in app/page.tsx.
// Sizes, spacing and colours live as CSS variables at the top of app/globals.css.

export const sections = [
  { id: "about", label: "Home", desktopNav: false, mobileNav: true },
  { id: "featured", label: "Featured", desktopNav: true, mobileNav: true },
  { id: "projects", label: "Projects", desktopNav: true, mobileNav: true },
  { id: "experience", label: "Experience", desktopNav: true, mobileNav: true },
  { id: "skills", label: "Skills", desktopNav: true, mobileNav: true },
  { id: "beyond", label: "Beyond Code", desktopNav: true, mobileNav: true },
  { id: "contact", label: "Contact", desktopNav: true, mobileNav: true },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const navConfig = {
  // "left" puts links next to the name, "right" pushes them toward the toggle.
  linkAlign: "right" as "left" | "right",
};

export const heroConfig = {
  cursorGlow: true, // cursor-reactive gradient in the hero
};
