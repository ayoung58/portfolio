// Edit projects here. Exactly one project should have `featured: true`.
// Images: drop files in /public/projects/<id>/ and list them in `images`.
// Links: omit `demo` / `github` and the buttons disappear automatically.
import type { Project, ProjectTag } from "./types";

export const projectFilters: ("All" | ProjectTag)[] = ["All", "Software", "Data & ML", "Security", "Games & AR"];

export const projects: Project[] = [
  {
    id: "ubcupids",
    title: "UBCupids Matchmaking Website",
    summary: "Full-stack matchmaking platform for 350+ UBC students, with 300+ matches at launch.",
    longDescription:
      "Built and shipped a full-stack matchmaking platform from scratch for more than 350 UBC students, using Next.js, React, PostgreSQL and Prisma. It led to 300+ matches at its February 2026 launch.",
    tags: ["Software", "Security"],
    tech: ["Next.js", "React.js", "PostgreSQL", "Prisma", "Git"],
    images: [], // TODO: add screenshots
    links: {
      // TODO: add demo / github links if public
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
      problem: "TODO: add one or two sentences on the problem this solved.",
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
    images: [], // TODO: add screenshots
    links: {},
    featured: false,
    period: "Nov 2025 - Present",
    writeup: {
      problem:
        "Students travelling back from Western University and other universities, and working people, had no easy way to track price changes (including $1/$10 tickets) the way they can for airplane tickets.",
      built: [
        "Automated scraper using Playwright that captures live pricing by intercepting network requests instead of parsing HTML, with rate limiting and automatic retries.",
        "Background job pipeline from scraping through price comparison to notification dispatch, with automatic retries and batching to avoid duplicate alerts.",
        "Alert system supporting four price conditions with duplicate-notification prevention.",
        "Six-package monorepo with strict TypeScript and automated pre-commit checks.",
        "Telegram and HTML email notifications with a custom email template and one-click unsubscribe, backed by 20+ unit tests and 5 end-to-end tests.",
      ],
      outcome: "TODO: add outcome / current status (users, deployment).",
    },
  },
  {
    id: "slyther",
    title: "Slyther Budgeting Website",
    summary: "Gamified budgeting website built in 24 hours at nwHacks.",
    longDescription:
      "Identified a personal finance problem and built a gamified budgeting website to help people build and keep budgeting habits, with three teammates at nwHacks.",
    tags: ["Software"],
    tech: ["React", "Figma", "CSS", "JavaScript", "Git"],
    images: [], // TODO
    links: {},
    featured: false,
    period: "Jan 2025",
    writeup: {
      problem: "Staying motivated to keep budgeting habits.",
      built: [
        "Designed the frontend budgeting features in Figma and built them as React components with local state for data persistence.",
        "Worked with three teammates using agile methods within 24 hours.",
      ],
      outcome: "TODO: add hackathon result, if any.",
    },
  },
  {
    id: "handwriting-object-detection",
    title: "Handwriting to Text and Object Detection",
    summary: "Two browser apps for OCR and object detection, built for MLH hack week.",
    longDescription:
      "Two websites built with Vite and React: one uses Tesseract.js for optical character recognition, the other uses the coco-ssd TensorFlow model for object detection.",
    tags: ["Data & ML", "Software"],
    tech: ["React", "Vite", "Tesseract.js", "TensorFlow.js", "coco-ssd", "HTML", "CSS", "JavaScript"],
    images: [], // TODO
    links: {},
    featured: false,
    period: "Feb 2024",
    writeup: {
      problem: "TODO: add a sentence on the goal.",
      built: [
        "Improved character recognition accuracy by removing background colour noise with TensorFlow.js.",
        "Redesigned both sites with CSS and Canvas drawings for better styling, accessibility and user experience.",
      ],
      outcome: "TODO: add outcome.",
    },
  },
  {
    id: "drug-trial-db",
    title: "Drug Trial Application",
    summary: "Full-stack relational database app with 8 entities, built on Oracle and Node.js.",
    longDescription:
      "A full-stack drug trial database application with 8 entities and relationships, key constraints, ISA relations and weak entities, integrated into a website with Node.js.",
    tags: ["Software", "Data & ML"],
    tech: ["SQL", "Node.js", "Oracle Database", "MySQL", "JavaScript", "HTML", "Git"],
    images: [], // TODO
    links: {},
    featured: false,
    period: "Jan 2025 - Apr 2025",
    writeup: {
      problem: "TODO: add a sentence on the goal.",
      built: [
        "Integrated MySQL and Oracle databases into a website so users can retrieve, modify and add data.",
        "Implemented cascading delete and update, division, and aggregation using simple and nested SQL queries.",
        "Handled and displayed user errors, managed SQL constraint violations, and limited user input to prevent basic SQL injection.",
      ],
      outcome: "TODO: add outcome.",
    },
  },
  {
    id: "balloon-keep-up",
    title: "Balloon Keep Up Game",
    summary: "3D Unity game with physics-based movement, saved achievements and 60+ FPS performance.",
    longDescription:
      "A 3D balloon keep-up game designed to be published on Itch.io and other game platforms.",
    tags: ["Games & AR"],
    tech: ["Unity", "C#", "Unity Profiler", "Git"],
    images: [], // TODO
    links: {},
    featured: false,
    period: "Aug 2024 - Present",
    writeup: {
      problem: "TODO: add a sentence on the goal.",
      built: [
        "Player movement through Unity's 3D physics engine, plus sound effects, particle systems and UI.",
        "Data persistence with JSON so players can save and load achievements and skins.",
        "Used Unity Profiler to find performance issues and optimise code so graphics run above 60 FPS.",
      ],
      outcome: "TODO: add release status / Itch.io link.",
    },
  },
  {
    id: "escape-room",
    title: "Escape Room Application",
    summary: "Java escape room game with console and GUI modes and 99% test coverage.",
    longDescription:
      "A console-based and GUI escape room game built with OOP and Java Swing to cover six user stories.",
    tags: ["Games & AR", "Software"],
    tech: ["Java", "Java Swing", "JUnit", "Git"],
    images: [], // TODO
    links: {},
    featured: false,
    period: "Jan 2024 - Apr 2024",
    writeup: {
      problem: "TODO: add a sentence on the goal.",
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
    images: [], // TODO
    links: {},
    featured: false,
    period: "Oct 2023 - Dec 2023",
    writeup: {
      problem: "Predict an abalone's age from its physical dimensions and weight.",
      built: [
        "Tidied data with Pandas to isolate variables and structure the dataset.",
        "Compared Root Mean Squared Prediction Error (RMSPE) across models and found K-nearest Neighbors regression most appropriate.",
        "Predicted the age of a new observation and visualised results in a 3D scatter plot with Pyplot.",
      ],
      outcome: "KNN regression selected as the most appropriate model based on RMSPE.",
    },
  },
];

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];
