"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { C, Ink, r2 } from "@/components/illustrations/kit";
import { caesarPuzzle as P } from "@/content/puzzles";
import { audio } from "@/lib/audio-engine";
import { ALPHABET, caesar, sameMessage } from "@/lib/cipher-engine";
import { useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";

const STEP = 360 / 26;
const cipherText = caesar(P.message, P.shift);
const wrap = (n: number) => ((n % 26) + 26) % 26;

export function CaesarPuzzle() {
  const solved = useProgress((s) => s.ciphers.includes("caesar"));
  const solveCipher = useProgress((s) => s.solveCipher);
  const notify = useUi((s) => s.notify);
  /** Not wrapped, so the wheel always turns the short way. */
  const [turn, setTurn] = useState(solved ? P.shift : 0);
  const [letter, setLetter] = useState(cipherText[0]);
  const [hint, setHint] = useState(false);
  const wheel = useRef<SVGSVGElement>(null);
  const grab = useRef<{ angle: number; turn: number } | null>(null);
  const shift = wrap(turn);
  const plain = caesar(cipherText, -shift);

  // The message is only counted as read once the wheel has come to rest on it.
  useEffect(() => {
    if (solved || !sameMessage(plain, P.message)) return;
    const t = setTimeout(() => {
      if (solveCipher("caesar")) { audio.motif("cipher"); notify({ kind: "solved", title: P.title, text: "It reads." }); }
    }, 900);
    return () => clearTimeout(t);
  }, [plain, solved, solveCipher, notify]);

  const set = (n: number) => { if (n !== turn) { audio.effect("ratchet"); setTurn(n); } };
  const angleAt = (e: PointerEvent) => {
    const b = wheel.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180) / Math.PI;
  };
  const onMove = (e: PointerEvent) => {
    const g = grab.current;
    if (!g) return;
    let d = angleAt(e) - g.angle;
    d = ((((d + 180) % 360) + 360) % 360) - 180;
    // The inner disc carries the plain alphabet; turning it backwards increases the shift.
    set(g.turn - Math.round(d / STEP));
  };
  const onKey = (e: KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    set(turn + d);
  };
  const at = ALPHABET.indexOf(letter);

  return (
    <div className="grid items-start gap-7 md:grid-cols-[minmax(260px,1fr)_1.2fr]">
      <div>
        <svg ref={wheel} viewBox="-210 -210 420 420" tabIndex={0} role="slider" aria-label="Cipher wheel" aria-valuemin={0} aria-valuemax={25} aria-valuenow={shift} aria-valuetext={`Turned ${shift}. Cipher ${letter} reads as ${caesar(letter, -shift)}`}
          className="mx-auto block w-full max-w-[400px] cursor-grab touch-none active:cursor-grabbing" onKeyDown={onKey}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); grab.current = { angle: angleAt(e), turn }; }} onPointerMove={onMove} onPointerUp={() => { grab.current = null; }} onPointerCancel={() => { grab.current = null; }}>
          <Ink w={3.4}>
            <circle r="202" fill={C.mustard} /><circle r="152" fill={C.ivory} /><circle r="102" fill={C.brick} />
            {Array.from({ length: 26 }, (_, i) => <path key={i} d="M0 -202V-152" transform={`rotate(${r2((i + 0.5) * STEP)})`} strokeWidth="1.800" />)}
            {/* the window: one cipher letter, and what lies under it */}
            <g transform={`rotate(${r2(at * STEP)})`}><path d="M-19 -207H19L16 -99H-16Z" fill={C.straw} strokeWidth="5" stroke={C.brick} /></g>
            <g fontFamily="var(--font-type)" fontSize="25" textAnchor="middle" fill={C.ink} stroke="none">{[...ALPHABET].map((l, i) => <text key={l} y="-168" transform={`rotate(${r2(i * STEP)})`}>{l}</text>)}</g>
            <g style={{ transform: `rotate(${r2(turn * STEP)}deg)`, transition: "transform .22s cubic-bezier(.3,1.5,.5,1)" }}>
              {Array.from({ length: 26 }, (_, i) => <path key={i} d="M0 -152V-102" transform={`rotate(${r2((i + 0.5) * STEP)})`} strokeWidth="1.400" />)}
              <g fontFamily="var(--font-title)" fontSize="24" textAnchor="middle" fill={C.brickDark} stroke="none">{[...ALPHABET].map((l, i) => <text key={l} y="-119" transform={`rotate(${r2(i * STEP)})`}>{l}</text>)}</g>
              <circle r="84" fill="none" strokeWidth="2" stroke={C.ivory} strokeDasharray="4 9" /><path d="M-12 -92h24l-12 16Z" fill={C.mustard} strokeWidth="2.400" />
            </g>
            <circle r="34" fill={C.mustard} />
          </Ink>
          <text y="11" textAnchor="middle" fontFamily="var(--font-type)" fontSize="30" fill={C.ink}>{shift}</text>
        </svg>
        <div className="mt-3 flex justify-center gap-3"><button type="button" className="btn btn-plain" onClick={() => set(turn - 1)}>Back one</button><button type="button" className="btn btn-plain" onClick={() => set(turn + 1)}>On one</button></div>
        <p className="mt-3 text-center text-lg">Outer ring, the letter as sent. Inner ring, the letter as meant.</p>
      </div>
      <div>
        <p className="text-lg">{P.intro}</p>
        <div className="mt-4 border-[2.5px] border-ink bg-[#fffdf5] p-5 shadow-[5px_6px_0_rgb(23_38_56/.3)]" style={{ rotate: "-.6deg" }}>
          <p className="sr-only">The letter, as sent: {cipherText}</p>
          <p className="flex flex-wrap gap-x-5 gap-y-3" aria-hidden="true">
            {cipherText.split(" ").map((w, i) => (
              <span key={i} className="flex">{[...w].map((c, k) => (
                <button key={k} type="button" tabIndex={-1} aria-hidden="true" onClick={() => { audio.effect("click"); setLetter(c); }} className={`w-[1.15em] text-center font-type text-[1.35rem] leading-tight ${c === letter ? "bg-mustard" : "hover:bg-straw"}`}>{c}<span className="block font-title text-[1.15rem] text-brick">{caesar(c, -shift)}</span></button>
              ))}</span>
            ))}
          </p>
        </div>
        <p className="mt-4 text-lg" aria-live="polite">Turned {shift} {shift === 1 ? "place" : "places"}: <b className="font-type font-normal">{letter}</b> is read as <b className="font-title text-xl font-normal text-brick">{caesar(letter, -shift)}</b>.</p>
        {solved && sameMessage(plain, P.message)
          ? <p className="mt-4 border-t-2 border-ink pt-4 font-hand text-2xl leading-snug">{P.after}</p>
          : hint ? <p className="mt-4 font-hand text-2xl leading-snug">{P.hint}</p> : <button type="button" className="link mt-4" onClick={() => setHint(true)}>Look at the envelope again</button>}
      </div>
    </div>
  );
}
