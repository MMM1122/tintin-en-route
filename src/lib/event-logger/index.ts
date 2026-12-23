import type { GameEvent, GameEventType } from "@/content/types";

/** Events live only in this browser. The cap keeps localStorage small on very long expeditions. */
export const MAX_EVENTS = 1500;

export function appendEvent(
  events: GameEvent[], startedAt: number, now: number, type: GameEventType, ref?: string, value?: string | number,
): GameEvent[] {
  const event: GameEvent = { t: Math.max(0, Math.round((now - startedAt) / 1000)), type };
  if (ref !== undefined) event.ref = ref;
  if (value !== undefined) event.value = value;
  return [...events, event].slice(-MAX_EVENTS);
}

const distinct = (events: GameEvent[], type: GameEventType) =>
  new Set(events.filter((e) => e.type === type).map((e) => e.ref)).size;
const count = (events: GameEvent[], type: GameEventType) => events.filter((e) => e.type === type).length;

export interface ReasoningSummary {
  cluesFound: number;
  cluesInspected: number;
  hypothesesConsidered: number;
  hypothesesRevised: number;
  comparisonsMade: number;
  contradictionsFound: number;
  contradictingLinks: number;
  premiseQuestioned: boolean;
  /** How many clues had been found when the premise was first questioned. */
  cluesBeforeReframing: number | null;
  storiesFiled: number;
}

/** Plain counts of what happened. Descriptive only: no scores, no types, no diagnosis. */
export function summarise(events: GameEvent[]): ReasoningSummary {
  // A theory counts as considered once the player has written it, tied a thread to it, or filed it.
  const considered = new Set(
    events.flatMap((e) =>
      e.type === "hypothesis.created" || e.type === "theory.filed" ? [e.ref] : e.type === "link.made" ? [e.ref?.split(">")[1]] : [],
    ),
  );
  const firstReframe = events.findIndex((e) => e.type === "question.reframed" && e.value === "open");
  return {
    cluesFound: distinct(events, "evidence.found"),
    cluesInspected: distinct(events, "evidence.inspected"),
    hypothesesConsidered: considered.size,
    hypothesesRevised: count(events, "hypothesis.revised"),
    comparisonsMade: count(events, "compare"),
    contradictionsFound: new Set(events.filter((e) => e.type === "insight.found" && e.value === "conflict").map((e) => e.ref)).size,
    contradictingLinks: events.filter((e) => e.type === "link.made" && e.value === "contradicts").length,
    premiseQuestioned: firstReframe >= 0,
    cluesBeforeReframing: firstReframe < 0 ? null : distinct(events.slice(0, firstReframe), "evidence.found"),
    storiesFiled: count(events, "theory.filed"),
  };
}
