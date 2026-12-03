import type { Stat, TelemetryContent } from "./types";

/** Flight Log counters. `source: "sample"` renders an "Illustrative" tag. */
export const stats: Stat[] = [
  // CV: "4+ years of hands-on experience"
  { id: "years", label: "Years building for the web", value: 4, suffix: "+", source: "cv" },
  // CV: "Built, redesigned, optimized, or maintained 80+ websites and landing pages"
  { id: "sites", label: "Websites and landing pages", value: 80, suffix: "+", source: "cv" },
  // CV: "real estate, e-commerce, professional services, and local businesses"
  { id: "industries", label: "Industries served", value: 4, source: "cv" },
  // TODO: REPLACE: campaigns run is not in the CV
  { id: "campaigns", label: "Campaigns supported", value: 30, suffix: "+", source: "sample" },
];

/** Telemetry dashboard. No metrics in the CV, so everything here is sample data. TODO: REPLACE */
export const telemetry: TelemetryContent = {
  traffic: {
    id: "traffic",
    label: "Organic sessions · 12 months",
    unit: "sessions",
    points: [820, 910, 880, 1040, 1190, 1310, 1290, 1520, 1730, 1910, 2180, 2460],
    sample: true,
  },
  conversion: { before: 1.4, after: 4.6, sample: true },
  uptime: { value: 99.98, sample: true },
  lighthouse: [
    { label: "Performance", before: 41, after: 96 },
    { label: "Accessibility", before: 68, after: 98 },
    { label: "Best Practices", before: 75, after: 100 },
    { label: "SEO", before: 72, after: 100 },
  ],
  lighthouseSample: true,
  costSaving: { value: 37, suffix: "%", label: "Hosting cost after migration", sample: true },
  coreWebVitals: [
    { label: "LCP", value: "1.8s", good: true },
    { label: "INP", value: "120ms", good: true },
    { label: "CLS", value: "0.03", good: true },
  ],
  cwvSample: true,
};
