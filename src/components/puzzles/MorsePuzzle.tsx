"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { C, Ink, r2 } from "@/components/illustrations/kit";
import { morsePuzzle as P } from "@/content/puzzles";
import { audio } from "@/lib/audio-engine";
import { dotSeconds, fromMorse, markFor, morseTimeline, sameMessage, toMorse } from "@/lib/cipher-engine";
import { useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";
import { Codebook, Marks } from "./Codebook";

const STATION = 63;
/** What else is on the air tonight. */
const stations: { at: number; text: string }[] = [
  { at: 12, text: "“…and in Karst, the fog is expected to continue being fog.”" },
  { at: 28, text: "An orchestra, tuning up. It has been tuning up for an hour." },
  { at: 44, text: "“…two eggs, separately. Not from each other. From the shells.”" },
  { at: 86, text: "Very faint, very regular. It seems to come from the mountains." },
];

export function MorsePuzzle() {
  const solved = useProgress((s) => s.ciphers.includes("morse"));
  const solveCipher = useProgress((s) => s.solveCipher);
  const notify = useUi((s) => s.notify);
  const [dial, setDial] = useState(solved ? STATION : 20);
  const [wpm, setWpm] = useState(8);
  const [sending, setSending] = useState(false);
  const [lamp, setLamp] = useState(false);
  const [heard, setHeard] = useState(solved ? 99 : -1);
  const [asText, setAsText] = useState(false);
  const [guess, setGuess] = useState("");
  const [wrong, setWrong] = useState(false);
  const strength = Math.exp(-(((dial - STATION) / 5) ** 2));
  const tuned = strength > 0.8;
  const other = stations.find((s) => Math.abs(s.at - dial) <= 2);
  const letters = useMemo(() => toMorse(P.message).split(" / ").map((w) => w.split(" ")), []);

  useEffect(() => () => audio.stopMorse(), []);

  const play = () => {
    if (sending) { audio.stopMorse(); setSending(false); setLamp(false); return; }
    setSending(true);
    setHeard(-1);
    audio.sendMorse(morseTimeline(P.message), dotSeconds(wpm), (letter, on) => { setLamp(on); setHeard((h) => Math.max(h, letter)); }, () => { setSending(false); setLamp(false); setHeard(99); });
  };
  const check = () => {
    const ok = sameMessage(guess, P.message);
    setWrong(!ok);
    if (!ok) return audio.effect("thud");
    if (solveCipher("morse")) { audio.motif("cipher"); notify({ kind: "solved", title: P.title, text: "Decoded." }); }
  };

  return (
    <div className="grid items-start gap-7 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <p className="mb-4 text-lg">{P.intro}</p>
        {/* the tuning dial */}
        <div className="border-[2.5px] border-ink bg-[#74492F] p-3 sm:p-4">
          <svg viewBox="0 0 500 150" className="block w-full" aria-hidden="true">
            <Ink w={3}>
              <path d="M6 6H494V144H6Z" fill={tuned ? C.straw : C.sand} />
              {Array.from({ length: 41 }, (_, i) => <path key={i} d={`M${30 + i * 11} 118v${i % 5 ? -10 : -20}`} strokeWidth={i % 5 ? 1.8 : 3} />)}
              <g fontFamily="var(--font-type)" fontSize="15" fill={C.ink} stroke="none" textAnchor="middle">{[0, 25, 50, 75, 100].map((n) => <text key={n} x={30 + n * 4.4} y="88">{n}</text>)}</g>
              <g fontFamily="var(--font-hand)" fontSize="19" fill={C.ink} stroke="none"><text x="66" y="54">Karst</text><text x="146" y="38">Opera</text><text x="222" y="54">Kitchen</text><text x="396" y="42">?</text></g>
              <path d={`M${r2(30 + dial * 4.4)} 16V134`} stroke={C.brick} strokeWidth="5" />
              <circle cx="466" cy="32" r="13" fill={lamp ? C.brick : C.umber} />
            </Ink>
          </svg>
          <label className="mt-2 block font-bold text-ivory">Tuning
            <input type="range" min={0} max={100} value={dial} aria-valuetext={`${dial}. ${tuned ? "Clear tapping" : other ? "A voice" : "Static"}`} onChange={(e) => { audio.effect("ratchet"); if (sending) { audio.stopMorse(); setSending(false); setLamp(false); } setDial(Number(e.target.value)); }} />
          </label>
        </div>
        <p className="mt-3 min-h-8 font-hand text-xl" aria-live="polite">{tuned ? "Tapping. Clear as a teaspoon." : other ? other.text : strength > 0.2 ? "Static, and behind it, something patient." : "Static."}</p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="button" className="btn" disabled={!tuned} onClick={play}>{sending ? "Stop" : heard >= 0 ? "Play it again" : "Listen"}</button>
          <label className="flex min-w-52 flex-1 items-center gap-3 font-bold">Speed<input type="range" min={4} max={18} value={wpm} disabled={sending} aria-valuetext={`${wpm} words a minute`} onChange={(e) => setWpm(Number(e.target.value))} /></label>
        </div>

        {/* paper tape */}
        <div className="mt-4 border-y-[2.5px] border-ink bg-[#fffdf5] px-3 py-3" aria-live="off">
          {heard < 0 ? <p className="font-hand text-lg opacity-80">The tape is blank until you listen.</p> : (
            <p className="flex flex-wrap items-center gap-x-8 gap-y-3" role="group" aria-label="The signal on paper tape">
              {letters.map((word, w) => {
                const before = letters.slice(0, w).reduce((n, x) => n + x.length, 0);
                return <span key={w} className="flex flex-wrap gap-x-5 gap-y-2">{word.map((code, i) => <span key={i} className={before + i <= heard ? "" : "opacity-0"}>{asText ? <span className="font-type text-2xl tracking-widest">{code}</span> : <Marks code={code} className="h-4" />}</span>)}</span>;
              })}
            </p>
          )}
        </div>
        <div className="mt-2 flex flex-wrap gap-x-5"><button type="button" className="link" aria-pressed={asText} onClick={() => setAsText(!asText)}>{asText ? "Show the ink" : "Show dots and dashes as text"}</button>{heard < 0 && tuned && <button type="button" className="link" onClick={() => setHeard(99)}>Print the tape without sound</button>}</div>

        {solved ? <Reply /> : (
          <form className="mt-5" onSubmit={(e) => { e.preventDefault(); check(); }}>
            <label className="font-bold" htmlFor="morse-answer">What does it say?</label>
            <div className="mt-1.5 flex gap-3"><input id="morse-answer" className="field font-type !text-xl uppercase" autoComplete="off" autoCapitalize="characters" value={guess} onChange={(e) => { setGuess(e.target.value); setWrong(false); }} /><button type="submit" className="btn shrink-0">Write it down</button></div>
            <p className="mt-2 min-h-7" aria-live="polite">{wrong ? "Not quite. Two words. Slow it down and take it letter by letter." : ""}</p>
          </form>
        )}
      </div>
      <Codebook />
    </div>
  );
}

const DOT_MS = 130;

/** Answer on the key: hold for a dash, tap for a dot. Two plain buttons do the same without timing. */
function Reply() {
  const [code, setCode] = useState("");
  const [held, setHeld] = useState(false);
  const [done, setDone] = useState(false);
  const downAt = useRef(0);
  const gap = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => { clearTimeout(gap.current); audio.keyUp(); }, []);

  const endLetter = () => setCode((c) => (c && !c.endsWith(" ") ? `${c} ` : c));
  const mark = (m: "." | "-") => {
    clearTimeout(gap.current);
    const next = code + m;
    setCode(next);
    if (sameMessage(fromMorse(next), P.reply)) {
      setDone(true);
      setTimeout(() => audio.effect("bell"), 700);
    }
  };
  const press = () => {
    if (held || done) return;
    clearTimeout(gap.current);
    downAt.current = performance.now();
    setHeld(true);
    audio.keyDown();
  };
  const release = () => {
    if (!held) return;
    setHeld(false);
    audio.keyUp();
    mark(markFor(performance.now() - downAt.current, DOT_MS));
    gap.current = setTimeout(endLetter, 850);
  };
  const text = fromMorse(code);

  return (
    <section className="mt-6 border-t-[2.5px] border-ink pt-5">
      <p className="font-title text-3xl text-brick">{P.message}</p>
      <p className="mt-2 text-lg">{P.replyPrompt}</p>
      <div className="mt-3 flex flex-wrap items-center gap-5">
        <button type="button" aria-label="Morse key. Tap for a dot, hold for a dash" className="touch-none select-none"
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); press(); }} onPointerUp={release} onPointerCancel={release} onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); press(); } }} onKeyUp={(e) => { if (e.key === " " || e.key === "Enter") release(); }} onBlur={release}>
          <svg viewBox="0 0 260 120" className="w-64" aria-hidden="true">
            <Ink w={3.4}><path d="M10 88H250V112H10Z" fill={C.walnut} /><path d="M120 88V64" strokeWidth="10" /><g transform={`rotate(${held ? 5 : -3} 120 62)`}><path d="M34 62H206" strokeWidth="16" /><path d="M34 62H206" strokeWidth="8" stroke={C.mustard} /><path d="M192 34h44v20h-44ZM206 54h16v10h-16Z" fill={C.brick} /></g><path d="M206 88v-10" strokeWidth="8" /><path d="M40 88v-12" strokeWidth="8" /></Ink>
          </svg>
        </button>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-plain btn-small" disabled={done} onClick={() => mark(".")}>Dot</button><button type="button" className="btn btn-plain btn-small" disabled={done} onClick={() => mark("-")}>Dash</button>
          <button type="button" className="btn btn-plain btn-small" disabled={done || !code} onClick={() => { clearTimeout(gap.current); endLetter(); }}>Next letter</button><button type="button" className="btn btn-plain btn-small" disabled={!code} onClick={() => { clearTimeout(gap.current); setCode(""); setDone(false); }}>Start again</button>
        </div>
      </div>
      <p className="mt-3 flex min-h-10 items-center gap-4" aria-live="polite"><span className="font-type text-2xl">{code || " "}</span><span className="font-title text-2xl">{text}</span></p>
      {done && <p className="font-hand text-2xl leading-snug" aria-live="polite">{P.response}</p>}
    </section>
  );
}
