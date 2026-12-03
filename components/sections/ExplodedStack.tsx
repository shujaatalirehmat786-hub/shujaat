"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/lib/store";
import type { SkillLayer } from "@/content/types";

interface Props {
  layers: SkillLayer[];
  roles: Record<string, string>;
  copy: { proficiency: string; usedAt: string; hint: string };
}

/**
 * Exploded architecture diagram (CSS 3D): five translucent plates separate on scroll,
 * dimension lines draw between them, light flows through. Hover/focus a layer → its skills;
 * pick a skill → proficiency + where it was used. Mobile: stacked cards.
 */
export function ExplodedStack({ layers, roles, copy }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number>(0);
  const [skillId, setSkillId] = useState<string | null>(null);
  const layer = layers[active];
  const skill = layer.skills.find((s) => s.id === skillId) ?? null;

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduced = useStore.getState().reducedMotion;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const plates = el.querySelectorAll<HTMLElement>(".plate");
      const dims = el.querySelectorAll<SVGPathElement>(".dim-path");
      if (reduced) {
        plates.forEach((p, i) => gsap.set(p, { "--z": `${(plates.length - 1 - i) * 70}px` }));
        return;
      }
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 75%", end: "center 40%", scrub: 0.8 } });
      plates.forEach((p, i) => tl.fromTo(p, { "--z": "0px" }, { "--z": `${(plates.length - 1 - i) * 70}px`, ease: "power2.out" }, 0));
      tl.fromTo(dims, { drawSVG: "0%" }, { drawSVG: "100%", stagger: 0.08 }, 0.3);
      return () => tl.scrollTrigger?.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="exploded grid-12" ref={wrap}>
      <div className="exploded-stage" aria-hidden="false">
        <div className="exploded-scene">
          {layers.map((l, i) => (
            <button
              key={l.id}
              type="button"
              className={`plate plate-${l.id} ${active === i ? "is-active" : ""}`}
              style={{ zIndex: layers.length - i }}
              onMouseEnter={() => (setActive(i), setSkillId(null))}
              onFocus={() => (setActive(i), setSkillId(null))}
              onClick={() => (setActive(i), setSkillId(null))}
              aria-pressed={active === i}
              aria-controls="stack-detail"
              data-cursor={l.name.toUpperCase()}
              data-float=""
            >
              <span className="plate-face">
                <span className="plate-index mono">{l.index}</span>
                <span className="plate-name">{l.name}</span>
                <span className="plate-flow" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
        <svg className="exploded-dims" viewBox="0 0 40 400" preserveAspectRatio="none" aria-hidden="true">
          {layers.slice(0, -1).map((_, i) => (
            <path key={i} className="dim-path" d={`M20 ${40 + i * 80} L20 ${110 + i * 80}`} />
          ))}
        </svg>
      </div>

      <div className="exploded-detail panel" id="stack-detail" aria-live="polite">
        <p className="mono muted">
          {layer.index} · {layer.caption}
        </p>
        <h3 className="display display-sm">{layer.name}</h3>
        <ul className="chips" aria-label={`${layer.name} skills`}>
          {layer.skills.map((s) => (
            <li key={s.id}>
              <button type="button" className="chip" aria-pressed={skillId === s.id} onClick={() => setSkillId(skillId === s.id ? null : s.id)}>
                {s.name}
              </button>
            </li>
          ))}
        </ul>
        {skill ? (
          <div key={skill.id} className="skill-detail fade-up">
            <p className="mono muted">{copy.proficiency}</p>
            <div className="meter" role="meter" aria-valuemin={0} aria-valuemax={5} aria-valuenow={skill.level} aria-label={`${skill.name} proficiency`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < skill.level ? "on" : ""} />
              ))}
            </div>
            <p className="mono muted">{copy.usedAt}</p>
            <ul className="used-at">
              {skill.usedAt.map((r) => (
                <li key={r}>{roles[r] ?? r}</li>
              ))}
            </ul>
            {skill.note && <p className="mono muted">{skill.note}</p>}
          </div>
        ) : (
          <p key="hint" className="mono muted fade-up">
            ↳ {copy.hint}
          </p>
        )}
      </div>
    </div>
  );
}
