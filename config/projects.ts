import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "hirematch",
    companyName: "HireMatch",
    type: "Personal",
    category: ["Full Stack", "AI/ML", "Backend"],
    shortDescription:
      "AI resume analyzer and job-description matching system — parses resumes, scores them against any JD, and surfaces recruiter-grade insights.",
    githubLink: "https://github.com/adiseeksadventure/GoldenZeus-resume-analyzer",
    websiteLink: "https://golden-zeus-resume-analyzer.vercel.app/login",
    techStack: [
      "React",
      "Node.js",
      "express.js",
      "PostgreSQL",
      "Supabase",
      "Groq API",
      "JWT",
    ],
    startDate: new Date("2025-08-01"),
    endDate: new Date("2025-12-01"),
    companyLogoImg: "/projects/hirematch/cover.svg",
    pagesInfoArr: [
      {
        title: "Architecture Highlights",
        description:
          "An AI-powered resume parsing pipeline ingests PDFs, extracts structured data, and embeds it for semantic comparison against a target job description. A Groq-hosted LLM powers fast, low-latency matching, while Supabase + PostgreSQL persist users, documents, and scores behind JWT-secured APIs.",
        imgArr: [],
      },
      {
        title: "Key Capabilities",
        description:
          "Beyond a single ATS score, HireMatch breaks down skill-gap analysis and recruiter insights so candidates know exactly what to fix — and recruiters get an at-a-glance signal of fit.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "HireMatch is my flagship project: an AI-powered resume analyzer and job-description matching system. It tackles a problem every candidate and recruiter feels — most resumes never get a fair, structured read against the role they're applying for.",
        "The system parses a resume into structured data, runs a semantic matching engine against a job description, and returns an ATS-style score along with skill-gap detection and a recruiter insights dashboard. A Groq-hosted LLM keeps the analysis fast, while PostgreSQL (via Supabase) and JWT authentication keep the data secure and multi-tenant.",
      ],
      bullets: [
        "Built an AI-powered resume parsing pipeline with robust PDF parsing and structured extraction.",
        "Implemented a semantic matching engine that scores resumes against any job description.",
        "Designed an ATS scoring system with skill-gap detection to guide candidates.",
        "Shipped a recruiter insights dashboard for at-a-glance candidate-to-role fit.",
        "Secured the platform with JWT authentication and Supabase + PostgreSQL persistence.",
        "Integrated the Groq API for low-latency LLM inference across the matching flow.",
      ],
    },
  },
  {
    id: "ecomatch",
    companyName: "EcoMatch",
    type: "Personal",
    category: ["Full Stack", "AI/ML", "Web Dev"],
    shortDescription:
      "Sustainable product recommender that ranks products by carbon footprint and environmental impact, fed by an automated web-scraping pipeline.",
    // TODO: replace with your real links before sharing.
    githubLink: "https://github.com/adiseeksadventure/ecomatch",
    websiteLink: "https://ecomatch.vercel.app",
    techStack: ["React", "Node.js", "express.js", "MongoDB", "Web Scraping"],
    startDate: new Date("2025-06-01"),
    endDate: new Date("2025-07-01"),
    companyLogoImg: "/projects/ecomatch/cover.svg",
    pagesInfoArr: [
      {
        title: "Architecture Highlights",
        description:
          "An automated web-scraping pipeline continuously collects product data, which is normalized and scored by an environmental-impact ranking engine. MongoDB stores the catalog and computed sustainability metrics, and the engine is tuned for sub-2-second recommendation responses.",
        imgArr: [],
      },
      {
        title: "Impact",
        description:
          "EcoMatch was built during my IBM SkillBuild project internship to help shoppers make greener choices without extra effort — sustainability is surfaced at the point of decision.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "EcoMatch is a sustainability-focused product recommendation platform built during my IBM SkillBuild internship. The problem: shoppers rarely have an easy way to compare the environmental impact of the products they buy.",
        "EcoMatch solves this with a recommendation engine that ranks products using carbon-footprint and sustainability metrics, powered by an automated web-scraping pipeline and a MongoDB-backed storage system — all tuned to return recommendations in under two seconds.",
      ],
      bullets: [
        "Designed and developed a sustainability-first recommendation platform end to end.",
        "Implemented a recommendation engine driven by carbon-footprint analysis.",
        "Built an environmental-impact ranking engine to order products by greenness.",
        "Created an automated web-scraping pipeline to keep the catalog fresh.",
        "Backed the system with MongoDB and achieved sub-2-second response times.",
      ],
    },
  },
  {
    id: "eirene",
    companyName: "Eirene",
    type: "Personal",
    category: ["Full Stack", "AI/ML", "Backend"],
    shortDescription:
      "AI-powered virtual therapist offering conversational support with mood analytics, session persistence, and a built-in safety and crisis-detection layer.",
    // TODO: replace with your real links before sharing.
    githubLink: "https://github.com/adiseeksadventure/eirene",
    websiteLink: "https://eirene.vercel.app",
    techStack: ["React", "Node.js", "Gemini API", "JWT"],
    startDate: new Date("2025-01-01"),
    endDate: new Date("2025-04-01"),
    companyLogoImg: "/projects/eirene/cover.svg",
    pagesInfoArr: [
      {
        title: "Architecture Highlights",
        description:
          "A conversational AI layer built on the Gemini API drives empathetic dialogue, while a safety moderation layer and crisis-detection workflows screen every exchange. JWT-authenticated sessions are persisted so users can resume conversations, and mood analytics track emotional trends over time.",
        imgArr: [],
      },
      {
        title: "Responsible AI",
        description:
          "Eirene is designed safety-first: crisis-detection workflows and a moderation layer are non-negotiable parts of the pipeline, not afterthoughts.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Eirene is an AI-powered virtual therapist that provides accessible, conversational emotional support. Mental-health support is often expensive and hard to reach — Eirene offers a private, always-available first point of contact.",
        "Built on the Gemini API, Eirene combines empathetic conversation with mood analytics and session persistence, all wrapped in a safety moderation layer and crisis-detection workflows so that high-risk situations are surfaced responsibly.",
      ],
      bullets: [
        "Built a conversational AI therapist using the Gemini API.",
        "Implemented mood analytics to track emotional trends across sessions.",
        "Added session persistence so users can pick up where they left off.",
        "Designed a safety moderation layer to screen every exchange.",
        "Engineered crisis-detection workflows to responsibly flag high-risk conversations.",
        "Secured user sessions and data with JWT authentication.",
      ],
    },
  },
];

export const featuredProjects = Projects.slice(0, 3);
