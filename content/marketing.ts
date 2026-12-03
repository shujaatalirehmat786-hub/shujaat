import type { MarketingContent } from "./types";

export const marketing: MarketingContent = {
  headline: "Signals that reach",
  accent: "the right people",
  // CV: "Planned local SEO, social media content, Meta Ads support, and creative campaigns for Dallas and DeSoto audiences to support leasing inquiries and brand visibility."
  intro:
    "From Rawalpindi I've run local SEO, social content and Meta Ads support for audiences in Dallas and DeSoto, Texas, plus creative for clients in other countries.",
  channels: [
    { id: "seo", label: "SEO", description: "Technical, on-page and local SEO with Yoast, Rank Math and Search Console" },
    { id: "ads", label: "Paid Ads", description: "Meta Ads support for leasing and promotional campaigns" },
    { id: "social", label: "Social", description: "Content calendars, platform-ready posts, reels and AI video" },
    // TODO: REPLACE: add { id: "email", label: "Email", ... } only if the client runs email marketing (not in the CV)
  ],
  arcs: [
    // CV: Dallas and DeSoto audiences
    { id: "dallas", label: "Dallas, TX", lat: 32.78, lon: -96.8, channel: "ads", source: "cv" },
    { id: "desoto", label: "DeSoto, TX", lat: 32.59, lon: -96.86, channel: "seo", source: "cv" },
    { id: "dallas-social", label: "Dallas social", lat: 32.9, lon: -96.6, channel: "social", source: "cv" },
    // TODO: REPLACE: CV says "International Clients" without naming countries. These markets are illustrative.
    { id: "uk", label: "United Kingdom", lat: 51.5, lon: -0.12, channel: "seo", source: "sample" },
    { id: "uae", label: "UAE", lat: 25.2, lon: 55.27, channel: "social", source: "sample" },
    { id: "canada", label: "Canada", lat: 43.65, lon: -79.38, channel: "social", source: "sample" },
    { id: "australia", label: "Australia", lat: -33.87, lon: 151.21, channel: "seo", source: "sample" },
  ],
  funnel: {
    // TODO: REPLACE: sample numbers; the CV has no funnel data
    stages: [
      { label: "Impressions", value: 184000 },
      { label: "Clicks", value: 7360 },
      { label: "Leads", value: 412 },
      { label: "Customers", value: 63 },
    ],
    sample: true,
    caption: "Illustrative funnel for a local campaign",
  },
};
