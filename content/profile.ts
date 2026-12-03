import type { Profile } from "./types";

/**
 * Source of truth: client CV (CV.pdf, "SHUJAAT ALI REHMAT").
 * Phone number is intentionally NOT included anywhere in public content.
 */
export const profile: Profile = {
  name: "Shujaat Ali Rehmat",
  shortName: "Shujaat",
  initials: "SAR",
  // CV: "WEBSITE DEVELOPER | SOCIAL MEDIA & CREATIVE CONTENT SPECIALIST"
  title: "Website Developer and Digital Content Specialist",
  // CV skill groups: Website Development · Hosting & Delivery · Social Media & Digital Marketing · WordPress
  disciplines: ["Web Development", "Hosting and Cloud Delivery", "Digital Marketing", "WordPress"],
  // CV: "Combines technical web skills with creative execution to help brands strengthen their online presence"
  hook: "I build the website, ship it to production, and make the content people stop scrolling for. One person from code to campaign.",
  heroLead: "Websites that",
  heroAccent: "take off",
  summary: [
    // CV: "Website Developer and Social Media & Creative Content Specialist with 4+ years of hands-on experience building and improving websites"
    "Four years building, launching and improving websites, and the marketing that sends people to them.",
    // CV: "for businesses across real estate, e-commerce, professional services, and local markets"
    "I work with real estate, e-commerce, professional services and local businesses.",
    // CV: "Experienced in WordPress, WooCommerce, custom frontend development, social media content planning, graphic design, short-form video editing, and AI-assisted video creation."
    "My work covers WordPress and WooCommerce, custom front ends in Next.js, social content planning, graphic design, short-form video, and video made with AI tools.",
  ],
  location: {
    // CV: "Rawalpindi / Islamabad, Pakistan | Remote"
    label: "Rawalpindi / Islamabad, Pakistan · Remote",
    city: "Rawalpindi",
    country: "Pakistan",
    timezone: "Asia/Karachi",
    timezoneLabel: "PKT · UTC+5",
    lat: 33.6,
    lon: 73.05,
    remote: true,
  },
  // CV contact email. Public by design: it is the primary contact channel.
  email: "shujaatalirehmat786@gmail.com",
  availability: {
    available: true, // TODO: REPLACE: confirm current availability with the client
    label: "Available for missions",
    detail: "Taking new website and growth projects. Replies within one working day.", // TODO: REPLACE: confirm response time
  },
  portrait: {
    src: "/placeholders/portrait.svg", // TODO: REPLACE with a real portrait (1600×2000, 4:5)
    alt: "Portrait of Shujaat Ali Rehmat",
    width: 1600,
    height: 2000,
    placeholder: true,
  },
  // TODO: REPLACE: add a public CV PDF (no phone number) at /public/cv/shujaat-ali-rehmat-cv.pdf and set this path.
  // While null, the /cv page offers "Save as PDF" via the browser's print dialog.
  cvPdf: null,
  education: [
    {
      // CV: "Bachelor of Science in Computer Science | SZABIST University, Islamabad | 2021 – 2025"
      degree: "BS Computer Science",
      institution: "SZABIST University",
      location: "Islamabad, Pakistan",
      start: "2021",
      end: "2025",
      url: "https://szabist-isb.edu.pk",
    },
  ],
  // TODO: REPLACE: the CV lists no languages. Confirm with the client.
  languages: [],
  story: [
    // CV: "4+ years of hands-on experience building and improving websites"
    "Four years ago I shipped my first website.",
    // CV: "Built, redesigned, optimized, or maintained 80+ websites and landing pages"
    "Since then I've built, rebuilt, sped up or looked after more than 80 sites and landing pages.",
    // CV: "real estate, e-commerce, professional services, and local businesses"
    "They're for apartment communities, online stores, professional firms and local businesses.",
    // CV: "Combines technical web skills with creative execution"
    "I write the code, and I also make the graphics, videos and campaigns that bring people in.",
    // CV: "Handled website launches, hosting, DNS/SSL, migrations, performance, technical SEO, security, backups, and ongoing maintenance."
    "I set up the hosting, DNS and SSL, run the launch, and keep the site fast and secure afterwards.",
  ],
};
