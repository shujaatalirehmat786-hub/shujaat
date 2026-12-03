"use client";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { PALETTES, applyPalette } from "@/lib/altitude";
import { useStore } from "@/lib/store";
import type { NavSection } from "@/content/types";

const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Maps scroll position → altitude (m), active section and atmosphere colours.
 * Sky colours blend continuously across section boundaries; ink flips at the midpoint for AA contrast.
 */
export function AtmosphereController({ sections }: { sections: NavSection[] }) {
  useEffect(() => {
    const root = document.documentElement;
    // Fixed layers that show the live, continuously blended sky (cheap: few elements each).
    const layers = [".atmosphere", ".site-header", ".altimeter"].map((sel) => document.querySelector<HTMLElement>(sel));
    const els = sections.map((s) => document.getElementById(s.id));
    // Each section carries its own static sky, so panels inside it never depend on per-scroll :root updates.
    els.forEach((el, i) => {
      const pal = PALETTES[sections[i].id];
      if (!el || !pal) return;
      el.style.setProperty("--sky-top", pal.skyTop);
      el.style.setProperty("--sky-bottom", pal.skyBottom);
    });
    let tops: number[] = [];
    // Layout reads happen here (on refresh/resize), never inside the per-frame tick.
    let vh = window.innerHeight;
    let scrollMax = 1;
    let lastY = NaN;
    const measure = () => {
      tops = els.map((el) => (el ? el.getBoundingClientRect().top + window.scrollY : Infinity));
      vh = window.innerHeight;
      scrollMax = Math.max(1, root.scrollHeight - vh);
      lastY = NaN; // force the next tick to recompute against the new geometry
    };
    measure();
    ScrollTrigger.addEventListener("refresh", measure);
    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);

    let lastKey = "";
    const tick = () => {
      const sy = window.scrollY;
      if (sy === lastY) return; // nothing moved: no work at idle
      lastY = sy;
      const n = sections.length;

      // altitude: a section's altitude is reached when its top hits the viewport top
      let ai = 0;
      for (let i = 0; i < n; i++) if (tops[i] <= sy + 2) ai = i;
      const aNext = Math.min(ai + 1, n - 1);
      const span = Math.max(1, (tops[aNext] ?? tops[ai]) - tops[ai]);
      const local = ai === n - 1 ? 0 : gsap.utils.clamp(0, 1, (sy - tops[ai]) / span);
      const altitude = sections[ai].altitude + (sections[aNext].altitude - sections[ai].altitude) * local;

      // colour: boundary blend while the next section rises through the lower 40% of the viewport
      const y = sy + vh * 0.6;
      let ci = 0;
      for (let i = 0; i < n; i++) if (tops[i] <= y) ci = i;
      const cNext = Math.min(ci + 1, n - 1);
      const boundary = tops[cNext];
      const blend = cNext === ci ? 0 : smooth(gsap.utils.clamp(0, 1, (y - (boundary - vh * 0.4)) / (vh * 0.4)));
      const from = PALETTES[sections[ci].id] ?? PALETTES.launchpad;
      const to = PALETTES[sections[cNext].id] ?? from;
      const key = `${ci}:${blend.toFixed(3)}`;
      if (key !== lastKey) {
        applyPalette(root, from, to, blend, layers);
        lastKey = key;
      }
      const st = useStore.getState();
      const section = blend > 0.5 ? cNext : ci;
      if (Math.abs(st.altitude - altitude) > 0.5 || st.section !== section || Math.abs(st.blend - blend) > 0.001) {
        st.set({ altitude, section, blend, progress: Math.min(1, sy / scrollMax) });
      }
    };
    gsap.ticker.add(tick);
    tick();
    return () => {
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener("refresh", measure);
      ro.disconnect();
      // inner pages set the sky on :root; drop the home page's per-layer/section overrides
      [...layers, ...els].forEach((el) => {
        el?.style.removeProperty("--sky-top");
        el?.style.removeProperty("--sky-bottom");
      });
    };
  }, [sections]);
  return null;
}
