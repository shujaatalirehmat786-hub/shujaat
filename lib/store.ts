"use client";
import { create } from "zustand";

export type GpuTier = 0 | 1 | 2 | 3; // 0 = unknown, 1 = low, 2 = medium, 3 = high

interface AltitudeState {
  /** metres, continuous */
  altitude: number;
  /** 0..1 across the whole home page */
  progress: number;
  /** index of active section */
  section: number;
  /** blend 0..1 between `section` and next */
  blend: number;
  velocity: number;
  reducedMotion: boolean;
  motionOverride: "system" | "reduced" | "full";
  sound: boolean;
  gpuTier: GpuTier;
  idle: boolean;
  terminalOpen: boolean;
  paletteOpen: boolean;
  zeroG: boolean;
  pointer: { x: number; y: number; nx: number; ny: number };
  heroReady: boolean;
  set: (p: Partial<Omit<AltitudeState, "set">>) => void;
}

export const useStore = create<AltitudeState>((set) => ({
  altitude: 0,
  progress: 0,
  section: 0,
  blend: 0,
  velocity: 0,
  reducedMotion: false,
  motionOverride: "system",
  sound: false,
  gpuTier: 0,
  idle: false,
  terminalOpen: false,
  paletteOpen: false,
  zeroG: false,
  pointer: { x: 0, y: 0, nx: 0, ny: 0 },
  heroReady: false,
  set: (p) => set(p),
}));

/** Non-reactive read for render loops */
export const readStore = () => useStore.getState();
