/** Altitude (m) → world-space camera height. One camera climbs through every scene. */
const STOPS: [number, number][] = [
  [0, 5],
  [1000, 16],
  [5000, 34],
  [10000, 60],
  [15000, 84],
  [20000, 104],
  [30000, 150],
  [50000, 190],
  [70000, 222],
  [85000, 242],
  [100000, 262],
];

export function camHeight(alt: number) {
  if (alt <= STOPS[0][0]) return STOPS[0][1];
  for (let i = 0; i < STOPS.length - 1; i++) {
    const [a0, y0] = STOPS[i];
    const [a1, y1] = STOPS[i + 1];
    if (alt <= a1) return y0 + ((alt - a0) / (a1 - a0)) * (y1 - y0);
  }
  return STOPS[STOPS.length - 1][1];
}

const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
/** fade in over [a,b], out over [c,d] */
export const windowed = (x: number, a: number, b: number, c: number, d: number) => sstep(a, b, x) * (1 - sstep(c, d, x));
export { sstep };

export const GLOBE_Y = 150;
export const CLOUD_BASE = 54;
export const CLOUD_THICKNESS = 16;
