# Content gaps: what to collect from the client

Source CV: `CV.pdf` (Shujaat Ali Rehmat). Everything below is missing from the CV. Each gap is marked `// TODO: REPLACE` in `/content`, and wherever it shows on the site it carries an "Illustrative", "Sample transmission" or "Pending clearance" tag until real data replaces it.

## Confirm first (positioning)

- [ ] **Title.** The brief positions him as a _Full Stack Developer_. The CV says _Website Developer | Social Media & Creative Content Specialist_. The site uses the CV wording ("Website Developer & Digital Content Specialist"). Confirm whether he wants "Full Stack" and whether he has back-end/API work to support it. → `content/profile.ts`
- [ ] **Cloud scope.** The CV's cloud experience is hosting and delivery (Hostinger, GoDaddy, Namecheap, DNS, SSL, staging, migrations, backups, security). It does not list AWS, Azure, GCP, Docker, Kubernetes or CI/CD, so the Cloud Layer shows only CV tools. Add any others he really uses. → `content/skills.ts`, `components/sections/CloudLayer.tsx` node tools come from `skills.ts`
- [ ] **Skill proficiency.** The 1–5 levels in `content/skills.ts` are estimates. Ask him to rate each one.
- [ ] **Availability.** Is he available, what does the status pill say, and what response time should it promise? → `content/profile.ts`

## Assets

- [ ] **Portrait.** 1600×2000 (4:5), neutral background. Replace `/public/placeholders/portrait.svg`.
- [ ] **Project covers.** 1600×1000 (16:10) for each of the 6 payloads.
- [ ] **Project galleries.** 3+ screenshots per project, 1600×1000.
- [ ] **Client logos** (SVG) if he has permission to show them.
- [ ] **Public CV PDF without the phone number.** Put it at `/public/cv/shujaat-ali-rehmat-cv.pdf` and set `profile.cvPdf`. Until then `/cv` offers "Save as PDF" (browser print).
- [ ] **OG/brand mark** (optional). The OG images are generated automatically.

## Projects (`content/projects.ts` + `content/work/*.mdx`)

The CV names employers, not projects. Each payload is assembled from a CV role. For each one we need:

- [ ] Real project/client name (with permission). The WooCommerce payload uses "International client".
- [ ] Live URL
- [ ] Year, his exact role and team size
- [ ] Challenge → solution → result in 3–5 sentences
- [ ] **Real metrics** (every metric is currently `sample: true`)

## Metrics and results

- [ ] Campaigns run / supported (Flight Log counter 4 is sample data). → `content/stats.ts`
- [ ] Telemetry dashboard: traffic growth, conversion before/after, uptime, Lighthouse before/after, hosting cost savings, Core Web Vitals. **All sample data.** → `content/stats.ts`
- [ ] Marketing funnel (impressions → clicks → leads → customers). Sample data. → `content/marketing.ts`
- [ ] Markets reached. The CV names only Dallas and DeSoto (TX). UK, UAE, Canada and Australia are illustrative arcs, so replace them with real countries. → `content/marketing.ts`
- [ ] Email marketing. This channel is not in the CV, so confirm it or remove it.

## Social proof

- [ ] **Testimonials.** 3+ quotes with name, role, company and permission to publish. → `content/testimonials.ts`
- [ ] **Certifications.** None in the CV. Three placeholder slots show "Pending clearance". Add real ones or set the array to `[]`. → `content/certifications.ts`

## Links and contact

- [ ] GitHub URL (not in the CV; hidden until added). → `content/socials.ts`
- [ ] WhatsApp. Needs a number he is happy to publish (the CV phone stays private). → `content/socials.ts`
- [ ] Upwork, Behance and Instagram, if relevant
- [ ] Cal.com booking link → `NEXT_PUBLIC_CAL_LINK`
- [ ] Contact inbox for form submissions → `CONTACT_EMAIL`, plus a Resend API key and a verified sending domain
- [ ] Production domain → `NEXT_PUBLIC_SITE_URL`

## Smaller details

- [ ] Locations and employment type for AONEPOS, Webloop and Novamind (not in the CV)
- [ ] Spoken languages (not in the CV)
- [ ] Two journal posts are placeholders (`content/journal/*.mdx`, `placeholder: true`). Rewrite them in his voice or delete them.
- [ ] Note: the Webloop role (2023–2026) overlaps the AONEPOS role (Dec 2025–). Confirm the dates.
