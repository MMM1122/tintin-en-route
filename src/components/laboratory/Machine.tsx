"use client";

import { useState } from "react";
import { C, Ink, r2, Shade } from "@/components/illustrations/kit";
import { machineQuestions } from "@/content/puzzles/machine";
import { audio } from "@/lib/audio-engine";
import { restingControls, runMachine, type Control, type Controls, type Part, type Wedge } from "@/lib/science/machine";
import { useProgress } from "@/store/progress";

const controls: { id: Control; name: string; on: string; off: string }[] = [
  { id: "lever", name: "Lever", on: "down", off: "up" }, { id: "valve", name: "Valve", on: "open", off: "shut" },
  { id: "switch", name: "Switch", on: "on", off: "off" }, { id: "crank", name: "Crank", on: "turning", off: "still" },
];
const parts: { id: Part; name: string; on: string; off: string }[] = [
  { id: "gear", name: "Gear", on: "turning", off: "still" }, { id: "amber", name: "Amber lamp", on: "lit", off: "dark" },
  { id: "blue", name: "Blue lamp", on: "lit", off: "dark" }, { id: "teapot", name: "Teapot", on: "pouring", off: "idle" },
];

const cog = (n: number, r: number, tooth: number) => {
  const p: string[] = [];
  for (let i = 0; i < n; i++) {
    const s = (Math.PI * 2) / n;
    [[0, r], [0.24, r + tooth], [0.52, r + tooth], [0.76, r]].forEach(([f, q]) => { const a = (i + f) * s; p.push(`${r2(Math.cos(a) * q)} ${r2(Math.sin(a) * q)}`); });
  }
  return `M${p.join("L")}Z`;
};

export function MachineArt({ c, out, wedge = null }: { c: Controls; out: Record<Part, boolean>; wedge?: Wedge }) {
  const t = "transform .3s cubic-bezier(.3,1.5,.5,1)";
  return (
    <Ink w={3.4}>
      {/* casing: solid, so that the wiring has to be worked out */}
      <path d="M60 110H640V420H60Z" fill={C.forest} /><path d="M60 110H640V136H60Z" fill={C.moss} /><path d="M80 420h40v26H80ZM580 420h40v26h-40Z" fill={C.ink} /><Shade d="M600 136H640V420H600Z" />
      <path d="M84 156H616V400H84Z" fill="none" stroke={C.moss} strokeWidth="3" />{[[96, 168], [604, 168], [96, 388], [604, 388]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill={C.mustard} strokeWidth="2" />)}
      {/* impressive pipes, belonging to the crank */}
      <path d="M560 330H666V60H470V110M560 360H686V40H440V110" fill="none" strokeWidth="19" /><path d="M560 330H666V60H470V110M560 360H686V40H440V110" fill="none" strokeWidth="11" stroke={C.brick} />
      {/* lamps */}
      {([["amber", 170, C.mustard], ["blue", 280, C.sky]] as const).map(([id, x, hue]) => (
        <g key={id}>{out[id] && <circle cx={x} cy="76" r="52" fill={hue} opacity=".42" stroke="none" />}<path d={`M${x - 24} 110V76a24 26 0 0 1 48 0V110Z`} fill={out[id] ? hue : C.slate} /><path d={`M${x - 9} 104V84l9-12 9 12v20`} fill="none" strokeWidth="2.400" stroke={out[id] ? C.ink : C.steel} /><path d={`M${x - 30} 104h60v14h-60Z`} fill={C.oak} /></g>
      ))}
      {wedge === "blue" && <path d="M238 62 300 30 312 50 256 92Z" fill={C.oak} />}
      {/* teapot */}
      <g transform="translate(392 62)"><path d="M-40 4C-40-34 40-34 40 4 40 34 24 46 0 46S-40 34-40 4Z" fill={C.ivory} /><path d="M-14-24h28M0-24v-10" strokeWidth="5" /><path d="M40-8c26-6 26 34-4 32" fill="none" strokeWidth="7" /><path d="M-38 2-66-20l-8 8 32 34Z" fill={C.ivory} /><path d="M-26 6q26 12 52 0" fill="none" stroke={C.brick} strokeWidth="5" /></g>
      {out.teapot && <path d="M322 46C304 60 306 90 306 116" fill="none" stroke={C.oak} strokeWidth="7" />}
      <path d="M288 116h38l-5 30h-28Z" fill={C.ivory} /><path d="M326 122c16 0 14 20-3 18" fill="none" />
      {/* gear */}
      <circle cx="350" cy="280" r="88" fill={C.midnight} /><g transform="translate(350 280)"><g className={out.gear ? "a-spin" : undefined} style={{ ["--t" as string]: "5s" }}><path d={cog(12, 58, 14)} fill={C.mustard} /><circle r="38" fill={C.ochre} /><path d="M0-38V38M-38 0H38" strokeWidth="7" /></g><circle r="11" fill={C.brick} /></g>
      {wedge === "gear" && <path d="M398 208 470 176 480 200 416 246Z" fill={C.oak} />}
      {/* lever */}
      <path d="M126 200H168V380H126Z" fill={C.midnight} /><g style={{ transform: `translateY(${c.lever ? 96 : 0}px)`, transition: t }}><path d="M147 236V260" strokeWidth="13" /><path d="M112 212h70v30h-70Z" fill={C.brick} /></g>
      {/* valve */}
      <path d="M216 330v60" strokeWidth="13" /><g transform="translate(216 318)"><g style={{ transform: `rotate(${c.valve ? 90 : 0}deg)`, transition: t }}><circle r="32" fill={C.brick} /><circle r="19" fill={C.forest} /><path d="M-32 0H32M0-32V32" strokeWidth="7" /><path d="M-7-38h14v10h-14Z" fill={C.ivory} strokeWidth="2" /></g></g>
      {/* switch */}
      <path d="M462 192h54v74h-54Z" fill={C.ivory} /><g style={{ transform: `translateY(${c.switch ? 28 : 0}px)`, transition: t }}><path d="M476 204h26v24h-26Z" fill={C.ink} /></g>
      {/* crank */}
      <circle cx="528" cy="344" r="25" fill={C.steel} /><g transform="translate(528 344)"><g className={c.crank ? "a-spin" : undefined} style={{ ["--t" as string]: "1.600s" }}><path d="M0 0V-52" strokeWidth="11" /><path d="M-10-74h20v26h-20Z" fill={C.brick} /></g><circle r="7" fill={C.ink} /></g>
    </Ink>
  );
}

interface Trial { c: Controls; wedge: Wedge; out: Record<Part, boolean> }

export function Machine() {
  const [c, setC] = useState<Controls>(restingControls);
  const [wedge, setWedge] = useState<Wedge>(null);
  const [trials, setTrials] = useState<Trial[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<number>();
  const explore = useProgress((s) => s.exploreExperiment);
  const log = useProgress((s) => s.log);
  const out = runMachine(c, wedge);

  const act = (next: Controls, w: Wedge) => {
    explore("machine");
    setC(next);
    setWedge(w);
    const result = runMachine(next, w);
    setTrials((t) => [{ c: next, wedge: w, out: result }, ...t].slice(0, 7));
    if (result.teapot && !out.teapot) audio.effect("bell");
  };
  const mark = () => {
    const right = machineQuestions.filter((q) => answers[q.id] === q.answer).length;
    setMarked(right);
    audio.effect("stamp");
    if (right === machineQuestions.length) { audio.motif("cipher"); log("experiment.explored", "machine", "understood"); }
  };
  const cell = (on: boolean) => <td className="px-1.5 py-1 text-center"><span className={`inline-block h-4 w-4 border-2 border-ink ${on ? "bg-mustard" : "bg-transparent"}`} /><span className="sr-only">{on ? "yes" : "no"}</span></td>;

  return (
    <div>
      <p className="max-w-[70ch] text-lg leading-snug">Professor Finch built it in one night and has lost the plan. She knows it makes tea. Poke it until you can tell her what is connected to what.</p>
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] items-start gap-7 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <svg viewBox="30 0 680 460" className="block w-full border-[2.5px] border-ink bg-[#D7DFD0]" role="img" aria-label={parts.map((p) => `${p.name} ${out[p.id] ? p.on : p.off}`).join(". ")}><MachineArt c={c} out={out} wedge={wedge} /></svg>
          <div className="mt-4 flex flex-wrap gap-2.5" role="group" aria-label="Controls">
            {controls.map((k) => <button key={k.id} type="button" className="btn btn-plain" aria-pressed={c[k.id]} onClick={() => { audio.effect(k.id === "crank" ? "ratchet" : k.id === "lever" ? "thud" : "switch"); act({ ...c, [k.id]: !c[k.id] }, wedge); }}>{k.name}: {c[k.id] ? k.on : k.off}</button>)}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2.5" role="group" aria-label="The wooden wedge">
            <span className="font-bold">A wooden wedge, to hold something still:</span>
            {([["gear", "in the gear"], ["blue", "over the blue lamp"]] as const).map(([w, name]) => <button key={w} type="button" className="btn btn-plain btn-small" aria-pressed={wedge === w} onClick={() => { audio.effect("pin"); act(c, wedge === w ? null : w); }}>{name}</button>)}
          </div>
          <p className="sr-only" aria-live="polite">{parts.map((p) => `${p.name} ${out[p.id] ? p.on : p.off}`).join(". ")}</p>
        </div>
        <div className="border-[2.5px] border-ink bg-[#fffdf5] p-3">
          <p className="font-title text-xl">What you did, and what it did</p>
          <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Table of what you did and what it did">
            <table className="mt-2 w-full text-sm leading-tight">
              <thead><tr className="border-b-2 border-ink align-bottom">{[...controls, { id: "w", name: "Wedge" }, ...parts].map((k, i) => <th key={k.id} scope="col" className={`px-1 pb-1 font-bold ${i === 5 ? "border-l-2 border-ink" : ""}`}>{k.name.replace(" lamp", "")}</th>)}</tr></thead>
              <tbody>
                {trials.map((t, i) => <tr key={trials.length - i} className={i ? "border-t border-ink/20" : "bg-straw/60"}>{controls.map((k) => <Cell key={k.id}>{cell(t.c[k.id])}</Cell>)}<td className="px-1 text-center">{t.wedge ?? ""}</td>{parts.map((k) => <Cell key={k.id}>{cell(t.out[k.id])}</Cell>)}</tr>)}
                {!trials.length && <tr><td colSpan={9} className="py-3 font-hand text-lg">Nothing yet. It is watching you.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <section className="mt-7 border-t-[2.5px] border-ink pt-5" aria-label="Draw the plan">
        <h3 className="text-2xl">Tell the Professor how it works</h3>
        <div className="mt-3 grid gap-x-7 gap-y-3 md:grid-cols-2">
          {machineQuestions.map((q) => (
            <label key={q.id} className="block font-bold">{q.ask}
              <select className="field mt-1 !font-normal" value={answers[q.id] ?? ""} onChange={(e) => { setAnswers({ ...answers, [q.id]: Number(e.target.value) }); setMarked(undefined); }}>
                <option value="" disabled>not sure yet</option>{q.options.map((o, i) => <option key={o} value={i}>{o}</option>)}
              </select>
            </label>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button type="button" className="btn" disabled={Object.keys(answers).length < machineQuestions.length} onClick={mark}>Hand her the plan</button>
          <p className="min-h-8 flex-1 basis-72 font-hand text-2xl leading-tight" aria-live="polite">{marked === undefined ? "" : marked === machineQuestions.length ? "“Yes! That is it. And the crank is purely decorative, but please do not tell the crank.”" : `“${marked} of ${machineQuestions.length} would survive a second cup. Two things that light together need not know each other.”`}</p>
        </div>
      </section>
    </div>
  );
}

const Cell = ({ children }: { children: React.ReactNode }) => <>{children}</>;
