"use client";

import { useEffect, useRef } from "react";
import { C } from "@/components/illustrations/kit";
import { lissajous, reduce, TAU } from "@/lib/science/oscillation";
import { useCanvas } from "./useCanvas";

/** One figure on the round glass. The pen runs over a faint copy of the whole curve. */
export function LissajousFigure({ a, b, phase, amplitude = 1, speed = 1, running, ghost, className, label }: {
  a: number; b: number; phase: number; amplitude?: number; speed?: number; running: boolean;
  /** A second figure to match, drawn in dashes. */
  ghost?: { a: number; b: number; phase: number }; className?: string; label: string;
}) {
  const t = useRef(0);
  const trail = useRef<number>(0);
  const [ra, rb] = reduce(a, b);
  useEffect(() => { t.current = 0; trail.current = 0; }, [a, b]);

  const canvas = useCanvas((ctx, w, h, dt) => {
    const R = Math.min(w, h) / 2 - 8;
    const k = R * 0.72 * amplitude;
    ctx.translate(w / 2, h / 2);
    ctx.fillStyle = C.midnight;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = "rgb(114 157 175 / .3)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = -4; i <= 4; i++) { const p = (i * R) / 4; ctx.moveTo(p, -R); ctx.lineTo(p, R); ctx.moveTo(-R, p); ctx.lineTo(R, p); }
    ctx.stroke();
    const steps = 160 * Math.max(ra, rb);
    const curve = (f: { a: number; b: number; phase: number }, from: number, to: number, size: number) => {
      const n = Math.max(2, Math.ceil(((to - from) / TAU) * steps));
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const p = lissajous(f, from + ((to - from) * i) / n);
        if (i) ctx.lineTo(p.x * size, -p.y * size); else ctx.moveTo(p.x * size, -p.y * size);
      }
      ctx.stroke();
    };
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    if (ghost) {
      const [ga, gb] = reduce(ghost.a, ghost.b);
      ctx.strokeStyle = C.sky; ctx.lineWidth = 5; ctx.setLineDash([2, 11]);
      curve({ a: ga, b: gb, phase: ghost.phase }, 0, TAU, R * 0.72);
      ctx.setLineDash([]);
    }
    const f = { a: ra, b: rb, phase };
    ctx.strokeStyle = running ? "rgb(217 171 69 / .38)" : C.mustard;
    ctx.lineWidth = running ? 2 : 3.4;
    curve(f, 0, TAU, k);
    if (running) {
      t.current += (dt * speed * 2.6) / Math.sqrt(Math.max(ra, rb));
      const end = t.current;
      ctx.strokeStyle = C.mustard; ctx.lineWidth = 4;
      curve(f, Math.max(0, end - 2.4), end, k);
      const p = lissajous(f, end);
      ctx.fillStyle = C.ivory;
      ctx.beginPath(); ctx.arc(p.x * k, -p.y * k, 7, 0, TAU); ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = C.ink; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke();
    ctx.strokeStyle = C.mustard; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke();
  }, running);

  return <canvas ref={canvas} className={className} role="img" aria-label={label} />;
}
