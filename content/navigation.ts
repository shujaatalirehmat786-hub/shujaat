import type { NavSection } from "./types";

/** Home page sections in ascent order. `altitude` (m) drives the altimeter and atmosphere palette. */
export const sections: NavSection[] = [
  { id: "launchpad", index: "01", label: "Launchpad", altitude: 0, layer: "Ground" },
  { id: "flight-log", index: "02", label: "Flight Log", altitude: 1000, layer: "Lower atmosphere" },
  { id: "stack", index: "03", label: "The Stack", altitude: 5000, layer: "Troposphere" },
  { id: "cloud-layer", index: "04", label: "Cloud Layer", altitude: 10000, layer: "Cloud layer" },
  { id: "missions", index: "05", label: "Missions", altitude: 15000, layer: "Above the clouds" },
  { id: "payloads", index: "06", label: "Payloads", altitude: 20000, layer: "Upper troposphere" },
  { id: "stratosphere", index: "07", label: "Stratosphere", altitude: 30000, layer: "Stratosphere" },
  { id: "telemetry", index: "08", label: "Telemetry", altitude: 50000, layer: "Stratopause" },
  { id: "launch-sequence", index: "09", label: "Launch Sequence", altitude: 70000, layer: "Mesosphere" },
  { id: "transmissions", index: "10", label: "Transmissions", altitude: 85000, layer: "Mesopause" },
  { id: "orbit", index: "11", label: "Orbit", altitude: 100000, layer: "Kármán line" },
];

export const pages = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Payload archive" },
  { href: "/cv", label: "Flight record (CV)" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Request launch" },
] as const;
