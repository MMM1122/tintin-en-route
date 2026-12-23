"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { KitDefs } from "@/components/illustrations/kit";
import { Archive } from "@/components/interactions/Archive";
import type { LocationId } from "@/content/types";
import { audio, type SceneId } from "@/lib/audio-engine";
import { useMapComplete, useProgress } from "@/store/progress";
import { useSound } from "@/store/sound";
import { useUi } from "@/store/ui";
import { Hud } from "./Hud";
import { Notices } from "./Notices";
import { useTravel } from "./travel";

const places: { prefix: string; scene?: SceneId; visit?: LocationId }[] = [
  { prefix: "/newsroom", scene: "newsroom", visit: "newsroom" },
  { prefix: "/bellhaven", scene: "harbour", visit: "bellhaven" },
  { prefix: "/cases/missing-telegram", scene: "railway", visit: "railway" },
  { prefix: "/cipher-room", scene: "cipher", visit: "cipher-room" },
  { prefix: "/laboratory", scene: "laboratory", visit: "laboratory" },
  { prefix: "/observatory", scene: "observatory", visit: "observatory" },
  { prefix: "/unmapped", scene: "unmapped", visit: "unmapped" },
  { prefix: "/atlas", scene: "harbour" },
];

export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { iris, x, y, set } = useTravel();
  const ready = useUi((s) => s.ready);
  const here = places.find((p) => path.startsWith(p.prefix));
  const mapComplete = useMapComplete();
  const first = useRef(true);

  // Saved progress lives in this browser and is read once, after the page has drawn.
  useEffect(() => {
    void Promise.all([useProgress.persist.rehydrate(), useSound.persist.rehydrate()]).then(() => useUi.getState().setReady());
    const levels = () => {
      const { master, music, ambience, effects, muted } = useSound.getState();
      audio.setLevels({ master, music, ambience, effects, muted });
    };
    levels();
    const stop = useSound.subscribe(levels);
    // No sound of any kind is made before the first touch or key press.
    const wake = () => audio.unlock();
    window.addEventListener("pointerdown", wake);
    window.addEventListener("keydown", wake);
    return () => {
      stop();
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
    };
  }, []);

  useEffect(() => {
    audio.stopMorse();
    audio.setScene(here ? here.scene : path === "/" ? "harbour" : "newsroom");
  }, [here, path]);

  useEffect(() => {
    if (!ready || !here?.visit) return;
    // The last place cannot be reached by typing its address: it has to be found first.
    if (here.visit === "unmapped" && !mapComplete) return;
    useProgress.getState().visit(here.visit);
  }, [ready, here, mapComplete]);

  // Open the iris on arrival.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (useTravel.getState().iris !== "closing") return;
    set({ iris: "opening", x: 50, y: 50 });
    const t = setTimeout(() => set({ iris: "open" }), 720);
    return () => clearTimeout(t);
  }, [path, set]);

  return (
    <>
      <KitDefs />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:bg-ivory focus:p-3">Skip to the story</a>
      <Hud />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Notices />
      <Archive />
      <div className="iris no-print" data-state={iris} style={{ "--ix": `${x}%`, "--iy": `${y}%` } as CSSProperties} aria-hidden="true" />
    </>
  );
}
