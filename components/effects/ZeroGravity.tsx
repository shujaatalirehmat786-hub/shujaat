"use client";
import { useCallback, useEffect, useRef } from "react";
import { useKonami } from "@/hooks/useKonami";
import { useStore } from "@/lib/store";
import { useBundle } from "@/lib/bundle";
import { toast } from "@/lib/toast";
import { track } from "@/lib/analytics";
import { gsap } from "@/lib/gsap";
import { on } from "@/lib/events";
import type * as MatterNS from "matter-js";

/**
 * Konami code → cards & headings ([data-float]) in the viewport lose gravity (matter-js, loaded on demand).
 * The cursor pushes them around. Escape restores every element exactly.
 */
export function ZeroGravity() {
  const { copy } = useBundle();
  const cleanup = useRef<(() => void) | null>(null);

  const stop = useCallback(() => {
    cleanup.current?.();
    cleanup.current = null;
  }, []);

  const start = useCallback(async () => {
    if (cleanup.current || useStore.getState().reducedMotion) return;
    const Matter: typeof MatterNS = (await import("matter-js")).default;
    const { Engine, Bodies, Composite, Body, Runner } = Matter;
    const els = [...document.querySelectorAll<HTMLElement>("[data-float]")].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight && r.width > 0 && r.width < innerWidth * 0.95;
    });
    if (!els.length) return;
    track("easter_egg", { egg: "zero_g" });
    useStore.getState().set({ zeroG: true });
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    const engine = Engine.create({ gravity: { x: 0, y: 0 } });
    const W = innerWidth;
    const H = innerHeight;
    const wall = 200;
    Composite.add(engine.world, [
      Bodies.rectangle(W / 2, -wall / 2, W * 2, wall, { isStatic: true }),
      Bodies.rectangle(W / 2, H + wall / 2, W * 2, wall, { isStatic: true }),
      Bodies.rectangle(-wall / 2, H / 2, wall, H * 2, { isStatic: true }),
      Bodies.rectangle(W + wall / 2, H / 2, wall, H * 2, { isStatic: true }),
    ]);
    const items = els.map((el) => {
      const r = el.getBoundingClientRect();
      const body = Bodies.rectangle(r.left + r.width / 2, r.top + r.height / 2, r.width, r.height, { restitution: 0.9, frictionAir: 0.012, friction: 0 });
      Body.setVelocity(body, { x: (Math.random() - 0.5) * 3, y: -Math.random() * 3 });
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.02);
      Composite.add(engine.world, body);
      const origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      const prev = {
        transform: el.style.transform,
        transition: el.style.transition,
        willChange: el.style.willChange,
        zIndex: el.style.zIndex,
        position: el.style.position,
      };
      el.style.transition = "none";
      el.style.willChange = "transform";
      el.style.zIndex = "60";
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      return { el, body, origin, prev };
    });
    const pusher = Bodies.circle(-500, -500, 46, { isStatic: true });
    Composite.add(engine.world, pusher);
    const move = (e: PointerEvent) => Body.setPosition(pusher, { x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", move);

    const runner = Runner.create();
    Runner.run(runner, engine);
    let raf = 0;
    const loop = () => {
      for (const it of items) {
        const dx = it.body.position.x - it.origin.x;
        const dy = it.body.position.y - it.origin.y;
        it.el.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${it.body.angle}rad)`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    toast(copy.zeroG.on);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && stop();
    window.addEventListener("keydown", esc);

    cleanup.current = () => {
      cancelAnimationFrame(raf);
      Runner.stop(runner);
      Engine.clear(engine);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("keydown", esc);
      for (const it of items) {
        // hand the current physics transform to GSAP, then spring home
        it.el.style.transform = "";
        gsap.set(it.el, { x: it.body.position.x - it.origin.x, y: it.body.position.y - it.origin.y, rotation: (it.body.angle * 180) / Math.PI });
        gsap.to(it.el, {
          x: 0,
          y: 0,
          rotation: 0,
          duration: 1.1,
          ease: "elastic.out(1, 0.6)",
          onComplete: () => {
            gsap.set(it.el, { clearProps: "transform" });
            Object.assign(it.el.style, it.prev);
          },
        });
      }
      document.documentElement.style.overflow = "";
      lenis?.start();
      useStore.getState().set({ zeroG: false });
      toast(copy.zeroG.off);
    };
  }, [copy, stop]);

  useKonami(() => (cleanup.current ? stop() : void start()));
  useEffect(() => on("zerog:toggle", () => (cleanup.current ? stop() : void start())), [start, stop]);
  useEffect(() => stop, [stop]);
  return null;
}
