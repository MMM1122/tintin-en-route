"use client";

import { useRef, useState } from "react";
import { C } from "@/components/illustrations/kit";
import { prefersReducedMotion } from "@/components/ui/travel";
import { audio } from "@/lib/audio-engine";
import { pendulumLengths, periodOf, swing, type LengthLaw } from "@/lib/science/oscillation";
import { useProgress } from "@/store/progress";
import { useCanvas } from "./useCanvas";

const CYCLE = 60;
const laws: { id: LengthLaw; name: string; note: string }[] = [
  { id: "tuned", name: "Tuned", note: "Each one fits exactly one more swing into a minute than its neighbour." },
  { id: "even", name: "Even steps", note: "The lengths shorten by equal amounts. Lovely, and it never quite comes home." },
  { id: "equal", name: "All the same", note: "Nothing happens, in unison." },
];

/** What the row is doing, when it is doing something with a name. */
function moment(law: LengthLaw, t: number): string {
  if (law === "equal") return "All together. Still all together.";
  if (law === "even") return t < 2 ? "Released together." : "Drifting. Watch for order. It keeps almost arriving.";
  const f = (t % CYCLE) / CYCLE;
  const near = (x: number, w = 0.012) => Math.abs(f - x) < w;
  if (f < 0.012 || f > 0.988) return "All together.";
  if (near(1 / 2)) return "Two lines, taking turns.";
  if (near(1 / 3) || near(2 / 3)) return "Three strands.";
  if (near(1 / 4) || near(3 / 4)) return "Four strands.";
  if (f < 0.2) return "A snake, tightening.";
  if (f > 0.8) return "The same snake, going home.";
  return "Apparent nonsense. Wait.";
}

export function PendulumWave() {
  const [count, setCount] = useState(15);
  const [law, setLaw] = useState<LengthLaw>("tuned");
  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(() => !prefersReducedMotion());
  const [shown, setShown] = useState(0);
  const time = useRef(0);
  const explore = useProgress((s) => s.exploreExperiment);
  const touch = () => explore("pendulum");
  const lengths = pendulumLengths(count, law, CYCLE);

  const canvas = useCanvas((ctx, w, h, dt) => {
    time.current += dt * speed;
    const t = time.current;
    if (dt && Math.floor(t * 4) !== Math.floor((t - dt * speed) * 4)) setShown(t);
    const front = h * 0.7;
    const top = 30;
    const longest = Math.max(...lengths);
    const scale = (front - 92) / longest;
    const half = Math.min(w * 0.26, 170);
    // The beam runs away from us, up and to the right.
    const at = (i: number) => {
      const f = count === 1 ? 0 : i / (count - 1);
      return { x: w * 0.36 + f * w * 0.3, y: top + 34 - f * 26, s: 1 - f * 0.28 };
    };
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const a = at(0);
    const z = at(count - 1);
    // frame
    ctx.strokeStyle = C.ink;
    ctx.fillStyle = C.oak;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(a.x - 34, a.y + 4); ctx.lineTo(z.x + 30, z.y - 4); ctx.lineTo(z.x + 30, z.y - 18); ctx.lineTo(a.x - 34, a.y - 14);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // far to near, so the near ones overlap
    for (let i = count - 1; i >= 0; i--) {
      const p = at(i);
      const L = lengths[i] * scale * p.s;
      const amp = half / (lengths[i] * scale);
      const angle = swing(t, lengths[i], Math.min(0.62, amp));
      const x = p.x + Math.sin(angle) * L;
      const y = p.y + Math.cos(angle) * L;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(x, y); ctx.stroke();
      const r = (count > 16 ? 9 : 11.5) * p.s;
      ctx.fillStyle = i % 5 === 0 ? C.mustard : C.brick;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // seen from above
    const y0 = front + (h - front) * 0.56;
    const depth = (h - front) * 0.34;
    const left = w * 0.08;
    const wide = w * 0.84;
    ctx.fillStyle = C.sand;
    ctx.fillRect(left - 16, front + 14, wide + 32, h - front - 22);
    ctx.lineWidth = 2.4;
    ctx.strokeRect(left - 16, front + 14, wide + 32, h - front - 22);
    ctx.lineWidth = 1.2;
    ctx.setLineDash([5, 7]);
    ctx.beginPath(); ctx.moveTo(left - 8, y0); ctx.lineTo(left + wide + 8, y0); ctx.stroke();
    ctx.setLineDash([]);
    const pts = lengths.map((L, i) => ({ x: left + (count === 1 ? 0.5 : i / (count - 1)) * wide, y: y0 + swing(t, L, 1) * depth }));
    ctx.lineWidth = 1.6;
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke();
    pts.forEach((p, i) => {
      ctx.fillStyle = i % 5 === 0 ? C.mustard : C.brick;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(p.x, p.y, count > 16 ? 5.5 : 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = C.ink;
    ctx.font = "17px " + getComputedStyle(document.documentElement).getPropertyValue("--font-hand");
    ctx.fillText("seen from above", left - 14, front + 7);
  }, running);

  const jump = (t: number) => { time.current = t; setShown(t); };
  const change = (f: () => void) => { touch(); f(); };
  const now = shown % CYCLE;

  return (
    <div>
      <div className="grid gap-7 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <canvas ref={canvas} className="block h-[min(58vh,470px)] w-full border-[2.5px] border-ink bg-[#fffdf5]" role="img" aria-label={`${count} pendulums hung in a row. ${moment(law, now)}`} />
          <p className="mt-3 min-h-9 font-title text-2xl">{moment(law, now)}</p>
          <label className="mt-1 block font-bold">Time, {Math.floor(now)} of {CYCLE} seconds<input type="range" min={0} max={CYCLE} step={0.1} value={now} onChange={(e) => change(() => jump(Number(e.target.value)))} /></label>
        </div>
        <div className="grid content-start gap-4">
          <p className="text-lg leading-snug">Pull the whole row aside and let go. Each pendulum does the dullest thing in physics. Together they do not.</p>
          <label className="font-bold">Pendulums, {count}<input type="range" min={5} max={24} value={count} onChange={(e) => change(() => { audio.effect("ratchet"); setCount(Number(e.target.value)); })} /></label>
          <fieldset><legend className="mb-1.5 font-bold">Lengths</legend>
            <div className="flex flex-wrap gap-2">{laws.map((l) => <button key={l.id} type="button" className="btn btn-plain btn-small" aria-pressed={law === l.id} onClick={() => change(() => { audio.effect("click"); setLaw(l.id); jump(0); })}>{l.name}</button>)}</div>
            <p className="mt-2 min-h-13 leading-snug">{laws.find((l) => l.id === law)!.note}</p>
          </fieldset>
          <label className="font-bold">Speed, {speed.toFixed(1)}×<input type="range" min={0.2} max={4} step={0.1} value={speed} onChange={(e) => change(() => setSpeed(Number(e.target.value)))} /></label>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn" onClick={() => change(() => { audio.effect("switch"); setRunning(!running); })}>{running ? "Pause" : "Let go"}</button>
            <button type="button" className="btn btn-plain" onClick={() => change(() => { audio.effect("paper"); jump(0); })}>From the start</button>
          </div>
        </div>
      </div>
      <details className="mt-6 border-t-2 border-ink pt-4 text-lg">
        <summary className="cursor-pointer font-bold">Why it comes home</summary>
        <p className="mt-2 max-w-[68ch] leading-snug">A short pendulum swings faster than a long one. For small swings the time taken is T = 2π√(L/g), so length is all that matters. The longest here takes {periodOf(lengths[0]).toFixed(2)} seconds, the shortest {periodOf(lengths[lengths.length - 1]).toFixed(2)}.{law === "tuned" && ` In a minute the first makes 40 whole swings, the next 41, and so on up to ${39 + count}. Whole numbers all finish together, so after sixty seconds the row is back where it started.`}</p>
      </details>
    </div>
  );
}
