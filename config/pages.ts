import { ValidPages } from "./constants";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
    // featuredDescription: string;
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Home",
    description: "Welcome to my portfolio website.",
    metadata: {
      title: "Home",
      description: "Aditya Kumar Pandey's portfolio website.",
    },
  },
  skills: {
    title: "Technical Skills",
    description:
      "The languages, frameworks, and tools I use to ship full-stack and AI products.",
    metadata: {
      title: "Skills",
      description:
        "Aditya Kumar Pandey's technical skills across full-stack development, backend engineering, and AI/LLM systems.",
    },
  },
  projects: {
    title: "Featured Projects",
    description:
      "AI-powered, full-stack products — from resume intelligence to sustainable commerce.",
    metadata: {
      title: "Projects",
      description:
        "Aditya Kumar Pandey's projects in AI-powered, full-stack web development.",
    },
  },
  contact: {
    title: "Contact",
    description: "Let's build something impactful.",
    metadata: {
      title: "Contact",
      description: "Get in touch with Aditya Kumar Pandey.",
    },
  },
  research: {
    title: "Research Publication",
    description: "Peer-contributed research at the intersection of NLP and ML.",
    metadata: {
      title: "Research",
      description:
        "Aditya Kumar Pandey's research publication — Aletheia, an AI-powered fake news detector.",
    },
  },
  resume: {
    title: "Resume",
    description: "Aditya Kumar Pandey's resume.",
    metadata: {
      title: "Resume",
      description: "Aditya Kumar Pandey's resume.",
    },
  },
  experience: {
    title: "Experience",
    description: "Internship experience across product, AI, and frontend teams.",
    metadata: {
      title: "Experience",
      description:
        "Aditya Kumar Pandey's professional journey and experience timeline.",
    },
  },
};
