"use client";

import { create } from "zustand";

export interface Notice {
  id: number;
  kind: "clue" | "egg" | "symbol" | "stamp" | "note" | "solved";
  title: string;
  text?: string;
}

interface UiState {
  ready: boolean;
  setReady: () => void;
  notices: Notice[];
  notify: (notice: Omit<Notice, "id">) => void;
  dismiss: (id: number) => void;
}

let nextId = 1;

export const useUi = create<UiState>()((set) => ({
  /** True once saved progress has been read from this browser. */
  ready: false,
  setReady: () => set({ ready: true }),
  notices: [],
  notify: (notice) => set((s) => ({ notices: [...s.notices.slice(-2), { ...notice, id: nextId++ }] })),
  dismiss: (id) => set((s) => ({ notices: s.notices.filter((n) => n.id !== id) })),
}));
