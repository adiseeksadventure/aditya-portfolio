import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { Icons } from "@/components/common/icons";
import ExperienceCard from "@/components/experience/experience-card";
import ProjectCard from "@/components/projects/project-card";
import PublicationCard from "@/components/research/publication-card";
import SkillsGroups from "@/components/skills/skills-groups";
import { Button, buttonVariants } from "@/components/ui/button";
import { experiences } from "@/config/experience";
import { pagesConfig } from "@/config/pages";
import { featuredProjects } from "@/config/projects";
import { featuredPublication } from "@/config/research";
import { siteConfig } from "@/config/site";
import { skillGroups } from "@/config/skills";
import { cn } from "@/lib/utils";
import profileImg from "@/public/profile-img.jpg";

export const metadata: Metadata = {
  title: `${pagesConfig.home.metadata.title}`,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

const aboutHighlights = [
  { value: "8.77", label: "CGPA / 10" },
  { value: "3", label: "Internships" },
  { value: "3", label: "AI Projects" },
  { value: "1", label: "Publication" },
];

export default function IndexPage() {
  // Structured data for personal portfolio
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.authorName,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    jobTitle: "Full Stack Developer & AI Engineer",
    email: siteConfig.links.email,
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
    knowsAbout: [
      "Full Stack Development",
      "AI Engineering",
      "Large Language Models",
      "React",
      "Node.js",
      "PostgreSQL",
    ],
  };

  return (
    <ClientPageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* HERO */}
      <section className="flex min-h-[calc(100vh-5rem)] items-center space-y-6 pb-8 pt-10 mb-0 md:h-screen md:min-h-0 md:pb-12 md:py-20 lg:py-32">
        <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center md:-mt-20">
          <AnimatedText delay={0.1}>
            <div className="relative mb-2 h-48 w-48 overflow-hidden rounded-full border-4 border-primary sm:h-56 sm:w-56 md:mb-4 md:h-64 md:w-64 md:border-[6px]">
              <Image
                src={profileImg}
                alt="Aditya Kumar Pandey"
                fill
                sizes="(min-width: 768px) 256px, 224px"
                className="object-cover"
                placeholder="blur"
                priority
              />
            </div>
          </AnimatedText>
          <AnimatedText
            as="h1"
            delay={0.2}
            className="w-full max-w-full text-balance break-words font-heading text-4xl leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Aditya Kumar Pandey
          </AnimatedText>
          <AnimatedText
            as="h3"
            delay={0.4}
            className="font-heading text-base sm:text-xl md:text-xl lg:text-2xl"
          >
            Full Stack Developer &amp; AI Engineer
          </AnimatedText>
          <div className="mt-4 max-w-[42rem] text-center">
            <p className="leading-normal text-muted-foreground text-sm sm:text-base">
              Building intelligent web applications with React, Node.js,
              PostgreSQL, and modern AI systems.
            </p>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:space-x-0 sm:gap-3">
            <AnimatedText delay={0.6}>
              <a
                href={siteConfig.resume}
                target="_blank"
                rel="noreferrer"
                className={cn(buttonVariants({ size: "lg" }))}
                aria-label="View resume"
              >
                <Icons.post className="w-4 h-4 mr-2" /> Resume
              </a>
            </AnimatedText>
            <AnimatedText delay={0.7}>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                aria-label="GitHub profile"
              >
                <Icons.gitHub className="w-4 h-4 mr-2" /> GitHub
              </a>
            </AnimatedText>
            <AnimatedText delay={0.8}>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                aria-label="LinkedIn profile"
              >
                <Icons.linkedin className="w-4 h-4 mr-2" /> LinkedIn
              </a>
            </AnimatedText>
            <AnimatedText delay={0.9}>
              <Link
                href={"/contact"}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                aria-label="Contact Aditya Kumar Pandey"
              >
                <Icons.contact className="w-4 h-4 mr-2" /> Contact
              </Link>
            </AnimatedText>
          </div>
          <AnimatedText delay={1.2}>
            <Link href="/#about" aria-label="Scroll to about section">
              <Icons.chevronDown className="h-6 w-6 mt-10" />
            </Link>
          </AnimatedText>
        </div>
      </section>

      {/* ABOUT */}
      <AnimatedSection
        direction="up"
        className="container space-y-6 py-10 my-14 scroll-mt-20"
        id="about"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            About
          </AnimatedText>
        </div>
        <div className="mx-auto max-w-[58rem] space-y-4 text-center sm:text-lg sm:leading-7">
          <AnimatedText as="p" delay={0.1} className="text-muted-foreground">
            I&apos;m a B.Tech Computer Science student (CGPA 8.77) and a
            full-stack developer who enjoys shipping AI-powered products end to
            end. I work across the stack — React on the front; Node.js, Express,
            and PostgreSQL/MongoDB on the back — and I&apos;m especially drawn to
            integrating LLMs like Groq and Gemini into real, production-shaped
            applications.
          </AnimatedText>
          <AnimatedText as="p" delay={0.2} className="text-muted-foreground">
            Through internships at Lava International, IBM SkillBuild, and
            Octanet, I&apos;ve shipped production features, built recommendation
            engines and automated data pipelines, and learned to care about
            clean architecture, service-layer design, and the small details that
            make software reliable.
          </AnimatedText>
        </div>
        <div className="mx-auto grid max-w-[58rem] grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
          {aboutHighlights.map((item, index) => (
            <AnimatedSection
              key={item.label}
              delay={0.1 * (index + 1)}
              direction="up"
              className="rounded-xl border bg-background p-6 text-center"
            >
              <div className="font-heading text-3xl text-foreground sm:text-4xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
                {item.label}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </AnimatedSection>

      {/* FEATURED PROJECTS */}
      <AnimatedSection
        direction="up"
        className="container space-y-6 bg-muted py-10 my-14"
        id="projects"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {pagesConfig.projects.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.projects.description}
          </AnimatedText>
        </div>
        <div className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full items-stretch">
            {featuredProjects.map((exp, index) => (
              <AnimatedSection
                key={exp.id}
                delay={0.1 * (index + 1)}
                direction="up"
                className="h-full w-full min-w-0"
              >
                <ProjectCard project={exp} />
              </AnimatedSection>
            ))}
          </div>
        </div>
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/projects">
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="mr-2 h-4 w-4" /> View All
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>

      {/* EXPERIENCE */}
      <AnimatedSection
        direction="up"
        className="container space-y-6 py-10 my-14"
        id="experience"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {pagesConfig.experience.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.experience.description}
          </AnimatedText>
        </div>
        <div className="mx-auto grid justify-center gap-4 md:w-full lg:grid-cols-3">
          {experiences.slice(0, 3).map((experience, index) => (
            <AnimatedSection
              key={experience.id}
              delay={0.1 * (index + 1)}
              direction="up"
            >
              <ExperienceCard experience={experience} />
            </AnimatedSection>
          ))}
        </div>
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/experience">
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="mr-2 h-4 w-4" /> View All
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>

      {/* RESEARCH PUBLICATION */}
      <AnimatedSection
        direction="up"
        className="container space-y-6 bg-muted py-10 my-14 scroll-mt-20"
        id="research"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {pagesConfig.research.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.research.description}
          </AnimatedText>
        </div>
        <AnimatedSection delay={0.2} direction="up">
          <PublicationCard publication={featuredPublication} />
        </AnimatedSection>
      </AnimatedSection>

      {/* TECHNICAL SKILLS */}
      <AnimatedSection
        direction="up"
        className="container space-y-6 py-10 my-14"
        id="skills"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {pagesConfig.skills.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {pagesConfig.skills.description}
          </AnimatedText>
        </div>
        <SkillsGroups groups={skillGroups} />
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/skills">
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="mr-2 h-4 w-4" /> View All
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>
    </ClientPageWrapper>
  );
}
