"use client";

import { useState } from "react";
import { C, Ink, r2 } from "@/components/illustrations/kit";
import { Telegram } from "@/components/illustrations/Telegram";
import { Sheet } from "@/components/ui/Sheet";
import { midnightTelegram } from "@/content/newspaper";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";

/** The office clock can be persuaded. At midnight, real or otherwise, something arrives. */
export function ClockSheet({ open, onClose, start }: { open: boolean; onClose: () => void; start: number }) {
  const [turned, setTurned] = useState<number>();
  const [arrived, setArrived] = useState(false);
  const known = useProgress((s) => s.eggs.includes("midnight-visitor"));
  const findEgg = useProgress((s) => s.findEgg);
  const minutes = turned ?? start;
  const atMidnight = minutes % 720 === 0;
  const h = Math.floor(minutes / 60) % 12 || 12;
  const m = minutes % 60;

  const turn = (v: number) => {
    if (v !== minutes) audio.effect("ratchet");
    setTurned(v);
  };
  const letGo = () => {
    if (minutes % 720 !== 0) return;
    setArrived(true);
    audio.effect("bell");
    if (findEgg("midnight-visitor")) setTimeout(() => audio.motif("egg"), 500);
  };

  return (
    <Sheet open={open} onClose={() => { setTurned(undefined); setArrived(false); onClose(); }} title="The office clock" width={820} sound="click">
      <div className="grid items-center gap-8 md:grid-cols-[250px_1fr]">
        <svg viewBox="0 0 220 220" className="mx-auto w-full max-w-[250px]" role="img" aria-label={`The clock says ${h}:${String(m).padStart(2, "0")}`}>
          <Ink w={4}>
            <circle cx="110" cy="110" r="102" fill={C.oak} /><circle cx="110" cy="110" r="84" fill={C.ivory} />
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M110 34v${i % 3 ? 9 : 17}`} strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${i * 30} 110 110)`} />)}
            <path d="M110 118V68" strokeWidth="9" transform={`rotate(${r2(minutes / 2)} 110 110)`} /><path d="M110 122V44" strokeWidth="5" transform={`rotate(${m * 6} 110 110)`} />
            <circle cx="110" cy="110" r="8" fill={C.brick} />
          </Ink>
        </svg>
        <div>
          {arrived || known ? (
            <>
              <Telegram lines={midnightTelegram} from="unknown" to="whoever is still up" />
              <p className="mt-4 font-hand text-xl">There are wet footprints by the door, going out.</p>
            </>
          ) : (
            <>
              <label className="block">
                <span className="font-title text-2xl">Turn the hands</span>
                <input type="range" min={0} max={720} step={5} value={minutes} className="mt-3" aria-valuetext={`${h}:${String(m).padStart(2, "0")}`}
                  onChange={(e) => turn(Number(e.target.value))} />
              </label>
              <button type="button" className="btn mt-4" onClick={letGo}>Let go</button>
              <p className="mt-4 text-lg">{turned === undefined ? "It keeps good time. It would not mind being asked to keep a different one." : atMidnight ? "The room holds its breath." : "Nothing in particular happens at this hour."}</p>
            </>
          )}
        </div>
      </div>
    </Sheet>
  );
}
