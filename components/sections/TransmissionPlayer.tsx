"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { useStore } from "@/lib/store";
import type { Testimonial } from "@/content/types";

interface Copy {
  sample: string;
  pause: string;
  play: string;
  prev: string;
  next: string;
}

/** Radio-transmission testimonials: a live waveform, then the quote decodes line by line. Auto-cycles. */
export function TransmissionPlayer({ items, copy }: { items: Testimonial[]; copy: Copy }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const quote = useRef<HTMLQuoteElement>(null);
  const energy = useRef(1);
  const inView = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const item = items[i];

  const go = useCallback((d: number) => setI((v) => (v + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (inView.current = e.isIntersecting));
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => inView.current && go(1), 8000);
    return () => clearInterval(id);
  }, [playing, go, i]);

  // quote decode
  useEffect(() => {
    const el = quote.current;
    if (!el) return;
    energy.current = 1;
    if (useStore.getState().reducedMotion) return;
    const split = SplitText.create(el, { type: "lines", mask: "lines" });
    const tw = gsap.from(split.lines, { yPercent: 100, opacity: 0, filter: "blur(6px)", duration: 1, stagger: 0.14, ease: "expo.out", delay: 0.35 });
    return () => {
      tw.kill();
      split.revert();
    };
  }, [i]);

  // waveform
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    let raf = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      c.width = c.clientWidth * dpr;
      c.height = c.clientHeight * dpr;
    };
    resize();
    window.addEventListener("resize", resize);
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (!inView.current) return;
      const reduced = useStore.getState().reducedMotion;
      energy.current += ((playing ? 0.25 : 0.05) - energy.current) * 0.02;
      const w = c.width;
      const h = c.height;
      ctx.clearRect(0, 0, w, h);
      const bars = 96;
      const bw = w / bars;
      for (let b = 0; b < bars; b++) {
        const x = b / bars;
        const env = Math.sin(x * Math.PI);
        const n = reduced ? 0.3 : Math.abs(Math.sin(b * 0.7 + t * 0.006) * Math.cos(b * 0.13 - t * 0.0021) + Math.sin(b * 2.3 + t * 0.011) * 0.35);
        const bh = Math.max(2 * dpr, n * env * h * 0.9 * (0.35 + energy.current));
        ctx.fillStyle = b / bars < 0.5 ? "rgba(110,231,249,0.85)" : "rgba(242,239,232,0.6)";
        ctx.fillRect(b * bw + bw * 0.2, (h - bh) / 2, bw * 0.6, bh);
      }
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [playing]);

  return (
    <div ref={root} className="tx" aria-roledescription="carousel" aria-label="Testimonials">
      <div className="tx-head mono">
        <span>
          <span className="beacon-dot is-live" aria-hidden="true" /> RX {item.frequency}
        </span>
        <span className="muted">
          {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
      </div>
      <canvas ref={canvas} className="tx-wave" aria-hidden="true" />
      <figure className="tx-body" aria-live={playing ? "off" : "polite"} aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
        <blockquote ref={quote} key={item.id} className="tx-quote display display-sm" data-float="">
          “{item.quote}”
        </blockquote>
        <figcaption className="mono">
          {item.author} ·{" "}
          <span className="muted">
            {item.role}, {item.company}
          </span>{" "}
          {item.placeholder && <span className="tag-sample">{copy.sample}</span>}
        </figcaption>
      </figure>
      <div className="tx-controls">
        <button type="button" className="tx-btn" onClick={() => go(-1)} aria-label={copy.prev}>
          ←
        </button>
        <button type="button" className="tx-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? copy.pause : copy.play} aria-pressed={!playing}>
          {playing ? "❚❚" : "▶"}
        </button>
        <button type="button" className="tx-btn" onClick={() => go(1)} aria-label={copy.next}>
          →
        </button>
      </div>
    </div>
  );
}
