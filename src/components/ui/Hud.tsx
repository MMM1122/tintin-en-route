"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SoundPanel } from "@/components/audio/SoundPanel";
import { C, Ink } from "@/components/illustrations/kit";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { useSound } from "@/store/sound";
import { Sheet } from "./Sheet";

export const places = [
  { href: "/newsroom", name: "The newsroom", note: "Desk, lamp, dog" },
  { href: "/atlas", name: "The atlas", note: "Where to go next" },
  { href: "/bellhaven", name: "Bellhaven harbour", note: "Outside the front door" },
  { href: "/cases", name: "Mystery files", note: "The filing cabinet" },
  { href: "/cipher-room", name: "The cipher room", note: "Something is tapping" },
  { href: "/laboratory", name: "Professor Finch’s laboratory", note: "Mind the teaspoon" },
  { href: "/observatory", name: "The Whispering Observatory", note: "Dress warmly" },
  { href: "/journal", name: "Expedition journal", note: "Stamps, notes, evidence" },
  { href: "/about", name: "About this world", note: "Who drew it, and why" },
];

const tag = "inline-flex min-h-11 items-center gap-2 border-[2.5px] border-ink bg-ivory px-3 font-bold leading-none text-ink shadow-[2px_3px_0_var(--color-midnight)] hover:bg-mustard";

export function Hud() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const muted = useSound((s) => s.muted);
  const setSound = useSound((s) => s.set);
  const hasMap = useProgress((s) => s.eggs.includes("final-secret"));
  if (path === "/") return null;

  return (
    <>
      <nav aria-label="Satchel" className="no-print fixed top-3 left-3 z-40 flex gap-2">
        <button type="button" className={tag} onClick={() => { audio.effect("latch"); setOpen(true); }} aria-haspopup="dialog">
          <svg viewBox="0 0 28 24" className="h-5 w-6" aria-hidden="true">
            <Ink w={2.2}><path d="M9 7V3h10v4" fill="none" /><rect x="2" y="7" width="24" height="15" fill={C.oak} /><path d="M2 12h24" /><rect x="11" y="10" width="6" height="6" fill={C.mustard} /></Ink>
          </svg>
          Satchel
        </button>
        {path !== "/newsroom" && <Link href="/newsroom" className={`${tag} max-[380px]:hidden`}>Newsroom</Link>}
      </nav>
      <button
        type="button"
        className={`${tag} no-print fixed top-3 right-3 z-40`}
        aria-pressed={muted}
        aria-label={muted ? "Sound is off. Turn it on" : "Sound is on. Turn it off"}
        onClick={() => { setSound({ muted: !muted }); audio.unlock(); }}
      >
        <svg viewBox="0 0 28 24" className="h-5 w-6" aria-hidden="true">
          <Ink w={2.4}>
            <path d="M3 9h5l7-6v18l-7-6H3Z" fill={muted ? C.steel : C.brick} />
            {muted ? <path d="M19 8l7 8M26 8l-7 8" /> : <path d="M19 8q3 4 0 8M23 5q5 7 0 14" fill="none" />}
          </Ink>
        </svg>
      </button>

      <Sheet open={open} onClose={() => setOpen(false)} title="In the satchel" width={820} closeLabel="Close">
        <div className="grid gap-8 md:grid-cols-[1.35fr_1fr]">
          <ul className="grid content-start">
            {[...places, ...(hasMap ? [{ href: "/unmapped", name: "The Unmapped Territory", note: "Folded very small" }] : [])].map((p) => (
              <li key={p.href} className="border-b-2 border-ink/20 last:border-0">
                <Link href={p.href} onClick={() => setOpen(false)} aria-current={path === p.href ? "page" : undefined}
                  className="group flex min-h-12 flex-wrap items-baseline justify-between gap-x-4 py-2.5 aria-[current=page]:text-brick">
                  <span className="font-title text-xl group-hover:underline group-hover:decoration-brick group-hover:decoration-2 group-hover:underline-offset-4">{p.name}</span>
                  <span className="font-hand text-lg">{p.note}</span>
                </Link>
              </li>
            ))}
          </ul>
          <section aria-label="Sound settings" className="border-[2.5px] border-ink bg-paper p-5">
            <h3 className="mb-4 text-2xl">Gramophone</h3>
            <SoundPanel />
          </section>
        </div>
      </Sheet>
    </>
  );
}
