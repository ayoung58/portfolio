// Edit this file to change site-wide text, links and navigation. No layout code needed.

export const site = {
  name: "Alvin Young",
  /** Used only if NEXT_PUBLIC_SITE_URL is not set (see DEPLOY.md). Prefer the env var on Vercel. */
  url: "https://alvin-young.vercel.app",
  // Hero photo: add the file under public/profile/ (see public/profile/README.txt).
  portrait: {
    src: "/profile/alvin.jpg",
    alt: "Portrait of Alvin Young",
  },
  // Hero shows taglineLead plain + taglineHighlight with the gradient.
  taglineLead: "CS and Statistics student at UBC building",
  taglineHighlight: "software, data, and secure systems",
  description:
    "Alvin Young is a CS and Statistics student at UBC. Software, data and security projects, co-op experience and certifications.",
  intro:
    "I'm a fourth-year student at the University of British Columbia (expected graduation in May 2028). I like building software (from AR apps to web applications), exploring data and security, and learning all sorts of new things!",
  email: "yalvin58@gmail.com",
  copyrightYear: "2026",
  // Phone number intentionally omitted.
  links: {
    github: "https://github.com/ayoung58",
    linkedin: "https://www.linkedin.com/in/alvin-young-ubc-cs-stats/",
    resume: "/resume.pdf", // TODO: place your PDF at /public/resume.pdf
  },
} as const;
