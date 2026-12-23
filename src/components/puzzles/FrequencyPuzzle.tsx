"use client";

import { useMemo, useState } from "react";
import { frequencyPuzzle as P } from "@/content/puzzles";
import { audio } from "@/lib/audio-engine";
import { ALPHABET, ENGLISH, invertKey, letterFrequencies, substitute } from "@/lib/cipher-engine";
import { useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";

const cipherText = substitute(P.message, P.key);
const answer = invertKey(P.key);
const freq = letterFrequencies(cipherText);
/** Cipher letters, commonest first. */
const order = [...ALPHABET].filter((l) => freq[l] > 0).sort((a, b) => freq[b] - freq[a] || a.localeCompare(b));
const english = [...ALPHABET].sort((a, b) => ENGLISH[b] - ENGLISH[a]);
const TOP = 0.17;

/** Counting letters: tall bars first. */
export function FrequencyPuzzle() {
  const solved = useProgress((s) => s.ciphers.includes("frequency"));
  const solveCipher = useProgress((s) => s.solveCipher);
  const notify = useUi((s) => s.notify);
  const full = useMemo(() => Object.fromEntries(order.map((l) => [l, answer[ALPHABET.indexOf(l)]])), []);
  const [map, setMap] = useState<Record<string, string>>(solved ? full : {});
  const [picked, setPicked] = useState(order[0]);
  const right = (m: Record<string, string>) => order.every((l) => m[l] === full[l]);

  const assign = (cipher: string, plain: string) => {
    audio.effect("scribble");
    const next = Object.fromEntries(Object.entries(map).filter(([k, v]) => k !== cipher && v !== plain));
    if (plain) next[cipher] = plain;
    setMap(next);
    if (right(next) && solveCipher("frequency")) { audio.motif("cipher"); notify({ kind: "solved", title: P.title, text: "Still no socks." }); }
    else if (plain) setPicked(order.find((l) => !next[l]) ?? cipher);
  };
  const lend = () => {
    const l = map[picked] === full[picked] ? order.find((x) => map[x] !== full[x]) : picked;
    if (l) assign(l, full[l]);
  };

  return (
    <div>
      <p className="text-lg">{P.intro}</p>
      <div className="mt-4 border-[2.5px] border-ink bg-[#fffdf5] p-4 leading-[1.9]" role="group" aria-label="The list. Solved letters in red, unsolved in grey">
        {cipherText.split(" ").map((w, i) => <span key={i} className="mr-[.7em] inline-block whitespace-nowrap">{[...w].map((c, k) => <span key={k} className={`inline-block w-[.82em] text-center ${map[c] ? "font-title text-xl text-brick" : "font-type text-xl text-[#54687a]"} ${c === picked ? "bg-mustard" : ""}`}>{map[c] ?? c}</span>)}</span>)}
      </div>

      <figure className="mt-6">
        <figcaption className="mb-2 flex flex-wrap justify-between gap-x-6 gap-y-1"><b>How often each letter appears in the list</b><span className="flex items-center gap-2 text-base"><span className="inline-block h-3 w-3 bg-brick" />in the list <span className="ml-3 inline-block h-[3px] w-4 bg-ink" />the letter you chose, in ordinary English</span></figcaption>
        <div className="overflow-x-auto pb-1">
          <ul className="flex min-w-[720px] items-end gap-0.5 border-b-[2.5px] border-ink">
            {order.map((l) => (
              <li key={l} className="flex-1">
                <button type="button" aria-pressed={picked === l} aria-label={`${l}: ${(freq[l] * 100).toFixed(1)} percent${map[l] ? `, read as ${map[l]}` : ""}`} title={`${l}: ${(freq[l] * 100).toFixed(1)}%`} onClick={() => { audio.effect("click"); setPicked(l); }} className={`relative block h-40 w-full ${picked === l ? "bg-mustard/50" : "hover:bg-straw/60"}`}>
                  <span className="absolute inset-x-[18%] bottom-0 bg-brick" style={{ height: `${(freq[l] / TOP) * 100}%`, borderRadius: "3px 3px 0 0" }} />
                  {map[l] && <span className="absolute inset-x-[4%] h-[3px] bg-ink" style={{ bottom: `${(ENGLISH[map[l]] / TOP) * 100}%` }} />}
                </button>
              </li>
            ))}
          </ul>
          <ul className="flex min-w-[720px] gap-0.5" aria-hidden="true">{order.map((l) => <li key={l} className="flex-1 text-center font-type text-lg leading-tight">{l}<span className="block h-6 font-title text-brick">{map[l]}</span></li>)}</ul>
        </div>
      </figure>

      <div className="mt-4">
        <p className="mb-2 font-bold">Read <span className="font-type text-xl font-normal">{picked}</span> as</p>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Read ${picked} as`}>
          {english.map((l) => {
            const used = Object.values(map).includes(l);
            return <button key={l} type="button" aria-pressed={map[picked] === l} onClick={() => assign(picked, map[picked] === l ? "" : l)} className={`h-11 w-11 border-[2.5px] border-ink font-title text-xl hover:bg-mustard aria-pressed:bg-ink aria-pressed:text-ivory ${used ? "bg-sand opacity-60" : "bg-ivory"}`}>{l}</button>;
          })}
        </div>
        <p className="mt-2 text-base">Arranged from commonest to rarest in English. {P.hint}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button type="button" className="btn btn-plain" onClick={lend} disabled={right(map)}>Borrow a letter from the Professor</button>
          <button type="button" className="btn btn-plain" onClick={() => { audio.effect("paper"); setMap({}); setPicked(order[0]); }}>Rub it all out</button>
          {right(map) && <p className="font-hand text-2xl" aria-live="polite">The fourth sock has asked not to be named.</p>}
        </div>
      </div>
    </div>
  );
}
