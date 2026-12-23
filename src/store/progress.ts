"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { starterHypotheses } from "@/content/cases/missing-telegram";
import type {
  CipherId, EggId, EvidenceId, EvidenceLink, ExperimentId, Filing, FramingId, GameEvent, GameEventType,
  Hypothesis, InsightId, LocationId, Mechanism, Stance, StatementKind, SymbolId,
} from "@/content/types";
import { appendEvent } from "@/lib/event-logger";
import { browserStorage, PROGRESS_KEY } from "@/lib/persistence";
import { compareEvidence, isReframed } from "@/lib/reasoning-engine";

export interface CaseState {
  opened: boolean;
  found: EvidenceId[];
  inspected: EvidenceId[];
  asked: string[];
  framing: FramingId;
  framingHistory: FramingId[];
  audited: Record<string, StatementKind>;
  hypotheses: Hypothesis[];
  links: EvidenceLink[];
  positions: Record<string, { x: number; y: number }>;
  insights: InsightId[];
  filings: Filing[];
  solved: boolean;
  seconds: number;
}

export interface ObservatoryState {
  period: boolean;
  /** How many of the nightly figures have been matched. */
  figures: number;
  predictions: string[];
  predicted: boolean;
  message: boolean;
  overlays: string[];
  explanations: string[];
  solved: boolean;
}

export interface ProgressState {
  reporterName: string;
  introSeen: boolean;
  startedAt: number;
  visited: LocationId[];
  stamps: LocationId[];
  case001: CaseState;
  observatory: ObservatoryState;
  ciphers: CipherId[];
  experiments: ExperimentId[];
  eggs: EggId[];
  symbols: SymbolId[];
  notes: string;
  /** What the visitor wrote on the last map. */
  nextQuestion: string;
  lampClicks: number;
  events: GameEvent[];
}

const freshCase = (): CaseState => ({
  opened: false, found: [], inspected: [], asked: [], framing: "who-stole", framingHistory: ["who-stole"],
  audited: {}, hypotheses: starterHypotheses.map((h) => ({ ...h })), links: [], positions: {}, insights: [],
  filings: [], solved: false, seconds: 0,
});
const freshObservatory = (): ObservatoryState => ({
  period: false, figures: 0, predictions: [], predicted: false, message: false, overlays: [], explanations: [], solved: false,
});

export const freshProgress = (): ProgressState => ({
  reporterName: "", introSeen: false, startedAt: 0, visited: [], stamps: [], case001: freshCase(),
  observatory: freshObservatory(), ciphers: [], experiments: [], eggs: [], symbols: [], notes: "", nextQuestion: "", lampClicks: 0, events: [],
});

export interface ProgressActions {
  log: (type: GameEventType, ref?: string, value?: string | number) => void;
  setName: (name: string) => void;
  finishIntro: () => void;
  visit: (place: LocationId) => void;
  stamp: (place: LocationId) => boolean;
  findEgg: (egg: EggId) => boolean;
  findSymbol: (symbol: SymbolId) => boolean;
  solveCipher: (cipher: CipherId) => boolean;
  exploreExperiment: (experiment: ExperimentId) => void;
  setNotes: (notes: string) => void;
  askNext: (question: string) => void;
  clickLamp: () => number;
  updateObservatory: (patch: Partial<ObservatoryState>, step?: string) => void;

  openCase: () => void;
  findEvidence: (id: EvidenceId) => boolean;
  inspectEvidence: (id: EvidenceId) => void;
  ask: (lineId: string) => void;
  compare: (a: EvidenceId, b: EvidenceId) => ReturnType<typeof compareEvidence>;
  addHypothesis: (text: string, mechanism: Mechanism) => string;
  reviseHypothesis: (id: string, text: string, mechanism: Mechanism) => void;
  removeHypothesis: (id: string) => void;
  link: (evidence: EvidenceId, hypothesis: string, stance: Stance) => void;
  unlink: (evidence: EvidenceId, hypothesis: string) => void;
  move: (card: string, x: number, y: number) => void;
  reframe: (framing: FramingId) => void;
  auditStatement: (id: string, answer: StatementKind) => void;
  file: (filing: Filing) => void;
  closeCase: () => void;
  addSeconds: (n: number) => void;
  reset: () => void;
}

const add = <T,>(list: T[], item: T) => (list.includes(item) ? list : [...list, item]);

export const useProgress = create<ProgressState & ProgressActions>()(
  persist(
    (set, get) => {
      /** Every change that matters goes through here, so the log and the state cannot disagree. */
      const record = (type: GameEventType, ref?: string, value?: string | number) =>
        set((s) => {
          const now = Date.now();
          const startedAt = s.startedAt || now;
          return { startedAt, events: appendEvent(s.events, startedAt, now, type, ref, value) };
        });
      const patchCase = (patch: Partial<CaseState>) => set((s) => ({ case001: { ...s.case001, ...patch } }));

      return {
        ...freshProgress(),
        log: record,
        setName: (reporterName) => set({ reporterName: reporterName.slice(0, 40) }),
        finishIntro: () => set({ introSeen: true }),
        visit: (place) => {
          if (get().visited.includes(place)) return;
          set((s) => ({ visited: add(s.visited, place) }));
          record("visit", place);
        },
        stamp: (place) => {
          if (get().stamps.includes(place)) return false;
          set((s) => ({ stamps: add(s.stamps, place) }));
          return true;
        },
        findEgg: (egg) => {
          if (get().eggs.includes(egg)) return false;
          set((s) => ({ eggs: add(s.eggs, egg) }));
          record("egg.found", egg);
          return true;
        },
        findSymbol: (symbol) => {
          if (get().symbols.includes(symbol)) return false;
          set((s) => ({ symbols: add(s.symbols, symbol) }));
          record("symbol.found", symbol);
          return true;
        },
        solveCipher: (cipher) => {
          if (get().ciphers.includes(cipher)) return false;
          set((s) => ({ ciphers: add(s.ciphers, cipher) }));
          record("cipher.solved", cipher);
          return true;
        },
        exploreExperiment: (experiment) => {
          if (get().experiments.includes(experiment)) return;
          set((s) => ({ experiments: add(s.experiments, experiment) }));
          record("experiment.explored", experiment);
        },
        setNotes: (notes) => set({ notes: notes.slice(0, 8000) }),
        askNext: (question) => set({ nextQuestion: question.trim().slice(0, 120) }),
        clickLamp: () => {
          const lampClicks = get().lampClicks + 1;
          set({ lampClicks });
          return lampClicks;
        },
        updateObservatory: (patch, step) => {
          set((s) => ({ observatory: { ...s.observatory, ...patch } }));
          if (step) record("observatory.step", step);
        },

        openCase: () => patchCase({ opened: true }),
        findEvidence: (id) => {
          if (get().case001.found.includes(id)) return false;
          patchCase({ found: add(get().case001.found, id) });
          record("evidence.found", id);
          return true;
        },
        inspectEvidence: (id) => {
          patchCase({ inspected: add(get().case001.inspected, id) });
          record("evidence.inspected", id);
        },
        ask: (lineId) => {
          if (get().case001.asked.includes(lineId)) return;
          patchCase({ asked: add(get().case001.asked, lineId) });
          record("witness.asked", lineId);
        },
        compare: (a, b) => {
          const insight = compareEvidence(a, b);
          record("compare", `${a}+${b}`, insight ? "found" : "none");
          if (insight && !get().case001.insights.includes(insight.id)) {
            patchCase({ insights: add(get().case001.insights, insight.id) });
            record("insight.found", insight.id, insight.kind);
          }
          return insight;
        },
        addHypothesis: (text, mechanism) => {
          const id = `h-${Date.now().toString(36)}`;
          patchCase({ hypotheses: [...get().case001.hypotheses, { id, text: text.trim().slice(0, 140), mechanism, custom: true, history: [] }] });
          record("hypothesis.created", id, mechanism);
          return id;
        },
        reviseHypothesis: (id, text, mechanism) => {
          patchCase({
            hypotheses: get().case001.hypotheses.map((h) =>
              h.id === id
                ? { ...h, text: text.trim().slice(0, 140), mechanism, history: [...h.history, { text: h.text, mechanism: h.mechanism }] }
                : h,
            ),
          });
          record("hypothesis.revised", id, mechanism);
        },
        removeHypothesis: (id) =>
          patchCase({
            hypotheses: get().case001.hypotheses.filter((h) => h.id !== id),
            links: get().case001.links.filter((l) => l.hypothesis !== id),
          }),
        link: (evidence, hypothesis, stance) => {
          const rest = get().case001.links.filter((l) => !(l.evidence === evidence && l.hypothesis === hypothesis));
          patchCase({ links: [...rest, { evidence, hypothesis, stance }] });
          record("link.made", `${evidence}>${hypothesis}`, stance);
        },
        unlink: (evidence, hypothesis) => {
          patchCase({ links: get().case001.links.filter((l) => !(l.evidence === evidence && l.hypothesis === hypothesis)) });
          record("link.removed", `${evidence}>${hypothesis}`);
        },
        move: (card, x, y) => patchCase({ positions: { ...get().case001.positions, [card]: { x, y } } }),
        reframe: (framing) => {
          const c = get().case001;
          if (c.framing === framing) return;
          patchCase({ framing, framingHistory: [...c.framingHistory, framing] });
          record("question.reframed", framing, isReframed(framing) ? "open" : "theft");
        },
        auditStatement: (id, answer) => {
          patchCase({ audited: { ...get().case001.audited, [id]: answer } });
          record("statement.audited", id, answer);
        },
        file: (filing) => {
          patchCase({ filings: [...get().case001.filings, filing] });
          record("theory.filed", filing.hypothesis, filing.accepted ? "accepted" : filing.mechanism);
        },
        closeCase: () => {
          if (get().case001.solved) return;
          patchCase({ solved: true });
          record("case.solved", "missing-telegram");
        },
        addSeconds: (n) => patchCase({ seconds: get().case001.seconds + n }),
        reset: () => set({ ...freshProgress() }),
      };
    },
    {
      name: PROGRESS_KEY,
      version: 1,
      storage: browserStorage<ProgressState>(),
      skipHydration: true,
      partialize: (s) => {
        const keys = Object.keys(freshProgress()) as (keyof ProgressState)[];
        return Object.fromEntries(keys.map((k) => [k, s[k]])) as unknown as ProgressState;
      },
      merge: (saved, current) => {
        const s = (saved ?? {}) as Partial<ProgressState>;
        return {
          ...current, ...s,
          case001: { ...current.case001, ...s.case001 },
          observatory: { ...current.observatory, ...s.observatory },
        };
      },
    },
  ),
);

export const allSymbols: SymbolId[] = ["key", "anchor", "wheel", "wave", "pendulum", "star"];
export const useMapComplete = () => useProgress((s) => s.symbols.length >= allSymbols.length);
