import {
  bearings, clockEvidence, envelopeEvidence, framings, genericRebuttal, insights, looseNotes, needClockReply,
  needEnvelopeReply, needMoreReply, notReframedReply, rebuttals, unsureRebuttal,
} from "@/content/cases/missing-telegram";
import type {
  AuditStatement, Bearing, DialogueLine, EvidenceId, EvidenceLink, Filing, FramingId, Hypothesis, Insight,
  Mechanism, Stance, StatementKind,
} from "@/content/types";

/** Lay two facts side by side. Order does not matter. Returns nothing if they simply coexist. */
export function compareEvidence(a: EvidenceId, b: EvidenceId): Insight | undefined {
  return insights.find(({ pair: [p, q] }) => (p === a && q === b) || (p === b && q === a));
}

export function bearingOf(evidence: EvidenceId, mechanism: Mechanism): Bearing {
  return mechanism === "unsure" ? "neutral" : bearings[evidence][mechanism];
}

export interface LinkVerdict {
  holds: boolean;
  note: string;
}

/** Does this thread bear weight? A loose thread is allowed to stay; it is only marked. */
export function judgeLink(evidence: EvidenceId, mechanism: Mechanism, stance: Stance): LinkVerdict {
  if (mechanism === "unsure") {
    return { holds: true, note: "Pinned. The theory is too vague to be wrong yet." };
  }
  return bearingOf(evidence, mechanism) === stance
    ? { holds: true, note: "That thread holds." }
    : { holds: false, note: looseNotes[evidence] ?? "That thread is loose." };
}

export interface HypothesisWeight {
  supports: number;
  contradicts: number;
  loose: number;
}

export function weigh(hypothesis: Hypothesis, links: EvidenceLink[]): HypothesisWeight {
  return links
    .filter((l) => l.hypothesis === hypothesis.id)
    .reduce<HypothesisWeight>(
      (w, l) => {
        if (!judgeLink(l.evidence, hypothesis.mechanism, l.stance).holds) w.loose++;
        else w[l.stance]++;
        return w;
      },
      { supports: 0, contradicts: 0, loose: 0 },
    );
}

export const isReframed = (framing: FramingId) => !framings[framing].presumesTheft;

export const lineAvailable = (line: DialogueLine, found: readonly EvidenceId[]) =>
  (line.needs ?? []).every((id) => found.includes(id));

export const auditCorrect = (statement: AuditStatement, answer: StatementKind) => statement.kind === answer;

export interface FilingInput {
  hypothesis: Hypothesis;
  evidence: EvidenceId[];
  framing: FramingId;
  found: readonly EvidenceId[];
}

export interface FilingVerdict {
  accepted: boolean;
  reply: string;
  reason: "accepted" | "rebutted" | "unsure" | "few-facts" | "not-reframed" | "need-clock" | "need-envelope" | "loose-fact";
}

/**
 * The news desk. A story runs only if the player has questioned the premise and can support the
 * conclusion from both ends: where the real telegram was, and what the envelope was.
 */
export function fileStory({ hypothesis, evidence, framing, found }: FilingInput): FilingVerdict {
  const { mechanism } = hypothesis;
  if (mechanism === "unsure") return { accepted: false, reply: unsureRebuttal, reason: "unsure" };
  if (mechanism !== "never-aboard") {
    const objection = rebuttals.find((r) => r.mechanisms.includes(mechanism) && found.includes(r.needs));
    return { accepted: false, reply: objection?.text ?? genericRebuttal, reason: "rebutted" };
  }
  if (evidence.length < 3) return { accepted: false, reply: needMoreReply, reason: "few-facts" };
  if (!isReframed(framing)) return { accepted: false, reply: notReframedReply, reason: "not-reframed" };
  if (!evidence.some((e) => clockEvidence.includes(e))) return { accepted: false, reply: needClockReply, reason: "need-clock" };
  if (!evidence.some((e) => envelopeEvidence.includes(e))) return { accepted: false, reply: needEnvelopeReply, reason: "need-envelope" };
  const loose = evidence.find((e) => bearingOf(e, mechanism) !== "supports");
  if (loose) {
    return { accepted: false, reply: `ONE OF YOUR FACTS WOBBLES STOP ${(looseNotes[loose] ?? "").toUpperCase().replace(/[.?]\s*/g, " STOP ")}EDITOR`, reason: "loose-fact" };
  }
  return { accepted: true, reply: "HOLD THE FRONT PAGE STOP EDITOR", reason: "accepted" };
}

export const lastFiling = (filings: Filing[]) => filings[filings.length - 1];

/** Facts the player looked at closely that count against a theory they were holding. */
export function contraryEvidence(hypotheses: Hypothesis[], considered: ReadonlySet<string>, inspected: readonly EvidenceId[]): EvidenceId[] {
  const held = hypotheses.filter((h) => considered.has(h.id)).flatMap((h) => [h.mechanism, ...h.history.map((o) => o.mechanism)]);
  return inspected.filter((e) => held.some((m) => bearingOf(e, m) === "contradicts"));
}
