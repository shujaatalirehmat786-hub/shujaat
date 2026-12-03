"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useStore } from "@/lib/store";

/** Pinned scroll story: one line lights up at a time. Unpinned on small screens / reduced motion. */
export function StoryLines({ lines, summary }: { lines: string[]; summary: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = useStore.getState().reducedMotion;
    const mm = gsap.matchMedia();
    const items = el.querySelectorAll<HTMLElement>(".story-line");
    if (reduced) {
      gsap.set(items, { opacity: 1 });
      return;
    }
    mm.add("(min-width: 1024px)", () => {
      gsap.set(items, { opacity: 0.14 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el.closest(".fl-intro"), start: "top 12%", end: `+=${lines.length * 46}%`, scrub: 0.6, pin: true, anticipatePin: 1 },
      });
      items.forEach((it, i) => {
        tl.to(it, { opacity: 1, duration: 1 }, i);
        if (i > 0) tl.to(items[i - 1], { opacity: 0.32, duration: 1 }, i);
      });
      return () => tl.scrollTrigger?.kill();
    });
    mm.add("(max-width: 1023px)", () => {
      items.forEach((it) => gsap.fromTo(it, { opacity: 0.15 }, { opacity: 1, scrollTrigger: { trigger: it, start: "top 85%", end: "top 55%", scrub: true } }));
    });
    return () => {
      mm.revert();
      ScrollTrigger.refresh();
    };
  }, [lines.length]);

  return (
    <div ref={ref} className="story">
      <ol className="story-lines">
        {lines.map((l, i) => (
          <li key={i} className="story-line display display-sm">
            {l}
          </li>
        ))}
      </ol>
      <div className="story-summary">
        {summary.map((s) => (
          <p key={s} className="muted">
            {s}
          </p>
        ))}
      </div>
    </div>
  );
}
