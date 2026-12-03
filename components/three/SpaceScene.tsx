"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { earthFragment, earthVertex, haloFragment, starsFragment, starsVertex } from "@/shaders/space";
import { readStore } from "@/lib/store";
import { sstep, windowed } from "./sceneMath";

/** Starfield that thickens with altitude + the glowing curve of the Earth below orbit. */
export function SpaceScene({ starCount }: { starCount: number }) {
  const { gl, camera } = useThree();
  const stars = useRef<THREE.Points>(null);
  const earth = useRef<THREE.Group>(null);

  const starGeo = useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    const size = new Float32Array(starCount);
    const phase = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
      const u = Math.random() * 2 - 1;
      const th = Math.random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      pos.set([Math.cos(th) * r * 400, u * 400, Math.sin(th) * r * 400], i * 3);
      size[i] = Math.random() < 0.04 ? 3.2 : 0.8 + Math.random() * 1.6;
      phase[i] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    return g;
  }, [starCount]);
  const starMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: starsVertex,
        fragmentShader: starsFragment,
        transparent: true,
        depthWrite: false,
        uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 }, uPixelRatio: { value: gl.getPixelRatio() } },
      }),
    [gl],
  );
  const earthMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: earthVertex,
        fragmentShader: earthFragment,
        transparent: true,
        uniforms: { uGlow: { value: new THREE.Color("#3B8CFF") }, uDeep: { value: new THREE.Color("#010208") }, uOpacity: { value: 0 }, uTime: { value: 0 } },
      }),
    [],
  );
  const haloMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: earthVertex,
        fragmentShader: haloFragment,
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        uniforms: { uGlow: { value: new THREE.Color("#6EE7F9") }, uOpacity: { value: 0 } },
      }),
    [],
  );
  useEffect(
    () => () => {
      starGeo.dispose();
      starMat.dispose();
      earthMat.dispose();
      haloMat.dispose();
    },
    [starGeo, starMat, earthMat, haloMat],
  );

  useFrame(({ clock }) => {
    const alt = readStore().altitude;
    const so = sstep(14000, 45000, alt);
    starMat.uniforms.uOpacity.value = so;
    starMat.uniforms.uTime.value = clock.elapsedTime;
    if (stars.current) {
      stars.current.visible = so > 0.001;
      stars.current.position.copy(camera.position);
    }
    const eo = windowed(alt, 72000, 94000, 1e9, 1e9 + 1);
    earthMat.uniforms.uOpacity.value = eo;
    earthMat.uniforms.uTime.value = clock.elapsedTime;
    haloMat.uniforms.uOpacity.value = eo;
    if (earth.current) {
      earth.current.visible = eo > 0.001;
      earth.current.position.set(0, camera.position.y - 226, -70);
      earth.current.rotation.y = clock.elapsedTime * 0.01;
    }
  });

  return (
    <>
      <points ref={stars} geometry={starGeo} material={starMat} frustumCulled={false} renderOrder={-50} />
      <group ref={earth}>
        <mesh material={earthMat}>
          <sphereGeometry args={[200, 128, 64]} />
        </mesh>
        <mesh material={haloMat} scale={1.035}>
          <sphereGeometry args={[200, 96, 48]} />
        </mesh>
      </group>
    </>
  );
}
