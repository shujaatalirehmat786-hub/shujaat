"use client";
import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { skyFragment, skyVertex } from "@/shaders/space";
import { liveSky } from "@/lib/altitude";

/** Draws the CSS atmosphere gradient inside the canvas so postprocessing works on an opaque frame. */
export function SkyBackdrop() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: skyVertex,
        fragmentShader: skyFragment,
        uniforms: { uTop: { value: new THREE.Color() }, uBottom: { value: new THREE.Color() } },
        depthWrite: false,
        depthTest: false,
        toneMapped: false,
      }),
    [],
  );
  useFrame(() => {
    // CSS colours are sRGB; convert into the renderer's linear working space
    (mat.uniforms.uTop.value as THREE.Color).setRGB(...liveSky.top, THREE.SRGBColorSpace);
    (mat.uniforms.uBottom.value as THREE.Color).setRGB(...liveSky.bottom, THREE.SRGBColorSpace);
  });
  return (
    <mesh renderOrder={-100} frustumCulled={false} material={mat}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}
