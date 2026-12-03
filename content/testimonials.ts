import type { Testimonial } from "./types";

/**
 * The CV contains no testimonials. Every entry below is a PLACEHOLDER and is labelled
 * "Sample transmission" on the site. TODO: REPLACE with real, attributed quotes (with permission).
 */
export const testimonials: Testimonial[] = [
  {
    id: "tx-1",
    quote: "Placeholder transmission. Replace this with a real quote from a client about their website or launch.",
    author: "Client name",
    role: "Role",
    company: "Company",
    frequency: "121.5 MHz",
    placeholder: true,
  },
  {
    id: "tx-2",
    quote: "Placeholder transmission. A quote about a marketing campaign, social content or local SEO goes here.",
    author: "Client name",
    role: "Role",
    company: "Company",
    frequency: "243.0 MHz",
    placeholder: true,
  },
  {
    id: "tx-3",
    quote: "Placeholder transmission. A quote about a migration, ongoing care or how reliable he is goes here.",
    author: "Client name",
    role: "Role",
    company: "Company",
    frequency: "406.0 MHz",
    placeholder: true,
  },
];
