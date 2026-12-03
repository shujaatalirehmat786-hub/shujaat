"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";
import { cityFragment, cityVertex, groundFragment, groundVertex } from "@/shaders/city";
import { readStore, useStore } from "@/lib/store";
import { windowed } from "./sceneMath";

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** "Stack City": thousands of instanced blocks: servers, buildings, data. */
export function StackCity({ count }: { count: number }) {
  const { camera, pointer } = useThree();
  const heroReady = useStore((s) => s.heroReady);

  const { geometry } = useMemo(() => {
    const r = rand(7);
    const side = Math.ceil(Math.sqrt(count * 1.45));
    const targets: number[] = [];
    const scales: number[] = [];
    const scatters: number[] = [];
    const rands: number[] = [];
    const spacing = 0.62;
    for (let ix = 0; ix < side; ix++) {
      for (let iz = 0; iz < side; iz++) {
        if (ix % 7 === 3 || iz % 7 === 3) continue; // streets
        const x = (ix - side / 2) * spacing;
        const z = (iz - side / 2) * spacing;
        const d = Math.hypot(x, z);
        const maxR = side * spacing * 0.5;
        if (d > maxR * (0.82 + r() * 0.2)) continue;
        const centre = 1 - d / maxR;
        const h = 0.25 + Math.pow(centre, 2.2) * 7 * (0.35 + r()) + (r() > 0.97 ? 4 * centre : 0);
        targets.push(x + (r() - 0.5) * 0.1, 0, z + (r() - 0.5) * 0.1);
        scales.push(0.55 + r() * 0.3, h, 0.55 + r() * 0.3);
        const a = r() * Math.PI * 2;
        const b = Math.acos(2 * r() - 1);
        const rr = 18 + r() * 30;
        scatters.push(Math.sin(b) * Math.cos(a) * rr, Math.abs(Math.cos(b)) * rr * 0.6 + 4, Math.sin(b) * Math.sin(a) * rr);
        rands.push(r());
        if (rands.length >= count) break;
      }
      if (rands.length >= count) break;
    }
    const g = new THREE.BoxGeometry(1, 1, 1);
    const ig = new THREE.InstancedBufferGeometry().copy(g as unknown as THREE.InstancedBufferGeometry);
    ig.instanceCount = rands.length;
    ig.setAttribute("aTarget", new THREE.InstancedBufferAttribute(new Float32Array(targets), 3));
    ig.setAttribute("aScale", new THREE.InstancedBufferAttribute(new Float32Array(scales), 3));
    ig.setAttribute("aScatter", new THREE.InstancedBufferAttribute(new Float32Array(scatters), 3));
    ig.setAttribute("aRand", new THREE.InstancedBufferAttribute(new Float32Array(rands), 1));
    g.dispose();
    return { geometry: ig };
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: cityVertex,
        fragmentShader: cityFragment,
        transparent: true,
        uniforms: {
          uAssemble: { value: 0 },
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(999, 999) },
          uRipple: { value: 0 },
          uFade: { value: 1 },
          uWarm: { value: new THREE.Color("#FF9A5A") },
          uIon: { value: new THREE.Color("#6EE7F9") },
          uBody: { value: new THREE.Color("#140D10") },
        },
      }),
    [],
  );
  const ground = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: groundVertex,
        fragmentShader: groundFragment,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uFade: { value: 1 },
          uLine: { value: new THREE.Color("#F2EFE8") },
          uIon: { value: new THREE.Color("#6EE7F9") },
          uWarm: { value: new THREE.Color("#FF5A1F") },
        },
      }),
    [],
  );

  useEffect(() => {
    if (!heroReady) return;
    const reduced = readStore().reducedMotion;
    const tw = gsap.to(material.uniforms.uAssemble, { value: 1, duration: reduced ? 0 : 3.2, ease: "power3.inOut", delay: 0.1 });
    return () => {
      tw.kill();
    };
  }, [heroReady, material]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
      ground.dispose();
    },
    [geometry, material, ground],
  );

  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, dt) => {
    const { altitude } = readStore();
    const fade = windowed(altitude, -1, 0, 700, 1900);
    if (groupRef.current) groupRef.current.visible = fade > 0.001;
    if (fade <= 0.001) return;
    const t = state.clock.elapsedTime;
    material.uniforms.uTime.value = t;
    ground.uniforms.uTime.value = t;
    material.uniforms.uFade.value = fade;
    ground.uniforms.uFade.value = fade;
    ray.setFromCamera(pointer, camera);
    if (ray.ray.intersectPlane(plane, hit)) {
      (material.uniforms.uMouse.value as THREE.Vector2).lerp(new THREE.Vector2(hit.x, hit.z), 1 - Math.pow(0.001, dt));
    }
    const target = readStore().reducedMotion ? 0 : 1;
    material.uniforms.uRipple.value += (target - material.uniforms.uRipple.value) * 0.05;
    if (groupRef.current) groupRef.current.rotation.y = t * 0.012;
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry} material={material} frustumCulled={false} />
      <mesh rotation-x={-Math.PI / 2} position-y={0.001} material={ground}>
        <planeGeometry args={[80, 80, 1, 1]} />
      </mesh>
    </group>
  );
}
