"use client";
import { useStore, type GpuTier } from "@/lib/store";

let running = false;
/**
 * detect-gpu tiering with self-hosted benchmarks (/public/benchmarks). Called lazily by the scene host.
 * high (3) = full volumetrics + postprocessing; medium (2) = reduced; low (1) = static illustrated scenes.
 * `?tier=1|2|3` forces a tier for testing.
 */
export async function detectGpuTier() {
  if (running) return;
  running = true;
  const set = useStore.getState().set;
  const forced = new URLSearchParams(location.search).get("tier");
  if (forced && ["1", "2", "3"].includes(forced)) {
    set({ gpuTier: Number(forced) as GpuTier });
    return;
  }
  try {
    const { getGPUTier } = await import("detect-gpu");
    const r = await getGPUTier({ benchmarksURL: "/benchmarks" });
    let tier = (r.tier <= 0 ? 1 : r.tier) as GpuTier;
    if (r.isMobile && tier === 3) tier = 2;
    if (r.type === "WEBGL_UNSUPPORTED" || r.type === "BLOCKLISTED") tier = 1;
    set({ gpuTier: tier });
  } catch {
    set({ gpuTier: 2 });
  }
}

export const useGpuTier = () => useStore((s) => s.gpuTier);
