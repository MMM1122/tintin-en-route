/** Professor Finch's Impossible Machine: a small causal system with one part that does nothing. */

export type Control = "lever" | "valve" | "switch" | "crank";
export type Part = "gear" | "amber" | "blue" | "teapot";
export type Controls = Record<Control, boolean>;
/** Parts that can be held still by hand, whatever the rest of the machine would like. */
export type Wedge = "gear" | "blue" | null;

export const restingControls: Controls = { lever: false, valve: false, switch: false, crank: false };

/**
 * lever ──> gear ──> amber lamp <── switch (inverts it)
 *   │        └─────> teapot <── valve
 *   └──────────────> blue lamp
 * crank: connected to a great deal of pipe, and to nothing else.
 */
export function runMachine(c: Controls, wedge: Wedge = null): Record<Part, boolean> {
  const gear = wedge === "gear" ? false : c.lever;
  const blue = wedge === "blue" ? false : c.lever;
  return { gear, blue, amber: gear !== c.switch, teapot: gear && c.valve };
}
