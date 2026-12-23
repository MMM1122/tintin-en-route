/** Shared, presentation-free data types for the whole world. */

/* ---------- people and places ---------- */

export type CharacterId =
  | "reporter" | "pip" | "finch" | "marlow" | "postmaster"
  | "lisle" | "tack" | "varga" | "brandt" | "renn";

export interface Character {
  id: CharacterId;
  name: string;
  role: string;
  /** One line, as it would appear under a photograph in the newspaper. */
  caption: string;
}

export type LocationId =
  | "newsroom" | "bellhaven" | "railway" | "cipher-room" | "laboratory"
  | "observatory" | "desert" | "island" | "unmapped";

export type TravelMode = "train" | "ship" | "plane" | "foot";

export interface Destination {
  id: LocationId;
  name: string;
  epithet: string;
  blurb: string;
  focus: string;
  status: "open" | "future" | "hidden";
  href?: string;
  mode: TravelMode;
  /** Position on the 1600 x 1000 atlas sheet. */
  at: { x: number; y: number };
  /** Route from Bellhaven, as an SVG path on the atlas sheet. */
  route?: string;
  stamp: { word: string; date: string; shape: "circle" | "shield" | "ticket" | "diamond" };
}

/* ---------- case 001 ---------- */

export type EvidenceId =
  | "lisle" | "sighting" | "slide" | "blackout" | "clicks" | "briefcase"
  | "music-case" | "envelope" | "manifest" | "door" | "marlow"
  | "register" | "acrostic" | "stamp" | "rule12" | "clerk" | "repeat" | "splinter";

export type EvidenceKind = "testimony" | "object" | "document" | "event";

export interface Evidence {
  id: EvidenceId;
  title: string;
  kind: EvidenceKind;
  source: string;
  /** Exactly what is known, with no interpretation. */
  text: string;
  /** Short line for the pinned card. */
  card: string;
}

/** What a theory says became of the telegram. */
export type Mechanism = "taken" | "swapped" | "courier" | "never-aboard" | "mislaid" | "unsure";
export type Stance = "supports" | "contradicts";
export type Bearing = Stance | "neutral";

export type InsightId =
  | "one-lock" | "two-latches" | "dark" | "same-paint" | "clock" | "b-envelope"
  | "four-grams" | "which-envelope" | "said-telegram" | "sealed-room" | "held-blank" | "every-night";

export interface Insight {
  id: InsightId;
  pair: [EvidenceId, EvidenceId];
  kind: "conflict" | "match";
  /** A juxtaposition of facts. The conclusion is left to the player. */
  text: string;
}

export type FramingId =
  | "who-stole" | "who-had-key" | "when-in-tunnel"
  | "anything-stolen" | "ever-aboard" | "right-object";

export interface Framing {
  id: FramingId;
  question: string;
  /** Does this question still take the theft for granted? */
  presumesTheft: boolean;
  reply: string;
}

export type StatementKind = "observation" | "inference" | "assumption" | "unknown";

export interface AuditStatement {
  id: string;
  text: string;
  kind: StatementKind;
  note: string;
}

export interface Hypothesis {
  id: string;
  text: string;
  mechanism: Mechanism;
  custom?: boolean;
  /** Earlier wordings, oldest first. */
  history: { text: string; mechanism: Mechanism }[];
}

export interface EvidenceLink {
  evidence: EvidenceId;
  hypothesis: string;
  stance: Stance;
}

export interface Filing {
  hypothesis: string;
  mechanism: Mechanism;
  evidence: EvidenceId[];
  accepted: boolean;
}

export interface DialogueLine {
  id: string;
  ask: string;
  answer: string;
  /** Evidence written into the notebook when the answer is heard. */
  gives?: EvidenceId;
  /** Only offered once all of these have been found. */
  needs?: EvidenceId[];
}

export interface Witness {
  id: CharacterId;
  place: "compartment" | "corridor" | "mailvan";
  greeting: string;
  lines: DialogueLine[];
}

/* ---------- secrets ---------- */

export type EggId =
  | "impossible-country" | "pip-collection" | "tomorrow-paper" | "invisible-ink"
  | "midnight-visitor" | "konami-archive" | "failed-inventions" | "fourth-wall"
  | "final-secret" | "wrong-number";

export interface EasterEgg {
  id: EggId;
  title: string;
  /** Written in the journal after it has been found. */
  found: string;
}

export type SymbolId = "key" | "anchor" | "wheel" | "wave" | "pendulum" | "star";

export interface HiddenSymbol {
  id: SymbolId;
  place: LocationId;
  name: string;
}

/* ---------- puzzles and experiments ---------- */

export type CipherId = "morse" | "caesar" | "vigenere" | "frequency";
export type ExperimentId = "pendulum" | "lissajous" | "machine" | "cabinet";

/* ---------- gameplay events, kept in this browser only ---------- */

export type GameEventType =
  | "visit" | "evidence.found" | "evidence.inspected" | "witness.asked"
  | "hypothesis.created" | "hypothesis.revised" | "link.made" | "link.removed"
  | "compare" | "insight.found" | "question.reframed" | "statement.audited"
  | "theory.filed" | "case.solved" | "cipher.solved" | "experiment.explored"
  | "observatory.step" | "egg.found" | "symbol.found";

export interface GameEvent {
  /** Seconds since the first event of this playthrough. */
  t: number;
  type: GameEventType;
  ref?: string;
  value?: string | number;
}
