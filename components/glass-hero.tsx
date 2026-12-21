"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Action, SiteHeader } from "./site-header";

const DESKTOP_RADIUS = 235;
const MOBILE_RADIUS = 150;

export default function GlassHero() {
  const reveal = useRef<HTMLDivElement>(null);
  const raw = useRef({ x: -999, y: -999 });
  const smooth = useRef({ x: -999, y: -999 });
  const radius = useRef(0);
  const target = useRef(0);
  const touch = useRef<number | null>(null);
  const frame = useRef(0);
  const [topic, setTopic] = useState("");

  useEffect(() => {
    const sync = () => setTopic(window.location.hash.slice(1));
    sync();
    window.addEventListener("hashchange", sync);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const style = reveal.current!.style;
    function tick() {
      const p = smooth.current;
      const speed = reduced.matches ? 1 : 0.14;
      p.x += (raw.current.x - p.x) * speed;
      p.y += (raw.current.y - p.y) * speed;
      radius.current += (target.current - radius.current) * (reduced.matches ? 1 : 0.12);
      if (Math.abs(target.current - radius.current) < 0.01) radius.current = target.current;
      style.setProperty("--reveal-x", p.x.toFixed(2) + "px");
      style.setProperty("--reveal-y", p.y.toFixed(2) + "px");
      style.setProperty("--reveal-radius", radius.current.toFixed(2) + "px");
      frame.current = requestAnimationFrame(tick);
    }
    tick();
    return () => {
      cancelAnimationFrame(frame.current);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  function track(e: PointerEvent<HTMLElement>) {
    const mouse = e.pointerType === "mouse";
    if (mouse ? touch.current !== null : touch.current !== e.pointerId) return;
    const bounds = e.currentTarget.getBoundingClientRect();
    raw.current = { x: e.clientX - bounds.left, y: e.clientY - bounds.top };
    if (!radius.current) smooth.current = { ...raw.current };
    target.current = mouse ? DESKTOP_RADIUS : MOBILE_RADIUS;
  }

  function release(e: PointerEvent<HTMLElement>) {
    if (touch.current !== e.pointerId) return;
    touch.current = null;
    target.current = 0;
  }

  return (
    <section className="hero relative isolate overflow-hidden" aria-labelledby="headline"
      onPointerEnter={track} onPointerMove={track}
      onPointerLeave={e => { if (e.pointerType === "mouse" && touch.current === null) target.current = 0; }}
      onPointerDown={e => {
        if (!e.isPrimary || e.pointerType === "mouse") return;
        touch.current = e.pointerId;
        track(e);
      }}
      onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
      <div aria-hidden="true" className="portraits absolute inset-0">
        <div className="portrait base" />
        <div ref={reveal} className="portrait reveal" />
      </div>
      <div aria-hidden="true" className="drawing absolute inset-0 pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="96" height="96" patternUnits="userSpaceOnUse">
              <path d="M96 0H0V96" fill="none" stroke="currentColor" strokeOpacity=".16" />
              <path d="M45 48h6m-3-3v6" stroke="currentColor" strokeOpacity=".25" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        <div className="orbit absolute rounded-full" />
      </div>
      <SiteHeader topic={topic} />
      <p className="slogan relative">
        <span className="block">Building</span>{" "}
        <span className="block">Beyond</span>{" "}
        <span className="block">Possible.</span>
      </p>
      <div className="intro relative">
        <h1 id="headline">Freelance WordPress &amp; Next.js Developer</h1>
        <p>
          I’m Shujaat Ali Rehmat.{" "}
          <span className="intro-detail">Since 2022, I’ve worked on more than 80 websites and landing pages. </span>
          <span className="intro-services">I build online stores, fix slow WordPress sites and help apartment teams turn social campaigns into leasing inquiries.</span>
          <span className="intro-detail intro-location"> Based in Pakistan, I work with clients worldwide.</span>
        </p>
        <Action href="#Work">Explore my work</Action>
      </div>
      <p className="manifesto absolute">BUILDING THE<br />NEXT VERSION<br />IN PUBLIC</p>
    </section>
  );
}
