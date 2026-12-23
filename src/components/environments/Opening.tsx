"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DoorstepArt, OpeningArt } from "@/components/illustrations/OpeningArt";
import { C, Ink } from "@/components/illustrations/kit";
import { Telegram } from "@/components/illustrations/Telegram";
import { prefersReducedMotion, useGo } from "@/components/ui/travel";
import { opening } from "@/content/opening";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";

type Shot = "street" | "approach" | "doorstep" | "telegram";

export function Opening() {
  const [shot, setShot] = useState<Shot>("street");
  const go = useGo();
  const introSeen = useProgress((s) => s.introSeen);
  const name = useProgress((s) => s.reporterName);
  const { setName, finishIntro } = useProgress.getState();

  useEffect(() => {
    if (shot === "street") {
      const t = setTimeout(() => setShot(prefersReducedMotion() ? "doorstep" : "approach"), 4200);
      return () => clearTimeout(t);
    }
    if (shot === "approach") {
      const t = setTimeout(() => setShot("doorstep"), 6000);
      return () => clearTimeout(t);
    }
    if (shot === "doorstep") {
      const t = setTimeout(() => audio.effect("paper"), 900);
      return () => clearTimeout(t);
    }
  }, [shot]);

  const outside = shot === "street" || shot === "approach";
  const enter = () => {
    finishIntro();
    audio.effect("latch");
    go("/newsroom");
  };

  return (
    <div className="opening grain">
      {outside && (
        <div className="opening-cam" data-moving={shot === "approach" || undefined} data-near={shot === "approach" || undefined}>
          <svg viewBox="0 0 1600 900" className="h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Bellhaven at dawn. A boy on a bicycle delivers the morning papers past the harbour, toward a red brick newspaper office.">
            <OpeningArt />
          </svg>
        </div>
      )}
      {!outside && (
        <svg viewBox="0 0 1600 900" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Inside the office, a telegram has been pushed under the door.">
          <DoorstepArt />
          {shot === "doorstep" && (
            <g className="slide-under" style={{ transformOrigin: "800px 640px" }}>
              <Ink w={4}>
                <path d="M590 566H1010V774H590Z" fill={C.midnight} opacity=".35" stroke="none" transform="translate(10 12)" />
                <path d="M590 566H1010V774H590Z" fill={C.sand} /><path d="M590 566 800 690 1010 566" fill={C.straw} />
                <circle cx="800" cy="684" r="25" fill={C.violet} />
                <g fill="none" stroke={C.straw} strokeWidth="4"><circle cx="796" cy="684" r="8" /><path d="M804 684c8 0 8 2 12-3M816 676v11" /></g>
                <path d="M622 740h120M622 754h80" strokeWidth="3" />
              </Ink>
            </g>
          )}
        </svg>
      )}

      {shot !== "telegram" && (
        <div className={`absolute inset-x-0 z-10 px-5 sm:px-[6vw] ${outside ? "top-[9dvh]" : "top-[7dvh] text-center"}`}>
          {outside && (
            <div className={`transition-opacity duration-1000 ${shot === "approach" ? "opacity-0 delay-1500" : ""}`}>
              <h1 className="opening-title text-[clamp(3.6rem,11.5vw,9.5rem)] leading-[0.92]">
                {opening.title[0]}<br />{opening.title[1]}
              </h1>
              <p className="mt-6 max-w-[17em] bg-ivory px-3 py-1.5 font-title text-xl [box-decoration-break:clone] sm:text-2xl md:max-w-none md:w-fit">{opening.tagline}</p>
            </div>
          )}
        </div>
      )}

      {shot === "doorstep" && (
        <div className="fade-late absolute inset-x-0 bottom-[9dvh] z-10 flex justify-center px-5">
          <h1 className="sr-only">{opening.title.join(" ")}</h1>
          <button type="button" className="btn text-xl" onClick={() => { audio.unlock(); audio.effect("paper"); setShot("telegram"); }}>Open the Telegram</button>
        </div>
      )}

      {shot === "telegram" && (
        <div className="absolute inset-0 z-10 overflow-auto">
          <div className="flex min-h-full flex-col items-center justify-center gap-6 px-4 py-8">
            <h1 className="sr-only">{opening.title.join(" ")}</h1>
            <Telegram lines={opening.telegram} from="nowhere in particular" to="the reporter on duty" stamp="BY HAND" className="unfold w-full max-w-[640px]" />
            <form className="fade-late sheet flex w-full max-w-[640px] flex-wrap items-end gap-4 p-5" style={{ ["--late" as string]: "0.7s" }} onSubmit={(e) => { e.preventDefault(); enter(); }}>
              <label className="min-w-[220px] flex-1">
                <span className="mb-1 block font-bold">Received by</span>
                <input className="field font-hand text-2xl" value={name} maxLength={40} autoComplete="off" placeholder="Nobody in particular" onChange={(e) => setName(e.target.value)} />
              </label>
              <button type="submit" className="btn text-lg">Go in</button>
            </form>
          </div>
        </div>
      )}

      {shot !== "telegram" && (
        <div className="absolute right-4 bottom-4 z-20 flex flex-wrap justify-end gap-3 sm:right-6 sm:bottom-6">
          {outside && <button type="button" className="btn btn-plain" onClick={() => setShot("doorstep")}>Walk faster</button>}
          <Link href="/newsroom" className="btn btn-plain" onClick={finishIntro}>{introSeen ? "Back to the newsroom" : "Skip the introduction"}</Link>
        </div>
      )}
    </div>
  );
}
