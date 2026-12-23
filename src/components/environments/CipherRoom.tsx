"use client";

import { useState } from "react";
import { BenchPaper, CipherRoomBackdrop, LetterSquare, Receiver, WallWheel, WashingLine } from "@/components/illustrations/CipherRoomArt";
import { C, Ink } from "@/components/illustrations/kit";
import { Pip } from "@/components/illustrations/Pip";
import { Hotspot } from "@/components/interactions/Hotspot";
import { Newspaper } from "@/components/interactions/Newspaper";
import { SymbolMark } from "@/components/interactions/SymbolMark";
import { CaesarPuzzle } from "@/components/puzzles/CaesarPuzzle";
import { FrequencyPuzzle } from "@/components/puzzles/FrequencyPuzzle";
import { MorsePuzzle } from "@/components/puzzles/MorsePuzzle";
import { VigenerePuzzle } from "@/components/puzzles/VigenerePuzzle";
import { Sheet } from "@/components/ui/Sheet";
import { caesarPuzzle, frequencyPuzzle, morsePuzzle, vigenerePuzzle } from "@/content/puzzles";
import type { CipherId } from "@/content/types";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { PlaceIndex } from "./PlaceIndex";
import { SceneFrame } from "./SceneFrame";

type Open = CipherId | "paper";

/** A brass tick on the bench for each message read. */
const Done = ({ x, y }: { x: number; y: number }) => <Ink w={3} className="pointer-events-none"><circle cx={x} cy={y} r="19" fill={C.forest} /><path d={`M${x - 9} ${y}l7 8 12-15`} fill="none" stroke={C.ivory} strokeWidth="5" /></Ink>;

export function CipherRoom() {
  const [open, setOpen] = useState<Open>();
  const solved = useProgress((s) => s.ciphers);
  const close = (id: Open) => () => { audio.stopMorse(); setOpen((o) => (o === id ? undefined : o)); };
  const items: { id: Open; label: string }[] = [
    { id: "morse", label: "The receiver: something is tapping" }, { id: "caesar", label: "The brass wheel, and a letter" },
    { id: "vigenere", label: "The letter square, and a postcard" }, { id: "frequency", label: "A laundry list in cipher" }, { id: "paper", label: "This morning’s Courier" },
  ];

  return (
    <>
      <h1 className="sr-only">The cipher room</h1>
      <SceneFrame label="The cipher room at night: a wireless receiver, a brass cipher wheel, a square of letters, and one sock" focus={0.5}>
        <CipherRoomBackdrop />
        <Hotspot label="A brass cipher wheel with a letter pinned under it" tag="A letter for train No. 9" box={[290, 170, 280, 386]} still sound="ratchet" tagSide="top" onActivate={() => setOpen("caesar")}><WallWheel />{solved.includes("caesar") && <Done x={546} y={430} />}</Hotspot>
        <Hotspot label="The receiver. Something is tapping" tag="Something is tapping" box={[618, 190, 394, 440]} still sound="switch" onActivate={() => setOpen("morse")}><Receiver />{solved.includes("morse") && <Done x={986} y={306} />}</Hotspot>
        <Hotspot label="A square of letters, with a postcard tucked into the frame" tag="A postcard of the sea" box={[1076, 148, 284, 346]} still sound="paper" onActivate={() => setOpen("vigenere")}><LetterSquare />{solved.includes("vigenere") && <Done x={1318} y={166} />}</Hotspot>
        <Hotspot label="Professor Finch’s laundry list, in cipher" tag="A laundry list" box={[1384, 112, 210, 224]} still sound="paper" tagSide="bottom" onActivate={() => setOpen("frequency")}><WashingLine />{solved.includes("frequency") && <Done x={1498} y={320} />}</Hotspot>
        <Hotspot label="This morning’s Courier" tag="The Courier" box={[1086, 556, 242, 46]} sound="page" onActivate={() => setOpen("paper")}><BenchPaper /></Hotspot>
        <SymbolMark id="wave" x={986} y={840} size={30} color={C.sand} faint={0.42} />
        <g transform="translate(448 470) scale(1)" className="pointer-events-none"><Pip pose="alert" /></g>
      </SceneFrame>
      <PlaceIndex title="The cipher room." hint="Mind the wires." items={items.map((i) => ({ label: `${i.label}${solved.includes(i.id as CipherId) ? " ✓" : ""}`, act: () => setOpen(i.id) }))} />

      <Sheet open={open === "morse"} onClose={close("morse")} title={morsePuzzle.title} width={1060} sound="switch" closeLabel="Take off the headphones"><MorsePuzzle /></Sheet>
      <Sheet open={open === "caesar"} onClose={close("caesar")} title={caesarPuzzle.title} width={980} closeLabel="Hang it back up"><CaesarPuzzle /></Sheet>
      <Sheet open={open === "vigenere"} onClose={close("vigenere")} title={vigenerePuzzle.title} width={1060}><VigenerePuzzle onPaper={() => { audio.effect("page"); setOpen("paper"); }} /></Sheet>
      <Sheet open={open === "frequency"} onClose={close("frequency")} title={frequencyPuzzle.title} width={1000}><FrequencyPuzzle /></Sheet>
      <Newspaper open={open === "paper"} onClose={close("paper")} />
    </>
  );
}
