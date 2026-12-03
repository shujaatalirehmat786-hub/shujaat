import { getCopy, getExperience, getSkillLayers } from "@/lib/content";
import { Kinetic } from "@/components/ui/Kinetic";
import { ExplodedStack } from "./ExplodedStack";

/** 03 · THE STACK // ALT 5,000 m */
export function Stack() {
  const c = getCopy().stack;
  const roles = Object.fromEntries(getExperience().map((r) => [r.id, `${r.role} · ${r.company}`]));
  return (
    <section id="stack" className="section shell stack" aria-labelledby="stack-title" tabIndex={-1}>
      <p className="eyebrow">{c.eyebrow}</p>
      <Kinetic id="stack-title" className="display display-lg section-title">
        {c.title} <em className="accent">{c.accent}</em>
      </Kinetic>
      <p className="lede">{c.intro}</p>
      <ExplodedStack layers={getSkillLayers()} roles={roles} copy={{ proficiency: c.proficiency, usedAt: c.usedAt, hint: c.hint }} />
    </section>
  );
}
