import type { Metadata } from "next";
import Link from "next/link";
import { getCopy, getJournalPosts, getSeo } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";

const page = getSeo().pages.journal;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/journal", types: { "application/rss+xml": "/journal/rss.xml" } },
  openGraph: { title: page.title, description: page.description, url: "/journal" },
};

export default function JournalIndex() {
  const c = getCopy().journal;
  const posts = getJournalPosts();
  return (
    <>
      <main id="main" tabIndex={-1} className="inner">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Journal", path: "/journal" },
          ]}
        />
        <PageHero eyebrow={c.eyebrow} title={c.title} accent={c.accent} intro={page.description}>
          <a href="/journal/rss.xml" className="mono link-u rss-link">
            RSS ↗
          </a>
        </PageHero>
        <section className="shell section-tight" aria-label="Posts">
          <ol className="post-list">
            {posts.map((p, i) => (
              <li key={p.slug}>
                <Link href={`/journal/${p.slug}`} className="post-row" data-cursor="READ">
                  <span className="mono muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="post-row-main">
                    <span className="post-row-title display display-sm">{p.title}</span>
                    <span className="muted">{p.description}</span>
                  </span>
                  <span className="mono muted post-row-meta">
                    <time dateTime={p.date}>{p.date}</time> · {p.readingMinutes} {c.minRead}
                    {p.placeholder && <span className="tag-sample">{c.placeholder}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
}
