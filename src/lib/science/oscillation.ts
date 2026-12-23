/** The mathematics behind the laboratory and the observatory. */

export const G = 9.81;
export const TAU = Math.PI * 2;

/* ---------- pendulum wave ---------- */

export type LengthLaw = "tuned" | "even" | "equal";

/** Small-angle period of a simple pendulum: T = 2π √(L / g). */
export const periodOf = (length: number) => TAU * Math.sqrt(length / G);
export const lengthFor = (period: number) => G * (period / TAU) ** 2;

/**
 * Lengths, in metres, for a row of pendulums.
 *
 * tuned: pendulum n completes (base + n) whole swings in `cycle` seconds, so the row drifts apart,
 *        passes through travelling and standing patterns, and lines up again exactly at t = cycle.
 * even:  lengths fall by equal steps between the same two extremes. Beautiful, but it never quite returns.
 * equal: every pendulum is the same. Nothing happens, together.
 */
export function pendulumLengths(count: number, law: LengthLaw, cycle = 60, base = 40): number[] {
  const longest = lengthFor(cycle / base);
  const shortest = lengthFor(cycle / (base + count - 1));
  return Array.from({ length: count }, (_, n) => {
    if (law === "equal") return longest;
    if (law === "even") return count === 1 ? longest : longest + ((shortest - longest) * n) / (count - 1);
    return lengthFor(cycle / (base + n));
  });
}

/** θ(t) = θ₀ cos(2πt / T) */
export const swing = (t: number, length: number, amplitude: number) => amplitude * Math.cos((TAU * t) / periodOf(length));

/* ---------- Lissajous figures ---------- */

export interface Lissajous {
  a: number;
  b: number;
  /** Phase difference in radians. */
  phase: number;
}

/** x = sin(a t + φ), y = sin(b t) */
export const lissajous = ({ a, b, phase }: Lissajous, t: number) => ({
  x: Math.sin(a * t + phase),
  y: Math.sin(b * t),
});

export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
export const reduce = (a: number, b: number): [number, number] => {
  const g = gcd(a, b) || 1;
  return [a / g, b / g];
};
export const sameRatio = (p: [number, number], q: [number, number]) => p[0] * q[1] === p[1] * q[0];

/* ---------- finding a hidden period by folding ---------- */

/**
 * Epoch folding. Cut the record into lengths of `period`, lay them over one another and ask how much
 * of the total variance is explained by position within the period. 1 means every pass agrees;
 * near 0 means the cuts fall in the wrong places.
 */
export function foldScore(samples: readonly number[], dt: number, period: number, bins = 32): number {
  const sum = new Array<number>(bins).fill(0);
  const count = new Array<number>(bins).fill(0);
  let mean = 0;
  samples.forEach((s, i) => {
    const phase = ((i * dt) / period) % 1;
    const k = Math.min(bins - 1, Math.floor(phase * bins));
    sum[k] += s;
    count[k]++;
    mean += s;
  });
  mean /= samples.length;
  const total = samples.reduce((v, s) => v + (s - mean) ** 2, 0);
  const between = sum.reduce((v, s, k) => (count[k] ? v + count[k] * (s / count[k] - mean) ** 2 : v), 0);
  return total ? between / total : 0;
}

export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The observatory's fictional recording: a repeating shape, buried in static. */
export const SIGNAL = { period: 6.4, dt: 0.08, seconds: 128 };

export function observatorySamples(): number[] {
  const rand = seeded(2913);
  const noise = () => (rand() + rand() + rand() + rand() - 2) * 0.95;
  return Array.from({ length: Math.round(SIGNAL.seconds / SIGNAL.dt) }, (_, i) => {
    const p = (TAU * i * SIGNAL.dt) / SIGNAL.period;
    const shape = 0.55 * Math.sin(p) + 0.45 * Math.sin(3 * p + 0.8) + 0.4 * Math.sin(5 * p + 2.1);
    return shape + noise();
  });
}

/** Stars rise about 3 min 56 s earlier each night; clocks do not. */
export const SIDEREAL_SHIFT_MINUTES = 3.93;
