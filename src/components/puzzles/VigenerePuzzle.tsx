"use client";

import { useMemo, useState } from "react";
import { C, Ink } from "@/components/illustrations/kit";
import { PostcardPicture } from "@/components/illustrations/Postcard";
import { vigenerePuzzle as P } from "@/content/puzzles";
import { audio } from "@/lib/audio-engine";
import { ALPHABET, caesar, sameMessage, vigenere, vigenereSteps } from "@/lib/cipher-engine";
import { useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";

const cipherText = vigenere(P.message, P.keyword, "encrypt");
const S = 22;

export function VigenerePuzzle({ onPaper }: { onPaper: () => void }) {
  const solved = useProgress((s) => s.ciphers.includes("vigenere"));
  const solveCipher = useProgress((s) => s.solveCipher);
  const notify = useUi((s) => s.notify);
  const [key, setKey] = useState(solved ? P.keyword : "");
  const [at, setAt] = useState(0);
  const [hint, setHint] = useState(false);
  const steps = useMemo(() => vigenereSteps(cipherText, key, "decrypt"), [key]);
  const letters = steps.map((s, i) => ({ ...s, i })).filter((s) => s.input !== " ");
  const now = letters[Math.min(at, letters.length - 1)];
  const reads = sameMessage(steps.map((s) => s.output).join(""), P.message);
  const row = now.key ? ALPHABET.indexOf(now.key) : -1;
  const col = now.key ? ALPHABET.indexOf(now.output) : -1;

  const type = (v: string) => {
    const k = v.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 14);
    audio.effect("type");
    setKey(k);
    if (sameMessage(vigenere(cipherText, k, "decrypt"), P.message) && solveCipher("vigenere")) {
      audio.motif("cipher");
      notify({ kind: "solved", title: P.title, text: "The nonsense stops." });
    }
  };
  const step = (d: number) => { audio.effect("click"); setAt(Math.max(0, Math.min(letters.length - 1, at + d))); };

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
        <div>
          <PostcardPicture id="bellhaven" className="block w-full border-[2.5px] border-ink" />
          <p className="mt-3 text-lg leading-snug">{P.intro}</p>
          <button type="button" className="btn btn-plain mt-4" onClick={onPaper}>Look through the paper</button>
          <p className="mt-3 min-h-8">{hint ? <span className="font-hand text-xl">{P.hint}</span> : <button type="button" className="link" onClick={() => setHint(true)}>A nudge, please</button>}</p>
        </div>
        <div>
          <label className="block font-bold">The keyword<input className="field mt-1.5 block max-w-sm font-type !text-2xl uppercase" value={key} onChange={(e) => type(e.target.value)} autoComplete="off" spellCheck={false} /></label>
          <div className="mt-4 border-[2.5px] border-ink bg-[#fffdf5] p-4">
            <p className="flex flex-wrap gap-x-4 gap-y-2" aria-hidden="true">
              {cipherText.split(" ").map((w, wi, all) => {
                const start = all.slice(0, wi).reduce((n, x) => n + x.length, 0);
                return <span key={wi} className="flex">{[...w].map((c, k) => {
                  const l = letters[start + k];
                  return <button key={k} type="button" tabIndex={-1} onClick={() => { audio.effect("click"); setAt(start + k); }} className={`w-[1.15em] text-center font-type text-xl leading-tight ${start + k === at ? "bg-mustard" : "hover:bg-straw"}`}>{c}<span className="block text-sm text-[#54687a]">{l.key || "·"}</span><span className="block font-title text-lg text-brick">{l.key ? l.output : "·"}</span></button>;
                })}</span>;
              })}
            </p>
            <p className="sr-only">As sent: {cipherText}. With this keyword it reads: {key ? steps.map((s) => s.output).join("") : "nothing yet"}.</p>
          </div>
          <p className="mt-2 text-base">Top line, as sent. Middle, the keyword repeating underneath. Bottom, what it becomes.</p>
          {reads && <p className="mt-4 font-hand text-2xl leading-snug">{P.after}</p>}
        </div>
      </div>

      <section className="mt-7 grid gap-6 border-t-[2.5px] border-ink pt-6 md:grid-cols-[1fr_auto]" aria-label="The letter square">
        <div>
          <h3 className="text-2xl">One letter at a time</h3>
          <ol className="mt-3 grid gap-2 text-lg leading-snug" aria-live="polite">
            {now.key ? <>
              <li>Key letter <b>{now.key}</b>: go to row {now.key}, which is the alphabet slid along {now.shift} {now.shift === 1 ? "place" : "places"}.</li>
              <li>Run along the row to the letter that was sent, <b>{now.input}</b>.</li>
              <li>Look up to the top of that column: <b className="text-brick">{now.output}</b>.</li>
            </> : <li>Write a keyword above, and the square will show how each letter is found.</li>}
          </ol>
          <div className="mt-4 flex gap-3"><button type="button" className="btn btn-plain" disabled={!at} onClick={() => step(-1)}>Previous letter</button><button type="button" className="btn btn-plain" disabled={at >= letters.length - 1} onClick={() => step(1)}>Next letter</button></div>
        </div>
        <div className="max-w-full overflow-x-auto">
          <svg viewBox={`0 0 ${27 * S + 4} ${27 * S + 4}`} className="block w-[min(560px,calc(100vw-76px))]" role="img" aria-label="Letter square, 26 rows by 26 columns">
            <rect width="100%" height="100%" fill={C.ivory} /><rect width="100%" height={S} fill={C.straw} /><rect width={S} height="100%" fill={C.straw} />
            {row >= 0 && <><rect x="0" y={(row + 1) * S} width="100%" height={S} fill={C.mustard} opacity=".55" /><rect x={(col + 1) * S} y="0" width={S} height="100%" fill={C.rose} opacity=".55" /><rect x={(col + 1) * S} y={(row + 1) * S} width={S} height={S} fill={C.ivory} stroke={C.brick} strokeWidth="3" /></>}
            <g fontFamily="var(--font-type)" fontSize="14" fill={C.ink} textAnchor="middle">
              <text x={[...ALPHABET].map((_, i) => (i + 1.5) * S).join(" ")} y={S * 0.72} fontWeight="700">{ALPHABET}</text>
              {[...ALPHABET].map((l, r) => <g key={l}><text x={S / 2} y={(r + 1.72) * S}>{l}</text><text x={[...ALPHABET].map((_, i) => (i + 1.5) * S).join(" ")} y={(r + 1.72) * S}>{caesar(ALPHABET, r)}</text></g>)}
            </g>
            <Ink w={2.4} fill="none"><path d={`M${S} 0V${27 * S + 4}M0 ${S}H${27 * S + 4}M1 1H${27 * S + 3}V${27 * S + 3}H1Z`} /></Ink>
          </svg>
        </div>
      </section>
    </div>
  );
}
