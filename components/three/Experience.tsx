"use client";
import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { readStore, useStore } from "@/lib/store";
import { on } from "@/lib/events";
import { SkyBackdrop } from "./SkyBackdrop";
import { StackCity } from "./StackCity";
import { Clouds } from "./Clouds";
import { DotGlobe, type GlobeArc } from "./DotGlobe";
import { SpaceScene } from "./SpaceScene";
import { camHeight, sstep } from "./sceneMath";

interface Props {
  origin: { lat: number; lon: number };
  arcs: GlobeArc[];
}

/** One camera for the whole ascent: height follows altitude, look-target tilts from city to sky. */
function CameraRig() {
  const { camera, size } = useThree();
  const look = useRef(new THREE.Vector3(0, 1, 0));
  const pos = useRef(new THREE.Vector3(0, 5, 20));
  const dive = useRef(0);
  useEffect(() => on("dive", () => (dive.current = 1)), []);

  useFrame((state, dt) => {
    const { altitude, pointer, idle, reducedMotion } = readStore();
    const t = state.clock.elapsedTime;
    const mobile = size.width < 900;
    const y = camHeight(altitude);
    const tilt = sstep(0, 1600, altitude); // 0 = looking down at the city, 1 = looking at the horizon/sky
    const idleDrift = idle && !reducedMotion ? 1 : 0;
    const px = reducedMotion ? 0 : pointer.nx * 0.9;
    const py = reducedMotion ? 0 : pointer.ny * 0.5;
    const dist = (mobile ? 48 : 36) - tilt * 14;
    const tx = px + Math.sin(t * 0.15) * 1.6 * idleDrift;
    const tz = dist + Math.cos(t * 0.12) * 1.2 * idleDrift;
    // at the launchpad the camera sits high and back so the city reads as a miniature, offset right of the headline
    const ground = 1 - tilt;
    pos.current.set(tx - (mobile ? 0 : 7) * ground, y + py + 9 * ground, tz);
    const k = 1 - Math.pow(dive.current > 0 ? 0.0005 : 0.02, dt);
    camera.position.lerp(pos.current, k);
    const lookY = THREE.MathUtils.lerp(2.5, y + 2.5, tilt);
    look.current.lerp(new THREE.Vector3(px * 0.4 - (mobile ? 0 : 7) * ground, lookY, THREE.MathUtils.lerp(0, -10, tilt)), k);
    camera.lookAt(look.current);
    if (altitude < 50) dive.current = 0;
  });
  return null;
}

/**
 * Compile every layer's shaders up front. Layers are hidden (`visible = false`) until the visitor scrolls to
 * their altitude, and three.js only compiles visible objects, so without this each scene (clouds, globe, space)
 * stalls the main thread for a shader compile mid-scroll. The first frame renders with every object visible,
 * through the real pipeline (post-processing renders to a target, which needs its own program variants);
 * the canvas is still at opacity 0 then, so the warm-up frame is never seen.
 */
function Precompile() {
  const scene = useThree((s) => s.scene);
  const state = useRef<{ frame: number; forced: THREE.Object3D[] }>({ frame: 0, forced: [] });
  // runs after the layers' own visibility updates (registered later, same priority) and before the render
  useFrame(() => {
    const st = state.current;
    if (st.frame > 1) return;
    if (st.frame === 0) {
      scene.traverse((o) => {
        if (!o.visible) {
          o.visible = true;
          st.forced.push(o);
        }
      });
    } else {
      // second frame: layers have re-applied their own visibility; only undo what we forced on and nobody touched
      st.forced.forEach((o) => (o.visible = false));
      st.forced = [];
    }
    st.frame++;
  });
  return null;
}

/** Pause rendering when the tab is hidden or a modal system covers the page. */
function useFrameloop() {
  const [loop, setLoop] = useState<"always" | "never">("always");
  const busy = useStore((s) => s.terminalOpen);
  useEffect(() => {
    const vis = () => setLoop(document.hidden || busy ? "never" : "always");
    vis();
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, [busy]);
  return loop;
}

export default function Experience({ origin, arcs }: Props) {
  const tier = useStore((s) => s.gpuTier);
  const frameloop = useFrameloop();
  const [visible, setVisible] = useState(false);
  const high = tier >= 3;
  // Adaptive resolution: start modest and let the PerformanceMonitor trade pixels for frame rate.
  // The fullscreen cloud raymarch + post passes are fill-rate bound, so DPR is the biggest lever.
  const maxDpr = high ? 1.5 : 1.25;
  // Every tier starts at 1× and earns more pixels only if the GPU holds the frame rate.
  const [dpr, setDpr] = useState(1);
  const [fx, setFx] = useState(high);

  useEffect(() => {
    document.documentElement.dataset.gl = "on";
    return () => {
      delete document.documentElement.dataset.gl;
      delete document.documentElement.dataset.glReady;
    };
  }, []);

  return (
    <Canvas
      className="scene-canvas"
      style={{ position: "fixed", opacity: visible ? 1 : 0, transition: "opacity 1.2s ease" }}
      dpr={dpr}
      frameloop={frameloop}
      // no MSAA on the default framebuffer: high tier renders through the post-processing target anyway
      gl={{ antialias: false, powerPreference: "high-performance", alpha: false, stencil: false }}
      camera={{ fov: 42, near: 0.1, far: 1400, position: [0, 6, 22] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        requestAnimationFrame(() => {
          setVisible(true);
          document.documentElement.dataset.glReady = "";
        });
      }}
      aria-hidden="true"
      tabIndex={-1}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <PerformanceMonitor
        bounds={(refresh) => (refresh > 90 ? [50, 90] : [45, 58])}
        onIncline={() => setDpr((d) => Math.min(maxDpr, +(d + 0.25).toFixed(2)))}
        onDecline={() => setDpr((d) => Math.max(0.75, +(d - 0.25).toFixed(2)))}
        onFallback={() => {
          setDpr(0.75);
          setFx(false);
        }}
        flipflops={4}
      />
      <SkyBackdrop />
      <CameraRig />
      <StackCity count={high ? 2600 : 1300} />
      <Clouds steps={high ? 32 : 20} octaves={high ? 4 : 3} />
      <DotGlobe origin={origin} arcs={arcs} />
      <SpaceScene starCount={high ? 4000 : 2000} />
      <Precompile />
      {high && fx && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={0.45} luminanceThreshold={0.7} luminanceSmoothing={0.15} />
          <ChromaticAberration offset={new THREE.Vector2(0.0006, 0.0004)} radialModulation modulationOffset={0.4} blendFunction={BlendFunction.NORMAL} />
          <Vignette eskil={false} offset={0.25} darkness={0.55} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
