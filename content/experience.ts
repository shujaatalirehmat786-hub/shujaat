import type { Role } from "./types";

/** Ordered newest-first. Facts verbatim from the CV; copy rewritten for the web. */
export const experience: Role[] = [
  {
    id: "aonepos",
    company: "AONEPOS Software Solutions",
    role: "WordPress Developer",
    location: "Pakistan", // TODO: REPLACE: CV gives no location for this role
    start: "2025-12",
    end: "Present",
    current: true,
    type: "Full-time", // TODO: REPLACE: confirm employment type
    summary: "Building and modernising the company's WordPress websites.",
    achievements: [
      // CV: "Build and modernize responsive WordPress websites using maintainable code and scalable site structures."
      "Rebuild WordPress sites on clean, maintainable code and a site structure that scales.",
      // CV: "Develop custom themes, plugins, and dynamic features; improve security, SEO, Core Web Vitals, responsiveness, and usability."
      "Write custom themes, plugins and dynamic features, and improve security, SEO and Core Web Vitals.",
      // CV: "Support brand and product marketing with website content and digital creative requirements."
      "Produce web content and creative assets for brand and product marketing.",
    ],
    skills: ["wordpress", "php", "seo-tech", "cwv", "security"],
  },
  {
    id: "independent",
    company: "Independent · International Clients",
    role: "Website Developer and Digital Content Specialist",
    location: "Remote",
    start: "2022",
    end: "Present",
    current: true,
    type: "Freelance",
    summary: "Websites, launches and marketing creative for clients abroad.",
    achievements: [
      // CV: "Built, redesigned, optimized, or maintained 80+ websites and landing pages for real estate, e-commerce, professional services, and local businesses."
      "Built, redesigned, optimised or maintained 80+ websites and landing pages across real estate, e-commerce, professional services and local business.",
      // CV: "Created responsive business websites, apartment and real-estate marketing pages, portfolios, lead-generation funnels, and WooCommerce stores."
      "Shipped business sites, real-estate marketing pages, portfolios, lead-generation funnels and WooCommerce stores.",
      // CV: "Handled website launches, hosting, DNS/SSL, migrations, performance, technical SEO, security, backups, and ongoing maintenance."
      "Handled every launch myself: hosting, DNS and SSL, migrations, performance, technical SEO, security, backups and ongoing care.",
      // CV: "Produced and supported digital marketing assets, including social media graphics, promotional content, and short-form video concepts for business campaigns."
      "Made the social graphics, promo content and short-form video for business campaigns.",
    ],
    skills: ["wordpress", "woocommerce", "elementor", "dns", "hosting", "migrations", "seo-tech", "canva", "capcut"],
  },
  {
    id: "webloop",
    company: "Webloop",
    role: "Custom Web Developer",
    location: "Pakistan", // TODO: REPLACE: CV gives no location for this role
    start: "2023",
    end: "2026",
    current: false,
    type: "Full-time", // TODO: REPLACE: confirm employment type
    summary: "Custom-coded, responsive web interfaces.",
    achievements: [
      // CV: "Built and maintained custom-coded responsive websites and web interfaces using HTML5, CSS3, JavaScript, and Next.js."
      "Built and maintained custom-coded responsive sites and interfaces in HTML5, CSS3, JavaScript and Next.js.",
      // CV: "Converted design requirements into responsive frontend components and refined interface behavior across devices."
      "Turned designs into responsive front-end components that behave the same on every device.",
      // CV: "Supported website performance, usability, and SEO improvements."
      "Improved performance, usability and SEO.",
    ],
    skills: ["html", "css", "javascript", "nextjs", "responsive", "git"],
  },
  {
    id: "novamind",
    company: "Novamind SMC Pvt Ltd",
    role: "SEO and WordPress Developer",
    location: "Rawalpindi, Pakistan", // TODO: REPLACE: CV gives no location; confirm
    start: "2024-08",
    end: "2025",
    current: false,
    type: "Full-time", // TODO: REPLACE: confirm employment type
    summary: "Conversion-focused WordPress builds and landing pages.",
    achievements: [
      // CV: "Built and maintained WordPress websites and conversion-focused landing pages using Elementor, custom HTML, and CSS."
      "Built WordPress sites and conversion-focused landing pages with Elementor, custom HTML and CSS.",
      // CV: "Translated marketing requirements into clear web experiences and improved analytics, on-page SEO, content structure, performance, and lead-generation flows."
      "Turned marketing briefs into clear pages, and improved analytics, on-page SEO, content structure, speed and lead-generation flows.",
    ],
    skills: ["wordpress", "elementor", "seo-onpage", "ga", "landing"],
  },
  {
    id: "dallas",
    company: "Dallas Apartments",
    role: "Marketing Manager",
    location: "Dallas and DeSoto, TX · Remote", // TODO: REPLACE: confirm remote arrangement
    start: "2024-06",
    end: "2025-09",
    current: false,
    type: "Contract", // TODO: REPLACE: confirm employment type
    summary: "Websites and local marketing for US apartment communities.",
    achievements: [
      // CV: "Managed WordPress websites for US apartment communities, including content updates, listing pages, promotional landing pages, and technical upkeep."
      "Ran the WordPress sites for US apartment communities: listings, promo landing pages, content updates and technical upkeep.",
      // CV: "Planned local SEO, social media content, Meta Ads support, and creative campaigns for Dallas and DeSoto audiences to support leasing inquiries and brand visibility."
      "Planned local SEO, social content, Meta Ads support and creative campaigns for Dallas and DeSoto audiences to bring in leasing inquiries.",
      // CV: "Developed promotional messaging and digital content aligned with apartment offers and local audiences."
      "Wrote the promotional messaging and content for each apartment offer and the local audience.",
    ],
    skills: ["local-seo", "meta-ads", "social", "wordpress", "content-calendar"],
  },
];
