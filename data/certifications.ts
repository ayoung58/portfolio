// Edit certifications here. Add `url` (credential link) to make a badge clickable.
export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  icon: "shield" | "network" | "support";
  note?: string;
  url?: string;
};

export const certifications: Certification[] = [
  {
    id: "security-plus",
    name: "Security+",
    issuer: "CompTIA",
    date: "Nov 2026",
    icon: "shield",
  },
  {
    id: "network-plus",
    name: "Network+",
    issuer: "CompTIA",
    date: "Aug 2026",
    icon: "network",
  },
  {
    id: "google-it",
    name: "IT Support Professional Certificate",
    issuer: "Google",
    date: "Mar 2024",
    icon: "support",
    note: "IT fundamentals, Linux, networking, security, cryptology, permissioning and system administration.",
  },
];
