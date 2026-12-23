import { describe, expect, it } from "vitest";
import { evidence, starterHypotheses } from "@/content/cases/missing-telegram";
import { easterEggs } from "@/content/easter-eggs";
import { hiddenSymbols } from "@/content/destinations";
import { machineQuestions } from "@/content/puzzles/machine";
import { secretMarks } from "@/content/unmapped";
import type { EvidenceId, GameEvent } from "@/content/types";
import { consideredTheories, lineOfThought } from "@/lib/event-logger";
import { cipherNames, expeditionSummary, experimentNames, minutes, summaryAsText } from "@/lib/journal";
import { contraryEvidence } from "@/lib/reasoning-engine";
import { restingControls, runMachine, type Controls } from "@/lib/science/machine";
import { allSymbols, freshProgress } from "@/store/progress";

describe("the impossible machine", () => {
  const all = Array.from({ length: 16 }, (_, i): Controls => ({ lever: !!(i & 1), valve: !!(i & 2), switch: !!(i & 4), crank: !!(i & 8) }));
  it("has a crank that does nothing at all", () => {
    all.forEach((c) => expect(runMachine({ ...c, crank: !c.crank })).toEqual(runMachine(c)));
  });
  it("lets a held gear tell cause from company", () => {
    const on = { ...restingControls, lever: true };
    expect(runMachine(on)).toMatchObject({ gear: true, blue: true });
    // Hold the gear still and the blue lamp stays lit: it follows the lever, not the gear.
    expect(runMachine(on, "gear")).toMatchObject({ gear: false, blue: true });
  });
  it("pours only with both the gear and the valve", () => {
    all.forEach((c) => expect(runMachine(c).teapot).toBe(c.lever && c.valve));
  });
  it("has one right answer for each question", () => {
    machineQuestions.forEach((q) => expect(q.options[q.answer]).toBeTruthy());
  });
});

describe("the reflection", () => {
  const events: GameEvent[] = [
    { t: 1, type: "evidence.found", ref: "door" }, { t: 2, type: "compare", ref: "door+lisle", value: "none" },
    { t: 3, type: "link.made", ref: "door>h-key", value: "contradicts" }, { t: 4, type: "question.reframed", ref: "ever-aboard", value: "open" },
    { t: 5, type: "hypothesis.revised", ref: "h-courier", value: "never-aboard" },
  ];
  it("lists steps in order and marks threads that count against a theory", () => {
    expect(lineOfThought(events).map((s) => s.kind)).toEqual(["clue", "against", "question", "revised"]);
  });
  it("counts only theories the player worked with", () => {
    expect([...consideredTheories(events)].sort()).toEqual(["h-courier", "h-key"]);
  });
  it("counts awkward facts only when they were looked at and the theory was held", () => {
    const seen: EvidenceId[] = ["door", "lisle", "stamp"];
    expect(contraryEvidence(starterHypotheses, new Set(["h-key"]), seen)).toEqual(["door", "stamp"]);
    expect(contraryEvidence(starterHypotheses, new Set(), seen)).toEqual([]);
    expect(contraryEvidence(starterHypotheses, new Set(["h-key"]), [])).toEqual([]);
  });
});

describe("the journal", () => {
  it("says nothing about things that have not happened", () => {
    expect(expeditionSummary(freshProgress())).toEqual([]);
  });
  it("writes the whole expedition out in words", () => {
    const s = freshProgress();
    s.reporterName = "Ada";
    s.visited = ["newsroom"];
    s.ciphers = Object.keys(cipherNames) as typeof s.ciphers;
    s.experiments = Object.keys(experimentNames) as typeof s.experiments;
    s.eggs = Object.keys(easterEggs) as typeof s.eggs;
    s.symbols = allSymbols;
    s.case001 = { ...s.case001, opened: true, found: Object.keys(evidence) as EvidenceId[] };
    const text = summaryAsText(s, new Date(2027, 0, 5));
    expect(text).toContain("5 January 2027");
    [...Object.values(evidence).map((e) => e.title), ...Object.values(easterEggs).map((e) => e.title)].forEach((t) => expect(text).toContain(t));
    expect(text).not.toContain("undefined");
  });
  it("tells the time politely", () => {
    expect([minutes(20), minutes(70), minutes(600)]).toEqual(["under a minute", "1 minute", "10 minutes"]);
  });
});

it("has one hidden mark, one drawing and one place on the last map for each symbol", () => {
  expect(hiddenSymbols.map((s) => s.id).sort()).toEqual([...allSymbols].sort());
  expect(secretMarks.map((s) => s.id).sort()).toEqual([...allSymbols].sort());
  expect(new Set(hiddenSymbols.map((s) => s.place)).size).toBe(6);
});
