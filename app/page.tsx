import { getCopy, getMarketing, getProfile, getSections, getSeo } from "@/lib/content";
import { Preloader } from "@/components/effects/Preloader";
import { Altimeter } from "@/components/effects/Altimeter";
import { AtmosphereController } from "@/components/effects/AtmosphereController";
import { IdleOverlay } from "@/components/effects/IdleOverlay";
import { SceneHost } from "@/components/three/SceneHost";
import { Hero } from "@/components/sections/Hero";
import { FlightLog } from "@/components/sections/FlightLog";
import { Stack } from "@/components/sections/Stack";
import { CloudLayer } from "@/components/sections/CloudLayer";
import { Missions } from "@/components/sections/Missions";
import { Payloads } from "@/components/sections/Payloads";
import { Stratosphere } from "@/components/sections/Stratosphere";
import { Telemetry } from "@/components/sections/Telemetry";
import { LaunchSequence } from "@/components/sections/LaunchSequence";
import { Transmissions } from "@/components/sections/Transmissions";
import { Orbit } from "@/components/sections/Orbit";
import { Footer } from "@/components/layout/Footer";
import { LiquidFilter } from "@/components/effects/LiquidFilter";
import type { Metadata } from "next";

const s = getSeo();
export const metadata: Metadata = {
  title: { absolute: s.pages.home.title },
  description: s.pages.home.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  const copy = getCopy();
  const sections = getSections();
  const p = getProfile();
  const m = getMarketing();
  return (
    <>
      <noscript>
        <style>{`.preloader{display:none!important}`}</style>
      </noscript>
      <Preloader copy={copy.preloader} />
      <SceneHost origin={{ lat: p.location.lat, lon: p.location.lon }} arcs={m.arcs.map(({ lat, lon, channel }) => ({ lat, lon, channel }))} />
      <AtmosphereController sections={sections} />
      <Altimeter sections={sections} />
      <LiquidFilter />
      <main id="main" tabIndex={-1} className="home">
        <Hero />
        <FlightLog />
        <Stack />
        <CloudLayer />
        <Missions />
        <Payloads />
        <Stratosphere />
        <Telemetry />
        <LaunchSequence />
        <Transmissions />
        <Orbit />
      </main>
      <Footer home />
      <IdleOverlay text={copy.idle} />
    </>
  );
}
