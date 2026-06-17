import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { buttonVariants } from "@/components/ui/button";
import { PublicationInterface } from "@/config/research";
import { cn } from "@/lib/utils";

interface PublicationCardProps {
  publication: PublicationInterface;
}

export default function PublicationCard({ publication }: PublicationCardProps) {
  return (
    <div className="mx-auto w-full max-w-3xl rounded-xl border bg-background p-6 sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border bg-muted text-foreground">
          <Icons.research className="h-6 w-6" />
        </span>

        <div className="flex-1 space-y-4 text-left">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                {publication.role}
              </span>
              {publication.venue && (
                <span className="text-xs text-muted-foreground">
                  {publication.venue}
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              {publication.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {publication.summary}
            </p>
          </div>

          {publication.metrics.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {publication.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border bg-muted/40 px-4 py-2"
                >
                  <div className="text-lg font-bold text-foreground">
                    {metric.value}
                  </div>
                  <div className="text-xs uppercase tracking-wide text-muted-foreground">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <ul className="space-y-2">
            {publication.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-sm text-foreground/80"
              >
                <Icons.check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-1">
            {publication.methods.map((method) => (
              <span
                key={method}
                className="inline-flex items-center rounded-md border border-border bg-muted/40 px-2.5 py-1 text-xs font-medium text-foreground/80"
              >
                {method}
              </span>
            ))}
          </div>

          {publication.link && (
            <div className="pt-2">
              <Link
                href={publication.link}
                target="_blank"
                rel="noreferrer"
                className={cn(buttonVariants({ variant: "outline" }))}
              >
                <Icons.externalLink className="mr-2 h-4 w-4" />
                Read the paper
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
