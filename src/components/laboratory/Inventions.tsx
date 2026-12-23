"use client";

import { useState, type ReactNode } from "react";
import { C, Ink } from "@/components/illustrations/kit";
import { Sheet } from "@/components/ui/Sheet";
import { failedInventions } from "@/content/easter-eggs";
import { audio } from "@/lib/audio-engine";

const drawings: Record<(typeof failedInventions)[number]["id"], ReactNode> = {
  compass: <><circle cx="150" cy="116" r="78" fill={C.mustard} /><circle cx="150" cy="116" r="62" fill={C.ivory} /><path d="M140 28h20v14h-20Z" fill={C.ochre} /><g transform="rotate(118 150 116)"><path className="a-sway o-center" d="M150 82l10 34-10 34-10-34Z" fill={C.paper} /><path className="a-sway" style={{ transformOrigin: "50% 100%", transformBox: "fill-box" }} d="M150 82l10 34h-20Z" fill={C.brick} /></g><g fontFamily="var(--font-hand)" fontSize="14" fill={C.ink} stroke="none" textAnchor="middle"><text x="150" y="74">letters</text><text x="182" y="148">dishes</text><text x="116" y="148">sorry</text></g></>,
  curiosity: <><path d="M40 60H260V186H40Z" fill={C.oak} /><path d="M66 150a84 76 0 0 1 168 0Z" fill={C.ivory} /><path d="M150 150 214 72" stroke={C.brick} strokeWidth="6" /><path d="M214 72l18-6-4 18 22 2" fill="none" /><g fontFamily="var(--font-hand)" fontSize="16" fill={C.ink} stroke="none"><text x="76" y="142">hm</text><text x="130" y="102">oh?</text><text x="180" y="132">why</text></g><path d="M60 166h60M60 176h40" strokeWidth="2" /></>,
  umbrella: <><path d="M44 116C54 36 246 36 256 116q-26-18-53 0-26-18-53 0-26-18-53 0-27-18-53 0Z" fill={C.brick} /><path d="M97 116C110 70 130 56 150 50M203 116C190 70 170 56 150 50" fill="none" /><path d="M150 50V34M150 112v78c0 20-28 20-28 2" fill="none" strokeWidth="6" /><path d="M176 134h92v44h-92Z" fill={C.ivory} /><text x="222" y="154" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="16" fill={C.ink} stroke="none">yesterday:</text><text x="222" y="171" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="16" fill={C.ink} stroke="none">it rained</text></>,
  overconfidence: <><path d="M80 100H230V190H80Z" fill={C.forest} /><path d="M118 100V58h70v42Z" fill={C.moss} /><circle className="a-flicker" cx="153" cy="44" r="16" fill={C.brick} /><path d="M80 130C40 130 40 80 22 70M230 130c34 0 40-40 56-46" fill="none" strokeWidth="4" /><circle cx="116" cy="146" r="22" fill={C.ivory} /><path d="M116 146l14-12" strokeWidth="4" /><path d="M150 128h66v36h-66Z" fill={C.ivory} /><text x="183" y="151" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="17" fill={C.ink} stroke="none">I am fine</text></>,
  teaspoon: <><path d="M34 176 150 186 266 172" fill="none" strokeWidth="2" strokeDasharray="4 8" /><path d="M66 158C50 144 60 118 84 116s36 20 22 34l110-74 12 10-116 76c-14 16-34 8-46-4Z" fill={C.steel} opacity=".45" strokeDasharray="7 8" /><path d="M210 56q10-10 0-22M228 64q18-16 4-40" fill="none" strokeWidth="2" opacity=".5" /><path d="M200 26l42 42" stroke={C.brick} strokeWidth="6" /></>,
  alarm: <><path d="M88 52 66 30M212 52l22-22M96 182l-16 18M204 182l16 18" strokeWidth="9" /><circle cx="150" cy="116" r="76" fill={C.sky} /><circle cx="150" cy="116" r="60" fill={C.ivory} /><path d="M112 46a28 22 0 0 1 40-8ZM188 46a28 22 0 0 0-40-8Z" fill={C.mustard} /><path d="M124 112q8 8 16 0M160 112q8 8 16 0" fill="none" strokeWidth="4" /><path d="M140 140q10 8 20 0" fill="none" /><g fontFamily="var(--font-hand)" fontSize="22" fill={C.ink} stroke="none"><text x="228" y="86">no,</text><text x="224" y="108">after you</text></g></>,
};

export function Inventions({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [page, setPage] = useState(0);
  const item = failedInventions[page];
  const turn = (d: number) => { audio.effect("page"); setPage((page + d + failedInventions.length) % failedInventions.length); };
  return (
    <Sheet open={open} onClose={onClose} title="Failed inventions, volume four" width={720} sound="page" closeLabel="Put the jar back">
      <div key={page} className="unfold border-[2.5px] border-ink bg-[#fffdf5] p-5 sm:p-7">
        <svg viewBox="0 0 300 212" className="mx-auto block w-full max-w-md" aria-hidden="true"><Ink w={3.2}>{drawings[item.id]}</Ink></svg>
        <h3 className="mt-3 text-3xl">{item.name}</h3>
        <p className="mt-1 min-h-16 font-hand text-2xl leading-snug" aria-live="polite">{item.note}</p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4"><button type="button" className="btn btn-plain max-sm:px-3" onClick={() => turn(-1)}>Back</button><p className="shrink-0 font-type">{page + 1} of {failedInventions.length}</p><button type="button" className="btn btn-plain" onClick={() => turn(1)}>Turn the page</button></div>
    </Sheet>
  );
}
