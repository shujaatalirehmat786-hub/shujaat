"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { useStore } from "@/lib/store";

/** Cycles the four disciplines with a per-character scramble-morph. Full list is in the DOM for SEO. */
export function DisciplineMorph({ items }: { items: string[] }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const root = useRef<HTMLSpanElement>(null);
  const paused = useRef(false);
  const visible = useRef(true);

  // Only cycle while on screen and the tab is visible: no React renders or DOM splitting off-screen.
  useEffect(() => {
    const el = root.current;
    const io = el ? new IntersectionObserver(([e]) => (visible.current = e.isIntersecting)) : null;
    if (el) io?.observe(el);
    const id = setInterval(() => {
      if (!paused.current && visible.current && !document.hidden) setI((v) => (v + 1) % items.length);
    }, 2600);
    return () => {
      clearInterval(id);
      io?.disconnect();
    };
  }, [items.length]);

  useEffect(() => {
    const el = ref.current;
    if (!el || useStore.getState().reducedMotion) return;
    const split = SplitText.create(el, { type: "chars" });
    const tw = gsap.fromTo(split.chars, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.022, ease: "expo.out" });
    return () => {
      tw.kill();
      split.revert();
    };
  }, [i]);

  return (
    <span ref={root} className="discipline" onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}>
      <span className="sr-only">{items.join(" · ")}</span>
      <span ref={ref} key={i} className="discipline-word" aria-hidden="true">
        {items[i]}
      </span>
    </span>
  );
}
