"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/lib/store";

/** Counts up when scrolled into view. Server renders the final value (SEO / no-JS). */
export function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || useStore.getState().reducedMotion) return;
    const obj = { v: 0 };
    const fmt = (n: number) => `${prefix}${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
    el.textContent = fmt(0);
    // IntersectionObserver (not ScrollTrigger): no layout measurement at startup
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        gsap.to(obj, { v: value, duration: 1.8, ease: "expo.out", onUpdate: () => (el.textContent = fmt(obj.v)) });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      gsap.killTweensOf(obj);
      el.textContent = fmt(value);
    };
  }, [value, decimals, prefix, suffix]);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}
