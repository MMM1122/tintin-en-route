"use client";

import Link from "next/link";
import { ObservatoryArt } from "@/components/illustrations/Landscapes";
import { Pip } from "@/components/illustrations/Pip";
import { Panel } from "@/components/illustrations/Reconstruction";
import { Telegram } from "@/components/illustrations/Telegram";
import { frontPage, heldTelegram, reconstruction } from "@/content/cases/missing-telegram";
import { useProgress } from "@/store/progress";

const spans = ["lg:col-span-7", "lg:col-span-6", "lg:col-span-6", "lg:col-span-6", "lg:col-span-6", "lg:col-span-7"];

export function Ending({ onRevisit }: { onRevisit: () => void }) {
  const name = useProgress((s) => s.reporterName);
  const visited = useProgress((s) => s.visited.includes("observatory"));
  return (
    <div className="bg-paper pb-24">
      <article className="mx-auto max-w-[1180px] px-4 pt-20 sm:px-8">
        <header className="border-b-[5px] border-double border-ink pb-4 text-center">
          <p className="text-base">Case 001 · closed</p>
          <h1 className="mt-1 text-[clamp(2.3rem,7vw,5.2rem)] leading-[.98]">{frontPage.headline}</h1>
          <p className="mt-3 text-xl sm:text-2xl">{frontPage.standfirst}</p>
          <p className="mt-2 font-hand text-xl">by {name || "our own reporter"}</p>
        </header>

        <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-19" aria-label="What happened, in order">
          {reconstruction.map((p, i) => (
            <li key={p.time} className={`flex flex-col border-[3px] border-ink bg-ivory ${spans[i]}`}>
              <Panel scene={p.scene} className="block h-56 w-full sm:h-68" />
              <div className="flex-1 border-t-[3px] border-ink bg-straw px-3.5 py-2.5 leading-snug"><b className="mr-2 font-type text-lg font-normal">{p.time}</b>{p.text}</div>
            </li>
          ))}
        </ol>
      </article>

      <section className="relative mt-16 overflow-hidden bg-midnight px-5 py-20 text-ivory sm:py-28">
        <blockquote className="mx-auto max-w-4xl font-title text-[clamp(1.7rem,4.6vw,3.4rem)] leading-[1.12]">
          <p className="opacity-75">You were looking for a thief.</p>
          <p className="mt-5">What you actually needed to investigate was the assumption that a theft had occurred.</p>
        </blockquote>
        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap gap-4">
          <Link href="/how-did-you-think" className="btn">How did you think?</Link>
          <button type="button" className="btn btn-plain" onClick={onRevisit}>Look at the board again</button>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1180px] items-center gap-10 px-4 pt-16 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h2 className="text-4xl sm:text-5xl">{frontPage.next}</h2>
          <p className="mt-4 text-xl leading-snug">{frontPage.lead}</p>
          <Telegram className="mt-6" lines={heldTelegram} from="the Whispering Observatory" to="Geographical Society, Karst" stamp="417-A" />
          <div className="mt-7 flex flex-wrap gap-4"><Link href="/observatory" className="btn">{visited ? "Back to the Observatory" : "Go to the Observatory"}</Link><Link href="/newsroom" className="btn btn-plain">Home, to the lamp</Link></div>
        </div>
        <div className="relative border-[3px] border-ink">
          <svg viewBox="380 60 900 840" className="block w-full" aria-hidden="true"><ObservatoryArt /></svg>
          <svg viewBox="-6 -20 150 154" className="absolute -bottom-3 -left-5 w-32" aria-hidden="true"><Pip pose="alert" /></svg>
        </div>
      </section>
    </div>
  );
}
