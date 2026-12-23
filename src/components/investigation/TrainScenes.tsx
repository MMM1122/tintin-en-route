"use client";

import { C, Ink } from "@/components/illustrations/kit";
import { Pip } from "@/components/illustrations/Pip";
import { Bust, Figure } from "@/components/illustrations/Portrait";
import {
  BoltedDoor, Clipboard, CompartmentArt, CorridorArt, FloorCase, FoldingTable, MailVanArt, RuleNotice, SeatedCase, TableEnvelope, WireDesk,
} from "@/components/illustrations/TrainInteriors";
import { Hotspot } from "@/components/interactions/Hotspot";
import { SymbolMark } from "@/components/interactions/SymbolMark";
import { SceneFrame } from "@/components/environments/SceneFrame";
import { PlaceIndex } from "@/components/environments/PlaceIndex";
import type { ObjectId } from "@/content/cases/missing-telegram";
import type { WitnessId } from "./WitnessSheet";

export type Car = "compartment" | "corridor" | "mailvan";
export const cars: { id: Car; name: string }[] = [
  { id: "mailvan", name: "Mail van" },
  { id: "corridor", name: "Corridor" },
  { id: "compartment", name: "Compartment 4" },
];

interface SceneProps {
  examine: (id: ObjectId) => void;
  talk: (id: WitnessId) => void;
  wire: () => void;
  walk: (car: Car) => void;
}

export function Compartment({ examine, talk, walk }: SceneProps) {
  return (
    <>
      <SceneFrame label="Compartment 4, at ten past one in the morning. A frozen window, an open briefcase, and a very unhappy courier" focus={0.5}>
        <CompartmentArt />
        <Hotspot label="Edmund Lisle, the courier" tag="Edmund Lisle" box={[318, 392, 190, 240]} onActivate={() => talk("lisle")}>
          <g transform="translate(300 388) scale(.98)"><Bust id="lisle" /></g>
          <Ink w={3}><path d="M330 636H520C534 654 532 690 520 706H470L452 742H404L396 700H330Z" fill={C.slate} /></Ink>
        </Hotspot>
        <FoldingTable />
        <Hotspot label="The briefcase" box={[584, 536, 186, 124]} sound="thud" onActivate={() => examine("briefcase")}><SeatedCase /></Hotspot>
        <Hotspot label="The envelope left behind" tag="An envelope" box={[814, 622, 178, 58]} sound="paper" onActivate={() => examine("envelope")}><TableEnvelope /></Hotspot>
        <g transform="translate(1132 512)" className="pointer-events-none"><Pip pose="sleep" /></g>
        <Hotspot still label="The compartment door and window" tag="The door" box={[1340, 90, 240, 670]} tagSide="bottom" sound="latch" onActivate={() => examine("door")}><BoltedDoor /></Hotspot>
      </SceneFrame>
      <PlaceIndex title="Compartment 4." hint="It smells of wet wool." items={[
        { label: "Edmund Lisle, courier", act: () => talk("lisle") },
        { label: "The briefcase", act: () => examine("briefcase") },
        { label: "The envelope left behind", act: () => examine("envelope") },
        { label: "The door and the window", act: () => examine("door") },
        { label: "Out into the corridor", act: () => walk("corridor") },
      ]} />
    </>
  );
}

export function Corridor({ examine, talk, walk }: SceneProps) {
  return (
    <>
      <SceneFrame label="The corridor of train No. 9. Three passengers, each with a version of events" focus={0.5}>
        <CorridorArt />
        <SymbolMark id="wheel" x={1430} y={522} size={30} color={C.umber} faint={0.62} />
        <Hotspot label="Compartment 4" box={[236, 150, 250, 300]} still role="link" sound="latch" onActivate={() => walk("compartment")} />
        <Hotspot label="Anselm Brandt, conductor" tag="Anselm Brandt" box={[506, 384, 146, 410]} onActivate={() => talk("brandt")}><g transform="translate(486 346) scale(.8)"><Figure id="brandt" /></g></Hotspot>
        <Hotspot label="Ilse Varga, contralto" tag="Ilse Varga" box={[728, 404, 178, 392]} onActivate={() => talk("varga")}><g transform="translate(722 362) scale(.78)"><Figure id="varga" /></g></Hotspot>
        <Hotspot label="A small black case on the floor" tag="A small black case" box={[926, 722, 156, 90]} onActivate={() => examine("music-case")}><FloorCase /></Hotspot>
        <Hotspot label="Captain Marlow" box={[1192, 392, 160, 408]} onActivate={() => talk("marlow")}><g transform="translate(1176 356) scale(.79)"><Figure id="marlow" /></g></Hotspot>
      </SceneFrame>
      <PlaceIndex title="The corridor." hint="Everyone is awake now." items={[
        { label: "Anselm Brandt, conductor", act: () => talk("brandt") },
        { label: "Ilse Varga, contralto", act: () => talk("varga") },
        { label: "A small black case", act: () => examine("music-case") },
        { label: "Captain Marlow", act: () => talk("marlow") },
        { label: "Into compartment 4", act: () => walk("compartment") },
        { label: "Back to the mail van", act: () => walk("mailvan") },
      ]} />
    </>
  );
}

export function MailVan({ examine, talk, wire, walk }: SceneProps) {
  return (
    <>
      <SceneFrame label="The mail van: pigeonholes, sacks for Karst, and a telegraph key" focus={0.55}>
        <MailVanArt />
        <Hotspot label="Bruno Tack, porter" tag="Bruno Tack" box={[384, 420, 150, 420]} onActivate={() => talk("tack")}><g transform="translate(360 384) scale(.82)"><Figure id="tack" /></g></Hotspot>
        <Hotspot label="The delivery manifest" tag="Manifest" box={[684, 194, 172, 272]} sound="paper" onActivate={() => examine("manifest")}><Clipboard /></Hotspot>
        <Hotspot label="A notice nobody reads" tag="A notice" box={[894, 230, 154, 212]} sound="paper" onActivate={() => examine("rule12")}><RuleNotice /></Hotspot>
        <Hotspot label="The telegraph key" box={[1090, 436, 480, 344]} still sound="switch" onActivate={wire}><WireDesk /></Hotspot>
      </SceneFrame>
      <PlaceIndex title="The mail van." hint="Mind the sacks." items={[
        { label: "Bruno Tack, porter", act: () => talk("tack") },
        { label: "The delivery manifest", act: () => examine("manifest") },
        { label: "A notice nobody reads", act: () => examine("rule12") },
        { label: "The telegraph key", act: wire },
        { label: "Forward to the corridor", act: () => walk("corridor") },
      ]} />
    </>
  );
}
