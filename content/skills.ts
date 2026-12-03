import type { SkillLayer } from "./types";

/**
 * Exploded stack diagram. Every skill name comes from the CV "CORE SKILLS" block.
 * `level` values are TODO: REPLACE: the CV has no proficiency ratings; confirm with the client.
 */
export const skillLayers: SkillLayer[] = [
  {
    id: "frontend",
    index: "L1",
    name: "Frontend",
    // CV: "HTML5, CSS3, JavaScript, Next.js, responsive design"
    caption: "Responsive interfaces, hand-coded",
    skills: [
      { id: "html", name: "HTML5", level: 5, usedAt: ["webloop", "novamind", "independent"] },
      { id: "css", name: "CSS3", level: 5, usedAt: ["webloop", "novamind", "independent"] },
      { id: "javascript", name: "JavaScript", level: 4, usedAt: ["webloop", "independent"] },
      { id: "nextjs", name: "Next.js", level: 3, usedAt: ["webloop"] },
      { id: "responsive", name: "Responsive design", level: 5, usedAt: ["webloop", "aonepos", "independent"] },
    ],
  },
  {
    id: "backend",
    index: "L2",
    name: "Backend and Integrations",
    // CV: "theme and plugin customization, basic PHP" · "AI automation"
    caption: "Server-side logic and automation",
    skills: [
      { id: "php", name: "PHP (themes and plugins)", level: 3, usedAt: ["aonepos", "independent"], note: "CV lists basic PHP" },
      { id: "plugins", name: "Custom plugins", level: 3, usedAt: ["aonepos"] },
      { id: "acf", name: "ACF", level: 4, usedAt: ["independent", "aonepos"] },
      { id: "ai-automation", name: "AI automation", level: 3, usedAt: ["independent"] },
      { id: "git", name: "Git / GitHub", level: 4, usedAt: ["webloop", "aonepos"] },
    ],
  },
  {
    id: "cloud",
    index: "L3",
    name: "Hosting, Cloud and Delivery",
    // CV: "Hostinger, GoDaddy, Namecheap, DNS, SSL, staging, migrations, backups, website security"
    caption: "Launch, migrate, secure, keep online",
    skills: [
      { id: "hosting", name: "Hostinger · GoDaddy · Namecheap", level: 5, usedAt: ["independent"] },
      { id: "dns", name: "DNS and SSL", level: 5, usedAt: ["independent"] },
      { id: "staging", name: "Staging environments", level: 4, usedAt: ["independent", "aonepos"] },
      { id: "migrations", name: "Migrations", level: 5, usedAt: ["independent"] },
      { id: "backups", name: "Backups", level: 5, usedAt: ["independent"] },
      { id: "security", name: "Website security", level: 4, usedAt: ["independent", "aonepos"] },
    ],
  },
  {
    id: "cms",
    index: "L4",
    name: "WordPress and CMS",
    // CV: "WordPress, Elementor Pro, WooCommerce, Gutenberg, WPBakery, ACF" + "Webflow, Shopify"
    caption: "Sites clients can edit themselves",
    skills: [
      { id: "wordpress", name: "WordPress", level: 5, usedAt: ["aonepos", "novamind", "dallas", "independent"] },
      { id: "elementor", name: "Elementor Pro", level: 5, usedAt: ["novamind", "independent"] },
      { id: "woocommerce", name: "WooCommerce", level: 4, usedAt: ["independent"] },
      { id: "gutenberg", name: "Gutenberg", level: 4, usedAt: ["aonepos", "independent"] },
      { id: "wpbakery", name: "WPBakery", level: 4, usedAt: ["independent"] },
      { id: "webflow", name: "Webflow", level: 3, usedAt: ["independent"] },
      { id: "shopify", name: "Shopify", level: 3, usedAt: ["independent"] },
    ],
  },
  {
    id: "growth",
    index: "L5",
    name: "Digital Marketing and Growth",
    // CV: SEO, Performance & Analytics + Social Media & Digital Marketing + Graphic Design + Video & AI
    caption: "Search, social, creative, analytics",
    skills: [
      { id: "seo-tech", name: "Technical SEO", level: 5, usedAt: ["aonepos", "independent"] },
      { id: "seo-onpage", name: "On-page SEO · Yoast · Rank Math", level: 5, usedAt: ["novamind", "independent"] },
      { id: "local-seo", name: "Local SEO", level: 4, usedAt: ["dallas"] },
      { id: "cwv", name: "Core Web Vitals", level: 4, usedAt: ["aonepos", "independent"] },
      { id: "ga", name: "Search Console · Analytics", level: 4, usedAt: ["novamind", "independent"] },
      { id: "meta-ads", name: "Meta Ads support", level: 3, usedAt: ["dallas"] },
      { id: "social", name: "Social content planning", level: 4, usedAt: ["dallas", "independent"] },
      { id: "content-calendar", name: "Content calendars", level: 4, usedAt: ["dallas"] },
      { id: "canva", name: "Canva · Photoshop · Illustrator", level: 4, usedAt: ["independent", "dallas"] },
      { id: "capcut", name: "CapCut · AI video", level: 4, usedAt: ["independent"] },
      { id: "landing", name: "Lead-gen funnels", level: 4, usedAt: ["novamind", "independent"] },
    ],
  },
];

/**
 * Cloud Layer delivery diagram. Tools come only from the CV "Hosting & Delivery" and SEO/Performance groups.
 * TODO: REPLACE: add AWS / Azure / GCP / Docker / CI-CD here only if the client actually uses them.
 */
export const deliveryPipeline = [
  { id: "users", label: "Visitors", role: "Search, ads and social traffic arrives", tools: ["Search Console", "Analytics", "Meta Ads"] },
  { id: "dns", label: "DNS", role: "Domains resolve to the right servers, and email keeps working", tools: ["Namecheap", "GoDaddy", "DNS records"] },
  { id: "edge", label: "SSL and Speed", role: "HTTPS everywhere, cached and compressed for fast Core Web Vitals", tools: ["SSL", "Caching", "Core Web Vitals"] },
  { id: "staging", label: "Staging", role: "Every change is tested on a copy before it goes live", tools: ["Staging", "Git / GitHub"] },
  { id: "hosting", label: "Hosting", role: "Production servers, sized and set up for the site", tools: ["Hostinger", "GoDaddy", "Webflow", "Shopify"] },
  { id: "cms", label: "CMS and Data", role: "WordPress, WooCommerce and the database behind them", tools: ["WordPress", "WooCommerce", "ACF"] },
  { id: "backups", label: "Backups and Security", role: "Off-site backups, hardening and monitoring", tools: ["Backups", "Website security", "Migrations"] },
] as const;
