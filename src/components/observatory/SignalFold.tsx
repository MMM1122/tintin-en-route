"use client";

import { useMemo, useState } from "react";
import { C, r2 } from "@/components/illustrations/kit";
import { audio } from "@/lib/audio-engine";
import { foldScore, observatorySamples, SIGNAL } from "@/lib/science/oscillation";
import { useProgress } from "@/store/progress";

const W = 760;
const BINS = 40;
const MIN = 2;
const MAX = 10;
const samples = observatorySamples();
const rawPath = `M${samples.slice(0, 520).map((s, i) => `${r2((i / 519) * W)} ${r2(70 - s * 24)}`).join("L")}`;

/** The recording cut into strips of one length, laid over one another. */
function strips(period: number) {
  const n = Math.round(period / SIGNAL.dt);
  const lines: string[] = [];
  for (let from = 0; from + n <= samples.length && lines.length < 12; from += period / SIGNAL.dt) {
    const at = Math.round(from);
    lines.push(`M${samples.slice(at, at + n).map((s, i) => `${r2((i / (n - 1)) * W)} ${r2(110 - s * 38)}`).join("L")}`);
  }
  const sum = Array<number>(BINS).fill(0);
  const count = Array<number>(BINS).fill(0);
  samples.forEach((s, i) => { const k = Math.min(BINS - 1, Math.floor((((i * SIGNAL.dt) / period) % 1) * BINS)); sum[k] += s; count[k]++; });
  const mean = `M${sum.map((v, k) => `${r2(((k + 0.5) / BINS) * W)} ${r2(110 - (v / (count[k] || 1)) * 38)}`).join("L")}`;
  return { lines, mean };
}

export function SignalFold() {
  const known = useProgress((s) => s.observatory.period);
  const update = useProgress((s) => s.updateObservatory);
  const [period, setPeriod] = useState(known ? SIGNAL.period : 3);
  const [tried, setTried] = useState<Record<string, number>>({});
  const score = useMemo(() => foldScore(samples, SIGNAL.dt, period), [period]);
  const { lines, mean } = useMemo(() => strips(period), [period]);
  const agree = score > 0.42;
  const x = (p: number) => ((p - MIN) / (MAX - MIN)) * W;
  const y = (s: number) => 96 - s * 150;

  const cut = (p: number) => {
    setPeriod(p);
    setTried((t) => ({ ...t, [p.toFixed(2)]: foldScore(samples, SIGNAL.dt, p) }));
    audio.effect("ratchet");
  };

  return (
    <div>
      <p className="max-w-[68ch] text-lg leading-snug">Two minutes of paper from the dish. It looks like the scratching of a hen. But if something in it repeats, then cutting the paper into strips of the right length and stacking them should make the strips agree.</p>
      <figure className="mt-4 border-[2.5px] border-ink bg-[#fffdf5]">
        <svg viewBox={`0 0 ${W} 140`} className="block w-full" role="img" aria-label="The recording, as received. No pattern is visible to the eye"><path d={`M0 70H${W}`} stroke={C.ink} strokeOpacity=".25" /><path d={rawPath} fill="none" stroke={C.ink} strokeWidth="1.700" strokeLinejoin="round" /></svg>
        <figcaption className="border-t-2 border-ink/25 px-3 py-1 text-base">As received, the first forty seconds.</figcaption>
      </figure>
      <figure className={`mt-4 border-[2.5px] border-ink ${agree ? "bg-straw/50" : "bg-[#fffdf5]"}`}>
        <svg viewBox={`0 0 ${W} 220`} className="block w-full" role="img" aria-label={`Strips of ${period.toFixed(2)} seconds stacked. Agreement ${Math.round(score * 100)} percent`}>
          {lines.map((d, i) => <path key={i} d={d} fill="none" stroke={C.slate} strokeWidth="1.300" opacity=".28" />)}<path d={mean} fill="none" stroke={C.brick} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <figcaption className="flex flex-wrap justify-between gap-x-6 border-t-2 border-ink/25 px-3 py-1 text-base"><span>Strips of {period.toFixed(2)} seconds, stacked. The thick line is their average.</span><b>{Math.round(score * 100)}% agreement</b></figcaption>
      </figure>
      <label className="mt-4 block font-bold">Cut every {period.toFixed(2)} seconds<input type="range" min={MIN} max={MAX} step={0.05} value={period} aria-valuetext={`${period.toFixed(2)} seconds, ${Math.round(score * 100)} percent agreement`} onChange={(e) => cut(Number(e.target.value))} /></label>
      <svg viewBox={`0 -6 ${W} 126`} className="mt-1 block w-full" role="img" aria-label="Every length tried so far, and how well the strips agreed">
        <path d={`M0 96H${W}`} stroke={C.ink} strokeWidth="2" />
        {Object.entries(tried).map(([p, s]) => <circle key={p} cx={r2(x(Number(p)))} cy={r2(y(s))} r="4.500" fill={C.brick}><title>{`${p} s: ${Math.round(s * 100)}%`}</title></circle>)}
        <g fontFamily="var(--font-sans)" fontSize="15" fill={C.ink}>{[2, 4, 6, 8, 10].map((n) => <text key={n} x={x(n)} y="115" textAnchor={n === 2 ? "start" : n === 10 ? "end" : "middle"}>{n} s</text>)}<text x="0" y="8">agreement, for each length tried</text></g>
      </svg>
      <div className="mt-3 flex min-h-14 flex-wrap items-center gap-4" aria-live="polite">
        {known ? <p className="font-hand text-2xl leading-tight">Every {SIGNAL.period} seconds. Whatever is up there, it keeps time.</p>
          : agree ? <><button type="button" className="btn" onClick={() => { audio.motif("clue"); update({ period: true }, "period"); }}>That is its beat</button><p className="font-hand text-2xl leading-tight">The strips fall into step.</p></>
            : <p className="font-hand text-2xl leading-tight">{score > 0.1 ? "Warmer. They nearly line up." : "The strips ignore each other. Try another length."}</p>}
      </div>
    </div>
  );
}
