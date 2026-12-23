import { describe, expect, it } from "vitest";
import {
  foldScore, lissajous, observatorySamples, pendulumLengths, periodOf, reduce, sameRatio, SIGNAL, swing, TAU,
} from "@/lib/science/oscillation";
import { nextFigure, nightFigures, pulseGroups, pulseMessage, signalStarts, starRise } from "@/content/cases/whispering-signal";

describe("pendulum wave", () => {
  it("gives a one-metre pendulum a period of about two seconds", () => expect(periodOf(1)).toBeCloseTo(2.006, 2));
  it("tuned pendulums realign exactly after one cycle", () => {
    for (const L of pendulumLengths(16, "tuned", 60, 40)) expect(swing(60, L, 1)).toBeCloseTo(1, 6);
  });
  it("evenly spaced pendulums do not", () => {
    const worst = Math.min(...pendulumLengths(16, "even", 60, 40).map((L) => swing(60, L, 1)));
    expect(worst).toBeLessThan(0.9);
  });
  it("longer pendulums come first", () => {
    const l = pendulumLengths(12, "tuned");
    expect([...l].sort((a, b) => b - a)).toEqual(l);
  });
});

describe("lissajous", () => {
  it("closes after one full turn for whole-number frequencies", () => {
    const f = { a: 3, b: 5, phase: 0.7 };
    expect(lissajous(f, TAU).x).toBeCloseTo(lissajous(f, 0).x, 9);
    expect(lissajous(f, TAU).y).toBeCloseTo(lissajous(f, 0).y, 9);
  });
  it("reduces and compares ratios", () => {
    expect(reduce(10, 16)).toEqual([5, 8]);
    expect(sameRatio([10, 16], [5, 8])).toBe(true);
    expect(sameRatio([8, 5], [5, 8])).toBe(false);
  });
});

describe("the observatory signal", () => {
  const samples = observatorySamples();
  it("only lines up at the true period within the dial’s range", () => {
    let best = { p: 0, s: 0 };
    for (let p = 4; p <= 9.001; p += 0.05) {
      const s = foldScore(samples, SIGNAL.dt, p);
      if (s > best.s) best = { p, s };
    }
    expect(best.p).toBeCloseTo(SIGNAL.period, 1);
    expect(best.s).toBeGreaterThan(0.45);
    expect(foldScore(samples, SIGNAL.dt, 5.1)).toBeLessThan(0.15);
  });
  it("continues the Fibonacci pattern into the prediction", () => {
    const all = [...nightFigures, nextFigure];
    for (let i = 1; i < all.length; i++) {
      expect(all[i][0]).toBe(all[i - 1][1]);
      expect(all[i][1]).toBe(all[i - 1][0] + all[i - 1][1]);
    }
  });
  it("spells the message in pulses", () => {
    expect(pulseGroups.map((w) => w.map((n) => String.fromCharCode(64 + n)).join("")).join(" ")).toBe(pulseMessage);
  });
  it("keeps clock time while the star drifts", () => {
    expect(new Set(signalStarts).size).toBe(1);
    expect(starRise[0] - starRise[8]).toBeGreaterThan(30);
  });
});
