"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { cloudsFragment, cloudsVertex } from "@/shaders/clouds";
import { readStore } from "@/lib/store";
import { CLOUD_BASE, CLOUD_THICKNESS, windowed } from "./sceneMath";

/** Fullscreen raymarched cloud volume. The camera literally flies through the slab around 10,000 m. */
export function Clouds({ steps, octaves }: { steps: number; octaves: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: cloudsVertex,
        fragmentShader: cloudsFragment(steps, octaves),
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0 },
          uCamPos: { value: new THREE.Vector3() },
          uCamWorld: { value: new THREE.Matrix4() },
          uProjInv: { value: new THREE.Matrix4() },
          uBase: { value: CLOUD_BASE },
          uThickness: { value: CLOUD_THICKNESS },
          uSun: { value: new THREE.Color("#FFFFFF") },
          uShade: { value: new THREE.Color("#9FB3CF") },
        },
      }),
    [steps, octaves],
  );
  useEffect(() => () => material.dispose(), [material]);

  useFrame(({ camera, clock }) => {
    const alt = readStore().altitude;
    const o = windowed(alt, 4200, 8200, 13000, 17500);
    if (ref.current) ref.current.visible = o > 0.001;
    if (o <= 0.001) return;
    const u = material.uniforms;
    u.uOpacity.value = o;
    u.uTime.value = clock.elapsedTime;
    (u.uCamPos.value as THREE.Vector3).copy(camera.position);
    (u.uCamWorld.value as THREE.Matrix4).copy(camera.matrixWorld);
    (u.uProjInv.value as THREE.Matrix4).copy(camera.projectionMatrixInverse);
  });

  return (
    <mesh ref={ref} frustumCulled={false} renderOrder={50} material={material}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}
