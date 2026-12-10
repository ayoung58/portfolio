// Edit certifications here. `url` makes the card link out (Credly etc.).
import type { Topic } from "./topics";

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  icon: "shield" | "network" | "support";
  skills: string[]; // shown as tags on the card
  url?: string; // credential link; hidden if missing
  linkLabel?: string;
  topics: Topic[]; // used by the site-wide filter
};

export const certifications: Certification[] = [
  {
    id: "security-plus",
    name: "Security+",
    issuer: "CompTIA",
    date: "Nov 2026",
    icon: "shield",
    skills: [
      "Security Management",
      "Threat & Vulnerability Management",
      "Data Security",
      "Governance, Risk Management, and Compliance (GRC)",
      "Access Control",
    ],
    url: "https://www.credly.com/badges/73767e87-dff3-4119-915b-a46dd38058ca/",
    linkLabel: "View on Credly",
    topics: ["Security"],
  },
  {
    id: "network-plus",
    name: "Network+",
    issuer: "CompTIA",
    date: "Aug 2026",
    icon: "network",
    skills: [
      "Network Security",
      "Wireless Networking",
      "System/Network Configuration",
      "Network Troubleshooting",
      "Network Administration",
    ],
    url: "https://www.credly.com/badges/08e82cbf-0eb8-460b-84fc-2d774b575e6d",
    linkLabel: "View on Credly",
    topics: ["Security"],
  },
  {
    id: "google-it",
    name: "IT Support Professional Certificate",
    issuer: "Google",
    date: "Mar 2024",
    icon: "support",
    skills: ["IT fundamentals", "Linux", "Networking", "Security", "Cryptology", "Permissioning", "System administration"],
    topics: ["Security"],
  },
];
