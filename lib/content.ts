import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { skillLayers } from "@/content/skills";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { certifications } from "@/content/certifications";
import { stats, telemetry } from "@/content/stats";
import { marketing } from "@/content/marketing";
import { process as launchProcess } from "@/content/process";
import { testimonials } from "@/content/testimonials";
import { socials } from "@/content/socials";
import { seo } from "@/content/seo";
import { sections, pages } from "@/content/navigation";
import { copy } from "@/content/copy";
import type { CaseStudy, CaseStudyFrontmatter, JournalFrontmatter, JournalPost } from "@/content/types";

/**
 * Single data-access layer. Components never import /content directly on the server;
 * swap these functions for WPGraphQL / a CMS client later without touching UI.
 */

export const getProfile = () => profile;
export const getExperience = () => experience;
export const getSkillLayers = () => skillLayers;
export const getServices = () => services;
export const getProjects = () => projects;
export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getCertifications = () => certifications;
export const getStats = () => stats;
export const getTelemetry = () => telemetry;
export const getMarketing = () => marketing;
export const getProcess = () => launchProcess;
export const getTestimonials = () => testimonials;
export const getSocials = () => socials.filter((s) => s.href);
export const getSeo = () => seo;
export const getSections = () => sections;
export const getPages = () => pages;
export const getCopy = () => copy;

const WORK_DIR = path.join(process.cwd(), "content", "work");
const JOURNAL_DIR = path.join(process.cwd(), "content", "journal");

export function getCaseStudy(slug: string): CaseStudy | null {
  const project = getProject(slug);
  if (!project) return null;
  const file = path.join(WORK_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) {
    return { project, body: "", frontmatter: { slug, title: project.title, description: project.summary } };
  }
  const { content, data } = matter(fs.readFileSync(file, "utf8"));
  return { project, body: content, frontmatter: data as CaseStudyFrontmatter };
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

function readPost(file: string): JournalPost {
  const raw = fs.readFileSync(path.join(JOURNAL_DIR, file), "utf8");
  const { content, data } = matter(raw);
  const fm = data as JournalFrontmatter;
  const words = content
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .split(/\s+/)
    .filter(Boolean).length;
  const headings = [...content.matchAll(/^(#{2,3})\s+(.+)$/gm)].map((m) => ({
    depth: m[1].length,
    text: m[2].trim(),
    id: slugify(m[2]),
  }));
  return {
    ...fm,
    date: typeof fm.date === "string" ? fm.date : new Date(fm.date as unknown as string).toISOString().slice(0, 10),
    slug: file.replace(/\.mdx?$/, ""),
    readingMinutes: Math.max(1, Math.round(words / 220)),
    body: content,
    headings,
  };
}

export function getJournalPosts(): JournalPost[] {
  if (!fs.existsSync(JOURNAL_DIR)) return [];
  return fs
    .readdirSync(JOURNAL_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readPost)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export const getJournalPost = (slug: string) => getJournalPosts().find((p) => p.slug === slug) ?? null;

export function getRelatedPosts(slug: string, limit = 2) {
  const post = getJournalPost(slug);
  if (!post) return [];
  return getJournalPosts()
    .filter((p) => p.slug !== slug)
    .map((p) => ({ p, score: p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ p }) => p);
}

/** Serializable bundle passed to client-only systems (palette, terminal, beacon). */
export function getClientBundle() {
  return {
    profile: {
      name: profile.name,
      title: profile.title,
      email: profile.email,
      location: profile.location,
      availability: profile.availability,
      cvPdf: profile.cvPdf,
      disciplines: profile.disciplines,
      summary: profile.summary,
    },
    sections,
    pages: [...pages],
    socials: getSocials(),
    skillLayers: skillLayers.map((l) => ({ name: l.name, skills: l.skills.map((s) => s.name) })),
    projects: projects.map((p) => ({ slug: p.slug, title: p.title, year: p.year, stack: p.stack })),
    copy,
    calLink: process.env.NEXT_PUBLIC_CAL_LINK ?? null,
  };
}

export type ClientBundle = ReturnType<typeof getClientBundle>;
