"use client";

import { useEffect, useState } from "react";
import { RailwayArt } from "@/components/illustrations/Landscapes";
import { SceneFrame } from "@/components/environments/SceneFrame";
import { caseMeta, type ObjectId } from "@/content/cases/missing-telegram";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";
import { Board } from "./Board";
import { Ending } from "./Ending";
import { ObjectSheet } from "./ObjectSheet";
import { cars, Compartment, Corridor, MailVan, type Car } from "./TrainScenes";
import { WireSheet } from "./WireSheet";
import { WitnessSheet, type WitnessId } from "./WitnessSheet";

type View = Car | "board";
type Open = { kind: "object"; id: ObjectId } | { kind: "witness"; id: WitnessId } | { kind: "wire" };

/** Count investigating time, only while the page is actually being looked at. */
function useCaseClock(running: boolean) {
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => { if (!document.hidden) useProgress.getState().addSeconds(5); }, 5000);
    return () => clearInterval(t);
  }, [running]);
}

export function MissingTelegram() {
  const ready = useUi((s) => s.ready);
  const opened = useProgress((s) => s.case001.opened);
  const solved = useProgress((s) => s.case001.solved);
  const found = useProgress((s) => s.case001.found.length);
  const openCase = useProgress((s) => s.openCase);
  const [view, setView] = useState<View>("compartment");
  const [open, setOpen] = useState<Open>();
  const [revisit, setRevisit] = useState(false);
  // One sheet may hand over to another, so a sheet only ever closes itself.
  const close = (kind: Open["kind"]) => () => setOpen((o) => (o?.kind === kind ? undefined : o));
  useCaseClock(ready && opened && !solved);

  const walk = (to: View) => {
    audio.effect(to === "board" ? "paper" : "latch");
    setView(to);
    window.scrollTo({ top: 0 });
  };

  if (!ready || !opened) {
    return (
      <SceneFrame label="Train No. 9 on the Orlen viaduct, under a full moon" focus={0.72} className="!h-dvh !max-h-none" overlay={
        <div className="absolute inset-x-4 bottom-6 z-10 max-w-xl sm:bottom-14 sm:left-14">
          <div className="sheet p-6 sm:p-8">
            <p className="font-type text-lg">Case {caseMeta.number} · {caseMeta.clock}</p>
            <h1 className="mt-1 text-4xl sm:text-6xl">{caseMeta.title}</h1>
            <p className="mt-4 text-xl leading-snug">{caseMeta.place}. A telegram has disappeared from a locked compartment. Everybody aboard is asking the same thing.</p>
            <p className="mt-3 font-title text-2xl text-brick">Who stole the telegram?</p>
            <button type="button" className="btn mt-6" disabled={!ready} onClick={() => { audio.effect("whistle"); openCase(); }}>Board the train</button>
          </div>
        </div>
      }>
        <RailwayArt />
      </SceneFrame>
    );
  }
  if (solved && !revisit) return <Ending onRevisit={() => { setRevisit(true); walk("board"); }} />;

  const scene = { examine: (id: ObjectId) => setOpen({ kind: "object", id }), talk: (id: WitnessId) => setOpen({ kind: "witness", id }), wire: () => setOpen({ kind: "wire" }), walk };
  return (
    <div className="relative">
      <h1 className="sr-only">Case 001: The Missing Telegram</h1>
      {view === "compartment" && <Compartment {...scene} />}
      {view === "corridor" && <Corridor {...scene} />}
      {view === "mailvan" && <MailVan {...scene} />}
      {view === "board" && <Board onSolved={() => { setRevisit(false); window.scrollTo({ top: 0 }); }} />}

      <TrainNav view={view} found={found} onGo={walk} solved={solved} onEnding={() => setRevisit(false)} />

      <ObjectSheet id={open?.kind === "object" ? open.id : undefined} onClose={close("object")} />
      <WitnessSheet id={open?.kind === "witness" ? open.id : undefined} onClose={close("witness")} />
      <WireSheet open={open?.kind === "wire"} onClose={close("wire")} onRegister={() => { audio.effect("paper"); setOpen({ kind: "object", id: "register" }); }} />
    </div>
  );
}

/** Train No. 9, small enough to steer. Each carriage is a place to go; the last one holds the board. */
function TrainNav({ view, found, onGo, solved, onEnding }: { view: View; found: number; onGo: (v: View) => void; solved: boolean; onEnding: () => void }) {
  return (
    <nav aria-label="Train No. 9" className="no-print fixed inset-x-0 bottom-0 z-30 flex justify-center px-2 pb-2">
      <ul className="flex flex-wrap items-end justify-center gap-1.5">
        {[...cars, { id: "board" as const, name: `Evidence board` }].map((c) => {
          const here = view === c.id;
          const board = c.id === "board";
          return (
            <li key={c.id}>
              <button type="button" aria-current={here ? "location" : undefined} onClick={() => onGo(c.id)}
                className={`relative flex min-h-13 items-center gap-2 border-[2.5px] border-ink px-3 pt-1.5 pb-2.5 text-left text-[.95rem] leading-tight font-bold shadow-[0_3px_0_var(--color-midnight)] max-sm:max-w-[25vw] max-sm:px-2 max-sm:text-sm sm:px-4 sm:text-base ${here ? "bg-mustard text-ink" : board ? "bg-brick text-ivory hover:bg-[#a53f31]" : "bg-ivory text-ink hover:bg-straw"}`}>
                {c.name}{board && <span className="border-2 border-ink bg-ivory px-1.5 font-type text-base leading-tight text-ink">{found}<span className="sr-only"> facts</span></span>}
                <i aria-hidden="true" className="absolute -bottom-1.5 left-3 h-3 w-3 rounded-full border-2 border-midnight bg-ink sm:left-4" /><i aria-hidden="true" className="absolute right-3 -bottom-1.5 h-3 w-3 rounded-full border-2 border-midnight bg-ink sm:right-4" />
              </button>
            </li>
          );
        })}
        {solved && <li><button type="button" className="btn min-h-13" onClick={onEnding}>The front page</button></li>}
      </ul>
    </nav>
  );
}
