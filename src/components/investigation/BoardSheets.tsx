"use client";

import { useState } from "react";
import { Telegram } from "@/components/illustrations/Telegram";
import { Sheet } from "@/components/ui/Sheet";
import { audit, evidence, framingOrder, framings, mechanismLabel, openMechanisms, theftMechanisms } from "@/content/cases/missing-telegram";
import type { FramingId, Hypothesis, Mechanism, StatementKind } from "@/content/types";
import { audio } from "@/lib/audio-engine";
import { auditCorrect, bearingOf, fileStory, isReframed, type FilingVerdict } from "@/lib/reasoning-engine";
import { useProgress } from "@/store/progress";

/* ---------- write or rewrite a theory ---------- */

export type Draft = { mode: "new" } | { mode: "revise"; h: Hypothesis };

export function TheorySheet({ draft, onClose }: { draft?: Draft; onClose: () => void }) {
  return (
    <Sheet open={Boolean(draft)} onClose={onClose} title={draft?.mode === "revise" ? "Change your mind" : "A new theory"} width={680} closeLabel="Never mind">
      {draft && <TheoryForm key={draft.mode === "revise" ? draft.h.id : "new"} draft={draft} onDone={onClose} />}
    </Sheet>
  );
}

function TheoryForm({ draft, onDone }: { draft: Draft; onDone: () => void }) {
  const old = draft.mode === "revise" ? draft.h : undefined;
  const framing = useProgress((s) => s.case001.framing);
  const reframedOnce = useProgress((s) => s.case001.framingHistory.some(isReframed));
  const { addHypothesis, reviseHypothesis } = useProgress.getState();
  const [text, setText] = useState(old?.text ?? "");
  const [mechanism, setMechanism] = useState<Mechanism | undefined>(old?.mechanism);
  const offered = reframedOnce || isReframed(framing) ? [...theftMechanisms.slice(0, 3), ...openMechanisms, "unsure" as const] : theftMechanisms;
  const same = old && text.trim() === old.text && mechanism === old.mechanism;

  return (
    <form className="grid gap-5" onSubmit={(e) => {
      e.preventDefault();
      if (!text.trim() || !mechanism || same) return;
      audio.effect("scribble");
      if (old) reviseHypothesis(old.id, text, mechanism); else addHypothesis(text, mechanism);
      onDone();
    }}>
      {old && <p className="font-hand text-xl">The old version stays on the card, crossed out. That is what pencils are for.</p>}
      <label className="block font-bold">In your own words<input className="field mt-1.5 font-hand !text-2xl" value={text} maxLength={140} onChange={(e) => setText(e.target.value)} placeholder="I think that" autoComplete="off" /></label>
      <fieldset>
        <legend className="mb-1.5 font-bold">So the telegram</legend>
        <div className="grid gap-1.5">
          {offered.map((m) => (
            <label key={m} className={`flex min-h-12 cursor-pointer items-center gap-3 border-[2.5px] border-ink px-3.5 py-1.5 leading-tight has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brick ${mechanism === m ? "bg-mustard" : "bg-paper hover:bg-straw"}`}>
              <input type="radio" name="mechanism" className="h-5 w-5 accent-[#203448]" checked={mechanism === m} onChange={() => setMechanism(m)} />{mechanismLabel[m]}
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="btn justify-self-start" disabled={!text.trim() || !mechanism || same}>{old ? "Revise the theory" : "Pin it up"}</button>
    </form>
  );
}

/* ---------- the question at the top of the board ---------- */

export function QuestionSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const framing = useProgress((s) => s.case001.framing);
  const reframe = useProgress((s) => s.reframe);
  const [reply, setReply] = useState<FramingId>();
  const choose = (id: FramingId) => {
    audio.effect("scribble");
    if (!framings[id].presumesTheft) audio.motif("unlock");
    reframe(id);
    setReply(id);
  };
  return (
    <Sheet open={open} onClose={() => { setReply(undefined); onClose(); }} title="Is that the right question?" width={760} closeLabel="Back to the board">
      <p className="font-title text-2xl">At the top of the board it says <span className="text-brick">{framings[framing].question}</span></p>
      <p className="mt-3 text-lg">You are allowed to cross it out.</p>
      <ul className="mt-5 grid gap-2.5">
        {["who-stole" as const, ...framingOrder].map((id) => (
          <li key={id}>
            <button type="button" aria-pressed={framing === id} onClick={() => choose(id)} className="w-full border-[2.5px] border-ink bg-paper px-4 py-2.5 text-left font-title text-xl leading-snug hover:bg-straw aria-pressed:bg-mustard">{framings[id].question}</button>
          </li>
        ))}
      </ul>
      <p className="mt-5 min-h-8 font-hand text-2xl" aria-live="polite">{reply ? framings[reply].reply : ""}</p>
    </Sheet>
  );
}

/* ---------- facts and guesses ---------- */

const kinds: { id: StatementKind; name: string; means: string }[] = [
  { id: "observation", name: "Observation", means: "somebody saw, heard or wrote it" },
  { id: "inference", name: "Inference", means: "reasoned from something seen" },
  { id: "assumption", name: "Assumption", means: "believed, never checked" },
  { id: "unknown", name: "Unknown", means: "nobody here can say" },
];

export function AuditSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const audited = useProgress((s) => s.case001.audited);
  const mark = useProgress((s) => s.auditStatement);
  return (
    <Sheet open={open} onClose={onClose} title="What do we actually know?" width={880} closeLabel="Back to the board">
      <dl className="mb-6 grid gap-x-6 gap-y-1 sm:grid-cols-2">{kinds.map((k) => <div key={k.id}><dt className="inline font-bold">{k.name}: </dt><dd className="inline">{k.means}.</dd></div>)}</dl>
      <ol className="grid gap-4">
        {audit.map((s) => {
          const answer = audited[s.id];
          const right = answer && auditCorrect(s, answer);
          return (
            <li key={s.id} className="border-[2.5px] border-ink bg-paper p-4">
              <p className="font-title text-xl leading-snug">{s.text}</p>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={s.text}>
                {kinds.map((k) => <button key={k.id} type="button" className="btn btn-plain btn-small" aria-pressed={answer === k.id} onClick={() => { audio.effect("stamp"); mark(s.id, k.id); }}>{k.name}</button>)}
              </div>
              <p className="mt-2.5 min-h-7 leading-snug" aria-live="polite">{answer ? (right ? <><b className="text-forest">Yes.</b> {s.note}</> : <><b className="text-brick">Hm.</b> Who told you that, and how did they know?</>) : ""}</p>
            </li>
          );
        })}
      </ol>
    </Sheet>
  );
}

/* ---------- send it to the editor ---------- */

export function FileSheet({ h, onClose, onAccepted }: { h?: Hypothesis; onClose: () => void; onAccepted: () => void }) {
  return (
    <Sheet open={Boolean(h)} onClose={onClose} title="File the story" width={760} closeLabel="Not yet">
      {h && <FileForm key={h.id} h={h} onAccepted={onAccepted} onClose={onClose} />}
    </Sheet>
  );
}

function FileForm({ h, onAccepted, onClose }: { h: Hypothesis; onAccepted: () => void; onClose: () => void }) {
  const { links, framing, found } = useProgress((s) => s.case001);
  const { file, closeCase } = useProgress.getState();
  const facts = links.filter((l) => l.hypothesis === h.id && l.stance === "supports").map((l) => l.evidence);
  const [verdict, setVerdict] = useState<FilingVerdict>();

  const send = () => {
    const v = fileStory({ hypothesis: h, evidence: facts, framing, found });
    audio.effect("type");
    file({ hypothesis: h.id, mechanism: h.mechanism, evidence: facts, accepted: v.accepted });
    setVerdict(v);
    if (v.accepted) setTimeout(() => audio.motif("case"), 500);
  };

  return (
    <div>
      <div className="border-[2.5px] border-ink bg-[#fffdf5] p-5">
        <p className="font-type text-base">To the news desk, The Bellhaven Courier</p>
        <p className="mt-2 font-title text-[1.7rem] leading-tight">{h.text}.</p>
        <p className="mt-1 text-lg">The telegram {mechanismLabel[h.mechanism]}.</p>
        <p className="mt-4 font-bold">{facts.length ? "Resting on" : "Resting on nothing at all. Tie some facts to it first, as support."}</p>
        <ul className="mt-1 list-disc pl-6 leading-snug">{facts.map((f) => <li key={f}>{evidence[f].title}{bearingOf(f, h.mechanism) !== "supports" && <span className="text-brick"> (a loose thread)</span>}</li>)}</ul>
      </div>
      {verdict ? (
        <div className="unfold mt-6" aria-live="polite">
          <Telegram from="the news desk" to="the reporter, train No. 9" lines={verdict.reply.split(/(?<=STOP) /)} />
          <div className="mt-5 flex flex-wrap gap-3">
            {verdict.accepted
              ? <button type="button" className="btn" onClick={() => { closeCase(); onClose(); onAccepted(); }}>Tell it from the beginning</button>
              : <button type="button" className="btn btn-plain" onClick={onClose}>Back to the board</button>}
          </div>
        </div>
      ) : <button type="button" className="btn mt-6" onClick={send} disabled={!facts.length}>Send it down the wire</button>}
    </div>
  );
}
