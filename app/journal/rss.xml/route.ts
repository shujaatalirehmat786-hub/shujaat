import { getJournalPosts, getProfile, getSeo } from "@/lib/content";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Cached (prerendered) feed body; the route handler wraps it in a Response. */
async function buildFeed() {
  "use cache";
  const seo = getSeo();
  const profile = getProfile();
  const items = getJournalPosts()
    .map(
      (p) => `<item>
  <title>${esc(p.title)}</title>
  <link>${seo.siteUrl}/journal/${p.slug}</link>
  <guid isPermaLink="true">${seo.siteUrl}/journal/${p.slug}</guid>
  <pubDate>${new Date(p.date + "T00:00:00Z").toUTCString()}</pubDate>
  <description>${esc(p.description)}</description>
  ${p.tags.map((t) => `<category>${esc(t)}</category>`).join("")}
</item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(profile.name)}: Journal</title>
  <link>${seo.siteUrl}/journal</link>
  <atom:link href="${seo.siteUrl}/journal/rss.xml" rel="self" type="application/rss+xml"/>
  <description>${esc(seo.pages.journal.description)}</description>
  <language>en</language>
${items}
</channel>
</rss>`;
  return xml;
}

export async function GET() {
  return new Response(await buildFeed(), { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
