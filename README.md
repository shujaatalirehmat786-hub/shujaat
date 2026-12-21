# Shujaat Ali Rehmat

## How to add a new blog post

Create `content/blog/my-first-post.mdx`. The lowercase filename becomes `/blog/my-first-post`. Start with YAML frontmatter, then write Markdown.

```mdx
---
title: "My first post"
date: "2026-12-21"
excerpt: "A short summary for the blog listing and search results."
tags: [WordPress, Performance]
draft: true
---

Write the opening paragraph here.

## A section heading

Add the rest of your article here.
```

1. Set the date to the publication day in `YYYY-MM-DD` format. Put the category first in `tags`. Keep `excerpt` short for the listing. Add an optional `description` for search and social previews, which otherwise use the excerpt. Reading time is automatic at about 200 words per minute.
2. For an optional cover, put the image in `public/images/blog/`. Add `coverImage: /images/blog/my-photo.png` and `coverAlt: "Describe the photo"` above the closing `---`. If the image differs from 1200 × 630, include its actual pixel dimensions in `coverWidth` and `coverHeight`. For a captioned image in the article, put `![Description](/images/blog/my-photo.png "Visible caption")` on its own line.
3. Run `npm ci` on a fresh checkout, then `npm run dev`. Visit `/blog` to preview drafts. Only use MDX from trusted authors because it can run code during the build.
4. To publish, set `draft: false`, run `npm run build`, then commit and push the post and its images to `main`. The deployment updates the listing, previous/next links and sitemap. Dates control sorting, not scheduled publication.

Delete the two `sample-*.mdx` files or set their drafts to true to remove them from production. Keep private material out of the repository and public image folder.
