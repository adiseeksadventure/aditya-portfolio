"use client";

import { Mail } from "lucide-react";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const links = [
  {
    label: "Email",
    value: siteConfig.links.email,
    href: `mailto:${siteConfig.links.email}`,
    icon: Mail,
  },
  {
    label: "GitHub",
    value: `@${siteConfig.username}`,
    href: siteConfig.links.github,
    icon: Icons.gitHub,
  },
  {
    label: "LinkedIn",
    value: "Aditya Kumar Pandey",
    href: siteConfig.links.linkedin,
    icon: Icons.linkedin,
  },
];

export default function GithubRedirectCard() {
  return (
    <Card className="mt-5 h-fit w-full max-w-sm overflow-hidden shadow-lg">
      <CardContent className="flex flex-col p-8">
        <h2 className="font-heading text-xl tracking-tight lg:text-2xl">
          Let&apos;s build something impactful.
        </h2>
        <p className="mt-2 mb-6 text-sm text-muted-foreground">
          Open to full-time and internship opportunities. The fastest way to
          reach me is below.
        </p>
        <div className="flex flex-col gap-3">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-auto w-full justify-start gap-3 px-4 py-3"
              )}
            >
              <link.icon className="h-5 w-5 flex-shrink-0" />
              <span className="flex flex-col items-start leading-tight">
                <span className="text-xs text-muted-foreground">
                  {link.label}
                </span>
                <span className="text-sm font-medium">{link.value}</span>
              </span>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
