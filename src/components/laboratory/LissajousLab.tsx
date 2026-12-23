"use client";

import { useState } from "react";
import { prefersReducedMotion } from "@/components/ui/travel";
import { nextFigure } from "@/content/cases/whispering-signal";
import { audio } from "@/lib/audio-engine";
import { reduce, sameRatio } from "@/lib/science/oscillation";
import { useProgress } from "@/store/progress";
import { LissajousFigure } from "./LissajousFigure";

const rad = (d: number) => (d * Math.PI) / 180;

export function LissajousLab() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [phase, setPhase] = useState(35);
  const [amplitude, setAmplitude] = useState(1);
  const [speed, setSpeed] = useState(1);
  const [running, setRunning] = useState(() => !prefersReducedMotion());
  const explore = useProgress((s) => s.exploreExperiment);
  const predicted = useProgress((s) => s.observatory.predicted);
  const [ra, rb] = reduce(a, b);
  const secret = sameRatio([a, b], nextFigure);
  const change = (f: () => void) => { explore("lissajous"); f(); };
  const dials = [
    { label: "Side to side", value: a, set: setA }, { label: "Up and down", value: b, set: setB },
  ];

  return (
    <div>
      <div className="grid items-start gap-7 md:grid-cols-[1.15fr_1fr]">
        <LissajousFigure a={a} b={b} phase={rad(phase)} amplitude={amplitude} speed={speed} running={running} className="mx-auto block aspect-square w-full max-w-[520px]" label={`A curve drawn by two vibrations in the ratio ${ra} to ${rb}, ${phase} degrees apart`} />
        <div className="grid content-start gap-4">
          <p className="text-lg leading-snug">Two vibrations share one pen. One pushes it sideways, the other up and down.</p>
          {dials.map((d) => <label key={d.label} className="font-bold">{d.label}, {d.value}<input type="range" min={1} max={13} value={d.value} onChange={(e) => change(() => { audio.effect("ratchet"); d.set(Number(e.target.value)); })} /></label>)}
          <label className="font-bold">Out of step by {phase}°<input type="range" min={0} max={360} step={5} value={phase} onChange={(e) => change(() => setPhase(Number(e.target.value)))} /></label>
          <div className="grid grid-cols-2 gap-4">
            <label className="font-bold">Size<input type="range" min={0.3} max={1.3} step={0.05} value={amplitude} onChange={(e) => change(() => setAmplitude(Number(e.target.value)))} /></label>
            <label className="font-bold">Speed<input type="range" min={0.2} max={3} step={0.1} value={speed} onChange={(e) => change(() => setSpeed(Number(e.target.value)))} /></label>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn" onClick={() => change(() => { audio.effect("switch"); setRunning(!running); })}>{running ? "Hold the pen" : "Run the pen"}</button>
            <button type="button" className="btn btn-plain" onClick={() => change(() => audio.interval(ra, rb))}>Hear {ra} against {rb}</button>
          </div>
          <div className="min-h-32 border-t-2 border-ink pt-3" aria-live="polite">
            <p className="font-title text-2xl">{ra} to {rb}</p>
            <p className="mt-1 leading-snug">{ra === rb ? "The same rate both ways: a line, a circle or something between." : `It leans on the top edge ${rb === 1 ? "once" : `${rb} times`}, and on the side ${ra === 1 ? "once" : `${ra} times`}.`}</p>
            {secret && <p className="mt-2 font-hand text-2xl leading-tight text-brick">{predicted ? "You know this one. It is the one that had not been sent yet." : "Somebody has scratched a star on the glass at this setting, and the words “ask the mountain.”"}</p>}
          </div>
        </div>
      </div>
      <details className="mt-6 border-t-2 border-ink pt-4 text-lg">
        <summary className="cursor-pointer font-bold">What the pen is doing</summary>
        <p className="mt-2 max-w-[68ch] leading-snug">x = sin({ra}t + {phase}°) and y = sin({rb}t). While the two rates make a ratio of whole numbers, the curve closes and repeats. Count the bumps along two edges and you can read the ratio straight off the glass. At a few settings of the phase the curve folds back along itself and hides half of them.</p>
      </details>
    </div>
  );
}
