"use client";

import { useEffect, useState } from "react";
import { LissajousFigure } from "@/components/laboratory/LissajousFigure";
import { prefersReducedMotion } from "@/components/ui/travel";
import { nextFigure, nightFigures, pulseGroups, pulseMessage } from "@/content/cases/whispering-signal";
import { audio } from "@/lib/audio-engine";
import { ALPHABET, sameMessage, type MorseBeat } from "@/lib/cipher-engine";
import { reduce, sameRatio } from "@/lib/science/oscillation";
import { useProgress } from "@/store/progress";

const PHASE = 0.62;
const nights = ["The first night", "The second night", "The third night", "The fourth night"];

export function NightFigures() {
  const obs = useProgress((s) => s.observatory);
  return obs.message ? <Message done /> : obs.predicted ? <><Prediction /><div className="mt-8 border-t-[2.5px] border-ink pt-6"><Message /></div></> : obs.figures >= nightFigures.length ? <Prediction /> : <Match key={obs.figures} night={obs.figures} />;
}

const Kept = ({ upTo }: { upTo: number }) => (
  <ol className="flex flex-wrap gap-x-7 gap-y-2" aria-label="Figures matched so far">
    {nightFigures.slice(0, upTo).map(([a, b], i) => <li key={i} className="border-b-2 border-ink pb-0.5"><span className="text-base">{nights[i]}</span><br /><span className="font-title text-3xl">{a} to {b}</span></li>)}
  </ol>
);

function Match({ night }: { night: number }) {
  const update = useProgress((s) => s.updateObservatory);
  const explore = useProgress((s) => s.exploreExperiment);
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const [miss, setMiss] = useState(false);
  const [running] = useState(() => !prefersReducedMotion());
  const target = nightFigures[night];
  const set = (f: (n: number) => void) => (n: number) => { audio.effect("ratchet"); setMiss(false); f(n); };
  const compare = () => {
    explore("lissajous");
    if (!sameRatio([a, b], target)) { audio.effect("thud"); return setMiss(true); }
    audio.interval(a, b);
    update({ figures: night + 1 }, `figure-${night + 1}`);
  };
  return (
    <div>
      <p className="max-w-[68ch] text-lg leading-snug">The dish has two aerials. Feed one to the sideways plate and the other to the upright plate, and each night the whisper draws a figure. Trace over the dotted one until yours lies on top.</p>
      {night > 0 && <div className="mt-4"><Kept upTo={night} /></div>}
      <div className="mt-5 grid items-start gap-7 md:grid-cols-[1.1fr_1fr]">
        <LissajousFigure a={a} b={b} phase={PHASE} running={running} ghost={{ a: target[0], b: target[1], phase: PHASE }} className="mx-auto block aspect-square w-full max-w-[440px]" label={`${nights[night]}: a dotted figure that leans ${target[1]} times on the top edge and ${target[0]} ${target[0] === 1 ? "time" : "times"} on the side. Yours is set to ${a} and ${b}`} />
        <div className="grid content-start gap-4">
          <h3 className="text-3xl">{nights[night]}</h3>
          <label className="font-bold">Side to side, {a}<input type="range" min={1} max={9} value={a} onChange={(e) => set(setA)(Number(e.target.value))} /></label>
          <label className="font-bold">Up and down, {b}<input type="range" min={1} max={9} value={b} onChange={(e) => set(setB)(Number(e.target.value))} /></label>
          <button type="button" className="btn justify-self-start" onClick={compare}>Lay it on top</button>
          <p className="min-h-16 font-hand text-xl leading-snug" aria-live="polite">{miss ? "Not that one. Count where the dotted line touches the top edge, then where it touches the side." : ""}</p>
        </div>
      </div>
    </div>
  );
}

function Prediction() {
  const { predictions, predicted } = useProgress((s) => s.observatory);
  const update = useProgress((s) => s.updateObservatory);
  const [a, setA] = useState(predicted ? nextFigure[0] : 5);
  const [b, setB] = useState(predicted ? nextFigure[1] : 5);
  const [running] = useState(() => !prefersReducedMotion());
  const [ra, rb] = reduce(a, b);
  const last = predictions[predictions.length - 1];
  const wrong = predictions.filter((p) => p !== `${nextFigure[0]}:${nextFigure[1]}`).length;
  const guess = () => {
    const ok = sameRatio([a, b], nextFigure);
    const text = `${ra}:${rb}`;
    audio.interval(ra, rb);
    if (ok) setTimeout(() => audio.motif("clue"), 900);
    update({ predictions: last === text ? predictions : [...predictions, text], predicted: ok }, `predict-${text}`);
  };
  return (
    <div>
      <Kept upTo={4} />
      <div className="mt-5 grid items-start gap-7 md:grid-cols-[1.1fr_1fr]">
        <LissajousFigure a={a} b={b} phase={PHASE} running={running} className="mx-auto block aspect-square w-full max-w-[440px]" label={`Your prediction: ${ra} to ${rb}`} />
        <div className="grid content-start gap-4">
          <h3 className="text-3xl">{predicted ? "The fifth night" : "What will it draw tomorrow?"}</h3>
          {predicted ? <p className="font-hand text-2xl leading-snug" aria-live="polite">Nine o’clock. The pen moves by itself. Eight to thirteen, exactly as you said. Professor Finch puts her hat on, takes it off, and puts it on again.</p> : (
            <>
              <p className="text-lg leading-snug">Anybody can explain a figure after it has arrived. Say it before.</p>
              <label className="font-bold">Side to side, {a}<input type="range" min={1} max={21} value={a} onChange={(e) => { audio.effect("ratchet"); setA(Number(e.target.value)); }} /></label>
              <label className="font-bold">Up and down, {b}<input type="range" min={1} max={21} value={b} onChange={(e) => { audio.effect("ratchet"); setB(Number(e.target.value)); }} /></label>
              <button type="button" className="btn justify-self-start" onClick={guess}>Write it in the log and wait</button>
              <p className="min-h-16 font-hand text-xl leading-snug" aria-live="polite">{last ? `You said ${last.replace(":", " to ")}. A handsome figure. It is not what came.${wrong > 1 ? " Look at how each night borrows a number from the night before." : ""}` : ""}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** Strokes in fives, the way anyone counts in the dark. */
function Tally({ n }: { n: number }) {
  const groups = Array.from({ length: Math.ceil(n / 5) }, (_, i) => Math.min(5, n - i * 5));
  return (
    <svg viewBox={`0 0 ${groups.length * 34 + 2} 34`} className="h-8 w-auto" role="img" aria-label={`${n}`}>
      {groups.map((g, i) => <path key={i} d={`${Array.from({ length: Math.min(4, g) }, (_, k) => `M${i * 34 + 5 + k * 6} 5v24`).join("")}${g === 5 ? `M${i * 34 + 1} 25l26-16` : ""}`} stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />)}
    </svg>
  );
}

function Message({ done = false }: { done?: boolean }) {
  const update = useProgress((s) => s.updateObservatory);
  const [guess, setGuess] = useState("");
  const [wrong, setWrong] = useState(false);
  const [at, setAt] = useState(-1);
  useEffect(() => () => audio.stopMorse(), []);
  const flat = pulseGroups.flat();
  const listen = () => {
    const beats: MorseBeat[] = flat.flatMap((n, letter) => [...Array.from({ length: n }, () => [{ on: true, units: 1, letter }, { on: false, units: 1, letter }]).flat(), { on: false, units: 7, letter }]);
    audio.sendMorse(beats, 0.075, (l) => setAt(l), () => setAt(-1));
  };
  const check = () => {
    const ok = sameMessage(guess, pulseMessage);
    setWrong(!ok);
    if (!ok) return audio.effect("thud");
    audio.motif("cipher");
    update({ message: true }, "message");
  };
  let k = -1;
  return (
    <section aria-label="The pulses">
      <h3 className="text-3xl">{done ? pulseMessage : "And then, something new"}</h3>
      <p className="mt-2 max-w-[68ch] text-lg leading-snug">{done ? "Not the sort of thing a star says. Somebody should ask the Professor what is really sending it." : "After the fifth figure the whisper changes to pulses. Groups of them, with a breath between. You keep count."}</p>
      <div className="mt-4 grid gap-4 border-[2.5px] border-ink bg-[#fffdf5] p-4">
        {pulseGroups.map((word, w) => <ol key={w} className="flex flex-wrap gap-x-6 gap-y-4">{word.map((n, i) => { k++; return <li key={i} className={`px-1 ${at === k ? "bg-mustard" : ""}`}><Tally n={n} />{done && <span className="block text-center font-title text-xl text-brick">{ALPHABET[n - 1]}</span>}</li>; })}</ol>)}
      </div>
      <div className="mt-3 flex flex-wrap gap-3"><button type="button" className="btn btn-plain btn-small" onClick={listen}>Hear the pulses</button><button type="button" className="btn btn-plain btn-small" onClick={() => { audio.stopMorse(); setAt(-1); }}>Stop</button></div>
      {!done && (
        <form className="mt-5" onSubmit={(e) => { e.preventDefault(); check(); }}>
          <p className="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-base" role="group" aria-label="The alphabet, numbered">{[...ALPHABET].map((l, i) => <span key={l} className="whitespace-nowrap">{i + 1}<b className="ml-1 font-title font-normal">{l}</b></span>)}</p>
          <label className="font-bold" htmlFor="pulse-answer">What does it say?</label>
          <div className="mt-1.5 flex max-w-xl gap-3"><input id="pulse-answer" className="field font-type !text-xl uppercase" autoComplete="off" value={guess} onChange={(e) => { setGuess(e.target.value); setWrong(false); }} /><button type="submit" className="btn shrink-0">Write it down</button></div>
          <p className="mt-2 min-h-7" aria-live="polite">{wrong ? "Not quite. The strokes come in bundles of five. The first group is nineteen." : ""}</p>
        </form>
      )}
    </section>
  );
}
