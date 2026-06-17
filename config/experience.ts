import { ValidSkills } from "./constants";

export interface ExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  achievements: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}

export const experiences: ExperienceInterface[] = [
  {
    id: "lava-international",
    position: "Software Developer Intern",
    company: "Lava International",
    location: "Noida, India",
    startDate: new Date("2026-02-01"),
    endDate: new Date("2026-05-01"),
    description: [
      "Built and maintained full-stack features end to end using React and Node.js.",
      "Integrated third-party REST APIs and resolved production bugs across the delivery cycle.",
      "Collaborated with designers and developers, contributing to code reviews and testing.",
    ],
    achievements: [
      "Shipped and maintained production full-stack features using React on the frontend and Node.js services on the backend.",
      "Integrated multiple third-party REST APIs and triaged/resolved production bugs reported by stakeholders.",
      "Participated in code reviews, manual and automated testing, and API integration work to keep releases stable.",
      "Worked closely with designers and developers to deliver features across the full product delivery cycle.",
    ],
    skills: ["React", "Node.js", "REST APIs", "Javascript", "Git"],
    companyUrl: "https://www.lavamobiles.com",
  },
  {
    id: "ibm-skillbuild",
    position: "Project Intern",
    company: "IBM SkillBuild",
    location: "Remote",
    startDate: new Date("2025-06-01"),
    endDate: new Date("2025-07-01"),
    description: [
      "Designed and developed EcoMatch, a sustainability-focused recommendation platform.",
      "Implemented a recommendation engine driven by carbon-footprint and sustainability metrics.",
      "Built automated data pipelines backed by a MongoDB storage system.",
    ],
    achievements: [
      "Designed and developed EcoMatch, a sustainability-focused product recommendation platform, as the core project deliverable.",
      "Implemented a recommendation engine that ranks products using carbon-footprint and sustainability metrics.",
      "Built automated data pipelines and a MongoDB-based storage system to feed the engine.",
      "Tuned the pipeline and queries to achieve sub-2-second recommendation response times.",
    ],
    skills: ["React", "Node.js", "express.js", "MongoDB", "Python"],
    companyUrl: "https://skillsbuild.org",
  },
  {
    id: "octanet",
    position: "Frontend Developer Intern",
    company: "Octanet",
    location: "Remote",
    startDate: new Date("2024-07-01"),
    endDate: new Date("2024-08-01"),
    description: [
      "Developed pixel-perfect landing pages from Figma designs.",
      "Built reusable UI patterns with HTML, CSS, and JavaScript.",
      "Implemented framework-free dynamic component rendering.",
    ],
    achievements: [
      "Translated Figma designs into pixel-perfect, responsive landing pages.",
      "Built a library of reusable UI patterns using HTML, CSS, and vanilla JavaScript.",
      "Implemented framework-free dynamic component rendering to keep pages lightweight and fast.",
    ],
    skills: ["HTML 5", "CSS 3", "Javascript"],
    companyUrl: "https://www.octanet.in",
  },
];
