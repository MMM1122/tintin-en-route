import { evidenceOrder } from "@/content/cases/missing-telegram";
import type { EvidenceId } from "@/content/types";

/** Cards are placed in thousandths of the board's width and in pixels down, so the board can stretch. */
export interface Spot { x: number; y: number }

const ROW = 212;
const columns = [21, 147, 725, 850];
/** Every fact has a place of its own, a little off square, filled from the outside in. */
const slots: Spot[] = Array.from({ length: 20 }, (_, i) => {
  const c = [0, 3, 1, 2][i % 4];
  const row = Math.floor(i / 4);
  return { x: columns[c] + ((i * 37) % 9) - 4, y: 28 + row * ROW + ((i * 53) % 23) + (c % 2 ? 18 : 0) };
});

export const evidenceSpot = (id: EvidenceId, found: readonly EvidenceId[]): Spot => slots[found.indexOf(id)] ?? slots[evidenceOrder.indexOf(id)];
export const boardHeight = (facts: number) => Math.max(860, 70 + Math.ceil(facts / 4) * ROW);
export const tilt = (key: string) => (([...key].reduce((n, c) => n + c.charCodeAt(0), 0) % 7) - 3) * 0.45;
