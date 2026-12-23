"use client";

import { useState } from "react";
import { C, r2 } from "@/components/illustrations/kit";
import { explanations, overlays, signalStarts, starRise, windSpeed, type OverlayId } from "@/content/cases/whispering-signal";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";

const X = (n: number) => 92 + n * 66;
const Y = (min: number) => 250 - (min - 20) * 4.6;
const time = (min: number) => `${20 + Math.floor(min / 60)}:${String(Math.round(min % 60)).padStart(2, "0")}`;
const line = (v: readonly number[]) => `M${v.map((m, n) => `${X(n)} ${r2(Y(m))}`).join("L")}`;

export function Explanation({ onRoof }: { onRoof: () => void }) {
  const obs = useProgress((s) => s.observatory);
  const update = useProgress((s) => s.updateObservatory);
  const [show, setShow] = useState<OverlayId[]>(obs.solved ? ["star", "clock"] : []);
  const [picked, setPicked] = useState<string>();
  const tested = obs.overlays.includes("star") && obs.overlays.includes("clock");
  const toggle = (id: OverlayId) => {
    audio.effect("paper");
    setShow(show.includes(id) ? show.filter((s) => s !== id) : [...show, id]);
    if (!obs.overlays.includes(id)) update({ overlays: [...obs.overlays, id] }, `overlay-${id}`);
  };
  const choose = (id: string) => {
    audio.effect("scribble");
    setPicked(id);
    if (!obs.explanations.includes(id)) update({ explanations: [...obs.explanations, id] }, `explain-${id}`);
    if (id === "clockwork" && tested && !obs.solved) { audio.motif("case"); update({ solved: true }, "solved"); }
  };
  const said = explanations.find((e) => e.id === picked);
  const verdict = said?.id === "clockwork" ? (tested ? "The Professor looks at the two lines for a long time. “Something with a mainspring,” she says. “Up here. There is a box on the roof that I have always taken for a lightning conductor.”" : "“Possibly,” says the Professor. “But I have my star, and you have a feeling. Lay something over the log.”") : said?.verdict;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <figure className="border-[2.5px] border-ink bg-[#fffdf5] p-2">
          <figcaption className="px-2 pt-1 font-bold">When the whisper began, nine nights running</figcaption>
          <svg viewBox="0 0 700 300" className="block w-full" role="img" aria-label="On all nine nights the whisper began at 21:00">
            {[30, 45, 60].map((m) => <g key={m}><path d={`M78 ${Y(m)}H650`} stroke={C.ink} strokeOpacity=".16" /><text x="70" y={Y(m) + 5} textAnchor="end" fontFamily="var(--font-sans)" fontSize="15" fill={C.ink}>{time(m)}</text></g>)}
            <path d="M78 262H650" stroke={C.ink} strokeWidth="2" />{signalStarts.map((_, n) => <text key={n} x={X(n)} y="282" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="15" fill={C.ink}>{n + 1}</text>)}<text x="78" y="298" fontFamily="var(--font-sans)" fontSize="13" fill={C.ink}>night</text>
            {show.includes("clock") && <g><path d={`M78 ${Y(60)}H650`} stroke={C.mustard} strokeWidth="11" opacity=".75" /><text x="650" y={Y(60) - 14} textAnchor="end" fontFamily="var(--font-hand)" fontSize="20" fill={C.ink}>the town clock strikes nine</text></g>}
            {show.includes("star") && <g><path d={line(starRise)} fill="none" stroke={C.ink} strokeWidth="2.400" strokeDasharray="7 5" />{starRise.map((m, n) => <path key={n} d={`M${X(n)} ${r2(Y(m) - 9)}l3 6 6 3-6 3-3 6-3-6-6-3 6-3Z`} fill={C.ink}><title>{`Night ${n + 1}: Vesperine rises ${time(m)}`}</title></path>)}<text x={X(5) - 12} y={Y(starRise[5]) + 32} textAnchor="end" fontFamily="var(--font-hand)" fontSize="20" fill={C.ink}>Vesperine rises</text></g>}
            {signalStarts.map((m, n) => <circle key={n} cx={X(n)} cy={Y(m)} r="7.500" fill={C.brick} stroke="#fffdf5" strokeWidth="2"><title>{`Night ${n + 1}: ${time(m)}`}</title></circle>)}
            {!show.includes("clock") && <text x={X(8)} y={Y(60) - 16} textAnchor="end" fontFamily="var(--font-hand)" fontSize="20" fill={C.ink}>the whisper</text>}
          </svg>
          {show.includes("wind") && (
            <div className="border-t-2 border-ink/25 pt-1"><p className="px-2 text-base font-bold">Wind on the summit, knots</p>
              <svg viewBox="0 0 700 96" className="block w-full" role="img" aria-label={`Wind speeds, ${windSpeed.join(", ")} knots`}><path d="M78 88H650" stroke={C.ink} strokeWidth="2" />{windSpeed.map((v, n) => <g key={n}><rect x={X(n) - 11} y={88 - v * 2} width="22" height={v * 2} fill={C.sea} /><text x={X(n)} y={82 - v * 2} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="14" fill={C.ink}>{v}</text></g>)}</svg>
            </div>
          )}
        </figure>
        <p className="mt-4 font-bold">Lay something over the log</p>
        <div className="mt-2 flex flex-wrap gap-2.5">{(Object.keys(overlays) as OverlayId[]).map((id) => <button key={id} type="button" className="btn btn-plain btn-small" aria-pressed={show.includes(id)} onClick={() => toggle(id)}>{overlays[id].label}</button>)}</div>
        <ul className="mt-3 grid min-h-16 gap-1.5 leading-snug" aria-live="polite">{show.map((id) => <li key={id}>{overlays[id].note}</li>)}</ul>
        <details className="mt-3"><summary className="cursor-pointer font-bold">The log as a table</summary>
          <table className="mt-2 w-full max-w-md text-left text-base"><thead><tr className="border-b-2 border-ink"><th scope="col">Night</th><th scope="col">Whisper</th><th scope="col">Vesperine</th><th scope="col">Wind</th></tr></thead><tbody>{signalStarts.map((m, n) => <tr key={n} className="border-b border-ink/20"><td>{n + 1}</td><td>{time(m)}</td><td>{time(starRise[n])}</td><td>{windSpeed[n]} kn</td></tr>)}</tbody></table>
        </details>
      </div>
      <div>
        <h3 className="text-3xl">So what is it?</h3>
        <p className="mt-2 text-lg leading-snug">“A star, obviously,” says the Professor. “Vesperine. I have already ordered the plaque.”</p>
        <ul className="mt-4 grid gap-2.5">{explanations.map((e) => <li key={e.id}><button type="button" aria-pressed={picked === e.id} onClick={() => choose(e.id)} className="w-full border-[2.5px] border-ink bg-paper px-4 py-2.5 text-left font-title text-lg leading-snug hover:bg-straw aria-pressed:bg-mustard">{e.text}</button></li>)}</ul>
        <p className="mt-4 min-h-24 font-hand text-xl leading-snug" aria-live="polite">{verdict}</p>
        {obs.solved && <button type="button" className="btn mt-4" onClick={onRoof}>Climb up to the roof</button>}
      </div>
    </div>
  );
}
