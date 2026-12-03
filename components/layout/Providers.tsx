"use client";
import { useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { BundleContext } from "@/lib/bundle";
import type { ClientBundle } from "@/lib/content";
import { LenisProvider } from "@/hooks/useLenis";
import { useReducedMotionSync } from "@/hooks/useReducedMotion";
import { useIdleSync } from "@/hooks/useIdle";
import { useScrollVelocity } from "@/hooks/useScrollVelocity";
import { ScrollTrigger } from "@/lib/gsap";
import { PAGE_PALETTE, applyPalette } from "@/lib/altitude";
import { Cursor } from "@/components/effects/Cursor";
import { Toast } from "@/components/ui/Toast";
import { Beacon } from "@/components/ui/Beacon";
import { RouteTransition } from "@/components/effects/RouteTransition";
import { SoundSystem } from "@/components/effects/SoundSystem";
import { on, queue, type AltitudeEvent } from "@/lib/events";

// Heavy or rarely used systems load on demand
const CommandPalette = dynamic(() => import("@/components/ui/CommandPalette").then((m) => m.CommandPalette), { ssr: false });
const Terminal = dynamic(() => import("@/components/effects/Terminal").then((m) => m.Terminal), { ssr: false });
const ZeroGravity = dynamic(() => import("@/components/effects/ZeroGravity").then((m) => m.ZeroGravity), { ssr: false });
const BookCall = dynamic(() => import("@/components/ui/BookCall").then((m) => m.BookCall), { ssr: false });

export function Providers({ bundle, children }: { bundle: ClientBundle; children: ReactNode }) {
  useReducedMotionSync();
  useIdleSync(20000);
  useScrollVelocity();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      const r = document.documentElement;
      if (window.scrollY > 40) r.dataset.scrolled = "";
      else delete r.dataset.scrolled;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const home = pathname === "/";
    root.dataset.page = home ? "home" : "inner";
    if (!home) applyPalette(root, PAGE_PALETTE, PAGE_PALETTE, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  // Palette / terminal / booking load on first use (or when the browser is idle), not at startup
  const [systems, setSystems] = useState(false);
  useEffect(() => {
    if (systems) return;
    const mount = (request?: AltitudeEvent) => {
      if (request) queue(request);
      setSystems(true);
    };
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        mount("palette:open");
      } else if (e.key === "`" && !/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        mount("terminal:open");
      }
    };
    window.addEventListener("keydown", key);
    const offs = (["palette:open", "terminal:open", "book:open"] as const).map((ev) => on(ev, () => mount(ev)));
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const t = setTimeout(() => (ric ? ric(() => mount(), { timeout: 4000 }) : mount()), 6000);
    return () => {
      window.removeEventListener("keydown", key);
      offs.forEach((o) => o());
      clearTimeout(t);
    };
  }, [systems]);

  return (
    <BundleContext.Provider value={bundle}>
      <LenisProvider>
        {children}
        <div data-chrome>
          <Cursor />
          <Beacon />
          <Toast />
          <RouteTransition />
          <SoundSystem />
          <ZeroGravity />
          {systems && (
            <>
              <CommandPalette />
              <Terminal />
              <BookCall />
            </>
          )}
        </div>
      </LenisProvider>
    </BundleContext.Provider>
  );
}
