"use client";

import { useEffect, useRef, useState } from "react";
import { AtlasSheet, Landmarks, RepublicOfPerhaps, Vehicles } from "@/components/illustrations/AtlasArt";
import { C } from "@/components/illustrations/kit";
import { PostcardPicture } from "@/components/illustrations/Postcard";
import { Stamp } from "@/components/illustrations/Stamp";
import { Hotspot } from "@/components/interactions/Hotspot";
import { Glyph } from "@/components/interactions/SymbolMark";
import { Sheet } from "@/components/ui/Sheet";
import { prefersReducedMotion, useGo } from "@/components/ui/travel";
import { destinations } from "@/content/destinations";
import type { Destination, TravelMode } from "@/content/types";
import { audio } from "@/lib/audio-engine";
import { allSymbols, useMapComplete, useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";
import { SceneFrame } from "./SceneFrame";

const verbs: Record<TravelMode, string> = { train: "Take the night train", ship: "Board the steamer", plane: "Take the mail plane", foot: "Walk there" };
const JOURNEY = 2300;

export function Atlas() {
  const go = useGo();
  const [picked, setPicked] = useState<Destination>();
  const [moving, setMoving] = useState(false);
  const [stamping, setStamping] = useState<Destination>();
  const route = useRef<SVGPathElement>(null);
  const vehicle = useRef<SVGGElement>(null);
  const complete = useMapComplete();
  const symbols = useProgress((s) => s.symbols);
  const perhaps = useProgress((s) => s.eggs.includes("impossible-country"));
  const stamps = useProgress((s) => s.stamps);
  const { findEgg, stamp } = useProgress.getState();
  const notify = useUi((s) => s.notify);
  const visible = destinations.filter((d) => d.status !== "hidden" || complete);

  const arrive = (d: Destination) => {
    if (stamp(d.id)) {
      setStamping(d);
      setTimeout(() => audio.effect("stamp"), 640);
      setTimeout(() => { setStamping(undefined); go(d.href!); }, 2300);
    } else go(d.href!);
  };

  const depart = (d: Destination) => {
    if (!d.href || moving) return;
    if (d.id === "unmapped" && findEgg("final-secret")) audio.motif("unlock");
    audio.effect(d.mode === "train" ? "whistle" : d.mode === "ship" ? "horn" : d.mode === "plane" ? "ratchet" : "latch");
    if (!d.route || prefersReducedMotion()) return arrive(d);
    setMoving(true);
  };

  // Move the vehicle along its route, then hand over to border control.
  useEffect(() => {
    const path = route.current;
    const g = vehicle.current;
    if (!moving || !picked || !path || !g) return;
    const total = path.getTotalLength();
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const f = Math.min(1, (now - start) / JOURNEY);
      const e = f < 0.5 ? 2 * f * f : 1 - (-2 * f + 2) ** 2 / 2;
      const p = path.getPointAtLength(total * e);
      const q = path.getPointAtLength(Math.min(total, total * e + 4));
      const back = q.x < p.x;
      const angle = (Math.atan2(q.y - p.y, Math.abs(q.x - p.x) || 1) * 180) / Math.PI;
      g.setAttribute("transform", `translate(${p.x} ${p.y - 8}) scale(${back ? -1.15 : 1.15} 1.15) rotate(${Math.max(-30, Math.min(30, angle))})`);
      path.style.strokeDasharray = `${total * e} ${total}`;
      if (f < 1) frame = requestAnimationFrame(step);
      else { setMoving(false); arrive(picked); }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the journey starts once, when `moving` turns on
  }, [moving]);

  const lookAtNothing = () => {
    if (findEgg("impossible-country")) {
      audio.motif("egg");
      notify({ kind: "egg", title: "The Republic of Perhaps", text: "Its border is drawn in pencil. Its passport is an eraser." });
    } else audio.effect("scribble");
  };

  const Vehicle = picked ? Vehicles[picked.mode] : undefined;
  const panelSide = picked && picked.at.x > 760 ? "lg:left-8" : "lg:right-8";

  return (
    <div className="bg-paper">
      <h1 className="sr-only">The Uncharted World: an atlas</h1>
      <SceneFrame
        label="An illustrated map of the known world, and some of the rest" viewBox="0 0 1600 1000" focus={0.46}
        overlay={picked && (
          <aside aria-live="polite" className={`sheet notice absolute z-20 hidden w-[350px] p-4 lg:bottom-8 lg:block ${panelSide}`}><Card d={picked} busy={moving} onGo={() => depart(picked)} onClose={() => setPicked(undefined)} stamped={stamps.includes(picked.id)} /></aside>
        )}
      >
        <AtlasSheet />
        <Hotspot secret sound={null} label={perhaps ? "The Republic of Perhaps" : "An empty stretch of sea, marked nothing here"} box={[510, 150, 160, 176]} onActivate={lookAtNothing}>
          {perhaps ? <RepublicOfPerhaps /> : <text x="590" y="252" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="19" fill={C.ink} opacity=".34">nothing here</text>}
        </Hotspot>
        {complete && (
          <g className="pencil" fill="none" stroke={C.ink} strokeWidth="3"><path pathLength="1" fill={C.ivory} d="M232 800C240 752 306 736 352 752S436 790 424 836 372 896 318 888 226 850 232 800Z" /></g>
        )}
        {picked?.route && <path d={picked.route} fill="none" stroke={C.brick} strokeWidth="6" strokeLinecap="round" strokeDasharray="3 15" />}
        {picked?.route && moving && <path ref={route} d={picked.route} fill="none" stroke={C.brick} strokeWidth="6" strokeLinecap="round" strokeDasharray="0 9999" />}
        {visible.map((d) => {
          const Mark = Landmarks[d.id as keyof typeof Landmarks];
          const w = d.name.length * 12.4 + 26;
          return (
            <Hotspot key={d.id} still={false} label={`${d.name}${d.status === "future" ? ", a future expedition" : ""}`} tag={d.status === "future" ? "Future expedition" : d.epithet} box={[d.at.x - 70, d.at.y - 84, 140, 140]} sound="pin" onActivate={() => setPicked(d)}>
              <g transform={`translate(${d.at.x} ${d.at.y - 10}) scale(1.12)`}><Mark /></g>
              <g transform={`translate(${d.at.x} ${d.at.y + 26})`}>
                <path d={`M${-w / 2} 0H${w / 2}l9 15-9 15H${-w / 2}l-9-15Z`} fill={d.status === "future" ? C.sand : C.ivory} stroke={C.ink} strokeWidth="2.6" strokeLinejoin="round" strokeDasharray={d.status === "future" ? "7 5" : undefined} />
                <text y="21" textAnchor="middle" fontFamily="var(--font-title)" fontSize="19" fill={C.ink}>{d.name}</text>
              </g>
            </Hotspot>
          );
        })}
        {moving && Vehicle && <g ref={vehicle}><Vehicle /></g>}
      </SceneFrame>

      <div className="px-5 pt-6 pb-24 lg:hidden">
        {picked ? (
          <div className="sheet p-4"><Card d={picked} busy={moving} onGo={() => depart(picked)} onClose={() => setPicked(undefined)} stamped={stamps.includes(picked.id)} /></div>
        ) : <p className="font-title text-2xl leading-tight">Pick a place. <span className="font-hand text-xl">The map slides sideways.</span></p>}
        <ul className="mt-5">
          {visible.map((d) => (
            <li key={d.id}><button type="button" className="flex min-h-13 w-full items-baseline justify-between gap-3 border-b-2 border-ink/25 py-2.5 text-left" onClick={() => { audio.effect("pin"); setPicked(d); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span className="font-title text-xl">{d.name}</span><span className="shrink-0 font-hand text-lg">{d.status === "future" ? "future expedition" : d.epithet}</span>
            </button></li>
          ))}
        </ul>
      </div>

      {symbols.length > 0 && (
        <div className="absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 border-[2.5px] border-ink bg-ivory px-3 py-1.5 lg:flex" role="img" aria-label={`${symbols.length} of 6 marks copied down`}>
          {allSymbols.map((s) => <Glyph key={s} id={s} size={26} color={symbols.includes(s) ? C.brick : "#D8C8A4"} />)}
        </div>
      )}

      <Sheet open={Boolean(stamping)} onClose={() => setStamping(undefined)} title={stamping ? `Passport stamped: ${stamping.name}` : "Passport"} hideTitle width={420} closeLabel="Thank you">
        {stamping && (
          <div className="border-[2.5px] border-ink bg-paper p-6 text-center">
            <p className="font-hand text-xl">Anything to declare?</p>
            <div className="stamp-down mx-auto my-4 w-52"><Stamp destination={stamping} className="w-full" /></div>
          </div>
        )}
      </Sheet>
    </div>
  );
}

function Card({ d, busy, onGo, onClose, stamped }: { d: Destination; busy: boolean; onGo: () => void; onClose: () => void; stamped: boolean }) {
  return (
    <div>
      <div className="relative border-[2.5px] border-ink">
        <PostcardPicture id={d.id} className="block aspect-[5/3] w-full" />
        {stamped && <Stamp destination={d} rotate={11} className="absolute -right-2 -bottom-7 w-24" />}
      </div>
      <h2 className="mt-4 text-[1.7rem]">{d.name}</h2>
      <p className="font-bold text-brick">{d.epithet}</p>
      <p className="mt-2 leading-snug">{d.blurb}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {d.status === "future"
          ? <p className="border-[2.5px] border-dashed border-ink px-3 py-1.5 font-bold">Future expedition. Not open yet.</p>
          : <button type="button" className="btn" disabled={busy} onClick={onGo}>{busy ? "On the way" : verbs[d.mode]}</button>}
        <button type="button" className="btn btn-plain" onClick={onClose}>Not now</button>
      </div>
    </div>
  );
}
