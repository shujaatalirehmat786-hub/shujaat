import type { Metadata } from "next";
import { getCopy } from "@/lib/content";
import { LostCapsule } from "@/components/effects/LostCapsule";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const metadata: Metadata = { title: "Lost in orbit", robots: { index: false } };

export default function NotFound() {
  const c = getCopy().notFound;
  return (
    <main id="main" tabIndex={-1} className="inner lost">
      <LostCapsule />
      <div className="shell lost-copy">
        <p className="eyebrow">{c.eyebrow}</p>
        <h1 className="display display-xl">
          {c.title} <em className="accent">{c.accent}</em>
        </h1>
        <p className="lede">{c.body}</p>
        <MagneticButton href="/" variant="ignition" cursor="RETURN">
          ↓ {c.cta}
        </MagneticButton>
      </div>
    </main>
  );
}
