"use client";

import { audio } from "@/lib/audio-engine";
import { useSound, type SoundPrefs } from "@/store/sound";

const dials: { key: Exclude<keyof SoundPrefs, "muted">; label: string }[] = [
  { key: "master", label: "Everything" },
  { key: "music", label: "Music" },
  { key: "ambience", label: "Weather and rooms" },
  { key: "effects", label: "Clicks, bells and Pip" },
];

export function SoundPanel() {
  const prefs = useSound();
  return (
    <div className="grid gap-4">
      {dials.map(({ key, label }) => (
        <label key={key} className="grid grid-cols-[1fr_3ch] items-center gap-x-4">
          <span className="font-bold">{label}</span>
          <span className="text-right font-type tabular-nums">{Math.round(prefs[key] * 10)}</span>
          <input
            type="range" min={0} max={1} step={0.05} value={prefs[key]} className="col-span-2"
            onChange={(e) => prefs.set({ [key]: Number(e.target.value) })}
            onPointerUp={() => audio.effect("click")}
          />
        </label>
      ))}
      <button type="button" className="btn btn-plain justify-self-start" aria-pressed={prefs.muted} onClick={() => prefs.set({ muted: !prefs.muted })}>
        {prefs.muted ? "Sound is off" : "Turn sound off"}
      </button>
    </div>
  );
}
