import { noiseGLSL } from "./common";

/** Stack City: instanced blocks that assemble from particles, ripple from the cursor and pulse like traffic. */
export const cityVertex = /* glsl */ `
attribute vec3 aTarget;
attribute vec3 aScale;
attribute vec3 aScatter;
attribute float aRand;
uniform float uAssemble;
uniform float uTime;
uniform vec2 uMouse;
uniform float uRipple;
varying vec3 vLocal;
varying vec3 vNormalW;
varying float vRand;
varying float vH;
varying float vDist;
varying float vAssembled;

void main(){
  float t = clamp(uAssemble * 1.7 - aRand * 0.7, 0.0, 1.0);
  float e = 1.0 - pow(1.0 - t, 3.0);
  vAssembled = e;
  vec3 local = position;           // box from -0.5..0.5, y shifted 0..1
  local.y += 0.5;
  vec3 sc = aScale * mix(0.08, 1.0, e);
  vec3 p = local * sc;
  vec3 base = mix(aScatter, vec3(aTarget.x, 0.0, aTarget.z), e);

  float d = distance(aTarget.xz, uMouse);
  float wave = sin(d * 1.15 - uTime * 4.5) * exp(-d * 0.22) * uRipple;
  vec2 dir = normalize(aTarget.xz - uMouse + 0.0001);
  base.xz += dir * exp(-d * 0.35) * 0.55 * uRipple;
  base.y += max(wave, 0.0) * 0.55 * e;

  vec3 world = base + p;
  vLocal = local * aScale;
  vNormalW = normal;
  vRand = aRand;
  vH = local.y;
  vDist = length(aTarget.xz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
}
`;

export const cityFragment = /* glsl */ `
${noiseGLSL}
uniform float uTime;
uniform float uFade;
uniform vec3 uWarm;
uniform vec3 uIon;
uniform vec3 uBody;
varying vec3 vLocal;
varying vec3 vNormalW;
varying float vRand;
varying float vH;
varying float vDist;
varying float vAssembled;

void main(){
  vec3 n = normalize(vNormalW);
  float light = 0.25 + 0.75 * clamp(dot(n, normalize(vec3(0.4, 0.8, 0.5))), 0.0, 1.0);
  vec3 col = uBody * light;

  // window grid on side faces
  float side = 1.0 - abs(n.y);
  vec2 wuv = abs(n.x) > 0.5 ? vLocal.zy : vLocal.xy;
  vec2 cell = floor(wuv * vec2(5.0, 6.0));
  vec2 f = fract(wuv * vec2(5.0, 6.0));
  float win = step(0.25, f.x) * step(f.x, 0.75) * step(0.3, f.y) * step(f.y, 0.75);
  float flick = hash21(cell + floor(uTime * 0.35 + vRand * 10.0) + vRand * 91.0);
  float lit = step(0.7, flick) * win * side;
  vec3 wcol = mix(uWarm, uIon, step(0.72, hash21(cell + vRand * 13.0)));
  col += wcol * lit * 1.25;

  // live traffic pulse rings travelling outward from the centre
  float pulse = smoothstep(0.0, 0.35, 0.35 - abs(fract(vDist * 0.08 - uTime * 0.18) - 0.5));
  col += uIon * pulse * 0.25 * (1.0 - vH) ;
  // roof edge glow
  float roof = step(0.98, n.y);
  col += uWarm * roof * 0.03;
  // ground haze
  col = mix(col, uWarm * 0.35, (1.0 - vH) * 0.25);

  float alpha = uFade * mix(0.2, 1.0, vAssembled);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const groundVertex = /* glsl */ `
varying vec2 vPos;
void main(){ vPos = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
export const groundFragment = /* glsl */ `
uniform float uTime;
uniform float uFade;
uniform vec3 uLine;
uniform vec3 uIon;
uniform vec3 uWarm;
varying vec2 vPos;
float gridLine(vec2 p, float s, float w){ vec2 g = abs(fract(p / s - 0.5) - 0.5) * s; return 1.0 - smoothstep(0.0, w, min(g.x, g.y)); }
void main(){
  float r = length(vPos);
  float mask = 1.0 - smoothstep(14.0, 34.0, r);
  float g = gridLine(vPos, 1.0, 0.025) * 0.35 + gridLine(vPos, 6.0, 0.05) * 0.8;
  // traffic dashes along the major streets
  vec2 st = abs(fract(vPos / 6.0 - 0.5) - 0.5) * 6.0;
  float street = 1.0 - smoothstep(0.0, 0.08, min(st.x, st.y));
  float dash = step(0.85, fract((vPos.x + vPos.y) * 0.25 - uTime * 0.9));
  vec3 col = uLine * g + uIon * street * dash * 0.9 + uWarm * 0.06 * (1.0 - smoothstep(0.0, 22.0, r));
  float a = (g * 0.5 + street * dash * 0.8 + 0.05) * mask * uFade;
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
