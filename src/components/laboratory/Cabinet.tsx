"use client";

import { useState } from "react";
import { C, Ink } from "@/components/illustrations/kit";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";

/* The wire cube: eight corners, twelve edges, two equally good front faces. */
const A: [number, number][] = [[70, 130], [230, 130], [230, 290], [70, 290]];
const B: [number, number][] = [[140, 60], [300, 60], [300, 220], [140, 220]];
const face = (p: [number, number][]) => `M${p.map((q) => q.join(" ")).join("L")}Z`;

/** cue runs from -1 (lower square in front) through 0 (nothing to say) to 1 (upper square in front). */
function Cube({ cue }: { cue: number }) {
  const w = Math.abs(cue);
  const [front, back] = cue < 0 ? [A, B] : [B, A];
  // The corner hidden by the front face: its three edges fade as the hint gets stronger.
  const hidden = cue < 0 ? 3 : 1;
  const edges: [number, number, number, number, boolean][] = [];
  back.forEach((p, i) => { const q = back[(i + 1) % 4]; edges.push([...p, ...q, i === hidden || (i + 1) % 4 === hidden]); });
  back.forEach((p, i) => edges.push([...p, ...front[i], i === hidden]));
  return (
    <svg viewBox="40 30 290 290" className="block w-full" role="img" aria-label={cue === 0 ? "A wire cube. Either square could be the front" : `A cube with the ${cue < 0 ? "lower left" : "upper right"} square in front`}>
      {w > 0 && <><path d={face(front)} fill={C.brick} opacity={w * 0.85} /><path d={cue < 0 ? "M70 130 140 60H300L230 130Z" : "M140 220 70 290H230L300 220Z"} fill={C.mustard} opacity={w * 0.85} /><path d={cue < 0 ? "M230 130 300 60V220L230 290Z" : "M140 60 70 130V290L140 220Z"} fill={C.brickDark} opacity={w * 0.85} /></>}
      <Ink w={5} fill="none">{edges.map(([x1, y1, x2, y2, dim], i) => <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} opacity={dim ? 1 - w * 0.92 : 1} />)}<path d={face(front)} /></Ink>
    </svg>
  );
}

/** One outline, two owners. */
const EDGE = "C168 40 176 62 170 84C166 98 158 104 160 116C162 126 172 130 172 138C172 146 160 146 162 154C164 162 172 164 170 172C168 182 150 184 148 200C146 220 158 236 150 262C146 276 126 284 116 296";
const MIRROR = "C274 284 254 276 250 262C242 236 254 220 252 200C250 184 232 182 230 172C228 164 236 162 238 154C240 146 228 146 228 138C228 130 238 126 240 116C242 104 234 98 230 84C224 62 232 40 244 30";
function Vase({ paint }: { paint: "none" | "vase" | "faces" }) {
  const vase = `M156 30${EDGE}L284 296${MIRROR}Z`;
  return (
    <svg viewBox="40 14 320 300" className="block w-full" role="img" aria-label={paint === "vase" ? "A vase, painted" : paint === "faces" ? "Two faces, painted, about to disagree" : "A shape that is a vase or two faces"}>
      <path d="M50 30H350V296H50Z" fill={paint === "none" ? C.ink : paint === "vase" ? C.straw : C.skinA} /><path d={vase} fill={paint === "vase" ? C.brick : C.ivory} />
      <Ink w={paint === "none" ? 0.01 : 4} fill="none">
        {paint === "vase" && <><path d={vase} /><path d="M160 96c30 12 50 12 80 0M154 206c30 12 62 12 92 0" stroke={C.mustard} strokeWidth="7" /><path d="M176 30c-10-26 4-10 10-24M200 30V6M224 30c10-26-4-10-10-24" stroke={C.forest} strokeWidth="6" /></>}
        {paint === "faces" && <><path d={vase} /><path d="M130 96h16M254 96h16M124 82q12-8 26-2M250 80q14-6 26 2" strokeWidth="5" /><path d="M50 30h74c-10 30-40 50-74 50Z" fill={C.umber} /><path d="M350 30h-74c10 30 40 50 74 50Z" fill={C.brickDark} /><path d="M60 170c14-6 22 4 20 18M340 170c-14-6-22 4-20 18" /></>}
        <path d="M50 30H350V296H50Z" strokeWidth="5" />
      </Ink>
    </svg>
  );
}

export function IllusionCabinet() {
  const [flips, setFlips] = useState(0);
  const [cue, setCue] = useState(0);
  const [paint, setPaint] = useState<"none" | "vase" | "faces">("none");
  const explore = useProgress((s) => s.exploreExperiment);
  const change = (f: () => void) => { explore("cabinet"); f(); };

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <section>
        <h3 className="text-2xl">The wire cube</h3>
        <p className="mt-1 min-h-14 leading-snug">Stare at it. Sooner or later the front becomes the back. Press the button each time it does.</p>
        <div className="mx-auto mt-3 max-w-sm border-[2.5px] border-ink bg-[#fffdf5] p-3"><Cube cue={cue} /></div>
        <div className="mt-4 flex flex-wrap items-center gap-4"><button type="button" className="btn" onClick={() => change(() => { audio.effect("click"); setFlips(flips + 1); })}>It turned over</button><p className="font-title text-xl" aria-live="polite">{flips === 0 ? "" : flips === 1 ? "Once." : `${flips} times.`}</p></div>
        <label className="mt-4 block font-bold">Give it a hint<input type="range" min={-1} max={1} step={0.1} value={cue} aria-valuetext={cue === 0 ? "no hint" : cue < 0 ? "lower left in front" : "upper right in front"} onChange={(e) => change(() => setCue(Number(e.target.value)))} /></label>
        <p className="mt-1 min-h-14 leading-snug" aria-live="polite">{Math.abs(cue) > 0.4 ? "With a little shading there is only one way to see it, and the other cube becomes hard to believe in." : flips > 2 ? "The drawing has not changed since you got here." : ""}</p>
      </section>
      <section>
        <h3 className="text-2xl">The argument</h3>
        <p className="mt-1 min-h-14 leading-snug">Some visitors see a vase. Some see two people about to disagree about a vase.</p>
        <div className="mx-auto mt-3 max-w-sm border-[2.5px] border-ink bg-[#fffdf5] p-3"><Vase paint={paint} /></div>
        <div className="mt-4 flex flex-wrap gap-2.5" role="group" aria-label="Paint the shape">{([["none", "Leave it plain"], ["vase", "Paint the vase"], ["faces", "Paint the people"]] as const).map(([id, name]) => <button key={id} type="button" className="btn btn-plain btn-small" aria-pressed={paint === id} onClick={() => change(() => { audio.effect("scribble"); setPaint(id); })}>{name}</button>)}</div>
        <p className="mt-4 text-lg leading-snug">Same line. The line belongs to whichever side you give it to, and it is difficult to give it to both at once. Evidence does this too: ask what else would leave exactly the same mark.</p>
      </section>
    </div>
  );
}
