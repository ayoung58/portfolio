// Edit projects here. Exactly one project should have `featured: true`.
// Images: drop files in /public/projects/<id>/ and list them in `images`.
// Links: omit `demo` / `github` and the button is hidden. Custom labels: `demoLabel`, `githubLabel`
//   (defaults are "Live demo" and "GitHub"). Example:
//   links: { demo: "https://…", demoLabel: "Play the game", github: "https://…", githubLabel: "Source" },
import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "wordrop",
    title: "Word Drop — A Mobile Falling-Letter Puzzle",
    summary:
      "A phone-first word puzzle game where you try to make falling letters into words and score the highest amount",
    longDescription:
      "Designed and built a falling-letter puzzle for a phone screen: an 8x10 board, Scrabble-style tiles, and live scoring that pays closed words and charges runs that are not words. The rules sit in a deterministic TypeScript core, Phaser only draws them, and more than 500 automated tests lock the behaviour in.",
    tags: ["Games & AR", "Software"],
    tech: ["TypeScript", "Phaser", "Vite", "Vitest", "Git"],
    images: [
      {src: "/images/Wordrop.jpeg", alt: "Wordrop screenshot"},
    ],
    links: {
      demo: "https://wordrop.yalvin58.workers.dev/",
      demoLabel: "Play Wordrop",
    },
    featured: false,
    period: "Nov 2026 - Present",
    metrics: [
      { value: "8x10", label: "grid" },
      { value: "500+", label: "automated tests" },
      { value: "4", label: "powerups" },
      { value: "11", label: "tutorial lessons" },
    ],
    writeup: {
      problem:
        "A short mobile word game where the layout matters as much as the letters, and the score on screen is exactly the score the rules compute.",
      built: [
        "Designed a scoring engine that checks every row and column in real time against an 80,625-word dictionary, scoring closed words with Scrabble point values and premium squares, while charging penalty points for letter runs that do not form a word.",
        "Built a seeded random generator that produces the same pieces and bonus-square layout from the same date, powering a daily puzzle where every player gets an identical board.",
        "Implemented touch-first controls for a 360x640 phone screen, including one-way piece switching, four powerups (wildcard, peek, freeze, and shovel), and an 11-lesson interactive tutorial that runs through the real scoring engine.",
        "Wrote 679 automated tests across 33 files covering game rules, full-game replays, and architecture boundaries — enforcing that the rules engine never imports the renderer and that the renderer never scores.",
      ],
      outcome:
        "A playable classic mode and a shared daily board, with an 11-lesson tutorial on a real board and a best score and streak saved on the device. Store builds are still ahead.",
    },
  },
  {
    id: "ubcupids",
    title: "UBCupids Matchmaking Website",
    summary: "Full-stack matchmaking platform for 350+ UBC students, with 300+ matches at launch.",
    longDescription:
      "Built and shipped a full-stack matchmaking platform from scratch for more than 350 UBC students, using Next.js, React, PostgreSQL and Prisma. It led to 300+ matches at its February 2026 launch.",
    tags: ["Software", "Security"],
    tech: ["Next.js", "React.js", "PostgreSQL", "Prisma", "Git"],
    images: [{src: "/images/UBCupids.jpeg", alt: "UBCupids screenshot"}],
    links: {
      demo: "https://ubcupids.org",
      demoLabel: "Visit UBCupids",
    },
    featured: true,
    period: "Nov 2025 - Present",
    metrics: [
      { value: "350+", label: "students" },
      { value: "300+", label: "matches at launch" },
      { value: "30+", label: "API endpoints" },
      { value: "200+", label: "automated tests" },
    ],
    writeup: {
      problem: "To help UBC students find compatible matches for dating, friendship or other relationships, and ensure their data was secure.",
      built: [
        "Designed an 8-phase matching algorithm, including a graph-theory optimal-matching step (the Blossom algorithm), to pair users.",
        "Combined the algorithm with a human review layer of 140+ volunteer \"Cupid\" matchmakers.",
        "Implemented the full schema design, 30+ API endpoints, auth and encrypted data storage, and 200+ automated tests.",
        "Found and fixed live security bugs within 24 hours of notice, including missing email verification issues and user data loss and recovery.",
      ],
      outcome: "Launched in February 2026 with 300+ matches across 350+ UBC students.",
    },
  },
  {
    id: "busrlerts",
    title: "Busrlerts",
    summary: "Bus price tracker that scrapes Megabus routes and sends email or Telegram alerts on price conditions.",
    longDescription:
      "A full-stack bus price tracking and alert system that scrapes Megabus intercity routes on a schedule, stores historical price snapshots, and notifies users by email or Telegram when prices meet their conditions.",
    tags: ["Software", "Data & ML"],
    tech: ["TypeScript", "Next.js", "Hono", "BullMQ", "Redis", "Playwright", "Drizzle ORM", "PostgreSQL", "Supabase"],
    images: [{src: "/images/Busrlerts.jpeg", alt: "Busrlerts screenshot"}],
    links: {
      demo: "https://bustrackr-eight.vercel.app/",
      demoLabel: "View Busrlerts demo",
    },
    featured: false,
    period: "June 2026 - November 2026",
    writeup: {
      problem:
        "Students travelling back from Western University and other universities, and working people, had no easy way to track price changes (including $1/$10 tickets) the way they can for airplane tickets.",
      built: [
        "Engineered an automated price scraper using Playwright that captures live pricing data by intercepting network requests instead of parsing HTML, making it resilient to website redesigns; built in rate limiting and automatic retry logic to avoid being blocked.",
        "Designed a 5-stage BullMQ/Redis async pipeline (scheduler → corridor-poll → price-scrape → alert-check → notification-dispatch) with per-stage concurrency limits, 3-retry exponential backoff, and a delayed flush queue to collapse multi-day alert matches into a single notification.",
        "Implemented a 4-condition alert engine (below/above threshold, price increase/decrease) with stateful per-condition deduplication and intermediate-reversal detection to prevent duplicate notifications.",
        "Structured the project as a monorepo with six separate packages sharing common tooling, enforcing strict TypeScript across the entire codebase with automated pre-commit checks for code quality and consistent commit formatting.",
        "Delivered dual-channel price notifications via Telegram and HTML email, including a custom-designed email template with trip details, price change indicators, and one-click unsubscribe; backed by 20+ unit tests and 5 end-to-end browser tests.",
      ],
      outcome: "Trialed with 4 routes, working alerts, and thousands of price snapshots; currently just a demo project (live deployment and alerts have been paused).",
    },
  },
  {
    id: "slyther",
    title: "Slyther Budgeting Website",
    summary: "Gamified budgeting website built in 24 hours at the nwHacks hackathon.",
    longDescription:
      "Identified a personal finance problem and built a gamified budgeting website to help people build and keep budgeting habits, with three teammates at nwHacks.",
    tags: ["Software"],
    tech: ["React", "Figma", "CSS", "JavaScript", "Git"],
    images: [{src: "/images/slyther.png", alt: "Slyther screenshot"}],
    links: {
      demo: "https://devpost.com/software/slyther",
      demoLabel: "View on Devpost",
    },
    featured: false,
    period: "Jan 2025",
    writeup: {
      problem: "Staying motivated to keep budgeting habits.",
      built: [
        "Designed the frontend budgeting features in Figma and built them as React components with local state for data persistence.",
        "Worked with three teammates using agile methods within 24 hours.",
      ],
      outcome: "Presented a working demo to judges and received positive feedback.",
    },
  },
  // {
  //   id: "handwriting-object-detection",
  //   title: "Handwriting to Text and Object Detection",
  //   summary: "Two browser apps for OCR and object detection, built for MLH hack week.",
  //   longDescription:
  //     "Two websites built with Vite and React: one uses Tesseract.js for optical character recognition, the other uses the coco-ssd TensorFlow model for object detection.",
  //   tags: ["Data & ML", "Software"],
  //   tech: ["React", "Vite", "Tesseract.js", "TensorFlow.js", "coco-ssd", "HTML", "CSS", "JavaScript"],
  //   images: [], // TODO
  //   links: {},
  //   featured: false,
  //   period: "Feb 2024",
  //   writeup: {
  //     problem: "TODO: add a sentence on the goal.",
  //     built: [
  //       "Improved character recognition accuracy by removing background colour noise with TensorFlow.js.",
  //       "Redesigned both sites with CSS and Canvas drawings for better styling, accessibility and user experience.",
  //     ],
  //     outcome: "TODO: add outcome.",
  //   },
  // },
  {
    id: "drug-trial-db",
    title: "Drug Trial Application",
    summary: "Full-stack relational database app with 8 entities, built on Oracle and Node.js.",
    longDescription:
      "A full-stack drug trial database application with 8 entities and relationships, key constraints, ISA relations and weak entities, integrated into a website with Node.js.",
    tags: ["Software", "Data & ML"],
    tech: ["SQL", "Node.js", "Oracle Database", "MySQL", "JavaScript", "HTML", "Git"],
    images: [],
    links: {},
    featured: false,
    period: "Jan 2025 - Apr 2025",
    writeup: {
      problem: "To design and implement a relational database application for managing drug trials, including multiple entities, relationships, and constraints, and to integrate it into a web application for user interaction.",
      built: [
        "Integrated MySQL and Oracle databases into a website so users can retrieve, modify and add data.",
        "Implemented cascading delete and update, division, and aggregation using simple and nested SQL queries.",
        "Handled and displayed user errors, managed SQL constraint violations, and limited user input to prevent basic SQL injection.",
      ],
      outcome: "A functional web application with a relational database backend, demonstrating key database concepts and SQL query techniques.",
    },
  },
  // {
  //   id: "balloon-keep-up",
  //   title: "Balloon Keep Up Game",
  //   summary: "3D Unity game with physics-based movement, saved achievements and 60+ FPS performance.",
  //   longDescription:
  //     "A 3D balloon keep-up game designed to be published on Itch.io and other game platforms.",
  //   tags: ["Games & AR"],
  //   tech: ["Unity", "C#", "Unity Profiler", "Git"],
  //   images: [], // TODO
  //   links: {},
  //   featured: false,
  //   period: "Aug 2024 - Present",
  //   writeup: {
  //     problem: "TODO: add a sentence on the goal.",
  //     built: [
  //       "Player movement through Unity's 3D physics engine, plus sound effects, particle systems and UI.",
  //       "Data persistence with JSON so players can save and load achievements and skins.",
  //       "Used Unity Profiler to find performance issues and optimise code so graphics run above 60 FPS.",
  //     ],
  //     outcome: "TODO: add release status / Itch.io link.",
  //   },
  // },
  {
    id: "escape-room",
    title: "Escape Room Application",
    summary: "Java escape room game with console and GUI modes and 99% test coverage.",
    longDescription:
      "A console-based and GUI escape room game built with OOP and Java Swing to cover six user stories.",
    tags: ["Games & AR", "Software"],
    tech: ["Java", "Java Swing", "JUnit", "Git"],
    images: [],
    links: {
      demo: "https://github.com/ayoung58/escape-room-game",
      demoLabel: "View on GitHub",
    },
    featured: false,
    period: "Jan 2024 - Apr 2024",
    writeup: {
      problem: "To design and implement an escape room game in Java that meets six user stories, with both console and GUI modes, and achieves high test coverage.",
      built: [
        "Saved and loaded inventory and game progress using JSON serialization and deserialization.",
        "Wrote JUnit test cases achieving 99% code coverage.",
      ],
      outcome: "Console and GUI versions covering six user stories, with 99% test coverage.",
    },
  },
  {
    id: "abalone-age",
    title: "Abalone Age Prediction",
    summary: "Regression analysis predicting abalone age; KNN regression chosen by RMSPE comparison.",
    longDescription:
      "Python regression to estimate an abalone's age from its physical dimensions and weight.",
    tags: ["Data & ML"],
    tech: ["Python", "Jupyter Notebook", "Pandas", "Pyplot", "Git"],
    images: [], 
    links: {
      demo: "https://github.com/ayoung58/Abalone-Age-Prediction",
      demoLabel: "View on GitHub",
    },
    featured: false,
    period: "Oct 2023 - Dec 2023",
    writeup: {
      problem: "Present a solution to predict an abalone's age from its physical dimensions and weight.",
      built: [
        "Tidied data with Pandas to isolate variables and structure the dataset.",
        "Compared Root Mean Squared Prediction Error (RMSPE) across models and found K-nearest Neighbors regression most appropriate.",
        "Predicted the age of a new observation and visualised results in a 3D scatter plot with Pyplot.",
      ],
      outcome: "KNN regression selected as the most appropriate model for the task based on RMSPE.",
    },
  },
];

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];
