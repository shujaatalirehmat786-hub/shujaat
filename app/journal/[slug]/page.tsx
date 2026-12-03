import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCopy, getJournalPost, getJournalPosts, getRelatedPosts } from "@/lib/content";
import { Mdx } from "@/lib/mdx";
import { blogPostingJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/layout/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { Kinetic } from "@/components/ui/Kinetic";

export function generateStaticParams() {
  return getJournalPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/journal/${slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, url: `/journal/${slug}`, publishedTime: post.date, tags: post.tags },
    // placeholder posts stay out of the index until rewritten
    robots: post.placeholder ? { index: false, follow: true } : undefined,
  };
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();
  const c = getCopy().journal;
  const related = getRelatedPosts(slug);
  return (
    <>
      <JsonLd data={blogPostingJsonLd(post)} />
      <main id="main" tabIndex={-1} className="inner">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Journal", path: "/journal" },
            { name: post.title, path: `/journal/${slug}` },
          ]}
        />
        <article className="post shell">
          <header className="post-head">
            <p className="eyebrow">
              <time dateTime={post.date}>{post.date}</time> · {post.readingMinutes} {c.minRead}
            </p>
            <Kinetic as="h1" mode="hero" className="display display-md page-title">
              {post.title}
            </Kinetic>
            <p className="lede">{post.description}</p>
            <ul className="chips">
              {post.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
              {post.placeholder && <li className="tag-sample">{c.placeholder}</li>}
            </ul>
          </header>
          <div className="post-layout">
            <nav className="toc" aria-label={c.toc}>
              <p className="mono muted">{c.toc}</p>
              <ol>
                {post.headings.map((h) => (
                  <li key={h.id} className={`toc-d${h.depth}`}>
                    <a href={`#${h.id}`} className="link-u">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <Mdx source={post.body} />
          </div>
        </article>
        {related.length > 0 && (
          <aside className="shell related" aria-label={c.related}>
            <h2 className="mono muted">{c.related}</h2>
            <ul>
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/journal/${r.slug}`} className="post-row">
                    <span className="post-row-main">
                      <span className="post-row-title display display-sm">{r.title}</span>
                      <span className="muted">{r.description}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </main>
      <Footer />
    </>
  );
}
