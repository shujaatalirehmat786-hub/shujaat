"use client";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { setSound, setWindAltitude, click } from "@/lib/sound";

/** Drives the synthesized wind + UI clicks from the store. */
export function SoundSystem() {
  const sound = useStore((s) => s.sound);
  useEffect(() => {
    if (!sound) {
      try {
        setSound(false);
      } catch {}
      return;
    }
    setSound(true);
    const unsub = useStore.subscribe((s) => setWindAltitude(s.altitude));
    setWindAltitude(useStore.getState().altitude);
    const onDown = (e: PointerEvent) => (e.target as HTMLElement).closest("a,button") && click();
    window.addEventListener("pointerdown", onDown);
    return () => {
      unsub();
      window.removeEventListener("pointerdown", onDown);
    };
  }, [sound]);
  return null;
}

export const toggleSound = () => {
  const s = useStore.getState();
  s.set({ sound: !s.sound });
};
