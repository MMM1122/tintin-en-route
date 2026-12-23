"use client";

import { useEffect, useState } from "react";
import {
  Basket, BasketFront, CeilingFan, CoatStand, Desk, DeskDrawer, DeskLamp, DeskNewspaper, DeskTelegram, FilingCabinet,
  Gramophone, LabNotebook, Passport, RadioSet, RoomShell, StreetDoor, TeaCup, Telephone, Typewriter, WallClock, WallMap,
  WindowFrame, WindowView, weatherOrder, type Weather,
} from "@/components/illustrations/NewsroomArt";
import { C } from "@/components/illustrations/kit";
import { Pip, type PipPose } from "@/components/illustrations/Pip";
import { Telegram } from "@/components/illustrations/Telegram";
import { SoundPanel } from "@/components/audio/SoundPanel";
import { ClockSheet } from "@/components/interactions/ClockSheet";
import { Hotspot } from "@/components/interactions/Hotspot";
import { InvisibleLetter } from "@/components/interactions/InvisibleLetter";
import { LAMP_CLICKS_FOR_FAME, Newspaper } from "@/components/interactions/Newspaper";
import { PipBasket } from "@/components/interactions/PipBasket";
import { SymbolMark } from "@/components/interactions/SymbolMark";
import { Sheet } from "@/components/ui/Sheet";
import { useGo } from "@/components/ui/travel";
import { useNow } from "@/components/ui/useNow";
import { heldTelegram } from "@/content/cases/missing-telegram";
import { phoneCalls } from "@/content/easter-eggs";
import { opening } from "@/content/opening";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { useSound } from "@/store/sound";
import { useUi } from "@/store/ui";
import { SceneFrame } from "./SceneFrame";

type Open = "telegram" | "newspaper" | "letter" | "basket" | "clock" | "sound" | "phone";

const pipSpots: { x: number; y: number; s: number; pose: PipPose; flip?: boolean }[] = [
  { x: 112, y: 704, s: 0.94, pose: "sleep" },
  { x: 594, y: 742, s: 0.92, pose: "sit" },
  { x: 1252, y: 700, s: 1.02, pose: "alert" },
];

const weatherWords: Record<Weather, string> = {
  clear: "The sun comes out and looks surprised.",
  rain: "Rain. The harbour puts its collar up.",
  fog: "Fog. The town is still there, on trust.",
  snow: "Snow. Every roof is suddenly the same colour.",
  night: "Night, already. The lighthouse clears its throat.",
};

const lampRemarks: Record<number, string> = { 3: "It is a lamp.", 5: "It is still a lamp. People have started to notice." };

export function Newsroom() {
  const go = useGo();
  const now = useNow();
  const [open, setOpen] = useState<Open>();
  const [weather, setWeather] = useState<Weather>("clear");
  const [lamp, setLamp] = useState(true);
  const [spot, setSpot] = useState(0);
  const [ringing, setRinging] = useState(false);
  const [call, setCall] = useState(0);
  const ready = useUi((s) => s.ready);
  const notify = useUi((s) => s.notify);
  const muted = useSound((s) => s.muted);
  const name = useProgress((s) => s.reporterName);
  const solved = useProgress((s) => s.case001.solved);
  const signalSolved = useProgress((s) => s.observatory.solved);
  const { clickLamp, findEgg } = useProgress.getState();
  const close = () => setOpen(undefined);

  // Pip wanders. He keeps his own hours.
  useEffect(() => {
    const t = setTimeout(() => setSpot((s) => (s + 1) % pipSpots.length), spot === 0 ? 16000 : 11000);
    return () => clearTimeout(t);
  }, [spot]);

  // The telephone rings now and then, and gives up quickly.
  useEffect(() => {
    if (ringing) {
      audio.effect("ring");
      const again = setTimeout(() => audio.effect("ring"), 2600);
      const stop = setTimeout(() => setRinging(false), 6200);
      return () => { clearTimeout(again); clearTimeout(stop); };
    }
    const t = setTimeout(() => { if (!document.hidden && !document.querySelector("dialog[open]")) setRinging(true); }, 24000 + call * 14000);
    return () => clearTimeout(t);
  }, [ringing, call]);

  // Between midnight and one, there is no need to touch the clock.
  const midnight = ready && now?.getHours() === 0;
  useEffect(() => {
    if (midnight && useProgress.getState().findEgg("midnight-visitor")) {
      audio.motif("egg");
      notify({ kind: "egg", title: "Somebody was just here", text: "They have left something behind the clock." });
    }
  }, [midnight, notify]);

  const touchLamp = () => {
    setLamp(!lamp);
    const n = clickLamp();
    if (lampRemarks[n]) notify({ kind: "note", title: lampRemarks[n] });
    if (n === LAMP_CLICKS_FOR_FAME && findEgg("fourth-wall")) {
      audio.motif("egg");
      notify({ kind: "egg", title: "The newspaper has been reprinted", text: "You may want to read the front page." });
    }
  };
  const touchWindow = () => {
    const next = weatherOrder[(weatherOrder.indexOf(weather) + 1) % weatherOrder.length];
    setWeather(next);
    notify({ kind: "note", title: weatherWords[next] });
  };
  const answer = () => {
    setRinging(false);
    setCall((c) => c + 1);
    setOpen("phone");
    if (findEgg("wrong-number")) audio.motif("egg");
  };
  const pat = () => {
    audio.effect("bark");
    setSpot((s) => (s + 1) % pipSpots.length);
  };

  const pip = pipSpots[spot];
  const lead = solved
    ? { lines: heldTelegram, from: "The Whispering Observatory", href: "/observatory", action: "Go up the mountain", stamp: "00 05" }
    : { lines: opening.telegram, from: "nowhere in particular", href: "/cases/missing-telegram", action: "Board the night train", stamp: "BY HAND" };
  const hands = { h: now ? now.getHours() % 12 : 5, m: now ? now.getMinutes() : 0 };

  const index: { label: string; act: (el: Element) => void }[] = [
    { label: "Telegram", act: () => setOpen("telegram") },
    { label: "World map", act: (el) => go("/atlas", el) },
    { label: "Filing cabinet", act: (el) => go("/cases", el) },
    { label: "Radio", act: (el) => go("/cipher-room", el) },
    { label: "Scientific notebook", act: (el) => go("/laboratory", el) },
    { label: "Passport", act: (el) => go("/journal", el) },
    { label: "Newspaper", act: () => setOpen("newspaper") },
    { label: "Gramophone", act: () => setOpen("sound") },
    { label: "Street door", act: (el) => go("/bellhaven", el) },
    { label: "Window", act: touchWindow },
    { label: "Telephone", act: answer },
    { label: "Lamp", act: touchLamp },
    { label: "Clock", act: () => setOpen("clock") },
    { label: "Desk drawer", act: () => setOpen("letter") },
    { label: "Pip", act: pat },
    { label: "Pip’s basket", act: () => setOpen("basket") },
  ];

  return (
    <>
      <h1 className="sr-only">The newsroom of The Bellhaven Courier</h1>
      <SceneFrame label="The newsroom. A cluttered office with a desk, a wall map and a window over the harbour." focus={0.42} className={lamp ? "" : "lamp-off"}>
        <RoomShell />
        <Hotspot label="World map: open the atlas" tag="World map" box={[262, 118, 450, 300]} tagSide="bottom" role="link" sound="paper" onActivate={(el) => go("/atlas", el)}><WallMap /></Hotspot>
        <Hotspot label="Window: change the weather" tag="Window" box={[872, 104, 296, 356]} still sound="click" onActivate={touchWindow}><WindowView weather={weather} /><WindowFrame /></Hotspot>
        <Hotspot label="Office clock" tag="Clock" box={[728, 128, 110, 212]} tagSide="bottom" still sound={null} onActivate={() => setOpen("clock")}><WallClock hours={hands.h} minutes={hands.m} /></Hotspot>
        <CeilingFan />
        <SymbolMark id="key" x={1572} y={480} size={24} color={C.midnight} rotate={12} faint={0.5} />
        <Hotspot label="Street door: step out into Bellhaven" tag="Street door" box={[1378, 176, 182, 540]} still role="link" sound="latch" onActivate={(el) => go("/bellhaven", el)}><StreetDoor /></Hotspot>
        <CoatStand />
        <Hotspot label="Filing cabinet: mystery files" tag="Mystery files" box={[38, 372, 170, 392]} role="link" sound="drawer" onActivate={(el) => go("/cases", el)}><FilingCabinet /></Hotspot>
        <Hotspot label="Gramophone: sound and music" tag="Gramophone" box={[1186, 384, 144, 350]} sound="click" onActivate={() => setOpen("sound")}><Gramophone playing={!muted} /></Hotspot>
        <Desk />
        <Hotspot label="Desk drawer: a letter with nothing on it" tag="Drawer" box={[340, 710, 202, 164]} still sound={null} onActivate={() => setOpen("letter")}><DeskDrawer /></Hotspot>
        <Hotspot label="Radio: enter the cipher room" tag="Radio" box={[388, 414, 140, 164]} role="link" sound="switch" onActivate={(el) => go("/cipher-room", el)}><RadioSet /></Hotspot>
        <Hotspot label={`Lamp, ${lamp ? "on" : "off"}`} tag="Lamp" box={[546, 404, 128, 192]} still sound="lamp" onActivate={touchLamp}><DeskLamp on={lamp} /></Hotspot>
        <Typewriter />
        <Hotspot label={ringing ? "Telephone, ringing: answer it" : "Telephone"} tag={ringing ? "Answer it" : "Telephone"} box={[930, 484, 126, 102]} sound="click" onActivate={answer}><Telephone ringing={ringing} /></Hotspot>
        <TeaCup />
        <Hotspot label="Newspaper: The Bellhaven Courier" tag="Newspaper" box={[328, 598, 182, 68]} tagSide="bottom" sound={null} onActivate={() => setOpen("newspaper")}><DeskNewspaper /></Hotspot>
        <Hotspot label="Telegram: the current adventure" tag="Telegram" box={[560, 600, 176, 64]} tagSide="bottom" sound={null} onActivate={() => setOpen("telegram")}><DeskTelegram urgent /></Hotspot>
        <Hotspot label="Scientific notebook: Professor Finch’s laboratory" tag="Laboratory notebook" box={[774, 584, 156, 84]} tagSide="bottom" role="link" sound="page" onActivate={(el) => go("/laboratory", el)}><LabNotebook /></Hotspot>
        <Hotspot label="Passport: your expedition journal" tag="Passport" box={[982, 600, 140, 66]} tagSide="bottom" role="link" sound="page" onActivate={(el) => go("/journal", el)}><Passport /></Hotspot>
        <Hotspot label="Pip’s basket" tag="Pip’s basket" box={[76, 796, 208, 84]} tagSide="top" still sound="paper" onActivate={() => setOpen("basket")}><Basket />{spot !== 0 && <BasketFront />}</Hotspot>
        <g className="pip-walk" style={{ transform: `translate(${pip.x}px, ${pip.y}px) scale(${pip.s})` }}>
          <Hotspot label={pip.pose === "sleep" ? "Pip, asleep" : "Pip, a small terrier"} tag="Pip" box={[0, -16, 142, 146]} still sound={null} onActivate={pat}><Pip pose={pip.pose} wag={pip.pose === "alert"} /></Hotspot>
        </g>
        {spot === 0 && <g className="pointer-events-none"><BasketFront /></g>}
        {!lamp && <path d="M0 0H1600V900H0Z" fill={C.midnight} opacity=".5" className="pointer-events-none" />}
      </SceneFrame>

      <nav aria-label="Everything in the newsroom" className="hidden bg-paper px-5 pt-6 pb-24 [@media(max-aspect-ratio:11/10)]:block">
        <p className="mb-4 font-title text-2xl leading-tight">{name ? `Good morning, ${name}.` : "Good morning."} <span className="font-hand text-xl">Slide the picture to look around, or just say what you want.</span></p>
        <ul className="grid grid-cols-2 gap-x-5">
          {index.map((i) => (
            <li key={i.label}><button type="button" className="min-h-12 w-full border-b-2 border-ink/25 py-2 text-left font-title text-lg active:text-brick" onClick={(e) => { audio.effect("click"); i.act(e.currentTarget); }}>{i.label}</button></li>
          ))}
        </ul>
      </nav>

      <Sheet open={open === "telegram"} onClose={close} title="The telegram" hideTitle width={680}>
        <Telegram lines={lead.lines} from={lead.from} to={name || "the reporter on duty"} stamp={lead.stamp} />
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="button" className="btn text-lg" onClick={(e) => { audio.effect("whistle"); const el = e.currentTarget; close(); go(lead.href, el); }}>{lead.action}</button>
          {signalSolved && <p className="font-hand text-xl">You have already been. The view is worth a second look.</p>}
        </div>
      </Sheet>
      <Sheet open={open === "sound"} onClose={close} title="Gramophone" width={520} closeLabel="Leave it playing"><SoundPanel /></Sheet>
      <Sheet open={open === "phone"} onClose={close} title="Hello?" width={560} sound="click" closeLabel="Hang up">
        <p className="font-title text-2xl leading-snug">{phoneCalls[(call + phoneCalls.length - 1) % phoneCalls.length]}</p>
      </Sheet>
      <Newspaper open={open === "newspaper"} onClose={close} />
      <InvisibleLetter open={open === "letter"} onClose={close} />
      <PipBasket open={open === "basket"} onClose={() => { if (findEgg("pip-collection")) audio.motif("egg"); close(); }} />
      <ClockSheet open={open === "clock"} onClose={close} start={Math.round((hands.h * 60 + hands.m) / 5) * 5 || 5} />
    </>
  );
}
