"use client";

import { useEffect, useRef } from "react";
import { create } from "zustand";
import { Sheet } from "@/components/ui/Sheet";
import { archiveDocuments } from "@/content/easter-eggs";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";

const CODE = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];

export const useArchive = create<{ open: boolean; set: (open: boolean) => void }>()((set) => ({ open: false, set: (open) => set({ open }) }));

/** Follows a sequence of presses. Returns true on the last correct one. */
export function useSequence() {
  const at = useRef(0);
  return (key: string) => {
    at.current = key === CODE[at.current] ? at.current + 1 : key === CODE[0] ? 1 : 0;
    if (at.current < CODE.length) return { done: false, progress: at.current };
    at.current = 0;
    return { done: true, progress: CODE.length };
  };
}

/** The bottom drawer. Opens from the keyboard anywhere, or from the combination lock on the cabinet. */
export function Archive() {
  const { open, set } = useArchive();
  const step = useSequence();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (step(e.key.toLowerCase()).done) set(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  useEffect(() => {
    if (open && useProgress.getState().findEgg("konami-archive")) audio.motif("egg");
  }, [open]);
  return (
    <Sheet open={open} onClose={() => set(false)} title="The bottom drawer" width={900} sound="drawer" closeLabel="Close the drawer">
      <p className="mb-6 font-hand text-xl">Things we decided not to print, and could not bear to burn.</p>
      <ul className="columns-1 gap-6 sm:columns-2">
        {archiveDocuments.map((d, i) => (
          <li key={d.title} className="mb-6 break-inside-avoid border-[2.5px] border-ink bg-paper p-5" style={{ rotate: `${[-1, 0.8, -0.5, 1.2, -0.8][i]}deg` }}>
            <h3 className="mb-2 text-xl">{d.title}</h3>
            <p className="font-type text-base leading-relaxed">{d.body}</p>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
