"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Vertical altitude tape: the rail fills as you scroll, each role marker lights up as you pass it. */
export function TimelineTape({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelector(".tl-fill"),
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 60%", scrub: true } },
      );
      el.querySelectorAll<HTMLElement>("[data-role]").forEach((li) => {
        ScrollTrigger.create({ trigger: li, start: "top 65%", toggleClass: { targets: li, className: "is-lit" } });
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="timeline">
      <span className="tl-rail" aria-hidden="true">
        <span className="tl-fill" />
      </span>
      <ol className="tl-list">{children}</ol>
    </div>
  );
}
