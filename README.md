# ALTITUDE: from bedrock to orbit

Portfolio for **Shujaat Ali Rehmat**, website developer and digital content specialist. The whole home page is one continuous vertical ascent: scroll to climb from a dusk launchpad, through the cloud layer and the stratosphere, up to orbit, where the contact section waits.

- **Stack:** Next.js 16 (App Router, Cache Components, React 19.3 `<ViewTransition>`), TypeScript strict, Tailwind CSS v4, React Three Fiber + custom GLSL, GSAP (ScrollTrigger, SplitText, Flip, DrawSVG, MorphSVG, CustomEase), Lenis, Motion, cmdk, React Hook Form + Zod, Resend, MDX (next-mdx-remote), detect-gpu, matter-js, Vercel Analytics + Speed Insights.
- **Content:** everything lives in typed files in `/content`. See [CONTENT_GUIDE.md](CONTENT_GUIDE.md) for editing and [CONTENT_GAPS.md](CONTENT_GAPS.md) for what still needs to come from the client.

## Setup

```bash
npm install
cp .env.example .env.local   # fill in what you have; everything is optional in development
npm run dev                   # http://localhost:3000
```

| Script                        | What it does                                                     |
| ----------------------------- | ---------------------------------------------------------------- |
| `npm run dev`                 | Dev server (Turbopack)                                           |
| `npm run build` / `npm start` | Production build / serve                                         |
| `npm run lint`                | ESLint (Next + React Compiler rules)                             |
| `npm run typecheck`           | `tsc --noEmit`                                                   |
| `npm run format`              | Prettier (with the Tailwind plugin)                              |
| `npm run placeholders`        | Regenerates the SVG placeholder images in `/public/placeholders` |

Append `?tier=1`, `?tier=2` or `?tier=3` to the home URL to force a GPU tier while testing.

## Environment

See `.env.example`. In development the contact form succeeds without Resend and logs the briefing on the server. In production it needs `RESEND_API_KEY` and `CONTACT_EMAIL`. Without them it shows an error with a direct email link.

## Deploying to Vercel

1. Push the repo to GitHub and import it in Vercel (framework preset: Next.js).
2. Add the environment variables from `.env.example`. Set `NEXT_PUBLIC_SITE_URL` to the production domain.
3. Enable **Web Analytics** and **Speed Insights** in the Vercel project. The components only render on Vercel (`process.env.VERCEL`).
4. In Resend, verify the sending domain and set `CONTACT_FROM` to an address on it.
5. Deploy. The footer's live build badge reads `VERCEL_GIT_COMMIT_SHA` and `VERCEL_REGION` at build time (see `next.config.ts`).

## Architecture

```
app/                  routes: home, /work, /work/[slug], /cv, /journal, /journal/[slug], /contact, 404,
                      sitemap, robots, RSS (/journal/rss.xml), OG images (next/og), icon
components/
  sections/           the 11 home sections (server components with small client islands)
  three/              the single persistent R3F canvas: Stack City, volumetric clouds, dot globe, space
  effects/            preloader, altimeter, atmosphere controller, cursor, terminal, zero-G, transitions, idle
  ui/                 magnetic buttons, kinetic headings, counters, palette, beacon, toast, booking
  layout/             providers, header, footer, JSON-LD, breadcrumbs
content/              typed content (single source of truth) + MDX case studies and journal posts
lib/                  content access (CMS-swappable), motion presets, altitude palettes, analytics, JSON-LD, MDX
hooks/                useLenis, useAltitude, useKineticText, useMagnetic, useScrollVelocity,
                      useReducedMotion, useGpuTier, useKonami, useIdle
shaders/              GLSL for the city, clouds, globe, stars, Earth limb and sky backdrop
```

### How the ascent works

- `AtmosphereController` maps scroll position to an **altitude** (m) using each section's `altitude` in `content/navigation.ts`. It blends the sky colours across section boundaries and writes them as CSS variables (`--sky-top`, `--sky-bottom`, `--ink`, `--muted`, `--line`, `--surface`). The text colour flips at the midpoint of each boundary, so text never sits on a half-blended background.
- The **altimeter** (left rail on desktop, top bar on mobile) and the **WebGL camera** both read that altitude from one zustand store. The camera height is a piecewise function of altitude (`components/three/sceneMath.ts`), and each scene fades in over its own altitude window.
- **Performance:** a static illustrated poster renders first, and the hero headline is the LCP element. three.js and GPU tiering load only on the first interaction (desktop also boots after a short idle). Tiers: **high** gets full raymarched clouds, bloom and chromatic aberration. **Medium** gets fewer instances, a cheaper cloud shader and no postprocessing. **Low** and reduced motion keep the CSS/SVG poster scenes. Rendering pauses when the tab is hidden, and DPR is capped.
- **Reduced motion** (OS setting or the ⌘K toggle) disables Lenis, camera flights, kinetic type and physics. Content falls back to fades, and every section stays fully usable.

### Easter eggs

- `⌘K` / `Ctrl+K`: Mission Control command palette
- `` ` ``: developer terminal (`help`, `whoami`, `skills`, `cloud`, `projects`, `contact`, `deploy`, `sudo hire`, `clear`)
- Konami code (↑↑↓↓←→←→BA): zero-gravity mode. Press `Esc` to restore gravity.
- 20 seconds idle: "Holding altitude."

## Accessibility

WCAG AA contrast is checked for every altitude palette in `lib/altitude.ts`. The brief's 5,000 m stop (#2F6BD8 → #8CB8F5) was deepened to #1D4A9E → #2C62C4 so white text holds at least 4.9:1. The site also has a skip link, one `h1` per page, visible focus rings, full keyboard support (palette, terminal, form radio groups, altimeter) and ARIA labels on custom controls. The reticle cursor is disabled on touch devices, and on phones nothing is hover-only.

## Measured results

Lighthouse 12, local production build (`next start`), home page:

| Profile                      | Perf | A11y | Best Pr. | SEO | LCP    | TBT    | CLS      |
| ---------------------------- | ---- | ---- | -------- | --- | ------ | ------ | -------- |
| Desktop (simulated)          | 96   | 100  | 100      | 100 | 0.9 s  | 30 ms  | 0.02     |
| Mobile (DevTools throttling) | 70   | 100  | 100      | 100 | 2.1 s  | ~1.0 s | 0.00     |
| Mobile (simulated / Lantern) | ~60  | 100  | 100      | 100 | 4.5 s* | ~0.5 s | see note |

\*The paint really happens early. Measured in Chromium with 4× CPU throttling, the LCP element paints at FCP (≈0.36 s). Lantern's estimate charges it for the main-thread work of hydrating the full single-page experience. The remaining mobile gap is the hydration cost of one very long interactive page. See _Next steps_.

## Deliberate deviations from the brief

- **Payload gallery:** CSS 3D curvature, an SVG displacement "liquid" filter and RGB-split layers instead of WebGL image planes. All text stays in HTML, and it keeps the single-canvas budget for the ascent scenes.
- **Exploded stack:** CSS 3D plates (accessible buttons) instead of a WebGL diagram.
- **Sound:** synthesized with the Web Audio API (filtered-noise wind that follows altitude, plus UI clicks), so no audio files or Howler.js are needed.
- **Rive:** not used. Mission icons are SVG line drawings animated with DrawSVG.
- **Cloud tools:** only hosting and delivery tools from the CV appear. No AWS, Azure, GCP, Docker or Kubernetes, because the CV doesn't list them (see CONTENT_GAPS.md).

## Next steps

- Close the mobile Lighthouse gap: lazy-hydrate below-the-fold sections, for example by rendering Telemetry, Launch Sequence and Transmissions islands only when they near the viewport, and consider dropping the preloader on phones.
- Replace the placeholder content listed in CONTENT_GAPS.md.
