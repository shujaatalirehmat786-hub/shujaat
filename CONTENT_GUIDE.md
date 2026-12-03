# Content guide

All copy and data live in `/content`. Components never hardcode text. They read content through `lib/content.ts`, so the source can later be swapped for a headless CMS (for example WordPress via WPGraphQL) by changing that one file.

Search the repo for `TODO: REPLACE` to find every placeholder. Anything that renders publicly while still a placeholder shows an **Illustrative**, **Sample transmission**, **Portrait pending** or **Pending clearance** tag.

## Which file controls what

| Section / page                                                                                                     | File                                              |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| Name, title, hero hook, summary, location and timezone, email, availability pill, portrait, education, story lines | `content/profile.ts`                              |
| Flight Log timeline, CV page experience                                                                            | `content/experience.ts`                           |
| The Stack (5 layers, skills, proficiency, where each was used); Cloud Layer diagram nodes (`deliveryPipeline`)     | `content/skills.ts`                               |
| Missions (services)                                                                                                | `content/services.ts`                             |
| Payloads (projects), `/work`, case-study metadata                                                                  | `content/projects.ts` + `content/work/<slug>.mdx` |
| Cloud Layer credential badges, JSON-LD `hasCredential`                                                             | `content/certifications.ts`                       |
| Flight Log counters; Telemetry dashboard                                                                           | `content/stats.ts` (`stats`, `telemetry`)         |
| Stratosphere: channels, globe arcs, funnel                                                                         | `content/marketing.ts`                            |
| Launch Sequence                                                                                                    | `content/process.ts`                              |
| Transmissions (testimonials)                                                                                       | `content/testimonials.ts`                         |
| Social links (`href: null` hides one)                                                                              | `content/socials.ts`                              |
| Titles, descriptions, keywords, site URL                                                                           | `content/seo.ts`                                  |
| Home sections, order, altitudes; page links                                                                        | `content/navigation.ts`                           |
| Every UI label, headline, preloader check, terminal text, form copy                                                | `content/copy.ts`                                 |
| Journal posts                                                                                                      | `content/journal/<slug>.mdx`                      |

All types are in `content/types.ts`.

## Image sizes

| Asset         | Size        | Ratio | Where                                                                                                     |
| ------------- | ----------- | ----- | --------------------------------------------------------------------------------------------------------- |
| Portrait      | 1600 × 2000 | 4:5   | `profile.portrait`                                                                                        |
| Project cover | 1600 × 1000 | 16:10 | `project.cover` (featured covers also crop to 21:9 in the wide gallery slot, so keep the subject centred) |
| Gallery image | 1600 × 1000 | 16:10 | `project.gallery[]`                                                                                       |

Put images in `/public` (for example `/public/work/<slug>/cover.jpg`), set `width` and `height`, write a descriptive `alt`, and remove `placeholder: true`. `next/image` handles AVIF/WebP and responsive `sizes`.

## Add a project

1. Add an entry to `content/projects.ts`: `slug`, `title`, `client`, `year`, `role`, `summary`, `disciplines` (any of `web`, `cloud`, `wordpress`, `marketing`, which drive the filters), `stack`, `cover`, `gallery`, `metrics`, `featured` (shown on the home page) and an optional `url`.
2. Create `content/work/<slug>.mdx` with this front matter:
   ```mdx
   ---
   slug: my-project
   title: My Project
   description: One-sentence summary for SEO.
   challenge: The problem in two or three sentences.
   ---

   ## Overview

   …

   ## Architecture

   <ArchitectureDiagram nodes="Visitor | CDN | WordPress | Database" />

   ## Solution

   - …
   ```
   The case-study template reads the `Overview`, `Architecture` and `Solution` headings. Results come from `metrics` in `projects.ts`. Set `sample: false` once the numbers are real.
3. The page, sitemap entry, OG image and JSON-LD are generated automatically.

## Add a blog post

Create `content/journal/<slug>.mdx`:

```mdx
---
title: Post title
description: Meta description (≈155 characters).
date: 2026-12-01
tags: [WordPress, SEO]
---

## First heading

…
```

The reading time, table of contents (from `##`/`###`), related posts (by shared tags), RSS item, sitemap entry and OG image are generated automatically. Posts marked `placeholder: true` are `noindex` and left out of the sitemap.

## Add a certification

Add an entry to `content/certifications.ts` with `placeholder: false`, a `name`, `issuer`, `issued` date and credential `url`. It appears as a badge in the Cloud Layer, on `/cv`, and in the Person JSON-LD (`hasCredential`). Delete the placeholder slots, or set the array to `[]` to hide the row.

## Add a testimonial

Add an entry to `content/testimonials.ts` with `placeholder: false`, the quote, author, role and company (only with permission), and a frequency label such as `"121.5 MHz"`. Remove the placeholder entries.

## Change availability

In `profile.availability`, set `available: false` to switch the beacon to "Fully booked". You can also edit `label` and `detail`.
