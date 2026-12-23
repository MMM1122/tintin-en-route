"use client";

import { audio } from "@/lib/audio-engine";

/** On tall screens: everything in the picture, as a plain list. */
export function PlaceIndex({ title, hint, items }: { title: string; hint: string; items: { label: string; act: (el: Element) => void }[] }) {
  return (
    <nav aria-label="Everything in the picture" className="hidden bg-paper px-5 pt-6 pb-24 [@media(max-aspect-ratio:11/10)]:block">
      <p className="mb-3 font-title text-2xl leading-tight">{title} <span className="font-hand text-xl">{hint}</span></p>
      <ul className="grid gap-x-5 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i.label}><button type="button" className="min-h-12 w-full border-b-2 border-ink/25 py-2 text-left font-title text-lg active:text-brick" onClick={(e) => { audio.effect("click"); i.act(e.currentTarget); }}>{i.label}</button></li>
        ))}
      </ul>
    </nav>
  );
}
