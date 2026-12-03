import type { Project } from "./types";

/**
 * "Payloads". The CV names no individual client projects, so each payload is built from
 * a role in the CV. Client names, URLs, screenshots and metrics are TODO: REPLACE.
 * Metrics flagged `sample: true` render with an "Illustrative" tag on the site.
 */
const cover = (slug: string, alt: string) => ({
  src: `/placeholders/payload-${slug}.svg`, // TODO: REPLACE with a 1600×1000 (16:10) screenshot
  alt,
  width: 1600,
  height: 1000,
  placeholder: true,
});

const shot = (slug: string, n: number, alt: string) => ({
  src: `/placeholders/gallery-${n}.svg`, // TODO: REPLACE with real gallery images (1600×1000)
  alt: `${alt} (screen ${n})`,
  width: 1600,
  height: 1000,
  placeholder: true,
});

export const projects: Project[] = [
  {
    slug: "dallas-apartment-communities",
    title: "Dallas Apartment Communities",
    client: "Dallas Apartments",
    year: "2024–25",
    role: "Marketing Manager · WordPress",
    // CV: "Managed WordPress websites for US apartment communities ... Planned local SEO, social media content, Meta Ads support"
    summary: "WordPress sites, local SEO and Meta campaigns that kept leasing inquiries coming in for apartment communities in Dallas and DeSoto.",
    disciplines: ["wordpress", "marketing"],
    stack: ["WordPress", "Elementor Pro", "Local SEO", "Meta Ads", "Canva", "CapCut"],
    cover: cover("dallas-apartment-communities", "Apartment community website shown in a technical frame"),
    gallery: [1, 2, 3].map((n) => shot("dallas", n, "Apartment community website")),
    featured: true,
    roleId: "dallas",
    needsDetail: true,
    metrics: [
      { label: "Leasing inquiries", value: 38, prefix: "+", suffix: "%", sample: true }, // TODO: REPLACE
      { label: "Local pack visibility", value: 2.4, suffix: "×", decimals: 1, sample: true }, // TODO: REPLACE
      { label: "Landing pages shipped", value: 12, sample: true }, // TODO: REPLACE
    ],
  },
  {
    slug: "aonepos-web-modernisation",
    title: "AONEPOS Web Modernisation",
    client: "AONEPOS Software Solutions",
    year: "2025–",
    role: "WordPress Developer",
    // CV: "Build and modernize responsive WordPress websites ... Develop custom themes, plugins ... improve security, SEO, Core Web Vitals"
    summary: "Rebuilt WordPress websites on a custom theme and plugins, with security, SEO and Core Web Vitals fixed from the ground up.",
    disciplines: ["wordpress", "web", "cloud"],
    stack: ["WordPress", "Custom theme", "Custom plugins", "PHP", "Core Web Vitals", "Rank Math"],
    cover: cover("aonepos-web-modernisation", "Software company website rebuilt on a custom WordPress theme"),
    gallery: [1, 2, 3].map((n) => shot("aonepos", n, "AONEPOS website")),
    featured: true,
    roleId: "aonepos",
    needsDetail: true,
    metrics: [
      { label: "Mobile Lighthouse", value: 94, sample: true }, // TODO: REPLACE
      { label: "LCP", value: 1.8, suffix: "s", decimals: 1, sample: true }, // TODO: REPLACE
      { label: "Plugins removed", value: 9, sample: true }, // TODO: REPLACE
    ],
  },
  {
    slug: "conversion-landing-pages",
    title: "Conversion Landing Pages",
    client: "Novamind SMC Pvt Ltd",
    year: "2024–25",
    role: "SEO and WordPress Developer",
    // CV: "Built and maintained WordPress websites and conversion-focused landing pages using Elementor, custom HTML, and CSS."
    summary: "Landing pages built from marketing briefs, with clean analytics, on-page SEO and lead-generation flows.",
    disciplines: ["wordpress", "marketing"],
    stack: ["WordPress", "Elementor", "HTML", "CSS", "Google Analytics", "Search Console"],
    cover: cover("conversion-landing-pages", "Lead-generation landing page with form and analytics overlay"),
    gallery: [1, 2, 3].map((n) => shot("novamind", n, "Landing page")),
    featured: true,
    roleId: "novamind",
    needsDetail: true,
    metrics: [
      { label: "Conversion rate", value: 4.6, suffix: "%", decimals: 1, sample: true }, // TODO: REPLACE
      { label: "Bounce rate", value: 21, prefix: "−", suffix: "%", sample: true }, // TODO: REPLACE
    ],
  },
  {
    slug: "custom-nextjs-interfaces",
    title: "Custom Next.js Interfaces",
    client: "Webloop",
    year: "2023–26",
    role: "Custom Web Developer",
    // CV: "Built and maintained custom-coded responsive websites and web interfaces using HTML5, CSS3, JavaScript, and Next.js."
    summary: "Hand-coded front ends taken from design files to responsive components that behave the same on every device.",
    disciplines: ["web"],
    stack: ["Next.js", "JavaScript", "HTML5", "CSS3", "Git"],
    cover: cover("custom-nextjs-interfaces", "Component library for a custom Next.js interface"),
    gallery: [1, 2, 3].map((n) => shot("webloop", n, "Next.js interface")),
    featured: true,
    roleId: "webloop",
    needsDetail: true,
    metrics: [
      { label: "Breakpoints QA'd", value: 6, sample: true }, // TODO: REPLACE
      { label: "CLS", value: 0.02, decimals: 2, sample: true }, // TODO: REPLACE
    ],
  },
  {
    slug: "woocommerce-store-launch",
    title: "WooCommerce Store Launch",
    client: "International client", // TODO: REPLACE with the real client name (with permission)
    year: "2022–",
    role: "Independent Developer",
    // CV: "Created ... lead-generation funnels, and WooCommerce stores."
    summary: "A WooCommerce store from empty install to first order: catalogue, checkout, payments and launch day.",
    disciplines: ["wordpress", "web", "cloud"],
    stack: ["WooCommerce", "WordPress", "Elementor Pro", "SSL", "Hostinger"],
    cover: cover("woocommerce-store-launch", "Online store product grid and checkout"),
    gallery: [1, 2, 3].map((n) => shot("woo", n, "WooCommerce store")),
    featured: false,
    roleId: "independent",
    needsDetail: true,
    metrics: [
      { label: "Checkout steps", value: 2, sample: true }, // TODO: REPLACE
      { label: "Products imported", value: 340, sample: true }, // TODO: REPLACE
    ],
  },
  {
    slug: "zero-downtime-migrations",
    title: "Zero-Downtime Migrations",
    client: "Independent clients",
    year: "2022–",
    role: "Hosting and Delivery",
    // CV: "Handled website launches, hosting, DNS/SSL, migrations, performance, technical SEO, security, backups, and ongoing maintenance."
    summary: "Moved sites between hosts with staging, DNS cutover, SSL and backups planned up front, so visitors never saw downtime.",
    disciplines: ["cloud", "wordpress"],
    stack: ["Hostinger", "GoDaddy", "Namecheap", "DNS", "SSL", "Staging", "Backups"],
    cover: cover("zero-downtime-migrations", "DNS cutover diagram between two hosting providers"),
    gallery: [1, 2, 3].map((n) => shot("migrations", n, "Migration runbook")),
    featured: true,
    roleId: "independent",
    needsDetail: true,
    metrics: [
      { label: "Downtime", value: 0, suffix: " min", sample: true }, // TODO: REPLACE
      { label: "Sites migrated", value: 25, suffix: "+", sample: true }, // TODO: REPLACE
    ],
  },
];
