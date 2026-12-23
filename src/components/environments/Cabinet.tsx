"use client";

import Link from "next/link";
import { useState } from "react";
import { C, Hatch, Ink, Shade } from "@/components/illustrations/kit";
import { Pip } from "@/components/illustrations/Pip";
import { PostcardPicture } from "@/components/illustrations/Postcard";
import { useArchive, useSequence } from "@/components/interactions/Archive";
import { Hotspot } from "@/components/interactions/Hotspot";
import { Sheet } from "@/components/ui/Sheet";
import { caseFiles, lockNote, type CaseFile } from "@/content/cases";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { PlaceIndex } from "./PlaceIndex";
import { SceneFrame } from "./SceneFrame";

const spots: [number, number][] = [[330, 130], [810, 130], [330, 398], [810, 398]];

function Drawer({ file, x, y, state }: { file: CaseFile; x: number; y: number; state?: string }) {
  return (
    <Ink w={3.4}>
      {/* folders showing over the lip */}
      {file.href && <g strokeWidth="2.600"><path d={`M${x + 40} ${y + 34}v-26h96l10 12h250v14Z`} fill={C.straw} /><path d={`M${x + 66} ${y + 34}v-14h70l8 8h230v6Z`} fill={C.ivory} /></g>}
      <path d={`M${x} ${y + 30}h460v214h-460Z`} fill={C.oak} /><path d={`M${x + 16} ${y + 46}h428v182h-428Z`} fill="none" stroke={C.walnut} strokeWidth="2.6" />
      <path d={`M${x + 70} ${y + 70}h320v86h-320Z`} fill={C.mustard} /><path d={`M${x + 80} ${y + 80}h300v66h-300Z`} fill={file.href ? C.ivory : C.sand} strokeWidth="2.4" />
      <text x={x + 230} y={y + 105} textAnchor="middle" fontFamily="var(--font-type)" fontSize="18" fill={C.ink} stroke="none">Case {file.number}</text>
      <text x={x + 230} y={y + 133} textAnchor="middle" fontFamily="var(--font-title)" fontSize="22" fill={C.ink} stroke="none">{file.title}</text>
      <path d={`M${x + 180} ${y + 182}c0 34 100 34 100 0`} fill="none" strokeWidth="13" /><path d={`M${x + 180} ${y + 182}c0 34 100 34 100 0`} fill="none" strokeWidth="6" stroke={C.mustard} /><circle cx={x + 180} cy={y + 180} r="9" fill={C.mustard} /><circle cx={x + 280} cy={y + 180} r="9" fill={C.mustard} />
      {state && <g transform={`rotate(-9 ${x + 380} ${y + 186})`}><path d={`M${x + 316} ${y + 166}h126v38h-126Z`} fill="none" stroke={C.brick} strokeWidth="4" /><text x={x + 379} y={y + 194} textAnchor="middle" fontFamily="var(--font-title)" fontSize="25" fill={C.brickDark} stroke="none">{state}</text></g>}
    </Ink>
  );
}

export function Cabinet() {
  const [open, setOpen] = useState<CaseFile>();
  const [lock, setLock] = useState(false);
  const c1 = useProgress((s) => s.case001);
  const obs = useProgress((s) => s.observatory);
  const state = (id: string) => (id === "missing-telegram" ? (c1.solved ? "Closed" : c1.opened ? "Open" : undefined) : id === "whispering-signal" ? (obs.solved ? "Closed" : obs.period ? "Open" : undefined) : undefined);

  return (
    <>
      <h1 className="sr-only">Mystery files</h1>
      <SceneFrame label="The filing cabinet, close to. Four large drawers and one small one at the bottom" focus={0.5}>
        <rect width="1600" height="900" fill={C.brickDark} /><path d="M0 0H1600V640H0Z" fill="#A8483A" />
        <g fill={C.brickDark} opacity=".35">{Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${(i % 12) * 140 + (Math.floor(i / 12) % 2) * 70 - 20} ${Math.floor(i / 12) * 128 + 30}l12 18 12-18-12-18Z`} />)}</g>
        <Ink w={3.4}>
          <path d="M0 780H1600V900H0Z" fill={C.umber} /><path d="M0 752H1600V784H0Z" fill={C.walnut} />
          <path d="M290 70H1310V840H290Z" fill={C.walnut} /><path d="M264 44H1336V84H264Z" fill={C.oak} /><path d="M300 840h60v26h-60ZM1240 840h60v26h-60Z" fill={C.umber} /><Shade d="M1280 84H1310V840H1280Z" o={0.3} />
          {/* on top: atlas, bottle, crooked lamp */}
          <path d="M340 18H560V44H340ZM356 -8H540V18H356Z" fill={C.forest} /><path d="M356 -8H540V18H356Z" fill={C.mustard} /><path d="M1140 44V-10H1230V44Z" fill={C.sea} />
          {/* pinned plan of the coast, and a coat */}
          <path d="M60 180 240 164 250 380 74 396Z" fill={C.paper} /><path d="M86 330c30-40 40 10 70-20s30-90 66-100" fill="none" stroke={C.brick} strokeWidth="4" strokeDasharray="9 7" /><circle cx="150" cy="180" r="7" fill={C.brick} strokeWidth="2.400" /><path d="M96 220l22-26 16 20 20-30 26 38" fill="none" strokeWidth="2.400" />
          <path d="M1390 176H1560" strokeWidth="9" /><path d="M1440 176c-30 60-50 250-54 420h172c0-170-20-360-50-420q-34 34-68 0Z" fill={C.mustard} /><path d="M1474 200V596M1440 176l34 60 34-60M1410 420h44M1494 420h44" fill="none" /><Hatch d="M1520 220C1540 330 1556 470 1558 596H1520Z" o={0.4} /><path d="M1410 150c0-40 128-40 128 0l34 16H1376Z" fill={C.walnut} />
        </Ink>
        {caseFiles.map((f, i) => (
          <Hotspot key={f.id} label={`Case ${f.number}: ${f.title}${f.href ? "" : ". Not open yet"}`} tag={f.href ? f.question : "Future expedition"} box={[spots[i][0], spots[i][1] + 26, 460, 218]} still sound="drawer" onActivate={() => setOpen(f)}>
            <Drawer file={f} x={spots[i][0]} y={spots[i][1]} state={state(f.id)} />
          </Hotspot>
        ))}
        <Hotspot label="The bottom drawer. It has a lock" tag="It has a lock" box={[330, 682, 940, 130]} still sound="latch" onActivate={() => setLock(true)}>
          <Ink w={3.4}><path d="M330 682H1270V812H330Z" fill={C.oak} /><path d="M346 698H1254V796H346Z" fill="none" stroke={C.walnut} strokeWidth="2.600" /><circle cx="800" cy="747" r="40" fill={C.steel} /><circle cx="800" cy="747" r="26" fill={C.ink} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M800 712v8" transform={`rotate(${i * 30} 800 747)`} strokeWidth="2.600" />)}<path d="M800 728v20" stroke={C.mustard} strokeWidth="6" transform="rotate(38 800 747)" /><path d="M880 728h120v38H880Z" fill={C.ivory} strokeWidth="2.400" /><text x="940" y="754" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="22" fill={C.ink} stroke="none">do not</text></Ink>
        </Hotspot>
        <g transform="translate(1356 706) scale(1.15)" className="pointer-events-none"><Pip pose="sit" /></g>
      </SceneFrame>
      <PlaceIndex title="Mystery files." hint="Oldest at the front." items={[...caseFiles.map((f) => ({ label: `${f.number}  ${f.title}${f.href ? "" : " (not open yet)"}`, act: () => setOpen(f) })), { label: "The bottom drawer, which is locked", act: () => setLock(true) }]} />

      <Sheet open={Boolean(open)} onClose={() => setOpen(undefined)} title={open ? open.title : ""} width={820} sound="drawer" closeLabel="Close the drawer">
        {open && (
          <div className="grid gap-6 sm:grid-cols-[1fr_1.1fr]">
            <PostcardPicture id={open.place} className="block w-full border-[2.5px] border-ink" />
            <div>
              <p className="font-type">Case {open.number}</p>
              <p className="mt-1 font-title text-2xl text-brick">{open.id === "missing-telegram" && c1.solved ? <s className="decoration-ink">{open.question}</s> : open.question}</p>
              <p className="mt-3 text-lg leading-snug">{open.summary}</p>
              {open.href ? <Link href={open.href} className="btn mt-5">{state(open.id) === "Closed" ? "Read it again" : state(open.id) === "Open" ? "Carry on" : "Open the file"}</Link>
                : <p className="mt-5 inline-block border-[2.5px] border-dashed border-ink px-3 py-1.5 font-bold">Future expedition. Not open yet.</p>}
            </div>
          </div>
        )}
      </Sheet>
      <LockSheet open={lock} onClose={() => setLock(false)} />
    </>
  );
}

/** The same code as the keyboard, for fingers. The note under the drawer gives it away on purpose. */
function LockSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const step = useSequence();
  const [n, setN] = useState(0);
  const [note, setNote] = useState(false);
  const setArchive = useArchive((s) => s.set);
  const press = (key: string) => {
    const { done, progress } = step(key);
    audio.effect(progress ? "ratchet" : "thud");
    setN(progress);
    if (done) {
      setN(0);
      onClose();
      setArchive(true);
    }
  };
  const pad: [string, string, string, string][] = [["arrowup", "Up", "col-start-2 row-start-1", "M12 4 21 18H3Z"], ["arrowleft", "Left", "col-start-1 row-start-2", "M4 12 18 3V21Z"], ["arrowright", "Right", "col-start-3 row-start-2", "M20 12 6 3V21Z"], ["arrowdown", "Down", "col-start-2 row-start-3", "M12 20 3 6H21Z"]];
  return (
    <Sheet open={open} onClose={() => { setN(0); onClose(); }} title="The bottom drawer" width={620} sound="latch" closeLabel="Leave it locked">
      <p className="text-lg">Ten turns. The lock clicks when it approves.</p>
      <div className="mt-3 flex gap-1.5" role="img" aria-label={`${n} of 10 turns accepted`}>{Array.from({ length: 10 }, (_, i) => <span key={i} className={`h-5 flex-1 border-2 border-ink ${i < n ? "bg-brick" : "bg-paper"}`} />)}</div>
      <div className="mt-6 flex flex-wrap items-center justify-around gap-6">
        <div className="grid grid-cols-3 grid-rows-3 gap-2">
          {pad.map(([k, name, at, d]) => <button key={k} type="button" aria-label={name} className={`btn btn-plain h-16 w-16 !p-0 ${at}`} onClick={() => press(k)}><svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true"><path d={d} fill={C.ink} /></svg></button>)}
        </div>
        <div className="flex gap-3">{["b", "a"].map((k) => <button key={k} type="button" className="btn h-18 w-18 font-title !text-3xl" onClick={() => press(k)}>{k.toUpperCase()}</button>)}</div>
      </div>
      <div className="mt-6 border-t-2 border-ink/30 pt-4">
        {note ? <p className="font-type text-lg leading-relaxed" aria-live="polite">{lockNote}</p> : <button type="button" className="link" onClick={() => { audio.effect("paper"); setNote(true); }}>Feel along the underside of the drawer</button>}
      </div>
    </Sheet>
  );
}
