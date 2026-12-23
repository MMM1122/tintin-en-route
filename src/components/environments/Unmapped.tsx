"use client";

import Link from "next/link";
import { useState } from "react";
import { C } from "@/components/illustrations/kit";
import { BlankPaper, SecretMap } from "@/components/illustrations/SecretMap";
import { Hotspot } from "@/components/interactions/Hotspot";
import { glyphs } from "@/components/interactions/SymbolMark";
import { hiddenSymbols } from "@/content/destinations";
import type { SymbolId } from "@/content/types";
import { lastLetter, secretMarks } from "@/content/unmapped";
import { audio } from "@/lib/audio-engine";
import { useMapComplete, useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";
import { SceneFrame } from "./SceneFrame";

export function Unmapped() {
  const ready = useUi((s) => s.ready);
  const complete = useMapComplete();
  const found = useProgress((s) => s.symbols);
  const question = useProgress((s) => s.nextQuestion);
  const [pressed, setPressed] = useState<SymbolId[]>([]);
  // Once a question has been written on the map, it stays drawn.
  const inked = question ? secretMarks.map((m) => m.id) : pressed;
  const whole = inked.length === secretMarks.length;
  const last = secretMarks.find((m) => m.id === pressed[pressed.length - 1]);

  const press = (id: SymbolId) => {
    if (inked.includes(id)) return;
    audio.effect("scribble");
    setPressed((p) => [...p, id]);
    if (pressed.length + 1 < secretMarks.length) return;
    useProgress.getState().findEgg("final-secret");
    setTimeout(() => audio.motif("unlock"), 900);
  };

  return (
    <div className="relative min-h-dvh bg-ivory">
      <SceneFrame focus={0.4} label={whole ? "A map of a small green country in the shape of a question mark. Pip is already rowing toward it." : "A large sheet of blank paper with faint pencil marks on it"}>
        <defs>
          <clipPath id="inked">
            {secretMarks.filter((m) => inked.includes(m.id)).map((m) => <circle key={m.id} cx={m.at[0]} cy={m.at[1]} r={m.reach} className="ink-bloom" style={{ transformOrigin: `${m.at[0]}px ${m.at[1]}px` }} />)}
            {whole && <circle cx="650" cy="450" r="1300" className="ink-flood" style={{ transformOrigin: "650px 450px" }} />}
          </clipPath>
        </defs>
        <BlankPaper />
        <g clipPath="url(#inked)"><SecretMap /></g>
        {complete && secretMarks.map(({ id, at: [x, y] }) => {
          const done = inked.includes(id);
          if (done) return null;
          return (
            <Hotspot key={id} label={`Press ${hiddenSymbols.find((h) => h.id === id)!.name} onto the paper`} tag="Press it onto the paper" sound={null} box={[x - 46, y - 46, 92, 92]} onActivate={() => press(id)}>
              <circle cx={x} cy={y} r="42" fill={C.paper} stroke={C.ink} strokeWidth="3" strokeDasharray="7 7" />
              <path d={glyphs[id]} transform={`translate(${x - 28} ${y - 28}) scale(1.4)`} fill="none" stroke={C.brick} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
            </Hotspot>
          );
        })}
        {whole && question && (
          <text textAnchor="middle" fontFamily="var(--font-hand)" fontSize="32" fill={C.ink} stroke={C.sky} strokeWidth="7" paintOrder="stroke">
            {wrap(question, 30).map((line, i) => <tspan key={i} x="312" y={752 + i * 37}>{line}</tspan>)}
          </text>
        )}
      </SceneFrame>

      <div className="relative z-10 px-5 py-8 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-0 lg:grid lg:w-[42%] lg:content-center lg:px-10">
        <div className="lg:pointer-events-auto">
          {!ready ? null : !complete ? <Unfinished n={found.length} /> : whole ? <Ending question={question} fresh={pressed.length > 0 && !question} /> : (
            <div>
              <h1 className="text-4xl sm:text-5xl">Blank paper</h1>
              <p className="mt-4 max-w-md text-xl leading-snug">Six marks, six places. They seem to know where they belong.</p>
              <p className="mt-6 min-h-20 max-w-md font-hand text-2xl leading-snug" aria-live="polite">{last?.line}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** SVG has no line breaks of its own. */
const wrap = (text: string, width: number) =>
  text.split(/\s+/).reduce<string[]>((lines, word) => {
    const last = lines[lines.length - 1];
    if (last !== undefined && last.length + word.length < width) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
    return lines;
  }, []);

const Unfinished = ({ n }: { n: number }) => (
  <div>
    <h1 className="text-4xl sm:text-5xl">Nothing is drawn here</h1>
    <p className="mt-4 max-w-md text-xl leading-snug">{n ? `You have copied down ${n} of 6 marks. The rest are scratched into places you can already visit, one in each, where nobody looks.` : "Yet. Somebody has been scratching small marks in the corners of things, one in each place you can visit."}</p>
    <Link className="btn mt-6" href="/atlas">Back to the atlas</Link>
  </div>
);

function Ending({ question, fresh }: { question: string; fresh: boolean }) {
  const askNext = useProgress((s) => s.askNext);
  const [draft, setDraft] = useState("");
  const [again, setAgain] = useState(false);
  return (
    <div className={fresh ? "unmapped-end" : ""}>
      <h1 className="text-5xl leading-[1.05] xl:text-6xl">Stay curious.</h1>
      <p className="mt-4 max-w-lg font-title text-2xl leading-snug xl:text-3xl">Stay unreasonable enough to ask another question.</p>
      <p className="mt-4 max-w-lg text-xl leading-snug xl:text-2xl">The world is still full of things you haven’t noticed.</p>
      <div className="mt-7 max-w-md -rotate-1 border-2 border-ink bg-paper p-5 shadow-[4px_5px_0_rgb(23_38_56/.3)]">
        {lastLetter.lines.map((l) => <p key={l} className="mb-2 font-type text-base leading-snug">{l}</p>)}
        <p className="font-hand text-2xl">{lastLetter.sign}</p>
      </div>
      {question && !again ? (
        <p className="mt-7 max-w-md text-lg leading-snug"><span className="mb-1 block font-hand text-2xl leading-tight">{question}</span>It is on the map now, and in <Link className="link" href="/journal">your journal</Link>. <button type="button" className="link" onClick={() => setAgain(true)}>Ask a different one</button></p>
      ) : (
        <form className="mt-7 max-w-md" onSubmit={(e) => { e.preventDefault(); if (!draft.trim()) return; audio.effect("scribble"); askNext(draft); setDraft(""); setAgain(false); }}>
          <label className="block text-xl font-bold" htmlFor="next">So: what would you like to know next?</label>
          <input id="next" className="field mt-2 font-hand !text-2xl" value={draft} maxLength={120} autoComplete="off" onChange={(e) => setDraft(e.target.value)} />
          <button type="submit" className="btn mt-3" disabled={!draft.trim()}>Write it on the map</button>
        </form>
      )}
    </div>
  );
}
