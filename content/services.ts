import type { Service } from "./types";

/** "Missions". Each maps to a capability stated in the CV. */
export const services: Service[] = [
  {
    id: "business-websites",
    code: "MSN-01",
    title: "Business Websites",
    // CV: "Created responsive business websites, apartment and real-estate marketing pages, portfolios"
    description: "Fast, responsive sites for businesses that need to look established from the first visit.",
    deliverables: ["Sitemap and wireframes", "Responsive build", "On-page SEO", "Launch and handover"],
    disciplines: ["web", "wordpress"],
    icon: "browser",
  },
  {
    id: "custom-frontend",
    code: "MSN-02",
    title: "Custom Front-End and Next.js",
    // CV: "Built and maintained custom-coded responsive websites and web interfaces using HTML5, CSS3, JavaScript, and Next.js."
    description: "Hand-coded interfaces, built from your design files and tested on every screen size.",
    deliverables: ["Component build", "Next.js pages", "Cross-device QA", "Performance budget"],
    disciplines: ["web"],
    icon: "headless",
  },
  {
    id: "wordpress",
    code: "MSN-03",
    title: "Custom WordPress and WooCommerce",
    // CV: "Develop custom themes, plugins, and dynamic features" · "WooCommerce stores"
    description: "Custom themes, plugins and WooCommerce stores your team can run without calling a developer.",
    deliverables: ["Custom theme", "ACF / Gutenberg blocks", "WooCommerce setup", "Editor training"],
    disciplines: ["wordpress"],
    icon: "wordpress",
  },
  {
    id: "launch-ops",
    code: "MSN-04",
    title: "Hosting, Launch and Migration",
    // CV: "Handled website launches, hosting, DNS/SSL, migrations, performance, technical SEO, security, backups"
    description: "DNS, SSL, staging and zero-drama migrations. Your site moves and nobody notices.",
    deliverables: ["Hosting setup", "DNS and SSL", "Staging → production", "Backup schedule"],
    disciplines: ["cloud"],
    icon: "server",
  },
  {
    id: "care",
    code: "MSN-05",
    title: "Security and Maintenance",
    // CV: "website security ... backups, and ongoing maintenance"
    description: "Updates, backups, hardening and monitoring, so the site stays up and stays yours.",
    deliverables: ["Monthly updates", "Off-site backups", "Hardening", "Uptime checks"],
    disciplines: ["cloud", "wordpress"],
    icon: "pipeline",
  },
  {
    id: "performance",
    code: "MSN-06",
    title: "Speed and Core Web Vitals",
    // CV: "Technical and on-page SEO, Core Web Vitals, speed optimization"
    description: "Find what makes a site slow, fix it, and keep LCP, INP and CLS in the green.",
    deliverables: ["Speed audit", "Image and script diet", "Caching setup", "Before/after report"],
    disciplines: ["web", "cloud"],
    icon: "gauge",
  },
  {
    id: "seo",
    code: "MSN-07",
    title: "SEO and Local Search",
    // CV: "Technical and on-page SEO ... Yoast, Rank Math, Google Search Console, Google Analytics" · "local SEO"
    description: "Technical, on-page and local SEO, measured in Search Console and Analytics.",
    deliverables: ["Technical audit", "On-page fixes", "Local SEO", "Analytics setup"],
    disciplines: ["marketing"],
    icon: "target",
  },
  {
    id: "social",
    code: "MSN-08",
    title: "Social Media and Meta Ads",
    // CV: "Social media content planning, post and campaign creation ... content calendars ... Meta Ads support"
    description: "Content calendars, platform-ready posts and Meta Ads support that keep a brand consistent.",
    deliverables: ["Content calendar", "Post and campaign creative", "Meta Ads support", "Monthly recap"],
    disciplines: ["marketing"],
    icon: "signal",
  },
  {
    id: "creative",
    code: "MSN-09",
    title: "Graphics, Reels and AI Video",
    // CV: "Canva, Adobe Photoshop, Adobe Illustrator ... CapCut, short-form video editing, reels ... AI video generation"
    description: "Promo graphics, reels and AI-assisted video, made by the same person who builds the page they link to.",
    deliverables: ["Promo graphics", "Reels and shorts", "AI video concepts", "Caption sets"],
    disciplines: ["marketing"],
    icon: "film",
  },
];
