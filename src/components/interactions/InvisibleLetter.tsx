"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { invisibleLetter } from "@/content/newspaper";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";

/** A blank page. Warm light brings the writing up, a hand's breadth at a time. */
export function InvisibleLetter({ open, onClose }: { open: boolean; onClose: () => void }) {
  const page = useRef<HTMLDivElement>(null);
  const [lamp, setLamp] = useState({ x: 82, y: 88 });
  const [seen, setSeen] = useState<number[]>([]);
  const [held, setHeld] = useState(false);
  const known = useProgress((s) => s.eggs.includes("invisible-ink"));
  const findEgg = useProgress((s) => s.findEgg);
  const notify = useUi((s) => s.notify);

  const discover = () => {
    if (!findEgg("invisible-ink")) return;
    audio.motif("egg");
    notify({ kind: "egg", title: "The Invisible Ink Letter", text: "Lemon juice, and very good handwriting." });
  };
  const move = (x: number, y: number) => {
    const nx = Math.max(0, Math.min(100, x));
    const ny = Math.max(0, Math.min(100, y));
    setLamp({ x: nx, y: ny });
    const line = Math.floor(((ny - 14) / 72) * invisibleLetter.length);
    if (line < 0 || line >= invisibleLetter.length || seen.includes(line)) return;
    const next = [...seen, line];
    setSeen(next);
    if (next.length === invisibleLetter.length) discover();
  };
  const onPointer = (e: PointerEvent) => {
    const b = page.current!.getBoundingClientRect();
    move(((e.clientX - b.left) / b.width) * 100, ((e.clientY - b.top) / b.height) * 100);
  };
  const onKey = (e: KeyboardEvent) => {
    const d = { ArrowUp: [0, -8], ArrowDown: [0, 8], ArrowLeft: [-8, 0], ArrowRight: [8, 0] }[e.key];
    if (!d) return;
    e.preventDefault();
    move(lamp.x + d[0], lamp.y + d[1]);
  };
  const all = held || known;
  const mask = all ? undefined : `radial-gradient(circle 118px at ${lamp.x}% ${lamp.y}%, #000 35%, transparent 100%)`;

  return (
    <Sheet open={open} onClose={() => { setHeld(false); onClose(); }} title="A blank letter" width={680} sound="drawer">
      <div
        ref={page} tabIndex={0} role="application" aria-label="A blank letter and a lamp. Move the lamp with the arrow keys."
        onPointerMove={onPointer} onPointerDown={onPointer} onKeyDown={onKey}
        className="relative h-[330px] touch-none cursor-none overflow-hidden border-[2.5px] border-ink bg-ivory"
      >
        <div aria-hidden="true" className="absolute inset-0" style={{ background: all ? "#F6DFA6" : `radial-gradient(circle 150px at ${lamp.x}% ${lamp.y}%, #F3CE77 0%, #F6DFA6 45%, transparent 100%)` }} />
        <div className="absolute inset-x-0 top-[14%] grid h-[72%] content-around px-8 font-hand text-[clamp(1.25rem,4.4vw,1.75rem)] leading-tight text-[#74492F]" style={{ maskImage: mask, WebkitMaskImage: mask }} aria-hidden={!all}>
          {invisibleLetter.map((l) => <p key={l}>{l}</p>)}
        </div>
        {!all && (
          <svg viewBox="0 0 60 60" className="pointer-events-none absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2" style={{ left: `${lamp.x}%`, top: `${lamp.y}%` }} aria-hidden="true">
            <circle cx="30" cy="30" r="25" fill="none" stroke="#203448" strokeWidth="3" /><path d="M30 5V0M30 60v-5M5 30H0M60 30h-5" stroke="#203448" strokeWidth="3" />
          </svg>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[26em]">{all ? "It is signed with a small drawing of a post horn." : "Somebody has gone to the trouble of posting nothing. The lamp is warm."}</p>
        {!all && <button type="button" className="btn btn-plain btn-small" onClick={() => { setHeld(true); audio.effect("lamp"); discover(); }}>Hold it all against the lamp</button>}
      </div>
    </Sheet>
  );
}
