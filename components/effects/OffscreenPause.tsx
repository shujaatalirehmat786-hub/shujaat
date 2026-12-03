"use client";
import { useEffect } from "react";

/**
 * Pauses CSS animations in off-screen page sections (see `[data-offscreen]` in globals.css).
 *
 * Rendered inside each page segment (via the Footer), not the root layout: its effect then runs only after the
 * page's sections have hydrated, so adding `data-offscreen` can't cause a hydration mismatch. Toggling an
 * attribute restyles just that section, unlike rewriting a stylesheet (which restyles the whole document).
 */
export function OffscreenPause() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) delete el.dataset.offscreen;
        else el.dataset.offscreen = "";
      }),
    );
    const sections = document.querySelectorAll<HTMLElement>("main > section, main > div > section");
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      sections.forEach((s) => delete s.dataset.offscreen);
    };
  }, []);
  return null;
}
