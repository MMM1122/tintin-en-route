"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { C } from "@/components/illustrations/kit";
import { evidence, framings, insights, looseEnds, REFRAME_AFTER } from "@/content/cases/missing-telegram";
import type { EvidenceId, Hypothesis, Insight, InsightId, Stance } from "@/content/types";
import { audio } from "@/lib/audio-engine";
import { judgeLink } from "@/lib/reasoning-engine";
import { useProgress } from "@/store/progress";
import { AuditSheet, FileSheet, QuestionSheet, TheorySheet, type Draft } from "./BoardSheets";
import { EvidenceCardFace, EvidencePicture, TheoryCard } from "./Cards";
import { boardHeight, evidenceSpot, tilt, type Spot } from "./layout";

const at = ({ x, y }: Spot) => ({ "--x": `${x / 10}%`, "--y": `${y}px` }) as CSSProperties;
const wide = () => window.matchMedia("(min-width: 1024px)").matches;

export function Board({ onSolved }: { onSolved: () => void }) {
  const c = useProgress((s) => s.case001);
  const { move, compare, link, unlink, removeHypothesis } = useProgress.getState();
  const [picked, setPicked] = useState<EvidenceId[]>([]);
  const [target, setTarget] = useState<string>();
  const [result, setResult] = useState<Insight | null>();
  const [tied, setTied] = useState<string>();
  const [draft, setDraft] = useState<Draft>();
  const [filing, setFiling] = useState<Hypothesis>();
  const [sheet, setSheet] = useState<"question" | "audit">();
  const board = useRef<HTMLDivElement>(null);
  const strings = useRef<SVGSVGElement>(null);
  const drag = useRef<{ id: EvidenceId; el: HTMLElement; px: number; py: number; left: number; top: number; moved: boolean } | null>(null);

  /** Strings follow the cards. Drawn by hand, so dragging never waits for React. */
  const draw = useCallback(() => {
    const b = board.current;
    const svg = strings.current;
    if (!b || !svg || !wide()) return;
    const home = b.getBoundingClientRect();
    const pin = (id: string) => {
      const r = b.querySelector(`[data-card="${id}"]`)?.getBoundingClientRect();
      return r && { x: r.left - home.left - b.clientLeft + r.width / 2, y: r.top - home.top - b.clientTop + 6 };
    };
    svg.querySelectorAll<SVGPathElement>("path[data-a]").forEach((p) => {
      const a = pin(p.dataset.a!);
      const z = pin(p.dataset.b!);
      if (a && z) p.setAttribute("d", `M${a.x} ${a.y}Q${(a.x + z.x) / 2} ${(a.y + z.y) / 2 + 26} ${z.x} ${z.y}`);
    });
  }, []);
  useLayoutEffect(draw);
  useEffect(() => {
    const w = new ResizeObserver(draw);
    if (board.current) w.observe(board.current);
    return () => w.disconnect();
  }, [draw]);

  const pick = (id: EvidenceId) => {
    setTied(undefined);
    setTarget(undefined);
    if (picked.includes(id)) {
      setPicked(picked.filter((p) => p !== id));
      return setResult(undefined);
    }
    audio.effect("pin");
    if (picked.length !== 1) {
      setPicked([id]);
      return setResult(undefined);
    }
    const isNew = compare(picked[0], id);
    const fresh = isNew && !c.insights.includes(isNew.id);
    if (fresh) audio.motif("clue");
    setPicked([picked[0], id]);
    setResult(isNew ?? null);
  };
  const putDown = () => { setPicked([]); setResult(undefined); setTarget(undefined); setTied(undefined); };

  const tie = (e: EvidenceId, h: Hypothesis, stance: Stance) => {
    audio.effect("thud");
    link(e, h.id, stance);
    setTied(judgeLink(e, h.mechanism, stance).note);
  };

  /* ---------- moving cards ---------- */
  const down = (e: PointerEvent<HTMLElement>, id: EvidenceId) => {
    if (!wide() || e.button !== 0) return;
    const el = e.currentTarget;
    drag.current = { id, el, px: e.clientX, py: e.clientY, left: el.offsetLeft, top: el.offsetTop, moved: false };
    el.setPointerCapture(e.pointerId);
  };
  const during = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    const b = board.current;
    if (!d || !b) return;
    const dx = e.clientX - d.px;
    const dy = e.clientY - d.py;
    if (!d.moved && Math.hypot(dx, dy) < 5) return;
    d.moved = true;
    d.el.style.zIndex = "30";
    d.el.style.left = `${Math.max(0, Math.min(b.clientWidth - d.el.offsetWidth, d.left + dx))}px`;
    d.el.style.top = `${Math.max(0, Math.min(b.clientHeight - d.el.offsetHeight, d.top + dy))}px`;
    draw();
  };
  const theoryUnder = (x: number, y: number) =>
    c.hypotheses.find((h) => {
      const r = board.current?.querySelector(`[data-card="${h.id}"]`)?.getBoundingClientRect();
      return r && x > r.left && x < r.right && y > r.top && y < r.bottom;
    });
  const up = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    const b = board.current;
    drag.current = null;
    if (!d || !b || !d.moved) return;
    // The click that follows a drag is not a choice.
    d.el.dataset.dragged = "1";
    const x = (d.el.offsetLeft / b.clientWidth) * 1000;
    const y = d.el.offsetTop;
    d.el.style.removeProperty("z-index");
    d.el.style.removeProperty("left");
    d.el.style.removeProperty("top");
    const h = theoryUnder(e.clientX, e.clientY);
    if (h) {
      setPicked([d.id]);
      setResult(undefined);
      setTied(undefined);
      setTarget(h.id);
      audio.effect("pin");
    } else {
      audio.effect("paper");
      move(d.id, x, y);
    }
  };
  const nudge = (e: KeyboardEvent<HTMLElement>, id: EvidenceId) => {
    const step = { ArrowUp: [0, -24], ArrowDown: [0, 24], ArrowLeft: [-16, 0], ArrowRight: [16, 0] }[e.key];
    if (!step || !wide()) return;
    e.preventDefault();
    const p = c.positions[id] ?? evidenceSpot(id, c.found);
    move(id, Math.max(0, Math.min(872, p.x + step[0])), Math.max(0, Math.min(boardHeight(c.found.length) - 190, p.y + step[1])));
  };

  const known = insights.filter((i, n) => c.insights.includes(i.id) && insights.findIndex((j) => j.id === i.id) === n);
  const have = new Set<EvidenceId | InsightId>([...c.found, ...c.insights]);
  const questions = looseEnds.filter((q) => have.has(q.when) && !q.until.some((u) => have.has(u)));

  return (
    <div className="min-h-dvh bg-[#34523f] px-3 pt-19 pb-32 lg:px-6">
      <h2 className="sr-only">The evidence board</h2>
      <div ref={board} className="board relative mx-auto max-w-[1560px] border-[2.5px] border-ink bg-sand p-4 shadow-[inset_0_0_0_9px_#74492F,inset_0_0_0_12px_var(--color-ink),8px_10px_0_rgb(23_38_56/.4)] max-lg:p-6 lg:min-h-(--h)" style={{ "--h": `${boardHeight(c.found.length)}px` } as CSSProperties}>
        <svg viewBox="0 0 1500 1100" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-3 hidden h-[calc(100%-24px)] w-[calc(100%-24px)] lg:block" aria-hidden="true">
          <g fill="none" stroke={C.ochre} strokeWidth="3" opacity=".5"><path d="M-20 860C240 800 300 940 520 880S860 700 1040 760 1300 660 1520 700" strokeDasharray="18 7" /><path d="M160 1100C200 980 90 900 150 780S330 640 300 520 420 260 380 -10M1240 1100C1200 960 1300 880 1270 760S1090 500 1150 340 1060 120 1110 -10" strokeWidth="2" /><path d="M640 640l60-110 34 54 40-84 80 140M700 530l14 40 20-14M774 500l16 50 22-16" strokeWidth="2.400" /></g>
          <g fill={C.ochre} opacity=".7" fontFamily="var(--font-title)" fontSize="22"><text x="470" y="920">Orlen Halt</text><text x="1300" y="690">Karst</text><text x="30" y="900">Bellhaven</text></g>
        </svg>
        <svg ref={strings} className="pointer-events-none absolute inset-0 z-[1] hidden h-full w-full lg:block" aria-hidden="true">
          {insights.filter((i) => c.insights.includes(i.id) && i.pair.every((p) => c.found.includes(p))).map((i) => <path key={i.pair.join()} data-a={i.pair[0]} data-b={i.pair[1]} fill="none" stroke={i.kind === "conflict" ? C.violet : C.forest} strokeWidth="2.500" strokeDasharray={i.kind === "conflict" ? "3 7" : undefined} strokeLinecap="round" opacity=".75" />)}
          {c.links.map((l) => <path key={`${l.evidence}${l.hypothesis}`} data-a={l.evidence} data-b={l.hypothesis} fill="none" stroke={l.stance === "supports" ? C.brick : C.ink} strokeWidth="3.500" strokeDasharray={l.stance === "supports" ? undefined : "11 8"} strokeLinecap="round" />)}
        </svg>

        <div className="relative z-[2] lg:ml-[28.4%] lg:w-[42.6%] lg:pt-3 lg:pb-8">
          <section aria-label="The question" className="border-[2.5px] border-ink bg-ivory px-5 py-4 text-center shadow-[4px_5px_0_rgb(23_38_56/.4)]">
            {c.framingHistory.length > 1 && <p className="font-hand text-xl leading-tight line-through decoration-brick decoration-[3px] opacity-75">{framings[c.framingHistory[c.framingHistory.length - 2]].question}</p>}
            <p className="font-title text-[1.9rem] leading-[1.08] xl:text-[2.3rem]">{framings[c.framing].question}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2.5">
              {c.found.length >= REFRAME_AFTER && !c.solved && <button type="button" className="btn btn-plain btn-small" onClick={() => setSheet("question")}>Is that the right question?</button>}
              <button type="button" className="btn btn-plain btn-small" onClick={() => setSheet("audit")}>What do we actually know?</button>
            </div>
          </section>

          <h3 className="mt-8 text-2xl lg:sr-only">Theories</h3>
          <div className="mt-3 grid items-start gap-4 sm:grid-cols-2 lg:mt-16">
            {[0, 1].map((side) => (
              <div key={side} className={`grid gap-4 lg:gap-7 ${side ? "lg:mt-12" : ""}`}>
                {c.hypotheses.filter((_, i) => i % 2 === side).map((h) => (
                  <div key={h.id} data-card={h.id}>
                    <TheoryCard h={h} links={c.links} target={target === h.id} solved={c.solved}
                      onRevise={() => setDraft({ mode: "revise", h })} onFile={() => setFiling(h)}
                      onRemove={() => { audio.effect("paper"); removeHypothesis(h.id); }} onUnlink={(e) => { audio.effect("click"); unlink(e, h.id); }} />
                  </div>
                ))}
                {!c.solved && c.hypotheses.length % 2 === side && (
                  <button type="button" className="flex min-h-24 w-full items-center justify-center border-[2.5px] border-dashed border-ink bg-ivory/60 px-4 py-3 text-center font-title text-xl leading-tight hover:bg-mustard" onClick={() => setDraft({ mode: "new" })}>Pin up a theory of your own</button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* facts */}
        <h3 className="mt-8 text-2xl lg:sr-only">Facts so far</h3>
        {c.found.length === 0 && <p className="mt-2 font-hand text-2xl lg:absolute lg:top-24 lg:left-[3%] lg:w-[22%]">Nothing pinned here yet. The train is full of people who would love to tell you things.</p>}
        <ul className="mt-3 grid grid-cols-2 items-start gap-3 sm:grid-cols-3 lg:contents">
          {c.found.map((id) => {
            const threads = c.links.filter((l) => l.evidence === id).length;
            return (
              <li key={id} className="lg:contents">
                <button type="button" data-card={id} aria-pressed={picked.includes(id)} aria-label={`${evidence[id].title}. ${evidence[id].card}`}
                  onPointerDown={(e) => down(e, id)} onPointerMove={during} onPointerUp={up} onPointerCancel={up} onKeyDown={(e) => nudge(e, id)}
                  onClick={(e) => { if (e.currentTarget.dataset.dragged) { delete e.currentTarget.dataset.dragged; return; } pick(id); }}
                  className="relative lg:absolute lg:top-(--y) lg:left-(--x) z-[3] block w-full touch-manipulation hover:z-10 focus-visible:z-10 lg:w-[12.4%] lg:min-w-[132px] lg:cursor-grab lg:active:cursor-grabbing"
                  style={{ ...at(c.positions[id] ?? evidenceSpot(id, c.found)), rotate: `${tilt(id)}deg` }}>
                  <EvidenceCardFace id={id} selected={picked.includes(id)} threads={threads} />
                  <i aria-hidden="true" className={`absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-ink ${threads ? "bg-brick" : "bg-mustard"}`} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* the notebook under the board */}
      <div className="mx-auto mt-8 grid max-w-[1560px] gap-8 text-ivory lg:grid-cols-2">
        <section>
          <h3 className="text-3xl">Loose ends</h3>
          {questions.length ? <ul className="mt-3 grid gap-1 font-hand text-2xl leading-snug">{questions.map((q) => <li key={q.text}>{q.text}</li>)}</ul> : <p className="mt-3 font-hand text-2xl">{c.found.length < 4 ? "Too early for loose ends. There is hardly any thread." : "None showing. That is when to check behind the curtain."}</p>}
        </section>
        <section>
          <h3 className="text-3xl">Laid side by side</h3>
          {known.length ? (
            <ul className="mt-3 grid gap-3">{known.map((i) => (
              <li key={i.id} className="flex gap-3 text-lg leading-snug"><span className={`mt-1 h-fit shrink-0 border-2 border-ivory px-1.5 text-sm leading-5 font-bold ${i.kind === "conflict" ? "bg-violet" : "bg-forest"}`}>{i.kind === "conflict" ? "At odds" : "A match"}</span><span>{i.text}</span></li>
            ))}</ul>
          ) : <p className="mt-3 font-hand text-2xl">Choose two cards and see whether they get along.</p>}
        </section>
      </div>

      {/* the tray: whatever is in your hands */}
      {picked.length > 0 && (
        <aside aria-label="In your hands" className="notice fixed inset-x-2 bottom-[74px] z-30 mx-auto max-h-[52dvh] max-w-3xl overflow-auto lg:max-h-[62dvh] lg:w-[41%] border-[2.5px] border-ink bg-ivory p-4 shadow-[0_0_0_4px_var(--color-mustard),0_8px_0_4px_rgb(23_38_56/.45)]">
          {picked.length === 1 ? (
            <InHand id={picked[0]} theories={c.hypotheses} target={target} tied={tied} links={c.links} solved={c.solved} onTie={(h, s) => tie(picked[0], h, s)} onClose={putDown} />
          ) : (
            <div aria-live="polite">
              <div className="grid grid-cols-2 gap-4">
                {picked.map((id) => <div key={id}><EvidencePicture id={id} className="hidden h-16 w-full border-2 border-ink sm:block" /><p className="mt-1 font-title text-lg leading-tight">{evidence[id].title}</p><p className="font-hand text-lg leading-tight">{evidence[id].card}</p></div>)}
              </div>
              <p className="mt-3 border-t-2 border-ink pt-3 text-xl leading-snug">{result ? <><b className={result.kind === "conflict" ? "text-violet" : "text-forest"}>{result.kind === "conflict" ? "At odds. " : "A match. "}</b>{result.text}</> : "They sit side by side and have nothing to say to each other."}</p>
              <button type="button" className="btn btn-plain btn-small mt-3" onClick={putDown}>Put them back</button>
            </div>
          )}
        </aside>
      )}

      <TheorySheet draft={draft} onClose={() => setDraft(undefined)} />
      <QuestionSheet open={sheet === "question"} onClose={() => setSheet(undefined)} />
      <AuditSheet open={sheet === "audit"} onClose={() => setSheet(undefined)} />
      <FileSheet h={filing} onClose={() => setFiling(undefined)} onAccepted={onSolved} />
    </div>
  );
}

function InHand({ id, theories, target, tied, links, solved, onTie, onClose }: {
  id: EvidenceId; theories: Hypothesis[]; target?: string; tied?: string; solved: boolean;
  links: { evidence: EvidenceId; hypothesis: string; stance: Stance }[]; onTie: (h: Hypothesis, s: Stance) => void; onClose: () => void;
}) {
  const e = evidence[id];
  const shown = target ? theories.filter((h) => h.id === target) : theories;
  return (
    <div>
      <div className="flex items-start justify-between gap-4"><h3 className="text-2xl">{e.title}</h3><button type="button" className="btn btn-plain btn-small shrink-0" onClick={onClose}>Put it back</button></div>
      <p className="mt-0.5 text-base font-bold text-brick">{e.source}</p>
      <p className="mt-1.5 text-lg leading-snug">{e.text}</p>
      {!solved && (
        <>
          <p className="mt-3 font-bold">Choose a second card to compare, or tie this one to a theory.</p>
          <ul className="mt-1.5 grid gap-1.5">
            {shown.map((h) => {
              const l = links.find((x) => x.evidence === id && x.hypothesis === h.id);
              return (
                <li key={h.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t-2 border-ink/20 pt-1.5">
                  <span className="min-w-0 flex-1 basis-56 leading-tight">{h.text}</span>
                  <span className="flex gap-2" role="group" aria-label={h.text}>
                    <button type="button" className="btn btn-plain btn-small" aria-pressed={l?.stance === "supports"} onClick={() => onTie(h, "supports")}>Supports</button>
                    <button type="button" className="btn btn-plain btn-small" aria-pressed={l?.stance === "contradicts"} onClick={() => onTie(h, "contradicts")}>Contradicts</button>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 min-h-7 font-hand text-xl leading-tight" aria-live="polite">{tied}</p>
        </>
      )}
    </div>
  );
}
