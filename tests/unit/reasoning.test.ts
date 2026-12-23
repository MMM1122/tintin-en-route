import { describe, expect, it } from "vitest";
import {
  audit, bearings, clockEvidence, envelopeEvidence, evidence, evidenceOrder, framingOrder, insights, looseNotes,
  registerRows, starterHypotheses, witnesses,
} from "@/content/cases/missing-telegram";
import type { EvidenceId, FramingId, Hypothesis, Mechanism } from "@/content/types";
import { compareEvidence, fileStory, isReframed, judgeLink, lineAvailable, weigh } from "@/lib/reasoning-engine";
import { appendEvent, MAX_EVENTS, summarise } from "@/lib/event-logger";
import type { GameEvent } from "@/content/types";

const ids = Object.keys(evidence) as EvidenceId[];
const theory = (mechanism: Mechanism): Hypothesis => ({ id: mechanism, text: mechanism, mechanism, history: [] });
const file = (m: Mechanism, e: EvidenceId[], framing: FramingId = "ever-aboard", found: EvidenceId[] = ids) =>
  fileStory({ hypothesis: theory(m), evidence: e, framing, found });

describe("the case is complete and fair", () => {
  it("lists, weighs and annotates every piece of evidence", () => {
    expect([...evidenceOrder].sort()).toEqual([...ids].sort());
    ids.forEach((id) => {
      expect(bearings[id]).toBeDefined();
      expect(looseNotes[id]).toBeTruthy();
    });
  });
  it("spells HELD HERE down the register", () => {
    expect(registerRows.map((r) => r.remark[0]).join("")).toBe("HELDHERE");
  });
  it("lets every line of questioning be reached", () => {
    let found: EvidenceId[] = ["briefcase", "envelope", "door", "music-case", "manifest", "rule12", "register", "stamp", "acrostic", "clerk"];
    const lines = Object.values(witnesses).flatMap((w) => w.lines);
    for (let i = 0; i < 5; i++) {
      found = [...new Set([...found, ...lines.filter((l) => lineAvailable(l, found)).flatMap((l) => (l.gives ? [l.gives] : []))])];
    }
    expect(lines.every((l) => lineAvailable(l, found))).toBe(true);
  });
  it("gives the true account at least as much support as any theft", () => {
    const net = (m: Exclude<Mechanism, "unsure">) =>
      ids.reduce((n, id) => n + (bearings[id][m] === "supports" ? 1 : bearings[id][m] === "contradicts" ? -1 : 0), 0);
    expect(net("never-aboard")).toBeGreaterThan(4);
    expect(net("taken")).toBeLessThan(0);
    expect(net("swapped")).toBeLessThan(0);
    expect(net("courier")).toBeLessThan(0);
  });
  it("offers no open framing among the starting theories", () => {
    expect(starterHypotheses.some((h) => h.mechanism === "never-aboard")).toBe(false);
    expect(framingOrder.filter(isReframed).length).toBe(3);
    expect(audit.map((a) => a.kind)).toEqual(expect.arrayContaining(["observation", "inference", "assumption", "unknown"]));
  });
});

describe("comparing evidence", () => {
  it("ignores the order of the pair", () => {
    insights.forEach(({ pair: [a, b], id }) => {
      expect(compareEvidence(a, b)?.id).toBe(id);
      expect(compareEvidence(b, a)?.id).toBe(id);
    });
  });
  it("stays quiet when two facts simply coexist", () => expect(compareEvidence("door", "marlow")).toBeUndefined());
});

describe("threads on the board", () => {
  it("marks loose threads without refusing them", () => {
    expect(judgeLink("stamp", "never-aboard", "supports").holds).toBe(true);
    expect(judgeLink("sighting", "never-aboard", "contradicts").holds).toBe(false);
    expect(judgeLink("stamp", "unsure", "supports").holds).toBe(true);
  });
  it("weighs a theory by the threads that hold", () => {
    const h = theory("swapped");
    expect(weigh(h, [
      { evidence: "stamp", hypothesis: h.id, stance: "contradicts" },
      { evidence: "lisle", hypothesis: h.id, stance: "supports" },
      { evidence: "marlow", hypothesis: h.id, stance: "supports" },
      { evidence: "stamp", hypothesis: "other", stance: "supports" },
    ])).toEqual({ supports: 1, contradicts: 1, loose: 1 });
  });
});

describe("filing the story", () => {
  it("rejects every theft, with a specific objection when one has been found", () => {
    (["taken", "swapped", "courier"] as Mechanism[]).forEach((m) => {
      expect(file(m, ["lisle", "clicks", "marlow"]).accepted).toBe(false);
    });
    expect(file("swapped", [], "who-stole", ["slide"]).reply).toContain("BENCH PAINT");
    expect(file("taken", [], "who-stole", []).reply).toContain("HUNCH");
  });
  it("does not accept the right answer to the wrong question", () => {
    expect(file("never-aboard", ["stamp", "rule12", "envelope"], "who-stole").reason).toBe("not-reframed");
  });
  it("wants the clock, the envelope, and three facts that hold", () => {
    expect(file("never-aboard", ["stamp", "rule12"]).reason).toBe("few-facts");
    expect(file("never-aboard", ["envelope", "rule12", "manifest"]).reason).toBe("need-clock");
    expect(file("never-aboard", ["stamp", "repeat", "acrostic"]).reason).toBe("need-envelope");
    expect(file("never-aboard", ["stamp", "envelope", "marlow"]).reason).toBe("loose-fact");
  });
  it("accepts any well-supported version of the truth", () => {
    clockEvidence.forEach((c) => envelopeEvidence.forEach((e) => {
      const third = envelopeEvidence.find((x) => x !== e)!;
      expect(file("never-aboard", [c, e, third]).accepted).toBe(true);
    }));
  });
});

describe("the event log", () => {
  it("counts what happened and nothing else", () => {
    let log: GameEvent[] = [];
    const add = (type: GameEvent["type"], ref?: string, value?: string) => (log = appendEvent(log, 0, log.length * 1000, type, ref, value));
    add("evidence.found", "door"); add("evidence.inspected", "door"); add("evidence.inspected", "door");
    add("hypothesis.created", "h1"); add("hypothesis.revised", "h1");
    add("question.reframed", "who-had-key", "theft"); add("question.reframed", "ever-aboard", "open");
    add("evidence.found", "stamp"); add("insight.found", "clock", "conflict");
    expect(summarise(log)).toMatchObject({
      cluesFound: 2, cluesInspected: 1, hypothesesConsidered: 1, hypothesesRevised: 1,
      contradictionsFound: 1, premiseQuestioned: true, cluesBeforeReframing: 1,
    });
  });
  it("stays bounded", () => {
    let log: GameEvent[] = [];
    for (let i = 0; i < MAX_EVENTS + 20; i++) log = appendEvent(log, 0, i, "compare");
    expect(log.length).toBe(MAX_EVENTS);
  });
});
