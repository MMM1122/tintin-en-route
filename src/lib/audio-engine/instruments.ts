/** Small synthesised instruments. Everything here is generated; there are no samples. */

export const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);
export const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);
export const pick = <T,>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];

export interface Rig {
  ctx: AudioContext;
  noise: AudioBuffer;
}

export function makeNoise(ctx: BaseAudioContext, seconds = 3): AudioBuffer {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/** A small wooden room, as an impulse response. */
export function makeRoom(ctx: BaseAudioContext, seconds = 1.8, decay = 3.2): AudioBuffer {
  const n = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buffer.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < n; i++) {
      last = last * 0.55 + (Math.random() * 2 - 1) * 0.45;
      d[i] = last * (1 - i / n) ** decay;
    }
  }
  return buffer;
}

function envelope(ctx: AudioContext, out: AudioNode, t: number, attack: number, peak: number, decay: number) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  g.connect(out);
  return g;
}

function osc(ctx: AudioContext, type: OscillatorType, freq: number, t: number, stop: number, out: AudioNode, detune = 0) {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.detune.value = detune;
  o.connect(out);
  o.start(t);
  o.stop(stop);
  return o;
}

/** Felted upright piano: two soft partials and a short knock of the hammer. */
export function piano({ ctx }: Rig, out: AudioNode, t: number, midi: number, vel = 0.5, length = 1.4) {
  const f = hz(midi);
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(900 + vel * 2600, t);
  lp.frequency.exponentialRampToValueAtTime(420, t + length);
  lp.connect(out);
  const body = envelope(ctx, lp, t, 0.006, vel * 0.3, length);
  osc(ctx, "triangle", f, t, t + length + 0.05, body, rand(-4, 4));
  const shine = envelope(ctx, lp, t, 0.003, vel * 0.09, length * 0.35);
  osc(ctx, "sine", f * 2.003, t, t + length * 0.4, shine);
}

export function bass({ ctx }: Rig, out: AudioNode, t: number, midi: number, vel = 0.6, length = 0.55) {
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(620, t);
  lp.frequency.exponentialRampToValueAtTime(180, t + length);
  lp.connect(out);
  const g = envelope(ctx, lp, t, 0.012, vel * 0.55, length);
  const o = osc(ctx, "triangle", hz(midi) * 1.015, t, t + length + 0.05, g);
  o.frequency.exponentialRampToValueAtTime(hz(midi), t + 0.05);
  osc(ctx, "sine", hz(midi), t, t + length + 0.05, g);
}

export function puff(
  { ctx, noise }: Rig, out: AudioNode, t: number,
  { freq = 2000, q = 0.8, gain = 0.2, attack = 0.005, decay = 0.1, type = "bandpass" as BiquadFilterType, sweep = 0 } = {},
) {
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.Q.value = q;
  f.frequency.setValueAtTime(freq, t);
  if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + attack + decay);
  src.connect(f);
  f.connect(envelope(ctx, out, t, attack, gain, decay));
  src.start(t, Math.random() * 2);
  src.stop(t + attack + decay + 0.05);
}

/** Struck metal bars: vibraphone when gentle, desk bell when not. */
export function vibes({ ctx }: Rig, out: AudioNode, t: number, midi: number, vel = 0.4, length = 2.2) {
  const f = hz(midi);
  osc(ctx, "sine", f, t, t + length + 0.05, envelope(ctx, out, t, 0.004, vel * 0.3, length));
  osc(ctx, "sine", f * 3.98, t, t + 0.4, envelope(ctx, out, t, 0.002, vel * 0.07, 0.3));
}

export function marimba({ ctx }: Rig, out: AudioNode, t: number, midi: number, vel = 0.4) {
  const f = hz(midi);
  osc(ctx, "sine", f, t, t + 0.45, envelope(ctx, out, t, 0.003, vel * 0.42, 0.36));
  osc(ctx, "sine", f * 3.93, t, t + 0.12, envelope(ctx, out, t, 0.002, vel * 0.12, 0.08));
}

/** Low clarinet: odd harmonics, a breath of attack. */
export function reed({ ctx }: Rig, out: AudioNode, t: number, midi: number, vel = 0.3, length = 1.2, bright = 900) {
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = bright;
  lp.connect(out);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vel * 0.2, t + 0.09);
  g.gain.setValueAtTime(vel * 0.2, t + Math.max(0.1, length - 0.25));
  g.gain.linearRampToValueAtTime(0.0001, t + length);
  g.connect(lp);
  const o = osc(ctx, "square", hz(midi), t, t + length + 0.05, g);
  const vib = ctx.createOscillator();
  const depth = ctx.createGain();
  vib.frequency.value = 4.6;
  depth.gain.setValueAtTime(0, t);
  depth.gain.linearRampToValueAtTime(hz(midi) * 0.005, t + Math.min(0.6, length));
  vib.connect(depth);
  depth.connect(o.frequency);
  vib.start(t);
  vib.stop(t + length + 0.05);
}

export function pad({ ctx }: Rig, out: AudioNode, t: number, midi: number, vel = 0.2, length = 9) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vel * 0.16, t + length * 0.4);
  g.gain.linearRampToValueAtTime(0.0001, t + length);
  g.connect(out);
  osc(ctx, "sine", hz(midi), t, t + length + 0.05, g, -5);
  osc(ctx, "triangle", hz(midi), t, t + length + 0.05, g, 6);
}

export function whistle({ ctx }: Rig, out: AudioNode, t: number, vel = 0.2, length = 1.8) {
  [370, 466, 554].forEach((f, i) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vel * 0.09, t + 0.18);
    g.gain.setValueAtTime(vel * 0.09, t + length - 0.5);
    g.gain.linearRampToValueAtTime(0.0001, t + length);
    g.connect(out);
    const o = osc(ctx, "triangle", f * 0.94, t, t + length + 0.05, g, i * 3);
    o.frequency.linearRampToValueAtTime(f, t + 0.25);
    o.frequency.setValueAtTime(f, t + length - 0.4);
    o.frequency.linearRampToValueAtTime(f * 0.92, t + length);
  });
}

export function gull({ ctx }: Rig, out: AudioNode, t: number, vel = 0.1) {
  const calls = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < calls; i++) {
    const at = t + i * rand(0.28, 0.36);
    const g = envelope(ctx, out, at, 0.04, vel * 0.09, 0.2);
    const o = osc(ctx, "sawtooth", 1050, at, at + 0.3, g);
    o.frequency.linearRampToValueAtTime(1500, at + 0.07);
    o.frequency.exponentialRampToValueAtTime(820, at + 0.25);
  }
}
