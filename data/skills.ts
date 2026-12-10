// Edit skill groups here. Order of groups and items = order on the page.
export type SkillGroup = { id: string; title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    items: ["Java", "C", "C++", "C#", "Python", "JavaScript", "TypeScript", "SwiftUI", "R", "SQL", "JSON"],
  },
  {
    id: "web",
    title: "Web and frameworks",
    items: ["React.js", "Next.js", "Node.js", "HTML", "CSS", "Bootstrap", "ARKit", "RealityKit"],
  },
  {
    id: "data",
    title: "Data",
    items: ["MySQL", "PostgreSQL", "Oracle Databases", "Prisma", "Pandas", "Jupyter Notebook", "TensorFlow.js"],
  },
  {
    id: "tools",
    title: "Tools",
    items: [
      "Git/GitHub",
      "Linux",
      "VS Code",
      "IntelliJ",
      "Xcode",
      "Figma",
      "Unity",
      "Blender",
      "WordPress",
      "Trello",
      "MS Office",
    ],
  },
  {
    id: "testing",
    title: "Testing and methods",
    items: ["Agile", "UML", "JUnit", "Unit testing", "Functional testing", "Test plans", "Postman", "Unity Profiler"],
  },
];
