"use client";

import { useState } from "react";
import { C } from "@/components/illustrations/kit";
import { IllusionBox, LaboratoryBackdrop, MachineInRoom, MachineTable, NotebookUnderJar, PendulumRack, Scope } from "@/components/illustrations/LaboratoryArt";
import { Pip } from "@/components/illustrations/Pip";
import { Figure, Portrait } from "@/components/illustrations/Portrait";
import { Hotspot } from "@/components/interactions/Hotspot";
import { SymbolMark } from "@/components/interactions/SymbolMark";
import { IllusionCabinet } from "@/components/laboratory/Cabinet";
import { Inventions } from "@/components/laboratory/Inventions";
import { LissajousLab } from "@/components/laboratory/LissajousLab";
import { Machine } from "@/components/laboratory/Machine";
import { PendulumWave } from "@/components/laboratory/PendulumWave";
import { Sheet } from "@/components/ui/Sheet";
import { finchAfterSignal, finchLines } from "@/content/puzzles/machine";
import type { ExperimentId } from "@/content/types";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";
import { PlaceIndex } from "./PlaceIndex";
import { SceneFrame } from "./SceneFrame";

type Open = ExperimentId | "finch" | "inventions";

export function Laboratory() {
  const [open, setOpen] = useState<Open>();
  const [line, setLine] = useState(0);
  const signal = useProgress((s) => s.observatory.solved);
  const findEgg = useProgress((s) => s.findEgg);
  const notify = useUi((s) => s.notify);
  const close = () => setOpen(undefined);
  const lines = signal ? [finchAfterSignal, ...finchLines] : finchLines;
  const jar = () => {
    setOpen("inventions");
    if (findEgg("failed-inventions")) { audio.motif("egg"); notify({ kind: "egg", title: "Failed inventions", text: "It was under the jar the whole time. So was a newt, at some point." }); }
  };

  return (
    <>
      <h1 className="sr-only">Professor Finch’s laboratory</h1>
      <SceneFrame label="Professor Finch’s laboratory: a rack of pendulums, a glowing glass, a machine with a teapot on it, and the Professor" focus={0.42}>
        <LaboratoryBackdrop />
        <Hotspot label="The dancing pendulums" tag="The dancing pendulums" box={[50, 392, 440, 360]} still sound="switch" onActivate={() => setOpen("pendulum")}><PendulumRack /></Hotspot>
        <Hotspot label="Professor Finch" tag="Professor Finch" box={[536, 336, 170, 430]} onActivate={() => { setLine(0); setOpen("finch"); }}><g transform="translate(518 306) scale(.82)"><Figure id="finch" /></g></Hotspot>
        <Hotspot label="The mysterious signal: two vibrations and a round glass" tag="The mysterious signal" box={[770, 340, 246, 252]} still sound="switch" onActivate={() => setOpen("lissajous")}><Scope /></Hotspot>
        <Hotspot secret label="A jar, standing on a notebook" sound="paper" box={[944, 180, 90, 78]} onActivate={jar}><NotebookUnderJar /></Hotspot>
        <MachineTable />
        <Hotspot label="The impossible machine" tag="The impossible machine" box={[1066, 338, 400, 262]} still sound="ratchet" onActivate={() => setOpen("machine")}><MachineInRoom /></Hotspot>
        <Hotspot label="The illusion cabinet" tag="The illusion cabinet" box={[1492, 304, 108, 446]} still sound="latch" onActivate={() => setOpen("cabinet")}><IllusionBox /></Hotspot>
        <SymbolMark id="pendulum" x={1230} y={858} size={30} color={C.umber} faint={0.6} />
        <g transform="translate(884 726)" className="pointer-events-none"><Pip pose="sleep" /></g>
      </SceneFrame>
      <PlaceIndex title="The laboratory." hint="Touch things. She does." items={[
        { label: "The dancing pendulums", act: () => setOpen("pendulum") }, { label: "The mysterious signal", act: () => setOpen("lissajous") },
        { label: "The impossible machine", act: () => setOpen("machine") }, { label: "The illusion cabinet", act: () => setOpen("cabinet") },
        { label: "Professor Finch", act: () => { setLine(0); setOpen("finch"); } },
      ]} />

      <Sheet open={open === "pendulum"} onClose={close} title="The dancing pendulums" width={1080} sound="switch" closeLabel="Step back"><PendulumWave /></Sheet>
      <Sheet open={open === "lissajous"} onClose={close} title="The mysterious signal" width={980} sound="switch" closeLabel="Step back"><LissajousLab /></Sheet>
      <Sheet open={open === "machine"} onClose={close} title="The impossible machine" width={1120} sound="ratchet" closeLabel="Step back"><Machine /></Sheet>
      <Sheet open={open === "cabinet"} onClose={close} title="The illusion cabinet" width={940} sound="latch" closeLabel="Close the doors"><IllusionCabinet /></Sheet>
      <Sheet open={open === "finch"} onClose={close} title="Professor Finch" width={700} closeLabel="Let her think">
        <div className="grid gap-6 sm:grid-cols-[190px_1fr]">
          <Portrait id="finch" className="w-36 sm:w-full" />
          <div><p className="font-bold text-brick">Chair of Improbable Mechanics</p><p className="mt-2 min-h-28 font-title text-2xl leading-snug" aria-live="polite">{lines[line % lines.length]}</p><button type="button" className="btn btn-plain mt-4" onClick={() => { audio.effect("click"); setLine(line + 1); }}>And?</button></div>
        </div>
      </Sheet>
      <Inventions open={open === "inventions"} onClose={close} />
    </>
  );
}
