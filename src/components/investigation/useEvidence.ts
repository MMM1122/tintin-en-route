"use client";

import { useCallback } from "react";
import { evidence } from "@/content/cases/missing-telegram";
import type { EvidenceId } from "@/content/types";
import { audio } from "@/lib/audio-engine";
import { useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";

/** File a piece of evidence and say so, once. */
export function useEvidenceNotice() {
  const findEvidence = useProgress((s) => s.findEvidence);
  const notify = useUi((s) => s.notify);
  return useCallback((id: EvidenceId) => {
    if (!findEvidence(id)) return false;
    audio.motif("clue");
    notify({ kind: "clue", title: evidence[id].title, text: "Pinned to the board." });
    return true;
  }, [findEvidence, notify]);
}
