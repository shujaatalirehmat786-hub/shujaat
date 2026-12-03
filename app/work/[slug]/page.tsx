import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { getCaseStudy, getCopy, getExperience, getProjects } from "@/lib/content";
import { Mdx, splitSections } from "@/lib/mdx";
import { caseStudyJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/layout/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { Kinetic } from "@/components/ui/Kinetic";
import { Counter } from "@/components/ui/Counter";
import { SampleTag } from "@/components/ui/SampleTag";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: `${cs.project.title}: case study`,
    description: cs.frontmatter.description ?? cs.project.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: "article", title: cs.project.title, description: cs.project.summary, url: `/work/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();
  const { project: p, frontmatter } = cs;
  const c = getCopy().work;
  const sections = splitSections(cs.body);
  const all = getProjects();
  const next = all[(all.findIndex((x) => x.slug === slug) + 1) % all.length];
  const role = getExperience().find((r) => r.id === p.roleId);

  return (
    <>
      <JsonLd data={caseStudyJsonLd(p)} />
      <main id="main" tabIndex={-1} className="inner case">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: p.title, path: `/work/${slug}` },
          ]}
        />
        <header className="case-hero shell">
          <p className="eyebrow">{`PAYLOAD // ${p.client.toUpperCase()} // ${p.year}`}</p>
          <Kinetic as="h1" mode="hero" className="display display-lg page-title">
            {p.title}
          </Kinetic>
          <dl className="case-specs mono">
            <div>
              <dt className="muted">ROLE</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt className="muted">YEAR</dt>
              <dd>{p.year}</dd>
            </div>
            <div>
              <dt className="muted">CLIENT</dt>
              <dd>{p.client}</dd>
            </div>
            {p.url && (
              <div>
                <dt className="muted">LIVE</dt>
                <dd>
                  <a href={p.url} className="link-u" target="_blank" rel="noopener noreferrer">
                    Visit ↗
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </header>
        <div className="shell">
          <ViewTransition name={`payload-${p.slug}`} share="morph" default="none">
            <div className="case-cover crop">
              <Image src={p.cover.src} alt={p.cover.alt} width={p.cover.width} height={p.cover.height} priority sizes="(min-width: 1024px) 90vw, 100vw" />
            </div>
          </ViewTransition>
        </div>

        <div className="case-body shell">
          <aside className="case-aside">
            <h2 className="mono muted">{c.stack}</h2>
            <ul className="chips">
              {p.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
            {role && <p className="mono muted case-role">From the {role.company} flight record</p>}
            {p.needsDetail && <SampleTag label={getCopy().payloads.detailPending} />}
          </aside>
          <div className="case-main">
            <Reveal as="section" className="case-block">
              <h2 className="mono muted" data-reveal="label">
                {c.overview}
              </h2>
              <p className="lede" data-reveal="body">
                {p.summary}
              </p>
              {sections.overview && <Mdx source={sections.overview} />}
            </Reveal>
            {frontmatter.challenge && (
              <Reveal as="section" className="case-block">
                <h2 className="mono muted" data-reveal="label">
                  {c.challenge}
                </h2>
                <p className="case-challenge display display-sm" data-reveal="body">
                  {frontmatter.challenge}
                </p>
              </Reveal>
            )}
            {sections.architecture && (
              <section className="case-block">
                <h2 className="mono muted">{c.architecture}</h2>
                <Mdx source={sections.architecture} />
              </section>
            )}
            {sections.solution && (
              <section className="case-block">
                <h2 className="mono muted">{c.solution}</h2>
                <Mdx source={sections.solution} />
              </section>
            )}
            <section className="case-block">
              <h2 className="mono muted">{c.results}</h2>
              <ul className="case-metrics">
                {p.metrics.map((m) => (
                  <li key={m.label} className="panel">
                    <span className="display case-metric">
                      <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} decimals={m.decimals} />
                    </span>
                    <span className="mono muted">{m.label}</span>
                    {m.sample && <SampleTag />}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <section className="shell case-gallery" aria-label={c.gallery}>
          <h2 className="mono muted">{c.gallery}</h2>
          <ul>
            {p.gallery.map((g, i) => (
              <li key={i} className={i === 0 ? "wide" : ""}>
                <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(min-width: 1024px) 50vw, 100vw" data-velocity="" />
              </li>
            ))}
          </ul>
        </section>

        <nav className="case-next shell" aria-label={c.next}>
          <Link href={`/work/${next.slug}`} className="case-next-link" data-cursor="NEXT PAYLOAD">
            <span className="mono muted">{c.next} →</span>
            <span className="display display-md">{next.title}</span>
          </Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
