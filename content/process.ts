import type { ProcessStage } from "./types";

/** Launch Sequence. Grounded in the CV's described workflow (requirements → build → launch → SEO/marketing). */
export const process: ProcessStage[] = [
  {
    id: "discover",
    t: "T-4",
    name: "Discover",
    description: "We agree on the goal, the audience and what the site has to do for the business.",
    outputs: ["Goals and KPIs", "Audience notes", "Site audit"],
  },
  {
    id: "architect",
    t: "T-3",
    name: "Architect",
    description: "Sitemap, page structure, content plan and the right platform: WordPress, Next.js, Shopify or Webflow.",
    outputs: ["Sitemap", "Wireframes", "Tech choice"],
  },
  {
    id: "build",
    t: "T-2",
    name: "Build",
    description: "A responsive build on staging, with SEO, speed and accessibility handled as I go, not left for the end.",
    outputs: ["Staging site", "Content load", "QA on devices"],
  },
  {
    id: "deploy",
    t: "T-1",
    name: "Deploy",
    description: "DNS, SSL, migration and backups, followed by a launch-day checklist I run myself.",
    outputs: ["Go-live", "SSL and DNS", "Backups"],
  },
  {
    id: "grow",
    t: "T-0",
    name: "Grow",
    description: "SEO, social content, ads support and monthly care, so the site keeps working after launch.",
    outputs: ["SEO and content", "Campaign creative", "Monthly report"],
  },
];
