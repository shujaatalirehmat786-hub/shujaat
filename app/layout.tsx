import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Bricolage_Grotesque, Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "./chrome.css";
import "./sections.css";
import "./pages.css";
import { Providers } from "@/components/layout/Providers";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/layout/JsonLd";
import { getClientBundle, getCopy, getSeo } from "@/lib/content";
import { personJsonLd, websiteJsonLd, professionalServiceJsonLd } from "@/lib/jsonld";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", axes: ["wdth", "opsz"], display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

const seo = getSeo();

export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: { default: seo.defaultTitle, template: seo.titleTemplate },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: seo.siteName,
  authors: [{ name: "Shujaat Ali Rehmat", url: seo.siteUrl }],
  creator: "Shujaat Ali Rehmat",
  alternates: { canonical: "/", types: { "application/rss+xml": "/journal/rss.xml" } },
  openGraph: { type: "website", siteName: seo.siteName, locale: seo.locale, url: "/", title: seo.defaultTitle, description: seo.description },
  twitter: { card: "summary_large_image", title: seo.defaultTitle, description: seo.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/** Runs before paint: JS flag, page type, first-visit preflight flag, saved motion preference. */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');d.dataset.page=location.pathname==='/'?'home':'inner';try{if(sessionStorage.getItem('altitude:preflight')||location.pathname!=='/')d.dataset.preflight='done';var m=localStorage.getItem('altitude:motion');if(m==='reduced'||(!m&&matchMedia('(prefers-reduced-motion: reduce)').matches)){d.dataset.motion='reduced';d.dataset.preflight='done'}}catch(e){d.dataset.preflight='done'}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const bundle = getClientBundle();
  const copy = getCopy();
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          {copy.skipLink}
        </a>
        <div className="atmosphere" aria-hidden="true" />
        <JsonLd data={[personJsonLd(), websiteJsonLd(), professionalServiceJsonLd()]} />
        <Providers bundle={bundle}>
          <SiteHeader bundle={bundle} />
          <ViewTransition>{children}</ViewTransition>
        </Providers>
        <div className="grain" aria-hidden="true" />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="lazyOnload" />
            <Script id="ga4" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');`}
            </Script>
          </>
        )}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
