import { noiseGLSL } from "./common";

/** Raymarched volumetric cloud slab, rendered as a fullscreen pass. Steps are quality-tiered. */
export const cloudsVertex = /* glsl */ `
varying vec2 vNdc;
void main(){ vNdc = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

export const cloudsFragment = (steps: number, octaves: number) => /* glsl */ `
${noiseGLSL}
uniform float uTime;
uniform float uOpacity;
uniform vec3 uCamPos;
uniform mat4 uCamWorld;
uniform mat4 uProjInv;
uniform float uBase;
uniform float uThickness;
uniform vec3 uSun;
uniform vec3 uShade;
varying vec2 vNdc;

float fbm(vec3 p){
  float a = 0.5; float s = 0.0;
  for (int i = 0; i < ${octaves}; i++){ s += a * vnoise(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; }
  return s;
}
// the light sample only needs the broad shape: fewer octaves (the fine ones are invisible in the shading)
float fbmLight(vec3 p){
  float a = 0.5; float s = 0.0;
  for (int i = 0; i < ${Math.max(2, octaves - 2)}; i++){ s += a * vnoise(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; }
  return s;
}
float shapeAt(vec3 p){
  float h = (p.y - uBase) / uThickness;          // 0..1 inside slab
  return smoothstep(0.0, 0.25, h) * (1.0 - smoothstep(0.55, 1.0, h));
}
vec3 noiseCoord(vec3 p){ return p * 0.055 + vec3(uTime * 0.03, 0.0, uTime * 0.05); }
float density(vec3 p){
  float shape = shapeAt(p);
  if (shape <= 0.0) return 0.0;
  float n = fbm(noiseCoord(p));
  return clamp((n - 0.48 + shape * 0.32) * 2.6, 0.0, 1.0) * shape;
}
float densityLight(vec3 p){
  float shape = shapeAt(p);
  if (shape <= 0.0) return 0.0;
  float n = fbmLight(noiseCoord(p));
  return clamp((n - 0.48 + shape * 0.32) * 2.6, 0.0, 1.0) * shape;
}

void main(){
  vec4 v = uProjInv * vec4(vNdc, 1.0, 1.0);
  vec3 rd = normalize((uCamWorld * vec4(normalize(v.xyz / v.w), 0.0)).xyz);
  vec3 ro = uCamPos;

  // intersect slab
  float t0 = (uBase - ro.y) / rd.y;
  float t1 = (uBase + uThickness - ro.y) / rd.y;
  float tn = max(min(t0, t1), 0.0);
  float tf = min(max(t0, t1), 140.0);
  if (abs(rd.y) < 1e-4) { tn = 0.0; tf = (ro.y > uBase && ro.y < uBase + uThickness) ? 140.0 : 0.0; }
  if (tf <= tn || uOpacity <= 0.001) { gl_FragColor = vec4(0.0); return; }

  float stepLen = (tf - tn) / float(${steps});
  float jitter = hash21(gl_FragCoord.xy + fract(uTime));
  float t = tn + stepLen * jitter;
  vec3 col = vec3(0.0); float alpha = 0.0;
  for (int i = 0; i < ${steps}; i++){
    vec3 p = ro + rd * t;
    float d = density(p);
    if (d > 0.01){
      float lightD = densityLight(p + vec3(0.0, 2.5, 0.0));
      float lit = exp(-lightD * 1.8);
      vec3 c = mix(uShade, uSun, lit);
      float a = d * 0.22 * (1.0 - alpha);
      col += c * a;
      alpha += a;
      if (alpha > 0.97) break;
    }
    t += stepLen;
  }
  gl_FragColor = vec4(col, alpha * uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
