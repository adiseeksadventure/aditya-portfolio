import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { Button, buttonVariants } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import { ProjectInterface } from "@/config/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="relative p-6 w-full bg-background border border-border rounded-lg h-full flex flex-col">
      <div className="relative w-full h-[200px] flex-shrink-0">
        <Image
          className="rounded-lg border border-border object-cover"
          src={project.companyLogoImg}
          alt={`${project.companyName} cover`}
          fill
        />
      </div>
      <div className="pt-5 space-y-3 flex flex-col flex-grow">
        <h5 className="text-2xl font-bold tracking-tight text-foreground">
          {project.companyName}
        </h5>
        <p className="line-clamp-3 font-normal text-muted-foreground flex-grow">
          {project.shortDescription}
        </p>
        <div className="flex gap-2 flex-wrap">
          <ChipContainer textArr={project.category} />
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <Link href={`/projects/${project.id}`}>
            <Button variant={"default"} className="w-full sm:w-auto">
              Read more
              <Icons.chevronRight className="w-4 ml-1" />
            </Button>
          </Link>
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.companyName} source code on GitHub`}
              className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
            >
              <Icons.gitHub className="h-4 w-4" />
            </a>
          )}
          {project.websiteLink && (
            <a
              href={project.websiteLink}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.companyName} live demo`}
              className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
            >
              <Icons.externalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
