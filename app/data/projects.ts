
export interface Project {
  title: string;
  description: string;
  technologies: string[];
  projectUrl: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Book Movie Explorer",
    description:
      "A simple application for exploring books and movies through an interactive interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    projectUrl: "https://btimba.github.io/Book-Movie-Explorer/",
  },
  {
    title: "Sacrament Meetings",
    description:
      "A meeting management application for organizing sacrament meeting schedules.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    projectUrl: "https://sacrament-meetings-bx9f.vercel.app/",
  },
  {
    title: "Portfolio Website",
    description:
      "A personal website showcasing my web development projects and skills.",
    technologies: ["HTML", "CSS", "JavaScript"],
    projectUrl: "https://btimba.github.io/wdd231/",
  },

  {
  title: "Kizuna Rail",
  description:
    "A collaborative railway management application for managing trips and schedules. I contributed to backend API development, MongoDB integration, schedule management, API documentation, and automated testing.",
  technologies: [
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "JavaScript",
    "Swagger",
    "Vitest",
    "Supertest",
  ],
  projectUrl: "https://github.com/joseokungu/cse341-team-project",
  },
];
