"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import { C } from "@/components/illustrations/kit";
import { Portrait } from "@/components/illustrations/Portrait";
import { PostcardPicture } from "@/components/illustrations/Postcard";
import { Stamp } from "@/components/illustrations/Stamp";
import { Glyph } from "@/components/interactions/SymbolMark";
import { Sheet } from "@/components/ui/Sheet";
import { evidence, framings, frontPage } from "@/content/cases/missing-telegram";
import { destinations, locationNames } from "@/content/destinations";
import { easterEggs } from "@/content/easter-eggs";
import type { CipherId, EggId, ExperimentId, LocationId } from "@/content/types";
import { audio } from "@/lib/audio-engine";
import { cipherNames, expeditionSummary, experimentNames, plural, summaryAsText } from "@/lib/journal";
import { allSymbols, useProgress } from "@/store/progress";
import { PressedFlower, Snapshot, TicketStub } from "./Keepsakes";

const tabs = ["Passport", "Places", "Cases", "Messages", "Curiosities", "Notes"];

export function Journal() {
  const [at, setAt] = useState(0);
  const [back, setBack] = useState(false);
  const turn = (to: number) => {
    if (to < 0 || to >= tabs.length || to === at) return;
    audio.effect("page");
    setBack(to < at);
    setAt(to);
  };
  const onTabKey = (e: KeyboardEvent) => {
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined || to < 0 || to >= tabs.length) return;
    e.preventDefault();
    turn(to);
    document.getElementById(`tab-${to}`)?.focus();
  };
  const Spread = [PassportPages, PlacesPages, CasesPages, MessagesPages, CuriosityPages, NotesPages][at];

  return (
    <>
      <div className="no-print grain relative min-h-dvh bg-[#74492F] px-3 pt-19 pb-24 sm:px-6">
        <div className="relative z-[2] mx-auto max-w-[1240px]">
          <div role="tablist" aria-label="Pages of the journal" className="flex flex-wrap gap-1.5 pl-3 sm:pl-10" onKeyDown={onTabKey}>
            {tabs.map((t, i) => (
              <button key={t} id={`tab-${i}`} type="button" role="tab" aria-selected={at === i} aria-controls="spread" tabIndex={at === i ? 0 : -1} onClick={() => turn(i)}
                className={`min-h-11 border-[2.5px] border-b-0 border-ink px-3 pt-1 font-title text-lg sm:px-4 ${at === i ? "bg-ivory" : ["bg-rose", "bg-sky", "bg-straw", "bg-[#8BA58C]", "bg-sand", "bg-paper"][i]} ${at === i ? "" : "hover:bg-mustard"}`}>{t}</button>
            ))}
          </div>
          <div className="border-[2.5px] border-ink bg-[#8E3830] p-2.5 shadow-[10px_12px_0_rgb(23_38_56/.4)] sm:p-4">
            <div key={at} id="spread" role="tabpanel" aria-labelledby={`tab-${at}`} className={`spread grid border-[2.5px] border-ink bg-ivory lg:min-h-[600px] lg:grid-cols-2 ${back ? "spread-back" : ""}`}>
              <Spread />
            </div>
          </div>
          <div className="mt-6 flex justify-between"><button type="button" className="btn btn-plain" disabled={at === 0} onClick={() => turn(at - 1)}>Back a page</button><button type="button" className="btn btn-plain" disabled={at === tabs.length - 1} onClick={() => turn(at + 1)}>Turn the page</button></div>
        </div>
      </div>
      <PrintedSummary />
    </>
  );
}

const Page = ({ children, right = false }: { children: ReactNode; right?: boolean }) => (
  <section className={`relative p-5 sm:p-8 ${right ? "border-ink/30 max-lg:border-t-2 lg:border-l-2 lg:shadow-[inset_22px_0_22px_-18px_rgb(23_38_56/.32)]" : "lg:shadow-[inset_-22px_0_22px_-18px_rgb(23_38_56/.32)]"}`}>{children}</section>
);
const Empty = ({ children }: { children: ReactNode }) => <p className="mt-4 font-hand text-2xl leading-snug opacity-85">{children}</p>;

/* ---------- 1. passport ---------- */

function PassportPages() {
  const name = useProgress((s) => s.reporterName);
  const setName = useProgress((s) => s.setName);
  const stamps = useProgress((s) => s.stamps);
  const visited = useProgress((s) => s.visited);
  const trips = destinations.filter((d) => stamps.includes(d.id));
  return (
    <>
      <Page>
        <h1 className="text-4xl sm:text-5xl">Expedition journal</h1>
        <div className="mt-6 grid items-start gap-6 sm:grid-cols-[180px_1fr]">
          <Snapshot caption="A fair likeness" className="max-sm:mx-auto max-sm:w-52"><Portrait id="reporter" className="w-full" /></Snapshot>
          <div className="grid content-start gap-4">
            <label className="font-bold">Name of bearer<input className="field mt-1 block font-hand !text-2xl" value={name} maxLength={40} placeholder="Anonymous is fine" autoComplete="off" onChange={(e) => setName(e.target.value)} /></label>
            <p><b>Occupation</b><br />Reporter, The Bellhaven Courier</p>
            <p><b>Distinguishing marks</b><br />Usually accompanied by a dog</p>
            <p className="font-hand text-xl leading-snug">If found, please return to the newsroom. If the bearer is found, please ask them what they think happened.</p>
          </div>
        </div>
      </Page>
      <Page right>
        <h2 className="text-3xl">Visas</h2>
        {trips.length ? <ul className="mt-3 flex flex-wrap items-center gap-2">{trips.map((d, i) => <li key={d.id}><Stamp destination={d} rotate={[-8, 7, -3, 11][i % 4]} className="w-36 sm:w-44" /></li>)}</ul> : <Empty>No stamps yet. Borders are generally found on the <Link className="link" href="/atlas">atlas</Link>.</Empty>}
        <div className="mt-6 flex flex-wrap items-end gap-5">
          {(visited.includes("railway") || stamps.includes("railway")) && <TicketStub from="Bellhaven" to="Karst" no="No. 9" className="w-56 -rotate-2" />}
          {stamps.includes("observatory") && <TicketStub from="Harbour field" to="Mount Aldric" no="Air 3" className="w-56 rotate-3" />}
        </div>
      </Page>
    </>
  );
}

/* ---------- 2. places ---------- */

const remarks: Partial<Record<LocationId, string>> = {
  bellhaven: "Smells of paint. Do not sit down.", railway: "Stopped by snow at Orlen Halt. Nobody minded except everybody.", observatory: "More stars than seems necessary.", unmapped: "It was here the whole time.",
};
const flowers: Partial<Record<LocationId, string>> = { bellhaven: C.rose, observatory: C.sky, railway: C.ivory };

function PlacesPages() {
  const visited = useProgress((s) => s.visited);
  const cards = visited.filter((v) => remarks[v]);
  const rooms = visited.filter((v) => !remarks[v]);
  const card = (v: LocationId, i: number) => (
    <li key={v} className="relative"><Snapshot tilt={[-1.6, 1.2, -0.7][i % 3]} caption={remarks[v]!}><PostcardPicture id={v} className="block aspect-[5/3] w-full border-2 border-ink" /></Snapshot><p className="mt-2 font-title text-xl">{locationNames[v]}</p></li>
  );
  return (
    <>
      <Page>
        <h2 className="text-3xl">Places visited</h2>
        {cards.length ? <ul className="mt-6 grid gap-8">{cards.slice(0, 2).map(card)}</ul> : <Empty>Nowhere with a postcard. The harbour is just outside the door.</Empty>}
      </Page>
      <Page right>
        <ul className="grid gap-8 lg:mt-13">{cards.slice(2).map((v, i) => card(v, i + 2))}</ul>
        <div className="mt-6 flex items-end justify-between gap-6">
          {rooms.length > 0 && <div><p className="font-bold">And, closer to home</p><ul className="mt-1 font-hand text-xl">{rooms.map((r) => <li key={r}>{locationNames[r]}</li>)}</ul></div>}
          {cards.length > 0 && <PressedFlower hue={flowers[cards[cards.length - 1]] ?? C.mustard} className="w-20 shrink-0 rotate-6" />}
        </div>
      </Page>
    </>
  );
}

/* ---------- 3. cases ---------- */

function CasesPages() {
  const c = useProgress((s) => s.case001);
  const obs = useProgress((s) => s.observatory);
  const revised = c.hypotheses.filter((h) => h.history.length > 0);
  return (
    <>
      <Page>
        <h2 className="text-3xl">Case 001: The Missing Telegram</h2>
        {!c.opened ? <Empty>Unopened. It is in <Link className="link" href="/cases">the filing cabinet</Link>, top left.</Empty> : (
          <>
            {c.solved && (
              <div className="torn mt-4 -rotate-1 bg-[#efe3c4] px-5 pt-3 pb-6"><p className="text-sm">From The Bellhaven Courier</p><p className="mt-1 font-title text-2xl leading-tight">{frontPage.headline}</p><p className="mt-1 leading-snug">{frontPage.standfirst}</p></div>
            )}
            <p className="mt-4 font-bold">The question</p>
            <ul className="font-title text-xl leading-snug">{c.framingHistory.map((f, i) => <li key={i} className={i < c.framingHistory.length - 1 ? "line-through decoration-brick decoration-2 opacity-70" : ""}>{framings[f].question}</li>)}</ul>
            <p className="mt-4 font-bold">Evidence, {plural(c.found.length, "fact")}</p>
            <ul className="columns-2 gap-6 font-hand text-lg leading-snug">{c.found.map((e) => <li key={e} className="break-inside-avoid">{evidence[e].title}</li>)}</ul>
            {!c.solved && <Link className="btn mt-5" href="/cases/missing-telegram">Back to the train</Link>}
          </>
        )}
      </Page>
      <Page right>
        <h3 className="text-2xl">Changes of mind</h3>
        {revised.length ? <ul className="mt-3 grid gap-3">{revised.map((h) => <li key={h.id} className="border-l-[5px] border-brick pl-3 font-hand text-xl leading-snug">{h.history.map((o, i) => <span key={i} className="block line-through decoration-brick opacity-70">{o.text}</span>)}{h.text}</li>)}</ul> : <Empty>{c.opened ? "None so far. There is still time." : "One needs a mind made up first."}</Empty>}
        {c.solved && <Link className="btn btn-plain mt-4" href="/how-did-you-think">How did you think?</Link>}
        <h2 className="mt-9 text-3xl">Case 002: The Whispering Signal</h2>
        {!obs.period ? <Empty>Something on Mount Aldric whispers at nine. That is all anybody has written down.</Empty> : (
          <ul className="mt-3 font-hand text-xl leading-snug">
            <li>It repeats every 6.4 seconds.</li>{obs.figures > 0 && <li>{plural(obs.figures, "nightly figure")} matched on the round glass.</li>}
            {obs.predictions.map((p, i) => <li key={i}>Predicted {p.replace(":", " to ")}.{i === obs.predictions.length - 1 && obs.predicted ? " It came." : " It did not come."}</li>)}
            {obs.message && <li>It said STAY CURIOUS.</li>}{obs.solved && <li>Not a star. A box on the roof, wound by the wind.</li>}
          </ul>
        )}
      </Page>
    </>
  );
}

/* ---------- 4. messages and experiments ---------- */

function MessagesPages() {
  const ciphers = useProgress((s) => s.ciphers);
  const experiments = useProgress((s) => s.experiments);
  const list = <T extends string>(ids: readonly T[], names: Record<T, { title: string; line: string }>) => <ul className="mt-4 grid gap-5">{ids.map((id) => <li key={id}><p className="font-title text-xl">{names[id].title}</p><p className="font-hand text-xl leading-snug">{names[id].line}</p></li>)}</ul>;
  return (
    <>
      <Page><h2 className="text-3xl">Messages read</h2>{ciphers.length ? list<CipherId>(ciphers, cipherNames) : <Empty>None. Something in the <Link className="link" href="/cipher-room">cipher room</Link> has been tapping for hours.</Empty>}</Page>
      <Page right><h2 className="text-3xl">Things poked in the laboratory</h2>{experiments.length ? list<ExperimentId>(experiments, experimentNames) : <Empty>None. The Professor is <Link className="link" href="/laboratory">expecting you</Link>, or someone.</Empty>}</Page>
    </>
  );
}

/* ---------- 5. curiosities ---------- */

function CuriosityPages() {
  const eggs = useProgress((s) => s.eggs);
  const symbols = useProgress((s) => s.symbols);
  const all = Object.keys(easterEggs) as EggId[];
  return (
    <>
      <Page>
        <h2 className="text-3xl">Curiosities</h2>
        {eggs.length ? <ul className="mt-4 grid gap-4">{eggs.map((e) => <li key={e}><p className="font-title text-xl leading-tight">{easterEggs[e].title}</p><p className="font-hand text-lg leading-snug">{easterEggs[e].found}</p></li>)}</ul> : <Empty>Nothing curious yet. That is suspicious in itself.</Empty>}
      </Page>
      <Page right>
        <p className="font-title text-2xl leading-snug">{eggs.length < all.length ? `${plural(all.length - eggs.length, "empty space")} on this page.` : "No empty spaces left. Look anyway."}</p>
        <ul className="mt-4 flex flex-wrap gap-2.5" aria-hidden="true">{all.map((e) => <li key={e} className={`h-12 w-12 border-[2.5px] ${eggs.includes(e) ? "border-ink bg-mustard" : "border-dashed border-ink/50"}`} />)}</ul>
        <h3 className="mt-9 text-2xl">Marks, copied from where nobody looks</h3>
        <ul className="mt-4 grid max-w-sm grid-cols-3 gap-3">{allSymbols.map((s) => <li key={s} className={`flex aspect-square items-center justify-center border-[2.5px] ${symbols.includes(s) ? "border-ink bg-paper" : "border-dashed border-ink/40"}`} aria-label={symbols.includes(s) ? `The ${s}` : "Not found yet"}>{symbols.includes(s) && <Glyph id={s} size={62} color={C.brick} />}</li>)}</ul>
        <p className="mt-4 font-hand text-xl leading-snug">{symbols.length === 6 ? "Six. The atlas has been rustling ever since." : symbols.length ? "Each was scratched in a different place." : "Somebody has ruled six boxes here, and it was not you."}</p>
      </Page>
    </>
  );
}

/* ---------- 6. notes, export, reset ---------- */

function NotesPages() {
  const notes = useProgress((s) => s.notes);
  const setNotes = useProgress((s) => s.setNotes);
  const reset = useProgress((s) => s.reset);
  const router = useRouter();
  const [asking, setAsking] = useState(false);
  const save = () => {
    const url = URL.createObjectURL(new Blob([summaryAsText(useProgress.getState(), new Date())], { type: "text/plain;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "expedition-journal.txt" });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    audio.effect("stamp");
  };
  const question = useProgress((s) => s.nextQuestion);
  return (
    <>
      <Page>
        {question && <p className="mb-5 border-l-[5px] border-brick pl-3"><span className="block font-bold">The next question</span><span className="font-hand text-2xl leading-tight">{question}</span></p>}
        <h2><label htmlFor="notes" className="text-3xl">Notes to self</label></h2>
        <textarea id="notes" className="ruled mt-4 block h-[420px] w-full resize-y border-0 bg-transparent font-hand text-[1.45rem] focus-visible:outline-offset-4" value={notes} maxLength={8000} onChange={(e) => setNotes(e.target.value)} placeholder="Things I am sure of. Things I only think I am sure of." />
      </Page>
      <Page right>
        <h2 className="text-3xl">Take it with you</h2>
        <p className="mt-3 text-lg leading-snug">Everything in this journal is kept in this browser and nowhere else. Paper is a good second place.</p>
        <div className="mt-4 flex flex-wrap gap-3"><button type="button" className="btn" onClick={() => window.print()}>Print the summary</button><button type="button" className="btn btn-plain" onClick={save}>Save it as a text file</button></div>
        <div className="mt-10 border-t-2 border-ink/30 pt-6">
          <h3 className="text-2xl">Begin again</h3>
          <p className="mt-2 text-lg leading-snug">Clears every page, stamp and theory, and puts the telegram back.</p>
          <button type="button" className="btn btn-plain mt-4" onClick={() => setAsking(true)}>Tear out the pages</button>
        </div>
        <PressedFlower className="mt-6 w-20 -rotate-6 lg:absolute lg:right-8 lg:bottom-6" hue={C.mustard} />
        <Sheet open={asking} onClose={() => setAsking(false)} title="Tear out every page?" width={560} closeLabel="Keep them">
          <p className="text-lg leading-snug">This removes your progress, notes, theories and stamps from this browser. It cannot be undone, and Pip will look at you.</p>
          <div className="mt-5 flex flex-wrap gap-3"><button type="button" className="btn" onClick={() => { audio.effect("paper"); reset(); setAsking(false); router.push("/"); }}>Yes, tear them out</button><button type="button" className="btn btn-plain" onClick={() => setAsking(false)}>No, keep the journal</button></div>
        </Sheet>
      </Page>
    </>
  );
}

function PrintedSummary() {
  const state = useProgress();
  return (
    <article className="print-only">
      <h1>Expedition journal</h1><p>{state.reporterName || "An anonymous reporter"}, The Bellhaven Courier</p>
      {expeditionSummary(state).map((x) => <section key={x.title}><h2>{x.title}</h2><ul>{x.lines.map((l, i) => <li key={i}>{l}</li>)}</ul></section>)}
      <p>Stay curious.</p>
    </article>
  );
}
