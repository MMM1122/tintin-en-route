import type { SymbolId } from "./types";

/** The last map. Each mark, when inked, draws the part of the country it was copied from. */
export const secretMarks: { id: SymbolId; at: [number, number]; reach: number; line: string }[] = [
  { id: "key", at: [452, 330], reach: 178, line: "A door with no wall round it. It is open." },
  { id: "anchor", at: [560, 158], reach: 165, line: "A harbour, holding one place for somebody who is late." },
  { id: "wheel", at: [775, 180], reach: 175, line: "The night train does call here. Nobody ever announces it." },
  { id: "wave", at: [812, 372], reach: 165, line: "A river that turns round at the end and has another look." },
  { id: "pendulum", at: [668, 545], reach: 180, line: "A clock with no numbers. It only says: still time." },
  { id: "star", at: [655, 782], reach: 175, line: "A light. Somebody has left it on." },
];

export const lastLetter = {
  lines: [
    "You looked where nothing was drawn, which is the only place I ever put anything.",
    "You will want to know who I am. Good. Keep wanting to.",
  ],
  sign: "The Postmaster",
};
