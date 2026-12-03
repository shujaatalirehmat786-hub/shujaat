import type { Metadata } from "next";
import { getCopy, getProjects, getSeo } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { PayloadGallery } from "@/components/sections/PayloadGallery";
import { LiquidFilter } from "@/components/effects/LiquidFilter";

const page = getSeo().pages.work;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/work" },
  openGraph: { title: page.title, description: page.description, url: "/work" },
};

export default function WorkPage() {
  const c = getCopy();
  return (
    <>
      <LiquidFilter />
      <main id="main" tabIndex={-1} className="inner">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]}
        />
        <PageHero eyebrow={c.work.eyebrow} title={c.work.title} accent={c.work.accent} intro={getSeo().pages.work.description} />
        <section className="shell section-tight" aria-label="All payloads">
          <PayloadGallery
            projects={getProjects()}
            copy={{ all: c.payloads.filterAll, filters: c.payloads.filters, view: c.cursor.view, pending: c.payloads.detailPending }}
            search
            searchLabel={c.work.search}
            emptyLabel={c.work.none}
            eagerFirst
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
