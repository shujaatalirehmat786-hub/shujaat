import type { Metadata } from "next";
import { Suspense } from "react";
import { getCopy, getProfile, getSeo, getServices } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { MissionBriefing } from "./MissionBriefing";

const page = getSeo().pages.contact;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/contact" },
  openGraph: { title: page.title, description: page.description, url: "/contact" },
};

export default function ContactPage() {
  const c = getCopy().contact;
  const p = getProfile();
  return (
    <>
      <main id="main" tabIndex={-1} className="inner">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]}
        />
        <PageHero eyebrow={c.eyebrow} title={c.title} accent={c.accent} intro={c.intro} />
        <section className="shell section-tight">
          <Suspense fallback={<div className="briefing-skeleton panel" aria-hidden="true" />}>
            <MissionBriefing copy={c} email={p.email} services={getServices().map((s) => ({ id: s.id, title: s.title }))} />
          </Suspense>
        </section>
      </main>
      <Footer />
    </>
  );
}
