/**
 * Content schema for the ALTITUDE portfolio.
 * Every component reads data shaped by these interfaces through `lib/content.ts`,
 * so the source can later be swapped for a headless CMS without touching UI code.
 */

export type Discipline = "web" | "cloud" | "wordpress" | "marketing";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** true while the asset is a generated placeholder */
  placeholder?: boolean;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  /** Exact title from the CV */
  title: string;
  /** Disciplines cycled in the hero title morph */
  disciplines: string[];
  hook: string;
  /** Hero headline split so one word can be set in the serif accent */
  heroLead: string;
  heroAccent: string;
  summary: string[];
  location: {
    label: string;
    city: string;
    country: string;
    timezone: string;
    timezoneLabel: string;
    /** City-level coordinates only; never a street address */
    lat: number;
    lon: number;
    remote: boolean;
  };
  email: string;
  availability: { available: boolean; label: string; detail: string };
  portrait: ImageAsset;
  cvPdf: string | null;
  education: Education[];
  languages: { name: string; level: string }[];
  /** Short story lines revealed one by one in the Flight Log */
  story: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  start: string;
  end: string;
  url?: string;
}

export interface Role {
  id: string;
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  type: string;
  summary: string;
  achievements: string[];
  skills: string[];
}

export type SkillLayerId = "frontend" | "backend" | "cloud" | "cms" | "growth";

export interface Skill {
  id: string;
  name: string;
  /** 1–5 self-assessed proficiency. TODO: REPLACE with the client's own ratings */
  level: number;
  /** Role ids from experience.ts where this skill was used */
  usedAt: string[];
  note?: string;
}

export interface SkillLayer {
  id: SkillLayerId;
  index: string;
  name: string;
  caption: string;
  skills: Skill[];
}

export interface Service {
  id: string;
  code: string;
  title: string;
  description: string;
  deliverables: string[];
  disciplines: Discipline[];
  icon: "browser" | "server" | "pipeline" | "wordpress" | "headless" | "gauge" | "signal" | "target" | "film";
}

export interface ProjectMetric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  sample?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string;
  role: string;
  summary: string;
  disciplines: Discipline[];
  stack: string[];
  cover: ImageAsset;
  gallery: ImageAsset[];
  url?: string;
  featured: boolean;
  metrics: ProjectMetric[];
  /** Role id from experience.ts this project came out of */
  roleId?: string;
  /** Marks content assembled from the CV that still needs client detail */
  needsDetail?: boolean;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  url?: string;
  placeholder: boolean;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  source: "cv" | "sample";
}

export interface MarketArc {
  id: string;
  label: string;
  lat: number;
  lon: number;
  channel: "seo" | "ads" | "social" | "email";
  source: "cv" | "sample";
}

export interface FunnelStage {
  label: string;
  value: number;
}

export interface MarketingContent {
  headline: string;
  accent: string;
  intro: string;
  channels: { id: MarketArc["channel"]; label: string; description: string }[];
  arcs: MarketArc[];
  funnel: { stages: FunnelStage[]; sample: boolean; caption: string };
}

export interface TelemetrySeries {
  id: string;
  label: string;
  unit: string;
  points: number[];
  sample: boolean;
}

export interface TelemetryContent {
  traffic: TelemetrySeries;
  conversion: { before: number; after: number; sample: boolean };
  uptime: { value: number; sample: boolean };
  lighthouse: { label: string; before: number; after: number }[];
  lighthouseSample: boolean;
  costSaving: { value: number; suffix: string; label: string; sample: boolean };
  coreWebVitals: { label: string; value: string; good: boolean }[];
  cwvSample: boolean;
}

export interface ProcessStage {
  id: string;
  t: string;
  name: string;
  description: string;
  outputs: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  frequency: string;
  placeholder: boolean;
}

export interface Social {
  id: "email" | "linkedin" | "github" | "whatsapp" | "upwork" | "behance" | "instagram";
  label: string;
  href: string | null;
  handle: string;
}

export interface NavSection {
  id: string;
  index: string;
  label: string;
  /** Metres. Drives the altimeter and the atmosphere palette */
  altitude: number;
  layer: string;
}

export interface SiteSeo {
  siteName: string;
  siteUrl: string;
  defaultTitle: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  locale: string;
  twitterHandle?: string;
  pages: Record<string, { title: string; description: string }>;
}

export interface CaseStudyFrontmatter {
  slug: string;
  title: string;
  description: string;
  challenge?: string;
}

export interface JournalFrontmatter {
  title: string;
  description: string;
  date: string;
  tags: string[];
  placeholder?: boolean;
}

export interface JournalPost extends JournalFrontmatter {
  slug: string;
  readingMinutes: number;
  body: string;
  headings: { id: string; text: string; depth: number }[];
}

export interface CaseStudy {
  project: Project;
  body: string;
  frontmatter: CaseStudyFrontmatter;
}
