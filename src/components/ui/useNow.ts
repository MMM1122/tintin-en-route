"use client";

import { useSyncExternalStore } from "react";

const subscribe = (tick: () => void) => {
  const t = setInterval(tick, 5000);
  return () => clearInterval(t);
};

/** The visitor's local time, to the minute. Undefined while the page is still being drawn on the server. */
export function useNow(): Date | undefined {
  const minute = useSyncExternalStore(subscribe, () => Math.floor(Date.now() / 60000), () => 0);
  return minute ? new Date(minute * 60000) : undefined;
}
