import { Icons } from "@/components/common/icons";

export interface SkillGroup {
  category: string;
  description: string;
  icon: any;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    description: "The core languages I reach for across the stack.",
    icon: Icons.code,
    skills: ["JavaScript", "Python", "C++", "SQL"],
  },
  {
    category: "Frontend",
    description: "Building responsive, accessible interfaces.",
    icon: Icons.frontend,
    skills: ["React.js", "JavaScript", "Responsive Design", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    description: "APIs, auth, and data pipelines that hold up in production.",
    icon: Icons.server,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Zod Validation",
      "File Upload Pipelines",
    ],
  },
  {
    category: "Databases",
    description: "Relational and document stores.",
    icon: Icons.database,
    skills: ["PostgreSQL", "MongoDB"],
  },
  {
    category: "AI / LLM",
    description: "Integrating language models into real products.",
    icon: Icons.ai,
    skills: [
      "Groq API",
      "Gemini API",
      "Prompt Engineering",
      "LLM Integration",
      "Scoring Engines",
    ],
  },
  {
    category: "Developer Tools",
    description: "Day-to-day workflow and tooling.",
    icon: Icons.tools,
    skills: ["Git", "GitHub", "Postman", "Multer", "Nodemon"],
  },
  {
    category: "Concepts",
    description: "Foundations that keep systems clean and maintainable.",
    icon: Icons.concepts,
    skills: [
      "Data Structures & Algorithms",
      "Clean Architecture",
      "Service Layer Design",
    ],
  },
];

// A flat, de-duplicated list of every skill — handy for SEO keywords and chips.
export const allSkills: string[] = Array.from(
  new Set(skillGroups.flatMap((group) => group.skills))
);
