import type { Metadata } from "next";
import { getCopy, getExperience, getProfile, getSeo, getSkillLayers, getSocials, getCertifications } from "@/lib/content";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CvActions } from "./CvActions";

const page = getSeo().pages.cv;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/cv" },
  openGraph: { title: page.title, description: page.description, url: "/cv", type: "profile" },
};

const fmt = (d: string) => {
  if (d === "Present") return d;
  const [y, m] = d.split("-");
  return m ? `${new Date(Number(y), Number(m) - 1).toLocaleString("en-US", { month: "short" })} ${y}` : y;
};

/** Interactive, print-styled resume built from the same content layer. */
export default function CvPage() {
  const p = getProfile();
  const c = getCopy().cv;
  const certs = getCertifications().filter((x) => !x.placeholder);
  return (
    <>
      <main id="main" tabIndex={-1} className="inner cv-page">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "CV", path: "/cv" },
          ]}
        />
        <div className="shell cv-toolbar" data-chrome>
          <p className="eyebrow">{c.eyebrow}</p>
          <CvActions pdf={p.cvPdf} labels={{ download: c.download, print: c.print }} />
        </div>
        <article className="cv-sheet shell">
          <header className="cv-head">
            <div>
              <h1 className="display cv-name">{p.name}</h1>
              <p className="cv-title">{p.title}</p>
            </div>
            <address className="cv-contact mono">
              <span>{p.location.label}</span>
              <a href={`mailto:${p.email}`}>{p.email}</a>
              {getSocials()
                .filter((s) => s.id !== "email")
                .map((s) => (
                  <a key={s.id} href={s.href!}>
                    {s.href!.replace(/^https?:\/\/(www\.)?/, "")}
                  </a>
                ))}
            </address>
          </header>

          <section className="cv-section">
            <h2 className="cv-h">{c.summary}</h2>
            <p>{p.summary.join(" ")}</p>
          </section>

          <section className="cv-section">
            <h2 className="cv-h">{c.experience}</h2>
            {getExperience().map((r) => (
              <div key={r.id} className="cv-role">
                <div className="cv-role-head">
                  <h3>
                    {r.role} <span className="cv-co">· {r.company}</span>
                  </h3>
                  <span className="mono cv-dates">
                    {fmt(r.start)} – {fmt(r.end)}
                  </span>
                </div>
                <ul>
                  {r.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="cv-section">
            <h2 className="cv-h">{c.skills}</h2>
            <dl className="cv-skills">
              {getSkillLayers().map((l) => (
                <div key={l.id}>
                  <dt>{l.name}</dt>
                  <dd>{l.skills.map((s) => s.name).join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="cv-section">
            <h2 className="cv-h">{c.education}</h2>
            {p.education.map((e) => (
              <div key={e.degree} className="cv-role-head">
                <h3>
                  {e.degree}{" "}
                  <span className="cv-co">
                    · {e.institution}, {e.location}
                  </span>
                </h3>
                <span className="mono cv-dates">
                  {e.start} – {e.end}
                </span>
              </div>
            ))}
          </section>

          {certs.length > 0 && (
            <section className="cv-section">
              <h2 className="cv-h">Certifications</h2>
              <ul>
                {certs.map((x) => (
                  <li key={x.id}>
                    {x.name}, {x.issuer} ({x.issued})
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
