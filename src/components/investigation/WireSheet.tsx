"use client";

import { useState } from "react";
import { Telegram } from "@/components/illustrations/Telegram";
import { CloseUps } from "@/components/illustrations/TrainInteriors";
import { Sheet } from "@/components/ui/Sheet";
import { hints, wires } from "@/content/cases/missing-telegram";
import type { EvidenceId, InsightId } from "@/content/types";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { useEvidenceNotice } from "./useEvidence";

/** The telegraph key in the mail van: more information, on request. */
export function WireSheet({ open, onClose, onRegister }: { open: boolean; onClose: () => void; onRegister: () => void }) {
  const [sent, setSent] = useState<{ from: string; text: string; picture?: boolean; key: number }>();
  const found = useProgress((s) => s.case001.found);
  const known = useProgress((s) => s.case001.insights);
  const { ask, inspectEvidence } = useProgress.getState();
  const collect = useEvidenceNotice();

  const send = (id: string) => {
    const w = wires.find((x) => x.id === id)!;
    audio.effect("type");
    setSent((s) => ({ from: "Odile Renn, Bellhaven", text: w.reply, picture: w.gives === "register", key: (s?.key ?? 0) + 1 }));
    ask(id);
    setTimeout(() => {
      collect(w.gives);
      if (w.gives !== "register") inspectEvidence(w.gives);
    }, w.gives === "register" ? 2600 : 700);
  };
  const askEditor = () => {
    const have = new Set<EvidenceId | InsightId>([...found, ...known]);
    const hint = hints.find((h) => (h.needs ?? []).every((n) => have.has(n)) && (h.unless.length === 0 || h.unless.some((u) => !have.has(u))))!;
    audio.effect("type");
    ask("wire-editor");
    setSent((s) => ({ from: "The news desk", text: hint.text, key: (s?.key ?? 0) + 1 }));
  };

  return (
    <Sheet open={open} onClose={onClose} title="The telegraph key" width={820} sound="click" closeLabel="Leave the key">
      <div className="grid gap-7 md:grid-cols-[1fr_1.25fr]">
        <div>
          <p className="mb-3 font-bold">Wire Bellhaven and ask</p>
          <ul className="grid gap-2.5">
            {wires.filter((w) => (w.needs ?? []).every((n) => found.includes(n))).map((w) => (
              <li key={w.id}><button type="button" className="w-full border-[2.5px] border-ink bg-paper px-4 py-2.5 text-left font-bold hover:bg-mustard" onClick={() => send(w.id)}>{w.ask}</button></li>
            ))}
          </ul>
          <p className="mt-6 mb-3 font-bold">Or trouble the editor</p>
          <button type="button" className="btn btn-plain" onClick={askEditor}>I am stuck</button>
        </div>
        <div aria-live="polite" className="min-h-60">
          {sent ? (
            <div key={sent.key} className="unfold">
              <Telegram lines={sent.text.split(" STOP").map((l) => l.trim()).filter(Boolean).map((l, i, all) => (i < all.length - 1 || sent.text.endsWith("STOP") ? `${l} STOP` : l))} from={sent.from} to="the reporter, train No. 9">
                {sent.picture && (
                  <div className="mt-5 border-2 border-ink bg-ivory">
                    <div className="scan"><svg viewBox="0 0 800 480" className="block w-full" aria-hidden="true"><CloseUps.register /></svg></div>
                  </div>
                )}
              </Telegram>
              {sent.picture && <button type="button" className="btn mt-5" onClick={() => { collect("register"); onRegister(); }}>Examine the page</button>}
            </div>
          ) : <p className="font-hand text-xl">The line hums. Somewhere at the far end of it, a clerk takes off her headphones.</p>}
        </div>
      </div>
    </Sheet>
  );
}
