import type { MetadataRoute } from "next";
import { getSeo } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  const base = getSeo().siteUrl;
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }], sitemap: `${base}/sitemap.xml`, host: base };
}
