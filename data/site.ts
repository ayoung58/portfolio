// Edit this file to change site-wide text, links and navigation. No layout code needed.

export const site = {
  name: "Alvin Young",
  url: "https://TODO-your-domain.vercel.app", // TODO: replace with your deployed URL
  tagline: "CS and Statistics student at UBC building software, data and secure systems",
  description:
    "Alvin Young is a CS and Statistics student at UBC. Software, data and security projects, co-op experience and certifications.",
  intro:
    "I'm a third-year student at the University of British Columbia (expected May 2028). I like building things end to end, from backend pipelines and databases to AR apps and games.",
  email: "yalvin58@gmail.com",
  // Phone number intentionally omitted.
  links: {
    github: "https://github.com/ayoung58",
    linkedin: "https://www.linkedin.com/in/TODO-your-handle", // TODO: add your LinkedIn URL
    resume: "/resume.pdf", // TODO: place your PDF at /public/resume.pdf
  },
} as const;

export const navItems = [
  { id: "about", label: "Home" },
  { id: "featured", label: "Featured" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "beyond", label: "Beyond Code" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];
