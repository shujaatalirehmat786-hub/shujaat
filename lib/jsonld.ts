import { getCertifications, getExperience, getProfile, getSeo, getSkillLayers, getSocials, getServices } from "./content";
import type { JournalPost, Project } from "@/content/types";

const url = (p = "/") => new URL(p, getSeo().siteUrl).toString();

export function personJsonLd() {
  const profile = getProfile();
  const certs = getCertifications().filter((c) => !c.placeholder);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": url("/#person"),
    name: profile.name,
    jobTitle: profile.title,
    description: profile.summary.join(" "),
    url: url("/"),
    image: url("/opengraph-image"),
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: profile.location.city, addressCountry: "PK" },
    knowsAbout: getSkillLayers().flatMap((l) => l.skills.map((s) => s.name)),
    alumniOf: profile.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution, ...(e.url ? { url: e.url } : {}) })),
    worksFor: getExperience()
      .filter((r) => r.current && r.id !== "independent")
      .map((r) => ({ "@type": "Organization", name: r.company })),
    sameAs: getSocials()
      .filter((s) => s.id !== "email" && s.href)
      .map((s) => s.href as string),
    ...(certs.length
      ? {
          hasCredential: certs.map((c) => ({
            "@type": "EducationalOccupationalCredential",
            name: c.name,
            credentialCategory: "certification",
            recognizedBy: { "@type": "Organization", name: c.issuer },
            ...(c.url ? { url: c.url } : {}),
          })),
        }
      : {}),
  };
}

export function websiteJsonLd() {
  const seo = getSeo();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": url("/#website"),
    name: seo.siteName,
    url: url("/"),
    description: seo.description,
    inLanguage: "en",
    author: { "@id": url("/#person") },
  };
}

export function professionalServiceJsonLd() {
  const profile = getProfile();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": url("/#service"),
    name: `${profile.name}: Web Development and Digital Marketing`,
    url: url("/"),
    image: url("/opengraph-image"),
    founder: { "@id": url("/#person") },
    areaServed: "Worldwide",
    address: { "@type": "PostalAddress", addressLocality: profile.location.city, addressCountry: "PK" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Missions",
      itemListElement: getServices().map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.description } })),
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: url(it.path) })),
  };
}

export function caseStudyJsonLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    url: url(`/work/${p.slug}`),
    image: url(`/work/${p.slug}/opengraph-image`),
    creator: { "@id": url("/#person") },
    dateCreated: p.year.slice(0, 4),
    keywords: p.stack.join(", "),
    ...(p.url ? { sameAs: p.url } : {}),
  };
}

export function blogPostingJsonLd(post: JournalPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    url: url(`/journal/${post.slug}`),
    image: url(`/journal/${post.slug}/opengraph-image`),
    author: { "@id": url("/#person") },
    publisher: { "@id": url("/#person") },
    keywords: post.tags.join(", "),
    mainEntityOfPage: url(`/journal/${post.slug}`),
  };
}
