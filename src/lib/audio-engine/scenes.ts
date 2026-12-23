import { bass, gull, marimba, pad, piano, pick, puff, rand, reed, vibes, whistle, type Rig } from "./instruments";

/**
 * Each scene is a small generative composition. `schedule(from, to)` is asked for everything that
 * should sound in that window, a little ahead of time. All material is original and never loops exactly.
 */
export interface Scene {
  schedule: (from: number, to: number) => void;
  stop: () => void;
}
export type SceneId = "newsroom" | "harbour" | "railway" | "observatory" | "cipher" | "laboratory" | "unmapped";
type Builder = (rig: Rig, music: AudioNode, ambience: AudioNode, start: number) => Scene;

/** Calls `step` at each due time; `step` returns the wait until the next one. */
function every(start: number, step: (t: number) => number) {
  let next = start;
  return (to: number) => {
    while (next < to) next += Math.max(0.02, step(next));
  };
}

/** A continuous bed of filtered noise that slowly breathes. */
function bed(rig: Rig, out: AudioNode, { freq, q = 0.6, gain, rate, depth, type = "lowpass" as BiquadFilterType }: {
  freq: number; q?: number; gain: number; rate: number; depth: number; type?: BiquadFilterType;
}) {
  const { ctx, noise } = rig;
  const src = ctx.createBufferSource();
  src.buffer = noise;
  src.loop = true;
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = ctx.createGain();
  g.gain.value = gain;
  const lfo = ctx.createOscillator();
  const d = ctx.createGain();
  lfo.frequency.value = rate;
  d.gain.value = gain * depth;
  lfo.connect(d);
  d.connect(g.gain);
  src.connect(f);
  f.connect(g);
  g.connect(out);
  src.start();
  lfo.start();
  return () => {
    src.stop();
    lfo.stop();
    g.disconnect();
  };
}

/* ---------- newsroom: after-hours trio ---------- */

type Chord = { root: number; tones: number[]; voicing: number[] };
const F6: Chord = { root: 41, tones: [0, 4, 7, 9], voicing: [57, 60, 62] };
const Fmaj: Chord = { root: 41, tones: [0, 4, 7, 11], voicing: [57, 60, 64] };
const D7: Chord = { root: 38, tones: [0, 4, 7, 10], voicing: [54, 60, 63] };
const Gm: Chord = { root: 43, tones: [0, 3, 7, 10], voicing: [58, 62, 65] };
const C7: Chord = { root: 36, tones: [0, 4, 7, 10], voicing: [58, 62, 64] };
const Am: Chord = { root: 45, tones: [0, 3, 7, 10], voicing: [55, 60, 64] };
const Bb: Chord = { root: 46, tones: [0, 4, 7, 11], voicing: [57, 62, 65] };
const Bdim: Chord = { root: 47, tones: [0, 3, 6, 9], voicing: [56, 62, 65] };
const A_PART = [Fmaj, D7, Gm, C7, Am, D7, Gm, F6];
const B_PART = [Bb, Bdim, Am, D7, Gm, Gm, C7, C7];
const FORM = [...A_PART, ...A_PART, ...B_PART, ...A_PART];
const MELODY_SCALE = [65, 67, 69, 70, 72, 74, 76, 77, 79];
const COMP_RHYTHMS = [[0.66, 2.66], [1.66], [0, 1.66], [2.66, 3.66], [1, 2.66], []];

const newsroom: Builder = (rig, music, ambience, start) => {
  const beat = 60 / 96;
  const swing = (b: number) => (b % 1 > 0.4 ? Math.floor(b) + 0.64 : b);
  let bar = 0;
  let motif: { at: number; step: number }[] = [];
  let register = 3;
  const newMotif = () => {
    let step = 0;
    let at = pick([0, 0.5, 1]);
    motif = [];
    while (at < 3.5) {
      motif.push({ at, step });
      step += pick([-2, -1, -1, 1, 1, 2]);
      at += pick([0.5, 0.5, 1, 1.5]);
    }
  };
  newMotif();
  const music$ = every(start + 0.4, (t) => {
    const chord = FORM[bar % FORM.length];
    const next = FORM[(bar + 1) % FORM.length];
    const late = () => rand(-0.008, 0.016);
    // walking bass, leaning into the next root on beat four
    const walk = [chord.root, chord.root + pick(chord.tones.slice(1)), chord.root + chord.tones[2], next.root + pick([-1, 1, 2])];
    walk.forEach((n, i) => bass(rig, music, t + i * beat + late(), n < 34 ? n + 12 : n, rand(0.5, 0.66), beat * rand(0.85, 1.05)));
    pick(COMP_RHYTHMS).forEach((b) => chord.voicing.forEach((n) => piano(rig, music, t + swing(b) * beat + rand(0, 0.014), n, rand(0.16, 0.26), rand(0.5, 1.1))));
    // the tune: state it, answer it, vary it, breathe
    const phrase = bar % 4;
    if (bar % 8 === 0) { newMotif(); register = 2 + Math.floor(Math.random() * 4); }
    if (phrase !== 3 && !(bar >= 8 && bar % 16 > 13)) {
      const shift = phrase === 1 ? -1 : phrase === 2 ? 1 : 0;
      motif.forEach(({ at, step }, i) => {
        if (phrase === 2 && i > 3) return;
        const n = MELODY_SCALE[Math.max(0, Math.min(MELODY_SCALE.length - 1, register + step + shift))];
        piano(rig, music, t + swing(at) * beat + late(), n, rand(0.34, 0.5), rand(0.7, 1.5));
      });
    }
    // brushes
    for (let i = 0; i < 4; i++) {
      puff(rig, music, t + i * beat + late(), { freq: 3800, q: 0.5, gain: rand(0.012, 0.02), attack: beat * 0.35, decay: beat * 0.4 });
      if (i % 2 === 1) puff(rig, music, t + i * beat + late(), { freq: 5200, q: 0.7, gain: rand(0.03, 0.045), decay: 0.09 });
      if (Math.random() < 0.6) puff(rig, music, t + (i + 0.64) * beat + late(), { freq: 6400, q: 0.8, gain: 0.016, decay: 0.05 });
    }
    bar++;
    return beat * 4;
  });
  const stopStreet = bed(rig, ambience, { freq: 320, gain: 0.018, rate: 0.07, depth: 0.5 });
  const clock = every(start, (t) => {
    puff(rig, ambience, t, { freq: 2600, q: 6, gain: 0.035, decay: 0.025 });
    puff(rig, ambience, t + 0.5, { freq: 2100, q: 6, gain: 0.026, decay: 0.025 });
    return 1;
  });
  return { schedule: (_f, to) => { music$(to); clock(to); }, stop: stopStreet };
};

/* ---------- harbour: a slow waltz for an accordion that needs mending ---------- */

const harbour: Builder = (rig, music, ambience, start) => {
  const beat = 60 / 82;
  const chords = [[50, 62, 66, 69], [47, 62, 66, 71], [43, 59, 62, 67], [45, 61, 64, 67], [50, 62, 66, 69], [42, 57, 61, 66], [43, 59, 62, 67], [45, 61, 64, 69]];
  const scale = [69, 71, 73, 74, 76, 78, 81];
  let bar = 0;
  let at = 3;
  const waltz = every(start + 1, (t) => {
    const [root, ...upper] = chords[bar % chords.length];
    bass(rig, music, t, root, 0.4, beat);
    [1, 2].forEach((b) => upper.forEach((n) => reed(rig, music, t + b * beat + rand(0, 0.02), n, 0.09, beat * 0.55, 1300)));
    if (bar % 8 !== 7) {
      const notes = pick([[0], [0, 2], [0, 1, 2], [1]]);
      notes.forEach((b, i) => {
        at = Math.max(0, Math.min(scale.length - 1, at + pick([-1, -1, 1, 1, 2, -2])));
        const hold = ((notes[i + 1] ?? 3) - b) * beat * 0.95;
        reed(rig, music, t + b * beat + rand(0, 0.03), scale[at], 0.22, hold, 1700);
      });
    }
    bar++;
    return beat * 3;
  });
  const stopSea = bed(rig, ambience, { freq: 520, gain: 0.085, rate: 0.11, depth: 0.75 });
  const gulls = every(start + 3, (t) => { gull(rig, ambience, t, rand(0.4, 1)); return rand(6, 17); });
  const buoy = every(start + 5, (t) => { vibes(rig, ambience, t, 57, 0.12, 3); vibes(rig, ambience, t + 1.1, 55, 0.08, 3); return rand(11, 19); });
  return { schedule: (_f, to) => { waltz(to); gulls(to); buoy(to); }, stop: stopSea };
};

/* ---------- railway: standing still, trying to look calm ---------- */

const railway: Builder = (rig, music, ambience, start) => {
  const cycle = 1.7;
  const line = [38, 41, 40, 46, 45, 41, 43, 40];
  let n = 0;
  const clack = every(start, (t) => {
    [0, 0.17, 0.85, 1.02].forEach((d, i) => {
      puff(rig, ambience, t + d + rand(0, 0.01), { freq: i % 2 ? 190 : 260, q: 1.4, gain: rand(0.16, 0.24), decay: 0.09 });
      puff(rig, ambience, t + d, { freq: 2400, q: 1.5, gain: 0.018, decay: 0.03 });
    });
    return cycle;
  });
  const suspense = every(start + 1.2, (t) => {
    const root = line[n % line.length];
    if (n % 2 === 0) reed(rig, music, t, root + 12, rand(0.26, 0.36), cycle * 1.8, 620);
    bass(rig, music, t, root, 0.36, 0.7);
    const pluck = [root + 24, root + 27, root + 31, root + 30];
    [0.5, 0.75, 1.25].forEach((f) => { if (Math.random() < 0.42) marimba(rig, music, t + f * cycle * 0.5 + rand(0, 0.02), pick(pluck), rand(0.1, 0.2)); });
    n++;
    return cycle;
  });
  const stopWind = bed(rig, ambience, { freq: 640, q: 2.2, gain: 0.05, rate: 0.13, depth: 0.7, type: "bandpass" });
  const far = every(start + 9, (t) => { whistle(rig, ambience, t, rand(0.25, 0.45), rand(1.3, 2.2)); return rand(34, 62); });
  return { schedule: (_f, to) => { clack(to); suspense(to); far(to); }, stop: stopWind };
};

/* ---------- observatory: a patient sky ---------- */

const observatory: Builder = (rig, music, ambience, start) => {
  const fields = [[45, 52, 59, 64], [43, 50, 57, 66], [41, 48, 59, 64], [40, 47, 54, 63]];
  const glass = [76, 78, 81, 83, 88, 90, 95];
  let n = 0;
  const sky = every(start, (t) => {
    fields[n % fields.length].forEach((m, i) => pad(rig, music, t + i * 0.7, m, 0.5 - i * 0.06, 13));
    n++;
    return 9.5;
  });
  const stars = every(start + 4, (t) => {
    const first = pick(glass);
    vibes(rig, music, t, first, rand(0.1, 0.22), 3.5);
    if (Math.random() < 0.5) vibes(rig, music, t + rand(0.3, 0.7), first - pick([5, 7, 12]), rand(0.07, 0.14), 3.5);
    return rand(2.2, 6.5);
  });
  const stopWind = bed(rig, ambience, { freq: 420, q: 3, gain: 0.05, rate: 0.06, depth: 0.8, type: "bandpass" });
  const crackle = every(start + 2, (t) => {
    puff(rig, ambience, t, { freq: rand(1800, 5200), q: 7, gain: rand(0.01, 0.045), decay: rand(0.02, 0.16), sweep: rand(900, 6000) });
    return Math.random() < 0.6 ? rand(0.04, 0.3) : rand(1.5, 5);
  });
  return { schedule: (_f, to) => { sky(to); stars(to); crackle(to); }, stop: stopWind };
};

/* ---------- cipher room: valves, whispers, a clock you cannot find ---------- */

const cipher: Builder = (rig, music, ambience, start) => {
  const stopHum = (() => {
    const { ctx } = rig;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = 98;
    g.gain.value = 0.02;
    o.connect(g);
    g.connect(ambience);
    o.start();
    return () => { o.stop(); g.disconnect(); };
  })();
  const stopAir = bed(rig, ambience, { freq: 2600, q: 1.6, gain: 0.008, rate: 0.09, depth: 0.9, type: "bandpass" });
  const relays = every(start + 1, (t) => {
    puff(rig, ambience, t, { freq: rand(1600, 3400), q: 5, gain: rand(0.02, 0.05), decay: 0.02 });
    return Math.random() < 0.4 ? 0.11 : rand(1.2, 4.5);
  });
  const tuning = every(start + 6, (t) => {
    puff(rig, ambience, t, { freq: rand(500, 900), q: 14, gain: 0.05, attack: 0.5, decay: 1.1, sweep: rand(1500, 3200) });
    return rand(9, 20);
  });
  const scale = [57, 60, 62, 64, 67, 69, 72];
  let i = 3;
  const thought = every(start + 2, (t) => {
    i = Math.max(0, Math.min(scale.length - 1, i + pick([-2, -1, 1, 2])));
    vibes(rig, music, t, scale[i], rand(0.16, 0.28), 2.6);
    if (Math.random() < 0.3) bass(rig, music, t, scale[i % 3] - 24, 0.3, 1.2);
    return pick([0.62, 1.24, 1.24, 1.86, 3.72]);
  });
  return { schedule: (_f, to) => { relays(to); tuning(to); thought(to); }, stop: () => { stopHum(); stopAir(); } };
};

/* ---------- laboratory: five beats in the bar, and one of them is a hiccup ---------- */

const laboratory: Builder = (rig, music, ambience, start) => {
  const step = 0.235;
  const cells = [[60, 64, 67, 71, 67], [57, 64, 67, 72, 64], [62, 65, 69, 72, 69], [59, 65, 67, 71, 65]];
  let bar = 0;
  const gears = every(start + 0.5, (t) => {
    const cell = cells[Math.floor(bar / 2) % cells.length];
    cell.forEach((n, i) => {
      if (Math.random() < 0.86) marimba(rig, music, t + i * step * 2 + rand(0, 0.012), n, rand(0.2, 0.34) * (i ? 0.8 : 1.1));
      if (Math.random() < 0.22) marimba(rig, music, t + (i * 2 + 1) * step, n + 12, rand(0.1, 0.18));
    });
    bass(rig, music, t, cell[0] - 24, 0.4, 0.9);
    bass(rig, music, t + step * 6, cell[2] - 24, 0.3, 0.7);
    bar++;
    return bar % 8 === 0 ? step * 16 : step * 10;
  });
  const bubbles = every(start + 1, (t) => {
    const { ctx } = rig;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const f = rand(320, 760);
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 1.9, t + 0.09);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.022, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    o.connect(g);
    g.connect(ambience);
    o.start(t);
    o.stop(t + 0.12);
    return Math.random() < 0.7 ? rand(0.08, 0.3) : rand(1, 3);
  });
  const stopHiss = bed(rig, ambience, { freq: 3000, gain: 0.006, rate: 0.2, depth: 0.6, type: "highpass" });
  return { schedule: (_f, to) => { gears(to); bubbles(to); }, stop: stopHiss };
};

const unmapped: Builder = (rig, music, ambience, start) => {
  const scale = [53, 57, 60, 64, 65, 67, 72, 76];
  let i = 2;
  const steps = every(start + 0.6, (t) => {
    i = Math.max(0, Math.min(scale.length - 1, i + pick([-2, -1, 1, 1, 2])));
    piano(rig, music, t, scale[i], rand(0.3, 0.44), 3);
    if (Math.random() < 0.35) piano(rig, music, t + 0.02, scale[Math.max(0, i - 3)] - 12, 0.26, 3.4);
    return pick([0.7, 1.4, 1.4, 2.8]);
  });
  const stopAir = bed(rig, ambience, { freq: 380, gain: 0.05, rate: 0.08, depth: 0.7 });
  return { schedule: (_f, to) => steps(to), stop: stopAir };
};

export const scenes: Record<SceneId, Builder> = { newsroom, harbour, railway, observatory, cipher, laboratory, unmapped };
