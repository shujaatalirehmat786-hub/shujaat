import { Kinetic } from "@/components/ui/Kinetic";
import type { ReactNode } from "react";

/** Inner-page header: eyebrow → h1 (one per page) → intro. */
export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-hero shell">
      <p className="eyebrow">{eyebrow}</p>
      <Kinetic as="h1" mode="hero" className="display display-lg page-title">
        {title} {accent && <em className="accent">{accent}</em>}
      </Kinetic>
      {intro && <p className="lede">{intro}</p>}
      {children}
    </header>
  );
}
