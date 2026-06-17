import { Icons } from "@/components/common/icons";
import { siteConfig } from "@/config/site";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "Github",
    username: `@${siteConfig.username}`,
    icon: Icons.gitHub,
    link: siteConfig.links.github,
  },
  {
    name: "LinkedIn",
    username: "Aditya Kumar Pandey",
    icon: Icons.linkedin,
    link: siteConfig.links.linkedin,
  },
  {
    name: "Email",
    username: siteConfig.links.email,
    icon: Icons.gmail,
    link: `mailto:${siteConfig.links.email}`,
  },
];
