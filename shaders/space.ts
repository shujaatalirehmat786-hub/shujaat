/** Globe dots, arcs, stars and the Earth limb. */
export const dotsVertex = /* glsl */ `
uniform float uSize;
uniform float uPixelRatio;
attribute float aLand;
varying float vFacing;
varying float vLand;
void main(){
  vLand = aLand;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 nView = normalize(normalMatrix * normalize(position));
  vFacing = clamp(dot(nView, vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
  gl_PointSize = uSize * mix(0.6, 1.0, aLand) * uPixelRatio * (12.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;
export const dotsFragment = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
varying float vFacing;
varying float vLand;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.1, d) * mix(0.1, 1.0, vFacing) * mix(0.22, 1.0, vLand) * uOpacity;
  gl_FragColor = vec4(uColor, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
export const arcVertex = /* glsl */ `
varying float vT;
void main(){ vT = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
export const arcFragment = /* glsl */ `
uniform float uTime;
uniform float uOffset;
uniform vec3 uColor;
uniform float uOpacity;
varying float vT;
void main(){
  float head = fract(uTime * 0.25 + uOffset);
  float trail = smoothstep(head - 0.35, head, vT) * step(vT, head);
  float base = 0.18;
  float a = (base + trail * 1.2) * uOpacity;
  gl_FragColor = vec4(uColor * (1.0 + trail), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
export const starsVertex = /* glsl */ `
attribute float aSize;
attribute float aPhase;
uniform float uTime;
uniform float uPixelRatio;
varying float vTw;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vTw = 0.55 + 0.45 * sin(uTime * (0.6 + aPhase) + aPhase * 30.0);
  gl_PointSize = aSize * uPixelRatio;
  gl_Position = projectionMatrix * mv;
}
`;
export const starsFragment = /* glsl */ `
uniform float uOpacity;
varying float vTw;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.0, d) * vTw * uOpacity;
  gl_FragColor = vec4(vec3(0.95, 0.94, 0.9), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
export const earthVertex = /* glsl */ `
varying vec3 vN;
varying vec3 vV;
varying vec3 vP;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  vP = position;
  gl_Position = projectionMatrix * mv;
}
`;
export const earthFragment = /* glsl */ `
uniform vec3 uGlow;
uniform vec3 uDeep;
uniform float uOpacity;
uniform float uTime;
varying vec3 vN;
varying vec3 vV;
varying vec3 vP;
void main(){
  float fres = 1.0 - clamp(dot(vN, vV), 0.0, 1.0);
  // faint city-light graticule
  vec3 s = normalize(vP);
  float lat = asin(s.y); float lon = atan(s.z, s.x);
  float g = smoothstep(0.985, 1.0, cos(lat * 60.0)) + smoothstep(0.985, 1.0, cos(lon * 60.0 + uTime * 0.01));
  float rim = pow(fres, 5.0);
  vec3 col = uDeep + uGlow * rim * 0.9 + uGlow * g * 0.035;
  gl_FragColor = vec4(col, uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
export const haloFragment = /* glsl */ `
uniform vec3 uGlow;
uniform float uOpacity;
varying vec3 vN;
varying vec3 vV;
void main(){
  float i = pow(clamp(0.72 - dot(vN, vV), 0.0, 1.0), 3.0);
  gl_FragColor = vec4(uGlow, clamp(i * 1.4, 0.0, 1.0) * uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
export const skyVertex = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }
`;
export const skyFragment = /* glsl */ `
uniform vec3 uTop;
uniform vec3 uBottom;
varying vec2 vUv;
void main(){
  gl_FragColor = vec4(mix(uBottom, uTop, vUv.y), 1.0);
  #include <colorspace_fragment>
}
`;
