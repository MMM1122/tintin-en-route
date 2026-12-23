"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { C } from "@/components/illustrations/kit";
import { Pip } from "@/components/illustrations/Pip";
import { evidence, evidenceOrder, framings } from "@/content/cases/missing-telegram";
import { concepts } from "@/content/reflection";
import type { EvidenceId, FramingId } from "@/content/types";
import { consideredTheories, lineOfThought, summarise, type Stop } from "@/lib/event-logger";
import { minutes, plural } from "@/lib/journal";
import { contraryEvidence, isReframed } from "@/lib/reasoning-engine";
import { useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";

export function Reflection() {
  const ready = useUi((s) => s.ready);
  const c = useProgress((s) => s.case001);
  const events = useProgress((s) => s.events);
  if (!ready) return <div className="min-h-dvh bg-ivory" />;
  if (!c.opened || c.found.length === 0) return <TooSoon />;

  const s = summarise(events);
  const contrary = contraryEvidence(c.hypotheses, consideredTheories(events), c.inspected);
  const stops = lineOfThought(events);

  return (
    <article className="grain relative bg-ivory px-5 pt-22 pb-24 sm:px-10">
      <div className="relative z-[2] mx-auto max-w-[1180px]">
        <h1 className="text-5xl leading-none sm:text-7xl">How did you think?</h1>
        <p className="mt-5 max-w-2xl text-xl leading-snug">What follows is a description of one investigation, taken from your own steps. It is not a test. It cannot tell you how clever you are, what sort of person you are, or anything else that a train could not know.</p>

        <Track stops={stops} solved={c.solved} />

        <div className="mt-14 grid gap-x-12 gap-y-14 lg:grid-cols-[1.15fr_1fr]">
          <section className="lg:row-span-2">
            <h2 className="max-w-xl text-3xl leading-tight sm:text-5xl">
              {s.premiseQuestioned ? <>You questioned the question{s.cluesBeforeReframing !== null && <>, after {plural(s.cluesBeforeReframing, "clue")}</>}.</> : "So far, you have kept the question you were given."}
            </h2>
            <ul className="mt-5 font-title text-xl leading-snug">{c.framingHistory.map((f, i) => <li key={i} className={i < c.framingHistory.length - 1 ? "line-through decoration-brick decoration-2 opacity-70" : ""}>{framings[f].question}</li>)}</ul>
            <Concept of="restructuring" />
          </section>
          <Finding of="generation" figure={plural(s.hypothesesConsidered, "theory", "theories")} text="you wrote, worked on or sent to the editor." />
          <Finding of="revision" figure={`${plural(s.hypothesesRevised, "theory", "theories")} rewritten`} text={s.storiesFiled > 1 ? `and ${plural(s.storiesFiled, "story", "stories")} filed before the presses rolled.` : "after you had already pinned them up."} />
          <Finding of="evaluation" figure={`${c.inspected.length} of ${evidenceOrder.length} facts`} text="you picked up and looked at closely." />
          <Finding of="contrary" figure={plural(contrary.length, "awkward fact")} text={`that count against a theory you were holding, and that you looked at anyway. You noticed ${plural(s.contradictionsFound, "outright contradiction")}.`}>
            {contrary.length > 0 && <p className="mt-2 font-hand text-xl leading-snug">{contrary.map((e) => evidence[e].title).join(", ")}</p>}
          </Finding>
          <Finding of="exploration" figure={minutes(c.seconds)} text="on the train, counted only while the page was open in front of you." />
          <Finding of="incomplete" figure={plural(evidenceOrder.length - c.found.length, "fact")} text={evidenceOrder.length === c.found.length ? "left unfound. That is all of them, and one of them was still a guess." : c.solved ? "you never came across. You had to decide without them, as one does." : "still out there. You may have to decide without them, as one does."} />
        </div>

        <aside className="mt-16 grid items-end gap-6 border-t-[3px] border-ink pt-8 sm:grid-cols-[1fr_auto]">
          <div>
            <p className="max-w-2xl text-lg leading-snug">One evening with one story is not evidence about you. If you played again you would play differently, partly because you know how it ends. These counts are kept in this browser, they are never sent anywhere, and <Link className="link" href="/journal">your journal</Link> has a button that erases them.</p>
            <div className="mt-5 flex flex-wrap gap-3">{!c.solved && <Link className="btn" href="/cases/missing-telegram">Back to the train</Link>}<Link className="btn btn-plain" href="/journal">Back to the journal</Link><Link className="btn btn-plain" href="/atlas">Go somewhere else</Link></div>
          </div>
          <svg viewBox="-10 -20 180 155" className="w-40 max-sm:hidden" role="img" aria-label="Pip, unconvinced by statistics"><Pip pose="sleep" /></svg>
        </aside>
      </div>
    </article>
  );
}

const Concept = ({ of }: { of: keyof typeof concepts }) => (
  <p className="mt-4 max-w-xl text-lg leading-snug"><b>{concepts[of].name}.</b> {concepts[of].text}</p>
);
const Finding = ({ of, figure, text, children }: { of: keyof typeof concepts; figure: string; text: string; children?: ReactNode }) => (
  <section><h2 className="text-3xl leading-tight">{figure}</h2><p className="mt-1 text-lg leading-snug">{text}</p>{children}<Concept of={of} /></section>
);

const TooSoon = () => (
  <div className="grid min-h-dvh place-items-center bg-ivory px-5"><div className="max-w-xl"><h1 className="text-4xl sm:text-5xl">How did you think?</h1><p className="mt-4 text-xl leading-snug">Too soon to say. This page describes an investigation after you have made one.</p><Link className="btn mt-6" href="/cases">Open the filing cabinet</Link></div></div>
);

/* ---------- the line of thought ---------- */

const words: Record<Stop["kind"], (s: Stop) => string> = {
  clue: (s) => `Found: ${evidence[s.ref as EvidenceId]?.title ?? "a clue"}`,
  insight: (s) => (s.value === "conflict" ? "Two facts contradicted each other" : "Two facts fitted together"),
  thread: () => "Tied a fact to a theory",
  against: () => "Tied a fact against a theory",
  theory: () => "Wrote a new theory",
  revised: () => "Changed a theory",
  filed: (s) => (s.value === "accepted" ? "Filed the story. Printed" : "Filed a story. The editor said no"),
  question: (s) => `Changed the question: ${framings[s.ref as FramingId]?.question ?? ""}`,
  solved: () => "Case closed",
};

/** A railway line with one stop for each step, in order. It changes track where the question changed. */
function Track({ stops, solved }: { stops: Stop[]; solved: boolean }) {
  if (stops.length < 2) return null;
  const wide = 1160;
  const gap = Math.min(46, (wide - 60) / (stops.length - 1));
  const at = (i: number) => 30 + i * gap;
  const turn = stops.findIndex((s) => s.kind === "question" && isReframed(s.ref as FramingId));
  const [low, high] = [150, 84];
  const y = (i: number) => (turn >= 0 && i >= turn ? high : low);
  const end = at(stops.length - 1);
  const big = (k: Stop["kind"]) => ["revised", "filed", "question", "solved", "theory"].includes(k);
  const path = turn < 0 ? `M${at(0)} ${low}H${end}` : turn === 0 ? `M${at(0)} ${high}H${end}` : `M${at(0)} ${low}H${at(turn - 1)}C${at(turn - 0.5)} ${low} ${at(turn - 0.5)} ${high} ${at(turn)} ${high}H${end}`;

  return (
    <figure className="mt-10">
      <figcaption className="max-w-2xl text-lg leading-snug"><b>Your line of thought.</b> One stop for each step, in the order you took them. {turn >= 0 ? "The line climbs where you stopped asking who did it." : "It has not changed track yet."}</figcaption>
      <div className="mt-3 overflow-x-auto pb-2" tabIndex={0} role="group" aria-label="Diagram of your line of thought. The same steps are listed below it.">
        <svg viewBox={`0 0 ${wide} 236`} className="block w-full min-w-[820px]" aria-hidden="true">
          <path d={path} fill="none" stroke={C.ink} strokeWidth="3" transform="translate(0 7)" /><path d={path} fill="none" stroke={C.ink} strokeWidth="3" transform="translate(0 -7)" />
          <path d={path} fill="none" stroke={C.walnut} strokeWidth="22" strokeDasharray="4 9" opacity=".55" />
          {turn > 0 && <path d={`M${at(turn - 1)} ${low}H${Math.min(end, at(turn + 2))}`} stroke={C.ink} strokeWidth="3" strokeDasharray="3 8" opacity=".6" />}
          {stops.map((s, i) => (
            <g key={i}><title>{words[s.kind](s)}</title>
              <rect x={at(i) - gap / 2} y={y(i) - 34} width={gap} height="68" fill="transparent" />
              {s.kind === "insight" ? <path d={`M${at(i)} ${y(i) - 12}l12 12-12 12-12-12Z`} fill={C.mustard} stroke={C.ink} strokeWidth="2.500" />
                : <circle cx={at(i)} cy={y(i)} r={big(s.kind) ? 11 : 6.5} fill={big(s.kind) ? C.brick : s.kind === "against" ? C.ink : C.ivory} stroke={C.ink} strokeWidth="2.500" />}
            </g>
          ))}
          <g fontFamily="var(--font-hand)" fontSize="22" fill={C.ink}>
            {turn !== 0 && <text x={at(0) - 8} y={low + 44}>{framings["who-stole"].question}</text>}
            {turn >= 0 && <text x={at(turn)} y={high - 40} textAnchor={at(turn) > wide * 0.62 ? "end" : "start"}>{framings[stops[turn].ref as FramingId]?.question}</text>}
            {solved && <text x={end + 12} y={y(stops.length - 1) + 44} textAnchor={end > wide - 90 ? "end" : "start"}>Printed</text>}
          </g>
          <g transform="translate(30 222)" fontFamily="var(--font-sans)" fontSize="17" fill={C.ink}>
            <circle cx="6" cy="-6" r="6.500" fill={C.ivory} stroke={C.ink} strokeWidth="2.500" /><text x="22">a fact found or used</text>
            <circle cx="206" cy="-6" r="6.500" fill={C.ink} stroke={C.ink} strokeWidth="2.500" /><text x="222">a fact used against a theory</text>
            <path d="M462-18l12 12-12 12-12-12Z" fill={C.mustard} stroke={C.ink} strokeWidth="2.500" /><text x="482">two facts compared to some purpose</text>
            <circle cx="762" cy="-6" r="10" fill={C.brick} stroke={C.ink} strokeWidth="2.500" /><text x="782">a theory or the question changed, or a story filed</text>
          </g>
        </svg>
      </div>
      <details className="mt-1"><summary className="cursor-pointer font-bold underline decoration-2 underline-offset-4">The same line, in words</summary><ol className="mt-3 list-decimal gap-10 pl-6 sm:columns-2 lg:columns-3">{stops.map((s, i) => <li key={i} className="break-inside-avoid leading-snug">{words[s.kind](s)}</li>)}</ol></details>
    </figure>
  );
}
