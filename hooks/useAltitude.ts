"use client";
import { useStore } from "@/lib/store";

/** Reactive altitude readout (metres) + active section index. */
export const useAltitude = () => {
  const altitude = useStore((s) => s.altitude);
  const section = useStore((s) => s.section);
  const progress = useStore((s) => s.progress);
  return { altitude, section, progress };
};
