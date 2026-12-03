"use client";
/**
 * Synthesized sound (no audio files): filtered-noise wind whose tone and level follow altitude,
 * plus soft UI clicks. Off by default; starts only after a user gesture.
 */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let windFilter: BiquadFilterNode | null = null;
let windGain: GainNode | null = null;
let src: AudioBufferSourceNode | null = null;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const len = ctx.sampleRate * 4;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02; // brown-ish noise
    d[i] = last * 3.5;
  }
  src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  windFilter = ctx.createBiquadFilter();
  windFilter.type = "bandpass";
  windFilter.frequency.value = 400;
  windFilter.Q.value = 0.8;
  windGain = ctx.createGain();
  windGain.gain.value = 0.5;
  src.connect(windFilter).connect(windGain).connect(master);
  src.start();
  return ctx;
}

export function setSound(on: boolean) {
  if (!on && !ctx) return; // never create an AudioContext just to keep it silent
  const c = ensure();
  if (c.state === "suspended") void c.resume();
  master!.gain.cancelScheduledValues(c.currentTime);
  master!.gain.linearRampToValueAtTime(on ? 0.35 : 0, c.currentTime + 0.6);
}

/** altitude in metres → wind gets thinner and higher, then silent in orbit */
export function setWindAltitude(alt: number) {
  if (!ctx || !windFilter || !windGain) return;
  const t = Math.min(1, alt / 100000);
  windFilter.frequency.setTargetAtTime(300 + t * 1400, ctx.currentTime, 0.3);
  windGain.gain.setTargetAtTime(t > 0.95 ? 0.02 : 0.55 * (1 - t * 0.8), ctx.currentTime, 0.4);
}

export function click() {
  if (!ctx || !master || master.gain.value < 0.01) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(1400, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.06);
  g.gain.setValueAtTime(0.12, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + 0.1);
}
