"use client";

import { useState } from "react";
import { Bollard, CourierDoor, HarbourBackdrop, NoticeBoard, Parcel, PlatformTwo, TelegraphOffice, WetBench } from "@/components/illustrations/HarbourArt";
import { C } from "@/components/illustrations/kit";
import { Pip } from "@/components/illustrations/Pip";
import { Figure, Portrait } from "@/components/illustrations/Portrait";
import { Hotspot } from "@/components/interactions/Hotspot";
import { SymbolMark } from "@/components/interactions/SymbolMark";
import { Sheet } from "@/components/ui/Sheet";
import { useGo } from "@/components/ui/travel";
import { bench, marlowTales, notices, parcel, rennLines } from "@/content/bellhaven";
import type { CharacterId } from "@/content/types";
import { characters } from "@/content/characters";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { PlaceIndex } from "./PlaceIndex";
import { SceneFrame } from "./SceneFrame";

type Open = "marlow" | "renn" | "bench" | "parcel" | "notices";

function Talk({ id, text, more, onMore }: { id: CharacterId; text: string; more?: string; onMore?: () => void }) {
  return (
    <div className="grid gap-6 sm:grid-cols-[190px_1fr]">
      <Portrait id={id} className="w-36 sm:w-full" />
      <div>
        <p className="font-bold text-brick">{characters[id].role}</p>
        <p className="mt-2 font-title text-2xl leading-snug" aria-live="polite">{text}</p>
        {more && <button type="button" className="btn btn-plain mt-5" onClick={onMore}>{more}</button>}
      </div>
    </div>
  );
}

export function Bellhaven() {
  const go = useGo();
  const [open, setOpen] = useState<Open>();
  const [tale, setTale] = useState(0);
  const [step, setStep] = useState(0);
  const opened = useProgress((s) => s.case001.opened);
  const solved = useProgress((s) => s.case001.solved);
  const close = () => setOpen(undefined);

  const things = [
    { label: "Platform two", act: () => setOpen("bench") },
    { label: "Captain Marlow", act: () => setOpen("marlow") },
    { label: "A parcel, ticking", act: () => setOpen("parcel") },
    { label: "Telegraph office", act: () => setOpen("renn") },
    { label: "Notice board", act: () => setOpen("notices") },
    { label: "The Courier: back to the newsroom", act: (el: Element) => go("/newsroom", el) },
  ];

  return (
    <>
      <h1 className="sr-only">Bellhaven harbour</h1>
      <SceneFrame label="Bellhaven harbour in the early light: a station platform, a telegraph office, and a retired captain" focus={0.4}>
        <HarbourBackdrop />
        <PlatformTwo />
        <Hotspot label="The bench on platform two. Wet paint" tag="Wet paint" box={[78, 520, 290, 190]} still onActivate={() => setOpen("bench")}><WetBench /></Hotspot>
        <Bollard />
        <SymbolMark id="anchor" x={468} y={690} size={26} color={C.ivory} faint={0.55} />
        <Hotspot label="Captain Marlow" tag="Captain Marlow" box={[536, 482, 130, 300]} sound="click" onActivate={() => setOpen("marlow")}><g transform="translate(530 440) scale(.61)"><Figure id="marlow" /></g></Hotspot>
        <Hotspot label="A parcel, ticking" tag="It is ticking" box={[706, 670, 160, 116]} sound="paper" onActivate={() => { setStep(0); setOpen("parcel"); }}><Parcel /></Hotspot>
        <Hotspot label="Telegraph office: speak to Odile Renn" tag="Telegraph office" box={[950, 372, 340, 436]} still onActivate={() => setOpen("renn")}><TelegraphOffice /></Hotspot>
        <Hotspot label="Notice board" tag="Notices" box={[1312, 508, 156, 292]} still sound="paper" onActivate={() => setOpen("notices")}><NoticeBoard /></Hotspot>
        <Hotspot label="The Bellhaven Courier: back to the newsroom" tag="Newsroom" box={[1492, 440, 108, 370]} role="link" still sound="latch" onActivate={(el) => go("/newsroom", el)}><CourierDoor /></Hotspot>
        <g transform="translate(872 690)" className="pointer-events-none"><Pip pose="stand" wag /></g>
      </SceneFrame>
      <PlaceIndex title="Bellhaven." hint="Fog until ten." items={things} />

      <Sheet open={open === "marlow"} onClose={close} title="Captain Marlow" width={720} closeLabel="Slip away">
        <Talk id="marlow" text={marlowTales[tale]} more="Go on, Captain" onMore={() => { audio.effect("click"); setTale((tale + 1) % marlowTales.length); }} />
      </Sheet>
      <Sheet open={open === "renn"} onClose={close} title="Odile Renn" width={720} closeLabel="Leave her to it">
        <Talk id="renn" text={solved ? rennLines.after : opened ? rennLines.during : rennLines.before} />
      </Sheet>
      <Sheet open={open === "bench"} onClose={close} title={bench.title} width={620} closeLabel="Do not sit">
        <p className="font-title text-2xl leading-snug">{opened ? bench.during : bench.before}</p>
      </Sheet>
      <Sheet open={open === "parcel"} onClose={close} title="A parcel, ticking" width={620}>
        <p className="min-h-28 font-title text-2xl leading-snug" aria-live="polite">{parcel[step].text}</p>
        {step < parcel.length - 1 && <button type="button" className="btn mt-5" onClick={() => { audio.effect(step === 0 ? "ratchet" : "paper"); setStep(step + 1); }}>{parcel[step + 1].act}</button>}
      </Sheet>
      <Sheet open={open === "notices"} onClose={close} title="Notices" width={720}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {notices.map((n, i) => <li key={n.head} className="border-[2.5px] border-ink bg-paper p-4" style={{ rotate: `${[-0.8, 0.7, 0.5, -1][i]}deg` }}><h3 className="text-2xl">{n.head}</h3><p className="mt-1 text-lg leading-snug">{n.body}</p></li>)}
        </ul>
      </Sheet>
    </>
  );
}
