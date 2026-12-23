"use client";

import Link from "next/link";
import { useState } from "react";
import { C, Ink } from "@/components/illustrations/kit";
import { Dish, Dome, ObservatorySky, Peak, Pine } from "@/components/illustrations/Landscapes";
import { Pip } from "@/components/illustrations/Pip";
import { Figure } from "@/components/illustrations/Portrait";
import { Hotspot } from "@/components/interactions/Hotspot";
import { SymbolMark } from "@/components/interactions/SymbolMark";
import { Explanation } from "@/components/observatory/Explanation";
import { NightFigures } from "@/components/observatory/NightFigures";
import { SignalFold } from "@/components/observatory/SignalFold";
import { Sheet } from "@/components/ui/Sheet";
import { arrival, roofLetter } from "@/content/cases/whispering-signal";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { PlaceIndex } from "./PlaceIndex";
import { SceneFrame } from "./SceneFrame";

type Open = "signal" | "glass" | "finch" | "roof" | "star";

const Relay = ({ big = false }: { big?: boolean }) => (
  <Ink w={big ? 3 : 2.6}>
    <path d="M0 0V-46" strokeWidth="5" /><path d="M-20 0H20V34H-20Z" fill={C.mustard} /><path d="M-13 7H13V26H-13Z" fill={C.ivory} strokeWidth="1.800" /><path d="M0 16l5-5" strokeWidth="2" /><path d="M-30 34H30" strokeWidth="5" />
    <g transform="translate(0 -46)"><g className="a-spin" style={{ ["--t" as string]: "6s" }}>{[0, 120, 240].map((d) => <path key={d} d="M0 0-7-24a7 7 0 0 1 14 0Z" fill={C.brick} transform={`rotate(${d})`} strokeWidth="2" />)}</g><circle r="4" fill={C.ink} /></g>
  </Ink>
);

export function Observatory() {
  const [open, setOpen] = useState<Open>();
  const obs = useProgress((s) => s.observatory);
  const close = (id: Open) => () => setOpen((o) => (o === id ? undefined : o));
  const next = !obs.period ? arrival.signal : obs.figures < 4 ? arrival.figures : !obs.predicted ? arrival.predict : !obs.message ? arrival.pulses : !obs.solved ? arrival.explain : arrival.done;

  return (
    <>
      <h1 className="sr-only">The Whispering Observatory</h1>
      <SceneFrame label="The Whispering Observatory on its summit, under more stars than seems necessary" focus={0.52} overlay={
        <p className="pointer-events-none absolute bottom-5 left-5 z-10 hidden max-w-sm border-[2.5px] border-ink bg-ivory px-4 py-3 font-hand text-xl leading-snug lg:block">{next}</p>
      }>
        <ObservatorySky />
        <Hotspot label="Vesperine, the star everyone blames" tag="Vesperine" box={[1002, 104, 70, 70]} still tagSide="bottom" onActivate={() => setOpen("star")}><path className="a-flicker" d="M1037 104l7 28 28 7-28 7-7 28-7-28-28-7 28-7Z" fill={C.ivory} /></Hotspot>
        <Ink w={3}><Peak x={-200} y={900} w={760} h={420} fill={C.slate} seed={3} /><Peak x={1080} y={900} w={760} h={360} fill={C.slate} seed={8} /><path d="M0 930C240 800 420 730 560 716H1090C1250 730 1400 810 1620 930Z" fill={C.snow} /><path d="M0 930C360 830 700 850 980 806S1400 850 1620 930Z" fill={C.mist} stroke="none" opacity=".7" /></Ink>
        <Hotspot label="Inside: the round glass" tag={obs.period ? "The round glass" : "The glass is warming up"} box={[560, 420, 306, 316]} still sound="latch" onActivate={() => setOpen("glass")}><Ink w={3}><Dome x={760} y={724} /></Ink></Hotspot>
        <Hotspot label={obs.solved ? "The box on the roof" : "A small box on the roof. Probably a lightning conductor"} tag={obs.solved ? "The relay" : "Probably a lightning conductor"} box={[862, 336, 72, 112]} still onActivate={() => setOpen("roof")}><g transform="translate(898 410)"><Relay /></g></Hotspot>
        <Hotspot label="The dish: read what it has recorded" tag="The dish" box={[970, 452, 306, 292]} still sound="switch" onActivate={() => setOpen("signal")}><Ink w={3}><Dish x={1120} y={742} s={0.95} /></Ink></Hotspot>
        <Hotspot label="Professor Finch, and the night log" tag="Professor Finch" box={[420, 548, 110, 250]} onActivate={() => setOpen("finch")}><g transform="translate(408 524) scale(.49)"><Figure id="finch" /></g></Hotspot>
        <SymbolMark id="star" x={1328} y={824} size={30} color={C.slate} faint={0.6} />
        <Ink w={3}><Pine x={120} y={930} s={1.9} /><Pine x={270} y={940} s={1.2} /><Pine x={1500} y={930} s={1.7} /></Ink>
        <g transform="translate(560 766) scale(.8)" className="pointer-events-none"><Pip pose={obs.solved ? "stand" : "alert"} wag={obs.solved} /></g>
      </SceneFrame>
      <PlaceIndex title="Mount Aldric." hint={next} items={[
        { label: "The dish, and its recording", act: () => setOpen("signal") }, { label: "Inside: the round glass", act: () => setOpen("glass") },
        { label: "Professor Finch, and the night log", act: () => setOpen("finch") }, { label: "Vesperine, a star", act: () => setOpen("star") }, { label: "A small box on the roof", act: () => setOpen("roof") },
      ]} />

      <Sheet open={open === "signal"} onClose={close("signal")} title="What the dish heard" width={900} sound="switch" closeLabel="Step outside"><SignalFold /></Sheet>
      <Sheet open={open === "glass"} onClose={close("glass")} title="The round glass" width={980} sound="switch" closeLabel="Step outside">
        {obs.period ? <NightFigures /> : <p className="font-title text-2xl leading-snug">The glass shows a glowing tangle. The operator’s card says: <span className="font-hand">“Set the beat first. The dish has the recording.”</span></p>}
      </Sheet>
      <Sheet open={open === "finch"} onClose={close("finch")} title="The night log" width={1080} closeLabel="Close the log">
        {obs.message ? <Explanation onRoof={() => { audio.effect("latch"); setOpen("roof"); }} /> : <p className="font-title text-2xl leading-snug">“A star,” says Professor Finch, before you can ask. “Vesperine. It whispers at nine every night. Go and see what it says, and then we shall write to it.”</p>}
      </Sheet>
      <Sheet open={open === "star"} onClose={close("star")} title="Vesperine" width={560} closeLabel="Look away"><p className="font-title text-2xl leading-snug">{arrival.star}</p></Sheet>
      <Sheet open={open === "roof"} onClose={close("roof")} title={obs.solved ? "The box on the roof" : "A small box"} width={obs.solved ? 900 : 560} sound="latch" closeLabel="Climb down">
        {obs.solved ? (
          <div className="grid gap-8 sm:grid-cols-[1fr_1.4fr]">
            <div className="border-[2.5px] border-ink bg-midnight"><svg viewBox="-70 -100 140 190" className="block w-full" role="img" aria-label="A brass relay wound by three little sails"><g fill={C.ivory}>{[[-50, -70], [40, -84], [56, -30], [-58, 0], [30, 4], [-34, -36]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.400" />)}</g><path d="M-70 60C-30 34 30 34 70 60V90H-70Z" fill={C.forest} /><g transform="translate(0 8) scale(1.05)"><Relay big /></g></svg></div>
            <div>
              <div className="border-[2.5px] border-ink bg-[#fffdf5] p-5 font-hand text-[1.45rem] leading-snug shadow-[5px_6px_0_rgb(23_38_56/.3)]" style={{ rotate: ".6deg" }}>{roofLetter.map((l, i) => <p key={i} className={i === roofLetter.length - 1 ? "mt-3 text-right" : "mt-1.5"}>{l}</p>)}</div>
              <p className="mt-6 text-lg leading-snug">{arrival.after}</p>
              <div className="mt-5 flex flex-wrap gap-3"><Link href="/journal" className="btn">Write it in the journal</Link><Link href="/newsroom" className="btn btn-plain">Back to the newsroom</Link></div>
            </div>
          </div>
        ) : <p className="font-title text-2xl leading-snug">{arrival.roof}</p>}
      </Sheet>
    </>
  );
}
