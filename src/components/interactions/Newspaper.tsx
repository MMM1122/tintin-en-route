"use client";

import { useState } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { frontPage, tomorrowPage } from "@/content/newspaper";
import { smallAds } from "@/content/puzzles";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";

const longDate = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

export const LAMP_CLICKS_FOR_FAME = 7;

export function Newspaper({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [page, setPage] = useState<"today" | "tomorrow">("today");
  const lampClicks = useProgress((s) => s.lampClicks);
  const solved = useProgress((s) => s.case001.solved);
  const findEgg = useProgress((s) => s.findEgg);
  const lamp = lampClicks >= LAMP_CLICKS_FOR_FAME;
  const lead = solved ? frontPage.leadSolved : frontPage.lead;
  const today = new Date();
  const tomorrow = new Date(today.getTime() + 86400000);
  const turn = () => {
    audio.effect("page");
    setPage(page === "today" ? "tomorrow" : "today");
    if (page === "today" && findEgg("tomorrow-paper")) audio.motif("egg");
  };
  const close = () => { setPage("today"); onClose(); };

  return (
    <Sheet open={open} onClose={close} title={frontPage.masthead} hideTitle width={980} sound="page" closeLabel="Fold it up">
      <div className="border-b-[3px] border-ink pb-2 text-center">
        <p className="font-title text-[clamp(2.1rem,7vw,4.6rem)] leading-none" aria-hidden="true">{frontPage.masthead}</p>
        <p className="mt-3 flex flex-wrap justify-between gap-x-4 border-t-2 border-ink pt-1.5 text-base">
          <span>{longDate(page === "today" ? today : tomorrow)}</span><span>{page === "today" ? frontPage.price : "Price: to be decided"}</span>
        </p>
      </div>
      {page === "today" ? (
        <div className="mt-5 grid gap-x-8 gap-y-6 md:grid-cols-[1.55fr_1fr]">
          <div>
            {lamp && (
              <article className="mb-6 border-b-2 border-ink pb-5">
                <h3 className="text-3xl leading-tight sm:text-4xl">{frontPage.lamp}</h3>
                <p className="mt-2">Witnesses describe the object as “about this tall” and “on.” The lamp is not believed to be involved.</p>
              </article>
            )}
            <article>
              <h3 className="text-3xl leading-tight sm:text-5xl">{lead.headline}</h3>
              <p className="mt-3 text-xl leading-snug">{lead.body}</p>
            </article>
            <div className="mt-6 grid gap-5 border-t-2 border-ink pt-4 sm:grid-cols-3">
              {frontPage.side.map((s) => (
                <article key={s.headline}><h3 className="text-xl">{s.headline}</h3><p className="mt-1 text-base leading-snug">{s.body}</p></article>
              ))}
            </div>
          </div>
          <section aria-label="Small advertisements" className="border-t-2 border-ink pt-3 md:border-t-0 md:border-l-2 md:pt-0 md:pl-6">
            <h3 className="mb-3 text-2xl">Small advertisements</h3>
            {smallAds.map((ad) => (
              <p key={ad.title} className="border-b border-ink/40 py-2.5 leading-snug last:border-0">
                {ad.key ? <span className="font-title">{ad.body}</span> : <><b>{ad.title}.</b> {ad.body}</>}
              </p>
            ))}
          </section>
        </div>
      ) : (
        <article className="mx-auto mt-8 max-w-[36em] pb-4">
          <h3 className="text-4xl leading-tight sm:text-6xl">{tomorrowPage.headline}</h3>
          <p className="mt-4 text-xl">{tomorrowPage.body}</p>
          <p className="mt-6 border-t-2 border-ink pt-3 font-bold">{tomorrowPage.weather}</p>
        </article>
      )}
      <button type="button" onClick={turn} aria-label={page === "today" ? "The corner of the page is turned up. Look underneath" : "Turn back to today"}
        className="group mt-4 -mr-5 -mb-6 ml-auto block h-16 w-16 sm:-mr-8">
        <svg viewBox="0 0 64 64" className="h-full w-full origin-bottom-right transition-transform group-hover:scale-125" aria-hidden="true">
          <path d="M64 0V64H0Z" fill="#E6CF9F" /><path d="M64 0 14 12 0 64Z" fill="#FFF8E8" stroke="#203448" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </button>
    </Sheet>
  );
}
