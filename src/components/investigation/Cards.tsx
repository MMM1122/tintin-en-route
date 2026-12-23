"use client";

import type { ReactNode } from "react";
import { C, Ink } from "@/components/illustrations/kit";
import { Portrait } from "@/components/illustrations/Portrait";
import { CloseUps } from "@/components/illustrations/TrainInteriors";
import { evidence, mechanismLabel } from "@/content/cases/missing-telegram";
import type { CharacterId, EvidenceId, EvidenceLink, Hypothesis, Stance } from "@/content/types";
import { judgeLink, weigh } from "@/lib/reasoning-engine";
import { tilt } from "./layout";

const speakers: Partial<Record<EvidenceId, CharacterId>> = { lisle: "lisle", sighting: "tack", slide: "tack", clicks: "varga", marlow: "marlow", clerk: "renn", repeat: "renn" };
const close: Partial<Record<EvidenceId, { art: () => ReactNode; view: string }>> = {
  briefcase: { art: CloseUps.briefcase, view: "110 60 540 324" },
  envelope: { art: CloseUps.envelope, view: "30 60 540 324" },
  door: { art: CloseUps.door, view: "120 90 600 360" },
  "music-case": { art: CloseUps["music-case"], view: "110 30 580 400" },
  manifest: { art: CloseUps.manifest, view: "50 180 700 200" },
  rule12: { art: CloseUps.rule12, view: "130 60 540 270" },
  register: { art: () => <CloseUps.register />, view: "30 20 740 442" },
  acrostic: { art: () => <CloseUps.register marked={[0, 1, 2, 3, 4, 5, 6, 7]} />, view: "396 84 240 160" },
  stamp: { art: () => <CloseUps.register />, view: "606 360 170 82" },
};

/** The photograph on a card. */
export function EvidencePicture({ id, className }: { id: EvidenceId; className?: string }) {
  const speaker = speakers[id];
  if (speaker) return <span className={`block overflow-hidden ${className}`}><Portrait id={speaker} decorative className="-mt-[27%] block w-full" /></span>;
  const c = close[id];
  if (c) return <svg viewBox={c.view} preserveAspectRatio="xMidYMid slice" className={`block ${className}`} aria-hidden="true"><c.art /></svg>;
  if (id === "blackout") {
    return (
      <svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice" className={`block ${className}`} aria-hidden="true">
        <rect width="200" height="110" fill={C.midnight} /><Ink w={3}><path d="M0 110V66C0 20 40 -6 100 -6S200 20 200 66V110H164V72C164 42 138 24 100 24S36 42 36 72V110Z" fill={C.slate} /></Ink>
        <g fill={C.ivory}>{[[78, 66], [94, 66], [120, 74], [136, 74]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="5" ry="6" />)}</g><g fill={C.midnight}>{[[79, 67], [95, 67], [119, 74], [135, 74]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.4" />)}</g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice" className={`block ${className}`} aria-hidden="true">
      <rect width="200" height="110" fill={C.straw} /><Ink w={3}><g transform="translate(46 -4) rotate(38 60 60)"><path d="M46 6 74 18 76 100 60 122 50 96 40 72Z" fill={C.oak} /><path d="M46 6 74 18 75 66 42 58Z" fill={C.forest} /></g></Ink>
    </svg>
  );
}

const kinds = { testimony: "Said", object: "Seen", document: "Written", event: "Happened" } as const;
const bands = { testimony: "bg-rose", object: "bg-straw", document: "bg-sky", event: "bg-sand" } as const;

export function EvidenceCardFace({ id, selected, threads = 0 }: { id: EvidenceId; selected?: boolean; threads?: number }) {
  const e = evidence[id];
  return (
    <span className={`block border-[2.5px] border-ink bg-ivory text-left ${selected ? "shadow-[0_0_0_4px_var(--color-mustard),6px_9px_0_4px_rgb(23_38_56/.4)]" : "shadow-[3px_4px_0_rgb(23_38_56/.36)]"}`}>
      <EvidencePicture id={id} className="h-[74px] w-full border-b-[2.5px] border-ink" />
      <span className={`flex justify-between gap-1 border-b-2 border-ink px-1.5 text-[.8rem] leading-5 font-bold ${bands[e.kind]}`}><span>{kinds[e.kind]}</span>{threads > 0 && <span>{threads} {threads === 1 ? "thread" : "threads"}</span>}</span>
      <span className="block px-2 pt-1.5 pb-2">
        <span className="block font-title text-[1.02rem] leading-[1.12]">{e.title}</span>
        <span className="mt-1 block font-hand text-[1.05rem] leading-[1.15]">{e.card}</span>
      </span>
    </span>
  );
}

const Tally = ({ n, stance }: { n: number; stance: Stance }) => (
  <span className={`flex items-center gap-1.5 ${n ? "" : "opacity-50"}`}>
    <svg viewBox="0 0 26 14" className="h-3.5 w-6" aria-hidden="true"><path d="M2 7H24" stroke={stance === "supports" ? C.brick : C.ink} strokeWidth="4" strokeDasharray={stance === "supports" ? undefined : "6 4"} /></svg>
    <b>{n}</b> {stance === "supports" ? "for" : "against"}
  </span>
);

export function TheoryCard({ h, links, target, onRevise, onRemove, onUnlink, onFile, solved }: {
  h: Hypothesis; links: EvidenceLink[]; target?: boolean; solved: boolean;
  onRevise: () => void; onRemove: () => void; onUnlink: (e: EvidenceId) => void; onFile: () => void;
}) {
  const mine = links.filter((l) => l.hypothesis === h.id);
  const w = weigh(h, links);
  return (
    <article className={`border-[2.5px] border-ink bg-[#fffdf5] p-3.5 ${target ? "shadow-[0_0_0_5px_var(--color-mustard)]" : "shadow-[4px_5px_0_rgb(23_38_56/.4)]"}`} style={{ rotate: `${tilt(h.id) * 0.5}deg` }}>
      <p className="flex items-baseline justify-between gap-2 text-sm font-bold text-brick"><span>{h.custom ? "Your theory" : "A theory"}</span>{h.history.length > 0 && <span className="text-ink">revised {h.history.length === 1 ? "once" : `${h.history.length} times`}</span>}</p>
      {h.history.slice(-1).map((old, i) => <p key={i} className="mt-1 font-hand text-lg leading-tight line-through decoration-brick decoration-2 opacity-70">{old.text}</p>)}
      <h3 className="mt-1 text-[1.22rem] leading-[1.14]">{h.text}</h3>
      <p className="mt-1.5 text-[.98rem] leading-tight">It says the telegram {mechanismLabel[h.mechanism]}.</p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5 border-t-2 border-ink/25 pt-2 text-base leading-tight"><Tally n={w.supports} stance="supports" /><Tally n={w.contradicts} stance="contradicts" />{w.loose > 0 && <span className="text-brick"><b>{w.loose}</b> loose</span>}</p>
      {mine.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {mine.map((l) => {
            const holds = judgeLink(l.evidence, h.mechanism, l.stance).holds;
            return (
              <li key={l.evidence}>
                <button type="button" onClick={() => onUnlink(l.evidence)} aria-label={`Untie “${evidence[l.evidence].title}”, which ${l.stance} this theory${holds ? "" : ", loosely"}`} title="Untie"
                  className={`flex min-h-7 items-center gap-1 border-2 px-1.5 text-left text-sm leading-tight font-bold hover:bg-mustard ${l.stance === "supports" ? "border-brick" : "border-dashed border-ink"} ${holds ? "" : "line-through decoration-2 opacity-70"}`}>
                  {evidence[l.evidence].title}<span aria-hidden="true">×</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {!solved && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-base">
          <button type="button" className="link min-h-8" onClick={onFile}>File this story</button>
          <button type="button" className="link min-h-8" onClick={onRevise}>Revise</button>
          <button type="button" className="link min-h-8" onClick={onRemove}>Bin it</button>
        </div>
      )}
    </article>
  );
}
