/**
 * Altitude-driven atmosphere. Each home section has a palette; the AtmosphereController
 * blends sky colours continuously while scrolling and switches ink at the midpoint, so text
 * never sits on a half-blended colour. Every pair below is checked for WCAG AA (≥4.5:1)
 * against `ink` (see README → Accessibility).
 */
export interface Palette {
  skyTop: string;
  skyBottom: string;
  surface: string;
  line: string;
  ink: string;
  muted: string;
  /** "dark" palettes use light ink */
  mode: "dark" | "light";
}

const DARK_INK = { ink: "#F2EFE8", muted: "#B9B4AA" };
const LIGHT_INK = { ink: "#0A0F1E", muted: "#3A4356" };

export const PALETTES: Record<string, Palette> = {
  // 0 m: dusk
  launchpad: { skyTop: "#1A0F0A", skyBottom: "#3A1C12", surface: "rgba(255,240,225,0.04)", line: "rgba(242,239,232,0.16)", ...DARK_INK, mode: "dark" },
  // 1,000 m: early sky
  "flight-log": { skyTop: "#0E1A33", skyBottom: "#24406B", surface: "rgba(230,240,255,0.05)", line: "rgba(242,239,232,0.16)", ...DARK_INK, mode: "dark" },
  // 5,000 m: daylight blue. Brief stop #2F6BD8 → #8CB8F5 deepened to #1D4A9E → #2C62C4 so paper ink holds 4.9:1
  stack: {
    skyTop: "#1D4A9E",
    skyBottom: "#2C62C4",
    surface: "rgba(255,255,255,0.07)",
    line: "rgba(242,239,232,0.24)",
    ink: "#FFFFFF",
    muted: "#E2E9F7",
    mode: "dark",
  },
  // 10,000 m: cloud layer, the only light palette
  "cloud-layer": { skyTop: "#DCE6F2", skyBottom: "#F7F9FC", surface: "rgba(10,20,40,0.04)", line: "rgba(10,15,30,0.16)", ...LIGHT_INK, mode: "light" },
  // 15,000 m: above the clouds
  missions: { skyTop: "#0F2C6B", skyBottom: "#1A3F8A", surface: "rgba(255,255,255,0.06)", line: "rgba(242,239,232,0.18)", ...DARK_INK, mode: "dark" },
  // 20,000 m
  payloads: { skyTop: "#0C1C52", skyBottom: "#13286B", surface: "rgba(255,255,255,0.05)", line: "rgba(242,239,232,0.16)", ...DARK_INK, mode: "dark" },
  // 30,000 m: stratosphere
  stratosphere: { skyTop: "#0B1240", skyBottom: "#1B1F5E", surface: "rgba(255,255,255,0.05)", line: "rgba(242,239,232,0.16)", ...DARK_INK, mode: "dark" },
  // 50,000 m
  telemetry: { skyTop: "#070B2C", skyBottom: "#0D1246", surface: "rgba(255,255,255,0.04)", line: "rgba(242,239,232,0.14)", ...DARK_INK, mode: "dark" },
  // 70,000 m
  "launch-sequence": { skyTop: "#04061A", skyBottom: "#0A0E30", surface: "rgba(255,255,255,0.04)", line: "rgba(242,239,232,0.14)", ...DARK_INK, mode: "dark" },
  // 85,000 m
  transmissions: { skyTop: "#030410", skyBottom: "#06081F", surface: "rgba(255,255,255,0.04)", line: "rgba(242,239,232,0.14)", ...DARK_INK, mode: "dark" },
  // 100,000 m: orbit
  orbit: { skyTop: "#020205", skyBottom: "#05060F", surface: "rgba(255,255,255,0.04)", line: "rgba(242,239,232,0.14)", ...DARK_INK, mode: "dark" },
};

/** Inner pages use a fixed palette */
export const PAGE_PALETTE: Palette = {
  skyTop: "#07080F",
  skyBottom: "#0B0E1C",
  surface: "rgba(255,255,255,0.04)",
  line: "rgba(242,239,232,0.14)",
  ...DARK_INK,
  mode: "dark",
};

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
export function mixHex(a: string, b: string, t: number) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * t));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

/** Shared live sky colours (0..1 rgb) for the WebGL backdrop, updated with the CSS vars. */
export const liveSky = { top: [0.1, 0.06, 0.04] as [number, number, number], bottom: [0.23, 0.11, 0.07] as [number, number, number] };

const mixRgb = (a: string, b: string, t: number): [number, number, number] => {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return [0, 1, 2].map((i) => (A[i] + (B[i] - A[i]) * t) / 255) as [number, number, number];
};

/** Set a custom property only when it actually changes (a write to :root restyles the whole document). */
function setVar(el: HTMLElement, name: string, value: string) {
  if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value);
}

/**
 * Applies the atmosphere for a blend `t` between two palettes.
 *
 * Performance: custom properties on :root are inherited by every element, so changing them restyles the whole
 * page (~2k elements). So :root only changes at the midpoint flip (text colours + a snapped sky), while the
 * continuous sky blend goes to `layers`: the fixed `.atmosphere` backdrop and the fixed chrome (header, altimeter)
 * that tint themselves with the live sky. Content sections carry their own static sky (see AtmosphereController).
 */
export function applyPalette(el: HTMLElement, from: Palette, to: Palette, t: number, layers: (HTMLElement | null)[] = []) {
  liveSky.top = mixRgb(from.skyTop, to.skyTop, t);
  liveSky.bottom = mixRgb(from.skyBottom, to.skyBottom, t);
  const top = mixHex(from.skyTop, to.skyTop, t);
  const bottom = mixHex(from.skyBottom, to.skyBottom, t);
  for (const l of layers) {
    if (!l) continue;
    setVar(l, "--sky-top", top);
    setVar(l, "--sky-bottom", bottom);
  }
  const p = t < 0.5 ? from : to;
  setVar(el, "--sky-top", p.skyTop);
  setVar(el, "--sky-bottom", p.skyBottom);
  setVar(el, "--ink", p.ink);
  setVar(el, "--muted", p.muted);
  setVar(el, "--line", p.line);
  setVar(el, "--surface", p.surface);
  if (el.dataset.atmosphere !== p.mode) el.dataset.atmosphere = p.mode;
}

export const formatAltitude = (m: number) => Math.round(m).toLocaleString("en-US");
