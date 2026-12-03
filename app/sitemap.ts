import type { MetadataRoute } from "next";
import { getJournalPosts, getProjects, getSeo } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSeo().siteUrl;
  const built = process.env.NEXT_PUBLIC_BUILD_TIME;
  const statics = ["", "/work", "/cv", "/journal", "/contact"].map((p, i) => ({
    url: `${base}${p}`,
    lastModified: built,
    changeFrequency: "monthly" as const,
    priority: i === 0 ? 1 : 0.8,
  }));
  return [
    ...statics,
    ...getProjects().map((p) => ({ url: `${base}/work/${p.slug}`, lastModified: built, changeFrequency: "yearly" as const, priority: 0.7 })),
    ...getJournalPosts()
      .filter((p) => !p.placeholder)
      .map((p) => ({ url: `${base}/journal/${p.slug}`, lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
