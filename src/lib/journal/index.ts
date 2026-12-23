import { caseMeta, evidence, framings, mechanismLabel } from "@/content/cases/missing-telegram";
import { destinations, hiddenSymbols, locationNames } from "@/content/destinations";
import { easterEggs } from "@/content/easter-eggs";
import type { CipherId, ExperimentId } from "@/content/types";
import type { ProgressState } from "@/store/progress";

export const cipherNames: Record<CipherId, { title: string; line: string }> = {
  morse: { title: "The Night Signal", line: "Morse. It said LOOK TWICE. I replied. They did not care for my question." },
  caesar: { title: "The Letter for Train No. 9", line: "Caesar, nine places. THE STATION CLOCK HAS NO REASON TO LIE." },
  vigenere: { title: "The Postmaster’s Card", line: "Vigenère, with a keyword out of the small ads. LOOK WHERE NOTHING IS DRAWN." },
  frequency: { title: "The Professor’s Laundry List", line: "Substitution, undone by counting. Four socks in, three socks out." },
};
export const experimentNames: Record<ExperimentId, { title: string; line: string }> = {
  pendulum: { title: "The dancing pendulums", line: "Dull one at a time. Not dull together." },
  lissajous: { title: "The mysterious signal", line: "Two vibrations, one pen. You can count the ratio off the glass." },
  machine: { title: "The impossible machine", line: "Stop one part and see what else stops." },
  cabinet: { title: "The illusion cabinet", line: "The drawing stayed where it was. I did not." },
};

export const minutes = (seconds: number) => (seconds < 60 ? "under a minute" : `${Math.round(seconds / 60)} ${Math.round(seconds / 60) === 1 ? "minute" : "minutes"}`);
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export interface SummarySection { title: string; lines: string[] }

/** The whole expedition in plain words, for paper or for a text file. Nothing here leaves the browser. */
export function expeditionSummary(s: ProgressState): SummarySection[] {
  const c = s.case001;
  const revised = c.hypotheses.reduce((n, h) => n + h.history.length, 0);
  const sections: SummarySection[] = [
    { title: "Places visited", lines: s.visited.map((v) => locationNames[v]) },
    { title: "Passport stamps", lines: destinations.filter((d) => s.stamps.includes(d.id)).map((d) => d.name) },
    {
      title: `Case ${caseMeta.number}: ${caseMeta.title}`,
      lines: !c.opened ? [] : [
        c.solved ? "Closed." : "Open.",
        `The question on the board: ${framings[c.framing].question}`,
        `${plural(c.found.length, "fact")} pinned, ${plural(c.insights.length, "useful comparison")} made, theories revised ${revised === 0 ? "never" : revised === 1 ? "once" : `${revised} times`}.`,
        `Time on the train: ${minutes(c.seconds)}.`,
        ...c.found.map((e) => `Evidence: ${evidence[e].title}. ${evidence[e].card}`),
        ...c.hypotheses.map((h) => `Theory: ${h.text}. The telegram ${mechanismLabel[h.mechanism]}.${h.history.length ? ` Earlier: ${h.history.map((o) => o.text).join("; ")}.` : ""}`),
      ],
    },
    {
      title: "Case 002: The Whispering Signal",
      lines: !s.observatory.period ? [] : [
        s.observatory.solved ? "Closed. It was on the roof." : "Open.",
        ...(s.observatory.predictions.length ? [`Predictions written down before nine: ${s.observatory.predictions.map((p) => p.replace(":", " to ")).join(", ")}.`] : []),
      ],
    },
    { title: "Messages read", lines: s.ciphers.map((id) => `${cipherNames[id].title}. ${cipherNames[id].line}`) },
    { title: "Experiments", lines: s.experiments.map((id) => `${experimentNames[id].title}. ${experimentNames[id].line}`) },
    { title: "Curiosities", lines: s.eggs.map((id) => `${easterEggs[id].title}. ${easterEggs[id].found}`) },
    { title: "Marks copied down", lines: hiddenSymbols.filter((h) => s.symbols.includes(h.id)).map((h) => h.name) },
    { title: "The next question", lines: s.nextQuestion ? [s.nextQuestion] : [] },
    { title: "Notes", lines: s.notes.trim() ? s.notes.trim().split("\n") : [] },
  ];
  return sections.filter((x) => x.lines.length > 0);
}

export function summaryAsText(s: ProgressState, date: Date): string {
  const head = ["EXPEDITION JOURNAL", s.reporterName || "An anonymous reporter", date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })];
  const body = expeditionSummary(s).map((x) => `${x.title.toUpperCase()}\n${x.lines.map((l) => `  ${l}`).join("\n")}`);
  return [head.join("\n"), ...body, "Stay curious."].join("\n\n") + "\n";
}
