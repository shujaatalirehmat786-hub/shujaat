import { Albert_Sans, Fragment_Mono } from "next/font/google";
import type { Metadata } from "next";
import { site } from "./site";
import "./globals.css";

const sans = Albert_Sans({ subsets: ["latin"] });
const mono = Fragment_Mono({ subsets: ["latin"], weight: "400", variable: "--mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  alternates: { canonical: site.url },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  openGraph: {
    type: "website", siteName: site.name, url: site.url,
    title: site.title, description: site.description,
    images: [{ url: site.portrait, alt: site.name, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image", title: site.title, description: site.description,
    images: [{ url: site.portrait, alt: site.name }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/markdown" href="/index.md" title="Portfolio in Markdown" />
        <link rel="preload" as="image" href={site.portrait} />
      </head>
      <body className={sans.className + " " + mono.variable}>{children}</body>
    </html>
  );
}
