import { ogImage, ogSize } from "@/lib/og";
import { getJournalPost, getJournalPosts } from "@/lib/content";

export const alt = "Journal: Shujaat Ali Rehmat";
export const size = ogSize;
export const contentType = "image/png";
export function generateStaticParams() {
  return getJournalPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getJournalPost(slug);
  return ogImage({ title: p?.title ?? "Journal", eyebrow: "Journal // Field notes", altitude: "30,000", sky: ["#0B1240", "#1B1F5E"] });
}
