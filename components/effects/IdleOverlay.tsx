"use client";
import { useIdle } from "@/hooks/useIdle";
import { useStore } from "@/lib/store";

/** After ~20s idle on the home page: "Holding altitude. Ready when you are." (camera drift lives in the scene) */
export function IdleOverlay({ text }: { text: string }) {
  const idle = useIdle();
  const busy = useStore((s) => s.terminalOpen || s.paletteOpen || s.zeroG);
  const show = idle && !busy;
  return (
    <div className="idle-line" aria-live="polite">
      <p className={`mono ${show ? "is-shown" : ""}`} aria-hidden={!show}>
        <span className="beacon-dot is-live" aria-hidden="true" /> {show ? text : ""}
      </p>
    </div>
  );
}
