"use client";
import { emit } from "@/lib/events";
import { scrollToTarget } from "@/hooks/useLenis";
import { useStore } from "@/lib/store";

/** Plays the ascent in reverse: a fast camera dive back to 0 m. */
export function ReturnToLaunchpad({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="btn"
      data-cursor="DIVE"
      onClick={() => {
        emit("dive");
        const reduced = useStore.getState().reducedMotion;
        scrollToTarget(0, { duration: reduced ? 0 : 3.2, immediate: reduced });
        setTimeout(() => document.getElementById("main")?.focus({ preventScroll: true }), reduced ? 0 : 3300);
      }}
    >
      <span aria-hidden="true">↓</span> {label}
    </button>
  );
}
