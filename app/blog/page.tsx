import Image from "next/image";
import { blogMetadata, formatDate, getPosts, subtitle, type Post } from "../../lib/blog";
import shared from "../portfolio.module.css";
import s from "./blog.module.css";

export function generateMetadata() {
  return blogMetadata();
}

function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article>
      <a href={`/blog/${post.slug}`} className={`${s.card} ${featured ? s.featured : ""}`}
        aria-labelledby={`post-${post.slug}`}>
        {post.coverImage && (
          <div className={s.art}>
            <Image src={post.coverImage} alt={post.coverAlt || post.title}
              width={post.coverWidth} height={post.coverHeight}
              priority={featured} sizes={`(max-width: ${featured ? 960 : 700}px) 100vw, 46vw`} />
          </div>
        )}
        <div className={s.copy}>
          <p className={shared.label}>
            {post.draft && "Draft · "}<time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
          </p>
          <h2 id={`post-${post.slug}`}>{post.title}</h2>
          <p className={s.excerpt}>{post.excerpt}</p>
          <p className={shared.date}>{post.tags.join(" · ")}</p>
          <span className="action inline-flex items-center rounded-full bg-white">Read <span aria-hidden="true">→</span></span>
        </div>
      </a>
    </article>
  );
}

export default function Blog() {
  const [featured, ...otherPosts] = getPosts();
  return (
    <>
      <div className={s.intro}>
        <p className={shared.label}>Blog</p>
        <h1>Writing.</h1>
        <p className={s.subtitle}>{subtitle}</p>
      </div>
      {featured ? (
        <>
          <PostCard post={featured} featured />
          {otherPosts.length > 0 && (
            <div className={s.grid}>
              {otherPosts.map(post => <PostCard key={post.slug} post={post} />)}
            </div>
          )}
        </>
      ) : (
        <p className={s.empty}>No posts yet. Check back for the first article.</p>
      )}
    </>
  );
}
