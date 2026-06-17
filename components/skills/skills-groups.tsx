import { SkillGroup } from "@/config/skills";

interface SkillsGroupsProps {
  groups: SkillGroup[];
}

export default function SkillsGroups({ groups }: SkillsGroupsProps) {
  return (
    <div className="mx-auto grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group) => (
        <div
          key={group.category}
          className="group relative flex h-full flex-col rounded-xl border bg-background p-6 transition-colors duration-300 hover:border-foreground/20"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg border bg-muted text-foreground">
              <group.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {group.category}
              </h3>
              <p className="truncate text-xs text-muted-foreground">
                {group.description}
              </p>
            </div>
          </div>
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {group.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-md border border-border bg-muted/40 px-2.5 py-1 text-xs font-medium text-foreground/80 transition-colors group-hover:border-foreground/20"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
