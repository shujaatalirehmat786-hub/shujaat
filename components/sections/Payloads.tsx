import Link from "next/link";
import { getCopy, getProjects } from "@/lib/content";
import { Kinetic } from "@/components/ui/Kinetic";
import { PayloadGallery } from "./PayloadGallery";

/** 06 · PAYLOADS // ALT 20,000 m: projects */
export function Payloads() {
  const c = getCopy().payloads;
  const projects = getProjects().filter((p) => p.featured);
  return (
    <section id="payloads" className="section shell payloads" aria-labelledby="payloads-title" tabIndex={-1}>
      <div className="payloads-head">
        <div>
          <p className="eyebrow">{c.eyebrow}</p>
          <Kinetic id="payloads-title" className="display display-lg section-title">
            {c.title} <em className="accent">{c.accent}</em>
          </Kinetic>
        </div>
        <Link href="/work" className="mono link-u">
          {c.archive} →
        </Link>
      </div>
      <PayloadGallery projects={projects} copy={{ all: c.filterAll, filters: c.filters, view: getCopy().cursor.view, pending: c.detailPending }} />
    </section>
  );
}
