"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { arcFragment, arcVertex, dotsFragment, dotsVertex } from "@/shaders/space";
import { readStore } from "@/lib/store";
import { GLOBE_Y, windowed } from "./sceneMath";

export interface GlobeArc {
  lat: number;
  lon: number;
  channel: "seo" | "ads" | "social" | "email";
}

const CHANNEL_COLORS = { seo: "#6EE7F9", ads: "#FF5A1F", social: "#C6F36B", email: "#F2EFE8" } as const;
const R = 4;

function latLon(lat: number, lon: number, r = R) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

/** Cheap continent-ish mask: lumpy bands so the dot globe reads as Earth without a texture. */
function landish(v: THREE.Vector3) {
  const n = v.clone().normalize();
  const a = Math.sin(n.x * 3.1 + 1.3) * Math.cos(n.y * 2.7 - 0.4) + Math.sin(n.z * 4.3 + n.x * 1.7) * 0.6 + Math.cos(n.y * 6.1 + n.z * 2.2) * 0.35;
  return a > 0.12 && Math.abs(n.y) < 0.92;
}

/** Stratosphere: dot-matrix globe with channel arcs firing from the client's city. */
export function DotGlobe({ origin, arcs }: { origin: { lat: number; lon: number }; arcs: GlobeArc[] }) {
  const group = useRef<THREE.Group>(null);
  const { gl, size } = useThree();

  const dots = useMemo(() => {
    const N = 12000;
    const pts: number[] = [];
    const land: number[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const rr = Math.sqrt(1 - y * y);
      const th = golden * i;
      const v = new THREE.Vector3(Math.cos(th) * rr, y, Math.sin(th) * rr).multiplyScalar(R);
      const isLand = landish(v);
      if (!isLand && i % 3) continue; // sparse ocean dots keep the sphere readable
      pts.push(v.x, v.y, v.z);
      land.push(isLand ? 1 : 0);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    g.setAttribute("aLand", new THREE.Float32BufferAttribute(land, 1));
    return g;
  }, []);

  const dotMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: dotsVertex,
        fragmentShader: dotsFragment,
        transparent: true,
        depthWrite: false,
        uniforms: { uSize: { value: 1.6 }, uPixelRatio: { value: gl.getPixelRatio() }, uColor: { value: new THREE.Color("#CFE9FF") }, uOpacity: { value: 0 } },
      }),
    [gl],
  );

  const arcMeshes = useMemo(() => {
    const o = latLon(origin.lat, origin.lon);
    return arcs.map((a, i) => {
      const t = latLon(a.lat, a.lon);
      // great-circle arc lifted off the surface (never dips through the globe)
      const angle = o.angleTo(t);
      const lift = 0.35 + angle * 0.55;
      const pts = Array.from({ length: 48 }, (_, k) => {
        const s = k / 47;
        const v = new THREE.Vector3().copy(o).normalize().lerp(t.clone().normalize(), s).normalize();
        if (angle > 2.6) v.add(new THREE.Vector3(0, Math.sin(Math.PI * s) * 0.6, 0)).normalize();
        return v.multiplyScalar(R + Math.sin(Math.PI * s) * lift);
      });
      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.TubeGeometry(curve, 64, 0.018, 6, false);
      const mat = new THREE.ShaderMaterial({
        vertexShader: arcVertex,
        fragmentShader: arcFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uOffset: { value: i * 0.17 }, uColor: { value: new THREE.Color(CHANNEL_COLORS[a.channel]) }, uOpacity: { value: 0 } },
      });
      return { geo, mat, end: t };
    });
  }, [arcs, origin]);

  const originPos = useMemo(() => latLon(origin.lat, origin.lon, R * 1.005), [origin]);
  const ring = useRef<THREE.Mesh>(null);

  useEffect(
    () => () => {
      dots.dispose();
      dotMat.dispose();
      arcMeshes.forEach((m) => (m.geo.dispose(), m.mat.dispose()));
    },
    [dots, dotMat, arcMeshes],
  );

  // Face the origin toward the camera
  const baseRot = useMemo(() => {
    const q = new THREE.Quaternion().setFromUnitVectors(originPos.clone().normalize(), new THREE.Vector3(0.35, 0.35, 1).normalize());
    return new THREE.Euler().setFromQuaternion(q);
  }, [originPos]);

  useFrame(({ clock }) => {
    const alt = readStore().altitude;
    const o = windowed(alt, 20000, 27000, 38000, 52000);
    if (group.current) group.current.visible = o > 0.001;
    if (o <= 0.001) return;
    const t = clock.elapsedTime;
    const mobile = size.width < 900;
    // phones: the in-flow SVG globe takes over so nothing sits behind the copy
    const k = mobile ? 0 : 1;
    if (group.current && mobile) group.current.visible = false;
    dotMat.uniforms.uOpacity.value = o * k;
    arcMeshes.forEach((m) => {
      m.mat.uniforms.uTime.value = t;
      m.mat.uniforms.uOpacity.value = o * k;
    });
    if (group.current) {
      group.current.position.set(mobile ? 0 : 5.6, GLOBE_Y + (mobile ? 2 : 0.4), -2);
      group.current.rotation.set(baseRot.x, baseRot.y + Math.sin(t * 0.08) * 0.25, baseRot.z);
    }
    if (ring.current) {
      const s = 1 + ((t * 0.8) % 1) * 3;
      ring.current.scale.setScalar(s);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = (1 - ((t * 0.8) % 1)) * o;
    }
  });

  return (
    <group ref={group}>
      <points geometry={dots} material={dotMat} />
      {arcMeshes.map((m, i) => (
        <mesh key={i} geometry={m.geo} material={m.mat} />
      ))}
      <mesh ref={ring} position={originPos} onUpdate={(self) => self.lookAt(originPos.clone().multiplyScalar(2))}>
        <ringGeometry args={[0.06, 0.08, 32]} />
        <meshBasicMaterial color="#FF5A1F" transparent depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={originPos}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshBasicMaterial color="#FF5A1F" />
      </mesh>
    </group>
  );
}
