"use client";
import { useEffect, type RefObject } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { useStore } from "@/lib/store";

interface Options {
  /** reveal on mount instead of on scroll */
  immediate?: boolean;
  delay?: number;
  /** cursor proximity weight response */
  proximity?: boolean;
  /** wait until true (e.g. after the preloader) */
  enabled?: boolean;
}

/**
 * Kinetic headline: per-character mask slide (transform + opacity only, so it runs on the compositor),
 * then (optionally) letters near the cursor get heavier. Reduced motion → simple fade.
 *
 * Performance notes: never animate `filter` or the font axes per character during the reveal (each frame
 * would restyle + relayout + re-rasterise every glyph), and never interleave layout reads with style writes.
 */
export function useKineticText<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { immediate = false, delay = 0, proximity = true, enabled = true }: Options = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const reduced = useStore.getState().reducedMotion;
    if (reduced) {
      gsap.fromTo(
        el,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, delay, scrollTrigger: immediate ? undefined : { trigger: el, start: "top 85%", once: true } },
      );
      return () => {
        gsap.killTweensOf(el);
      };
    }

    // Split lazily: below-the-fold headings do no DOM work until they approach the viewport.
    let split: SplitText | null = null;
    let tl: gsap.core.Timeline | null = null;
    let chars: HTMLElement[] = [];
    const build = () => {
      split = SplitText.create(el, { type: "lines,words,chars", mask: "lines", linesClass: "kt-line", charsClass: "kt-char", aria: "auto" });
      chars = split.chars as HTMLElement[];
      gsap.set(el, { opacity: 1 });
      tl = gsap.timeline({ delay, defaults: { ease: EASE.reveal } });
      tl.fromTo(chars, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: { each: 0.018 } });
      tl.eventCallback("onComplete", () => gsap.set(chars, { clearProps: "opacity,transform,translate,rotate,scale" }));
    };
    let trigger: IntersectionObserver | null = null;
    if (immediate) build();
    else {
      trigger = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          trigger?.disconnect();
          build();
        },
        { rootMargin: "0px 0px -12% 0px" },
      );
      trigger.observe(el);
    }

    // Cursor proximity: heavier weight near pointer.
    // One read pass (all rects), then one write pass, and only for letters whose value changes.
    let raf = 0;
    let inView = false;
    let px = 0;
    let py = 0;
    const current = new WeakMap<HTMLElement, number>();
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting));
    io.observe(el);
    const fine = window.matchMedia("(pointer: fine)").matches;
    const RADIUS = 220;
    const frame = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const near = px > box.left - RADIUS && px < box.right + RADIUS && py > box.top - RADIUS && py < box.bottom + RADIUS;
      const rects = near ? chars.map((c) => c.getBoundingClientRect()) : null;
      for (let i = 0; i < chars.length; i++) {
        const c = chars[i];
        let k = 0;
        if (rects) {
          const r = rects[i];
          k = Math.max(0, 1 - Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2)) / RADIUS);
        }
        const q = Math.round(k * 10); // 11 steps is visually continuous and skips most redundant writes
        if ((current.get(c) ?? 0) === q) continue;
        current.set(c, q);
        if (q === 0) {
          c.style.removeProperty("--kt-w");
          c.style.removeProperty("--kt-wd");
        } else {
          c.style.setProperty("--kt-w", String(700 + q * 10));
          c.style.setProperty("--kt-wd", String(100 - q * 1.2));
        }
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!inView || !tl || tl.progress() < 1 || useStore.getState().reducedMotion) return;
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    if (proximity && fine) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      trigger?.disconnect();
      tl?.kill();
      split?.revert();
    };
  }, [ref, immediate, delay, proximity, enabled]);
}
