import { ogImage, ogSize } from "@/lib/og";

export const alt = "Shujaat Ali Rehmat: Website Developer, WordPress and Digital Marketing";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    title: "Websites that take off.",
    eyebrow: "Website Developer · Hosting · Marketing · WordPress",
    altitude: "0",
    sky: ["#1A0F0A", "#3A1C12"],
  });
}
