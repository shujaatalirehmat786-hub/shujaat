import { ogImage, ogSize } from "@/lib/og";
import { getProject, getProjects } from "@/lib/content";

export const alt = "Case study: Shujaat Ali Rehmat";
export const size = ogSize;
export const contentType = "image/png";
export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return ogImage({ title: p?.title ?? "Payload", eyebrow: `Payload // ${p?.client ?? ""}`, altitude: "20,000", sky: ["#0C1C52", "#13286B"] });
}
