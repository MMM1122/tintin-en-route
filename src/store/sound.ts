"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { browserStorage, SOUND_KEY } from "@/lib/persistence";

export interface SoundPrefs {
  master: number;
  music: number;
  ambience: number;
  effects: number;
  muted: boolean;
}

interface SoundStore extends SoundPrefs {
  set: (patch: Partial<SoundPrefs>) => void;
}

export const useSound = create<SoundStore>()(
  persist(
    (set) => ({
      master: 0.7, music: 0.55, ambience: 0.6, effects: 0.8, muted: false,
      set: (patch) => set(patch),
    }),
    {
      name: SOUND_KEY,
      storage: browserStorage<SoundPrefs>(),
      skipHydration: true,
      partialize: ({ master, music, ambience, effects, muted }) => ({ master, music, ambience, effects, muted }),
    },
  ),
);
