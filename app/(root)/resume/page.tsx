import { redirect } from "next/navigation";

import { siteConfig } from "@/config/site";

export default function ResumePage() {
  // Resume PDF lives at /public/resume.pdf — see siteConfig.resume.
  redirect(siteConfig.resume);
}
