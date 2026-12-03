import type { SiteSeo } from "./types";

export const seo: SiteSeo = {
  siteName: "Shujaat Ali Rehmat · Altitude",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  defaultTitle: "Shujaat Ali Rehmat | Website Developer, WordPress and Digital Marketing",
  titleTemplate: "%s | Shujaat Ali Rehmat",
  // CV summary condensed
  description:
    "Website developer in Rawalpindi/Islamabad with 4+ years and 80+ sites: WordPress, WooCommerce, Next.js, hosting and migrations, technical SEO, social media and creative content for clients worldwide.",
  keywords: [
    "WordPress developer Pakistan",
    "WooCommerce developer",
    "Next.js developer",
    "website developer Islamabad",
    "website migration",
    "technical SEO",
    "Core Web Vitals optimization",
    "local SEO",
    "social media content specialist",
    "Elementor Pro developer",
  ],
  locale: "en_US",
  pages: {
    home: {
      title: "Shujaat Ali Rehmat | Website Developer, WordPress and Digital Marketing",
      description: "Climb from launchpad to orbit through 4+ years of websites, hosting, SEO and creative campaigns. 80+ sites built, launched and grown.",
    },
    work: { title: "Payload archive: projects", description: "WordPress, WooCommerce, Next.js, migrations and marketing projects by Shujaat Ali Rehmat." },
    cv: {
      title: "Flight record: CV",
      description: "Experience, skills and education of Shujaat Ali Rehmat, website developer and digital content specialist.",
    },
    journal: { title: "Journal", description: "Notes on WordPress, hosting, SEO and digital marketing from the field." },
    contact: { title: "Request launch: contact", description: "Start a website, migration, SEO or content project with Shujaat Ali Rehmat." },
  },
};
