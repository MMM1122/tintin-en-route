"use client";

import { useState } from "react";
import { Portrait } from "@/components/illustrations/Portrait";
import { Sheet } from "@/components/ui/Sheet";
import { witnesses } from "@/content/cases/missing-telegram";
import { characters } from "@/content/characters";
import { audio } from "@/lib/audio-engine";
import { lineAvailable } from "@/lib/reasoning-engine";
import { useProgress } from "@/store/progress";
import { useEvidenceNotice } from "./useEvidence";

export type WitnessId = keyof typeof witnesses;

export function WitnessSheet({ id, onClose }: { id?: WitnessId; onClose: () => void }) {
  return (
    <Sheet open={Boolean(id)} onClose={onClose} title={id ? characters[id].name : ""} width={860} sound="click" closeLabel="Thank them">
      {id && <Interview key={id} id={id} />}
    </Sheet>
  );
}

function Interview({ id }: { id: WitnessId }) {
  const w = witnesses[id];
  const [said, setSaid] = useState<string>();
  const found = useProgress((s) => s.case001.found);
  const asked = useProgress((s) => s.case001.asked);
  const { ask, inspectEvidence } = useProgress.getState();
  const collect = useEvidenceNotice();
  const line = w.lines.find((l) => l.id === said);

  return (
    <div className="grid gap-6 sm:grid-cols-[220px_1fr]">
      <div className="flex items-end gap-4 sm:block">
        <Portrait id={id} className="w-32 shrink-0 sm:w-full" />
        <p className="leading-tight sm:mt-3"><b>{characters[id].role}</b><br />{characters[id].caption}</p>
      </div>
      <div>
        {/* speech balloon */}
        <div className="relative min-h-44 border-[2.5px] border-ink bg-[#fffdf5] p-5" aria-live="polite">
          <svg viewBox="0 0 40 40" className="absolute top-10 -left-[30px] hidden h-8 w-8 sm:block" aria-hidden="true"><path d="M40 4 4 22 40 32Z" fill="#fffdf5" stroke="#203448" strokeWidth="3" strokeLinejoin="round" /><path d="M39.500 6V30" stroke="#fffdf5" strokeWidth="4" /></svg>
          <p className="font-hand text-[1.45rem] leading-snug">{line ? line.answer : w.greeting}</p>
        </div>
        <ul className="mt-5 grid gap-2.5">
          {w.lines.filter((l) => lineAvailable(l, found)).map((l) => (
            <li key={l.id}>
              <button type="button" aria-pressed={said === l.id}
                className={`w-full border-[2.5px] border-ink px-4 py-2.5 text-left font-bold hover:bg-mustard aria-pressed:bg-mustard ${asked.includes(l.id) ? "bg-paper" : "bg-ivory shadow-[3px_4px_0_var(--color-ink)]"}`}
                onClick={() => {
                  audio.effect("type");
                  setSaid(l.id);
                  ask(l.id);
                  if (l.gives) { collect(l.gives); inspectEvidence(l.gives); }
                }}>{l.ask}</button>
            </li>
          ))}
        </ul>
        {w.lines.some((l) => !lineAvailable(l, found)) && <p className="mt-4 font-hand text-lg">There is something else to ask, once you know what it is.</p>}
      </div>
    </div>
  );
}
