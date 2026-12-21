import type { MetadataRoute } from "next";
import { blogUrl, getPosts } from "../lib/blog";
import { site } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    { url: blogUrl() },
    ...getPosts().filter(post => !post.draft).map(post => ({ url: blogUrl(post) })),
  ];
}
