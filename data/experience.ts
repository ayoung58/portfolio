// Edit roles here. Newest first = top of the timeline.
// Keep bullets high level (no proprietary details). 2-4 bullets per role.
//
// MEDIA (shown opposite the description; leave out to show a "TODO" placeholder):
//   { type: "image", src: "/experience/foo.jpg", alt: "...", width: 1600, height: 900 }
//     width/height = the image's real pixel size (only the ratio matters). The image is never cropped.
//   { type: "video", youtubeId: "BUI5b2EsrSE", title: "..." }
//   `mediaSize` (optional, 30-100) = max width of the media as a % of its column. Default: 100.
import type { Topic } from "./topics";

export type ExperienceMedia =
  | { type: "image"; src: string; alt: string; width?: number; height?: number }
  | { type: "video"; youtubeId: string; title: string };

export type Experience = {
  id: string;
  org: string;
  title: string;
  location?: string;
  dates: string;
  kind: "technical" | "non-technical"; // controls the small label on each entry
  bullets: string[];
  tech?: string[];
  topics: Topic[]; // used by the site-wide filter
  media?: ExperienceMedia;
  mediaSize?: number;
};

export const experience: Experience[] = [
  {
    id: "wartsila",
    org: "Wartsila",
    title: "Software Engineer (Co-op)",
    location: "Vancouver",
    dates: "Sep 2025 - Apr 2026",
    kind: "technical",
    tech: ["C#", "SQL", "LINQ", "Agile", "Git", "Jira", "Confluence"],
    topics: ["Software"],
    media: {src: "/images/Port-operations-and-logistics.jpg", alt: "Port vessels and logistics", type: "image", width: 1600, height: 900},
    bullets: [
      "Worked with clients to turn operational needs into user stories for logistics, vessel management and schedule planning software, within tight deadlines.",
      "Built new notification, alert and planning features using C#, LINQ, SQL and web development tools.",
      "Optimized tools in the application, reducing load times by 70% through refactoring, caching and better data structures.",
      "Documented bug fixes and new features on Jira and Confluence, including test scenarios for APIs, front end and back end.",
    ],
  },
  {
    id: "eml",
    org: "UBC Emerging Media Lab",
    title: "Software Developer (UBC Work Learn)",
    location: "Vancouver",
    dates: "May 2025 - August 2025",
    kind: "technical",
    tech: ["SwiftUI", "Apple Vision Pro", "ARKit", "RealityKit", "REST APIs", "AWS", "Git"],
    topics: ["Software", "Games & AR", "Leadership"],
    media: { type: "video", youtubeId: "BUI5b2EsrSE", title: "AR-A-SOP Reel 2025" },
    bullets: [
      "Worked with researchers, designers and developers on AR-A-SOP, an augmented reality and computer vision MVP that guides users through replacing a Martin T75 sliding table saw.",
      "Used REST APIs, AWS and JSON to save and retrieve AR data, instructions and tutorial videos across Apple Vision Pro and a custom web app, making it over 100% more efficient to add new machines and cutting project load times by 95%.",
      "Built a reusable SwiftUI, ARKit and RealityKit framework for creating AR tutorials for other machinery.",
      "Led agile planning as team lead, shipped usability improvements from user testing (including audio instructions), and represented the lab at workshops and demos.",
    ],
  },
  {
    id: "toboggan",
    org: "UBC Concrete Toboggan Engineering Design Team",
    title: "Team Member",
    dates: "Sep 2024 - Aug 2025",
    kind: "technical",
    tech: ["SolidWorks", "Arduino"],
    topics: ["Games & AR"],
    media: { type: "image", src: "/images/ConcreteToboggan.jpg", alt: "Light gun prototype for the UBC Concrete Toboggan team", width: 1600, height: 900 },
    bullets: [
      "Designed and 3D printed a Dune-themed light gun in SolidWorks, built around an Itsy Bitsy board and a DFRobot IR positioning camera.",
      "Integrated hardware and software in the Arduino IDE, enabling calibration and trigger key customization.",
      "Merged the light gun with a team-developed Unity game.",
    ],
  },
  {
    id: "dance-club",
    org: "UBC Dance Club",
    title: "Event Manager",
    dates: "Mar 2024 - Apr 2025",
    kind: "non-technical",
    tech: ["WordPress", "HTML/CSS", "O2CM", "Excel"],
    topics: ["Leadership"],
    media: { type: "image", src: "/images/ubc-gala-ball.png", alt: "UBC Gala Ball 2024", width: 900, height: 1600 },
    bullets: [
      "Directed a team of 30+ to run the UBC Gala Ball, one of Canada's largest ballroom dance competitions, with over 200 dancers from across the country.",
      "Secured more than $12,800 in sponsorships (cash and in-kind) and managed a large budget, doubling the previous year's profit to $4,000.",
      "Drove a 30%+ increase in registrations and ticket sales through marketing, promotions, website improvements and partnerships.",
      "Streamlined registration, ticketing and scheduling with Excel, WordPress/Bootstrap and O2CM scoring software.",
    ],
  },
  {
    id: "thriller-game",
    org: "Student game project",
    title: "2D Psychological Thriller Game, Team Lead",
    dates: "Nov 2023 - Feb 2024",
    kind: "technical",
    tech: ["Unity", "C#", "Git"],
    topics: ["Games & AR", "Leadership"],
    media: { type: "image", src: "/images/GameDev.png", alt: "Thriller game screenshot" },
    bullets: [
      "Led a team of artists, programmers, sound designers and writers to build a 2.5D pixel psychological-thriller game using agile methods.",
      "Mapped out mechanics and concepts with UML diagrams and game design documents.",
      "Worked with programmers to add action-based combat to the story-driven game.",
    ],
  },
  {
    id: "library",
    org: "Goldhawk Park Library (Toronto) and Koerner Library (Vancouver)",
    title: "Student Library Assistant",
    dates: "Oct 2021 - Aug 2024",
    kind: "non-technical",
    media: { type: "image", src: "/images/koerner.jpg", alt: "Library books and shelves", width: 1600, height: 900 },
    topics: [], // only shown under "All"
    bullets: [
      "Helped patrons find materials and services, providing high-quality customer service.",
      "Handled administration and book circulation using library technology.",
      "Streamlined book organization with customized techniques.",
    ],
  },
];
