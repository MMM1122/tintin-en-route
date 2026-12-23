"use client";

import { useState, type ReactNode } from "react";
import { C, Ink } from "@/components/illustrations/kit";
import { Sheet } from "@/components/ui/Sheet";
import { pipCollection } from "@/content/easter-eggs";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";

const things: Record<(typeof pipCollection)[number]["id"], ReactNode> = {
  button: <><circle cx="50" cy="50" r="27" fill={C.mustard} /><circle cx="50" cy="50" r="19" fill="none" /><path d="M43 43v.1M57 43v.1M43 57v.1M57 57v.1" strokeWidth="6" /></>,
  glove: <path d="M34 84V56C22 48 18 38 24 34s12 6 16 10l-4-24c0-6 8-6 9 0l4 18 1-24c1-6 9-6 9 0l0 24 5-20c2-6 9-4 8 2l-4 24 6-10c4-5 9-2 7 3L66 62V84Z" fill={C.brick} />,
  ticket: <g transform="rotate(-12 50 50)"><path d="M14 32H86v12a6 6 0 0 0 0 12v12H14V56a6 6 0 0 0 0-12Z" fill={C.straw} /><path d="M66 32v36" strokeDasharray="4 5" /><path d="M24 44h32M24 54h22" /></g>,
  splinter: <g transform="rotate(24 50 50)"><path d="M42 12 58 20 60 78 50 92 44 76 38 60Z" fill={C.oak} /><path d="M42 12 58 20 59 52 40 46Z" fill={C.forest} /></g>,
  stick: <path d="M14 70 38 56 34 42 44 52 84 28 88 34 48 60 18 78Z" fill={C.walnut} />,
  eraser: <g transform="rotate(38 50 50)"><path d="M42 18H58V72L50 88 42 72Z" fill={C.mustard} /><path d="M42 18H58V28H42Z" fill={C.rose} /><path d="M42 72h16" /></g>,
};

export function PipBasket({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [picked, setPicked] = useState<string>();
  const has = useProgress((s) => s.case001.found.includes("splinter"));
  const findEvidence = useProgress((s) => s.findEvidence);
  const notify = useUi((s) => s.notify);
  const item = pipCollection.find((i) => i.id === picked);

  return (
    <Sheet open={open} onClose={onClose} title="Pip’s collection" width={760} closeLabel="Leave it as it was">
      <p className="mb-5 font-hand text-xl">He watches you look. He has counted them.</p>
      <ul className="grid grid-cols-3 gap-3 sm:gap-4">
        {pipCollection.map((i) => (
          <li key={i.id}>
            <button type="button" aria-pressed={picked === i.id} onClick={() => { audio.effect("click"); setPicked(i.id); }}
              className="w-full border-[2.5px] border-ink bg-paper p-2 hover:bg-mustard/50 aria-pressed:bg-mustard">
              <svg viewBox="0 0 100 100" className="mx-auto h-20 w-20 sm:h-28 sm:w-28" aria-hidden="true"><Ink w={3.2}>{things[i.id]}</Ink></svg>
              <span className="block text-base leading-tight font-bold">{i.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex min-h-16 flex-wrap items-center justify-between gap-4" aria-live="polite">
        <p className="max-w-[30em] text-xl">{item?.note ?? "Everything smells faintly of harbour."}</p>
        {item?.id === "splinter" && (
          <button type="button" className="btn" disabled={has} onClick={() => {
            if (!findEvidence("splinter")) return;
            audio.motif("clue");
            notify({ kind: "clue", title: "A splinter, courtesy of Pip", text: "Filed with the evidence. He would like it back." });
          }}>{has ? "Borrowed" : "Borrow it"}</button>
        )}
      </div>
    </Sheet>
  );
}
