import { createJSONStorage, type StateStorage } from "zustand/middleware";

/** localStorage that never throws: private windows and full disks fall back to memory for the visit. */
const memory = new Map<string, string>();

const safeStorage: StateStorage = {
  getItem: (name) => {
    try {
      return window.localStorage.getItem(name) ?? memory.get(name) ?? null;
    } catch {
      return memory.get(name) ?? null;
    }
  },
  setItem: (name, value) => {
    memory.set(name, value);
    try {
      window.localStorage.setItem(name, value);
    } catch {
      /* kept in memory instead */
    }
  },
  removeItem: (name) => {
    memory.delete(name);
    try {
      window.localStorage.removeItem(name);
    } catch {
      /* nothing to remove */
    }
  },
};

export const browserStorage = <T,>() => createJSONStorage<T>(() => safeStorage);
export const PROGRESS_KEY = "world-is-a-clue:progress";
export const SOUND_KEY = "world-is-a-clue:sound";
