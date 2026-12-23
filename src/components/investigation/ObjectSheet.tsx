"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { CloseUps } from "@/components/illustrations/TrainInteriors";
import { Sheet } from "@/components/ui/Sheet";
import { objects, registerRows, type ObjectId, type Spot } from "@/content/cases/missing-telegram";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { useEvidenceNotice } from "./useEvidence";

const W = 800;
const H = 480;
const ZOOM = 2.1;
const LENS = 92;

/**
 * An object under the magnifying glass. The glass can be moved with a finger, a mouse or the arrow keys,
 * and every detail can also be chosen from the list underneath.
 */
export function ObjectSheet({ id, onClose }: { id?: ObjectId; onClose: () => void }) {
  return (
    <Sheet open={Boolean(id)} onClose={onClose} title={id ? objects[id].title : ""} width={900} sound="paper">
      {id && <Examine key={id} id={id} />}
    </Sheet>
  );
}

function Examine({ id }: { id: ObjectId }) {
  const object = objects[id];
  const Art = CloseUps[id];
  const board = useRef<HTMLDivElement>(null);
  const filed = useProgress((s) => s.case001.found.includes(id));
  const found = useProgress((s) => s.case001.found);
  const inspect = useProgress((s) => s.inspectEvidence);
  const collect = useEvidenceNotice();
  const [glass, setGlass] = useState<{ x: number; y: number }>();
  const [seen, setSeen] = useState<string[]>(filed && id !== "register" ? object.spots.map((s) => s.id) : object.spots.filter((s) => s.gives && found.includes(s.gives)).map((s) => s.id));
  const [current, setCurrent] = useState<Spot>();
  const acrostic = found.includes("acrostic");
  const [marked, setMarked] = useState<number[]>(acrostic ? registerRows.map((_, i) => i) : []);

  const look = (spot: Spot) => {
    if (current?.id !== spot.id) {
      setCurrent(spot);
      if (spot.sound) audio.effect(spot.sound);
    }
    if (seen.includes(spot.id)) return;
    const next = [...seen, spot.id];
    setSeen(next);
    if (!spot.sound) audio.effect("scribble");
    if (spot.gives) collect(spot.gives);
    if (id !== "register" && next.length === object.spots.length) {
      collect(id);
      inspect(id);
    }
  };
  const move = (x: number, y: number) => {
    const p = { x: Math.max(0, Math.min(W, x)), y: Math.max(0, Math.min(H, y)) };
    setGlass(p);
    const spot = object.spots.find(({ at: [sx, sy, r] }) => Math.hypot(sx - p.x, sy - p.y) < r);
    if (spot) look(spot);
  };
  const onPointer = (e: PointerEvent) => {
    const b = board.current!.getBoundingClientRect();
    move(((e.clientX - b.left) / b.width) * W, ((e.clientY - b.top) / b.height) * H);
  };
  const onKey = (e: KeyboardEvent) => {
    const d = { ArrowUp: [0, -28], ArrowDown: [0, 28], ArrowLeft: [-28, 0], ArrowRight: [28, 0] }[e.key];
    if (!d) return;
    e.preventDefault();
    const from = glass ?? { x: W / 2, y: H / 2 };
    move(from.x + d[0], from.y + d[1]);
  };
  const markRow = (i: number) => {
    if (marked.includes(i)) return;
    audio.effect("scribble");
    const next = [...marked, i];
    setMarked(next);
    if (next.length === registerRows.length) {
      collect("acrostic");
      inspect("acrostic");
    }
  };

  return (
    <div>
      <div ref={board} tabIndex={0} role="application" aria-label={`${object.title} under a magnifying glass. Use the arrow keys, or the list below.`}
        onPointerMove={onPointer} onPointerDown={onPointer} onPointerLeave={(e) => { if (e.pointerType === "mouse") setGlass(undefined); }} onKeyDown={onKey}
        className="relative cursor-none touch-pan-y border-[2.5px] border-ink">
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" aria-hidden="true">
          {id === "register" ? <CloseUps.register marked={marked} /> : <Art />}
          {glass && (
            <>
              <clipPath id="lens"><circle cx={glass.x} cy={glass.y} r={LENS} /></clipPath>
              <g clipPath="url(#lens)"><g transform={`translate(${glass.x} ${glass.y}) scale(${ZOOM}) translate(${-glass.x} ${-glass.y})`}>{id === "register" ? <CloseUps.register marked={marked} /> : <Art />}</g></g>
              <circle cx={glass.x} cy={glass.y} r={LENS} fill="none" stroke="#203448" strokeWidth="13" /><circle cx={glass.x} cy={glass.y} r={LENS} fill="none" stroke="#D9AB45" strokeWidth="7" />
              <path d={`M${glass.x + 68} ${glass.y + 68}l74 78`} stroke="#203448" strokeWidth="26" strokeLinecap="round" /><path d={`M${glass.x + 74} ${glass.y + 74}l66 70`} stroke="#74492F" strokeWidth="17" strokeLinecap="round" />
            </>
          )}
        </svg>
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5">
        {object.spots.map((s) => (
          <button key={s.id} type="button" className="btn btn-plain btn-small" aria-pressed={current?.id === s.id} onClick={() => { setGlass({ x: s.at[0], y: s.at[1] }); look(s); }}>{s.label}</button>
        ))}
      </div>
      <p className="mt-4 min-h-16 font-title text-xl leading-snug" aria-live="polite">{current?.note ?? "Move the glass over it. Small things matter more than they look."}</p>

      {id === "register" && (
        <section className="mt-3 border-t-2 border-ink pt-4" aria-label="The remarks column">
          <h3 className="text-xl">{acrostic || marked.length === 8 ? "Read downwards, they say HELD HERE." : "Eight remarks. Each begins in violet ink. Underline a letter."}</h3>
          <ol className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {registerRows.map((r, i) => (
              <li key={r.no}><button type="button" aria-pressed={marked.includes(i)} aria-label={`Line ${r.no}: ${r.remark}`} onClick={() => markRow(i)}
                className="w-full border-[2.5px] border-ink bg-paper py-1.5 font-hand text-3xl leading-none text-violet hover:bg-mustard/60 aria-pressed:bg-mustard"><span className="block font-type text-sm text-ink">{r.no}</span>{r.remark[0]}</button></li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
