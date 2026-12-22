import { evaluate } from "@mdx-js/mdx";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isValidElement, type ComponentProps } from "react";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { Action } from "../../../components/site-header";
import { blogMetadata, blogUrl, formatDate, getPosts, socialImage } from "../../../lib/blog";
import { site } from "../../site";
import shared from "../../portfolio.module.css";
import s from "../blog.module.css";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

function findPost(slug: string) {
  const posts = getPosts();
  const index = posts.findIndex(post => post.slug === slug);
  if (index === -1) notFound();
  return { post: posts[index], previous: posts[index + 1], next: posts[index - 1] };
}

export function generateMetadata({ params }: Props) {
  return blogMetadata(findPost(params.slug).post);
}

// A standalone Markdown image can use its optional title as a visible caption.
const components = {
  Image,
  p({ children }: ComponentProps<"p">) {
    if (isValidElement<ComponentProps<"img">>(children) && children.type === "img") {
      return (
        <figure>
          {children}
          {children.props.title && <figcaption>{children.props.title}</figcaption>}
        </figure>
      );
    }
    return <p>{children}</p>;
  },
  table(props: ComponentProps<"table">) {
    return (
      <div className={s.scroll} role="region" aria-label="Article table" tabIndex={0}>
        <table {...props} />
      </div>
    );
  },
  pre(props: ComponentProps<"pre">) {
    return <pre {...props} tabIndex={0} />;
  },
};

export default async function BlogPost({ params }: Props) {
  const { post, previous, next } = findPost(params.slug);
  // Only compile trusted files from content/blog at build time.
  const { default: Article } = await evaluate(post.source, { ...runtime, remarkPlugins: [remarkGfm] });
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": blogUrl(post) + "#article",
    mainEntityOfPage: blogUrl(post),
    url: blogUrl(post),
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: socialImage(post),
    author: { "@type": "Person", "@id": site.url + "#person", name: site.name, url: site.url },
    keywords: post.tags,
    inLanguage: "en",
  };

  return (
    <>
      <a className={s.back} href="/blog">← All posts</a>
      <article>
        <div className={s.postIntro}>
          <p className={shared.label}>{post.draft && "Draft / "}{post.tags.join(" / ")}</p>
          <h1>{post.title}</h1>
          <p className={shared.date}>
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read · {site.name}
          </p>
        </div>
        {post.coverImage && (
          <Image className={s.cover} src={post.coverImage} alt={post.coverAlt || post.title}
            width={post.coverWidth} height={post.coverHeight}
            sizes="(max-width: 1240px) 90vw, 1100px" priority />
        )}
        <div className={s.prose}><Article components={components} /></div>
      </article>
      <div className={s.end}>
        {(previous || next) && (
          <nav aria-label="Other posts" className={s.neighbors}>
            {previous && (
              <a href={`/blog/${previous.slug}`} rel="prev">
                <span className={shared.label}>← Previous</span>{previous.title}
              </a>
            )}
            {next && (
              <a href={`/blog/${next.slug}`} rel="next">
                <span className={shared.label}>Next →</span>{next.title}
              </a>
            )}
          </nav>
        )}
        <Action href="/#contact">Discuss your project</Action>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }} />
    </>
  );
}
