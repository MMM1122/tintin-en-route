"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { create } from "zustand";

export type IrisState = "open" | "closing" | "opening";
interface Travel {
  iris: IrisState;
  x: number;
  y: number;
  set: (s: Partial<Pick<Travel, "iris" | "x" | "y">>) => void;
}

export const useTravel = create<Travel>()((set) => ({ iris: "open", x: 50, y: 50, set }));

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Close the iris over the thing that was touched, then change place. */
export function useGo() {
  const router = useRouter();
  return useCallback(
    (href: string, target?: Element | null) => {
      const { set } = useTravel.getState();
      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }
      const box = target?.getBoundingClientRect();
      const x = box ? ((box.left + box.width / 2) / window.innerWidth) * 100 : 50;
      const y = box ? ((box.top + box.height / 2) / window.innerHeight) * 100 : 50;
      set({ iris: "closing", x: Math.min(96, Math.max(4, x)), y: Math.min(96, Math.max(4, y)) });
      router.prefetch(href);
      setTimeout(() => router.push(href), 430);
      // Never leave anyone in the dark if a page is slow to arrive.
      setTimeout(() => { if (useTravel.getState().iris === "closing") set({ iris: "open" }); }, 5000);
    },
    [router],
  );
}
