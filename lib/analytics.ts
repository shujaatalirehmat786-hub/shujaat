"use client";
import { track as vercelTrack } from "@vercel/analytics";

/** Typed conversion events. Forwards to Vercel Analytics, and to GA4 when NEXT_PUBLIC_GA_ID is set. */
export type AnalyticsEvent =
  | { name: "cta_click"; props: { cta: string; location: string } }
  | { name: "form_step"; props: { step: number; field: string } }
  | { name: "form_submit"; props: { missionType: string; budget: string } }
  | { name: "cv_download"; props: { location: string } }
  | { name: "call_booked"; props: { location: string } }
  | { name: "email_copied"; props: { location: string } }
  | { name: "easter_egg"; props: { egg: "terminal" | "zero_g" | "deploy" } };

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track<E extends AnalyticsEvent>(name: E["name"], props: E["props"]) {
  try {
    vercelTrack(name, props as Record<string, string | number>);
    if (process.env.NEXT_PUBLIC_GA_ID && typeof window.gtag === "function") window.gtag("event", name, props);
  } catch {
    /* analytics must never break the UI */
  }
}
