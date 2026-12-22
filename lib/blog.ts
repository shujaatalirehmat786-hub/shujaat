import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { parse } from "yaml";
import { site } from "../app/site";

const directory = join(process.cwd(), "content", "blog");
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  description: string;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  coverWidth: number;
  coverHeight: number;
  draft: boolean;
  minutes: number;
  source: string;
};

function nonempty(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function readPost(file: string): Post | null {
  const slug = file.slice(0, -4);
  const text = readFileSync(join(directory, file), "utf8").replace(/\r\n/g, "\n");
  const header = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(text);
  if (!header) throw new Error(`${file}: missing YAML frontmatter`);
  const fields = parse(header[1]);
  if (fields?.draft === true && process.env.NODE_ENV === "production") return null;

  const {
    title, date, excerpt, description = excerpt, tags, coverImage, coverAlt,
    coverWidth = 1200, coverHeight = 630, draft = false,
  } = fields ?? {};
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${file}: use a lowercase, hyphenated slug`);
  }
  if (!nonempty(title) || !nonempty(excerpt) || !nonempty(description) || !Array.isArray(tags) ||
      !tags.length || !tags.every(nonempty) || typeof draft !== "boolean") {
    throw new Error(`${file}: check title, excerpt, description, tags and draft in frontmatter`);
  }
  if (!nonempty(date) || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
    throw new Error(`${file}: use a valid YYYY-MM-DD date`);
  }
  if (coverImage && (!nonempty(coverImage) || !coverImage.startsWith("/images/") ||
      !existsSync(join(process.cwd(), "public", coverImage)))) {
    throw new Error(`${file}: coverImage must point to a file under public/images/`);
  }
  if (coverAlt !== undefined && !nonempty(coverAlt)) {
    throw new Error(`${file}: coverAlt must describe the cover image`);
  }
  if ((fields.coverWidth === undefined) !== (fields.coverHeight === undefined) ||
      ![coverWidth, coverHeight].every(size => Number.isInteger(size) && size > 0)) {
    throw new Error(`${file}: specify both coverWidth and coverHeight in pixels`);
  }
  const source = text.slice(header[0].length).trim();
  const minutes = Math.max(1, Math.ceil(source.split(/\s+/).length / 200));
  return {
    slug, title, date, excerpt, description, tags, coverImage, coverAlt,
    coverWidth, coverHeight, draft, minutes, source,
  };
}

export function getPosts(): Post[] {
  if (!existsSync(directory)) return [];
  return readdirSync(directory)
    .filter(file => file.endsWith(".mdx"))
    .map(readPost)
    .filter((post): post is Post => post !== null)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function formatDate(date: string) {
  return dateFormat.format(new Date(date));
}

export function blogUrl(post?: Post) {
  return new URL(post ? `/blog/${post.slug}` : "/blog", site.url).href;
}

export function socialImage(post?: Post) {
  return new URL(post?.coverImage || site.portrait, site.url).href;
}

export const subtitle = "Notes on WordPress, Next.js, performance and building for the web.";

export function blogMetadata(post?: Post): Metadata {
  const title = `${post?.title ?? "Writing."} | ${site.name}`;
  const description = post?.description ?? subtitle;
  const url = blogUrl(post);
  const cover = post ?? getPosts()[0];
  const images = [{
    url: socialImage(cover),
    alt: cover?.coverImage ? cover.coverAlt || cover.title : site.name,
    ...(cover?.coverImage && { width: cover.coverWidth, height: cover.coverHeight }),
  }];
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(post?.draft && { robots: { index: false, follow: false } }),
    openGraph: {
      title, description, url, images, siteName: site.name,
      ...(post
        ? { type: "article", publishedTime: post.date, authors: [site.name], tags: post.tags }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
