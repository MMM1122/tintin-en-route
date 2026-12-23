"use client";

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import { audio, type Effect } from "@/lib/audio-engine";

/** A sheet of paper laid over the scene. Uses the native dialog, so focus and Escape behave. */
export function Sheet({
  open, onClose, title, children, width = 860, className = "", sound = "paper", hideTitle = false, closeLabel = "Put it back",
}: {
  open: boolean; onClose: () => void; title: string; children: ReactNode; width?: number; className?: string;
  sound?: Effect; hideTitle?: boolean; closeLabel?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
      audio.effect(sound);
    } else if (!open && dialog.open) dialog.close();
  }, [open, sound]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
      className={`sheet ${className}`}
      style={{ "--sheet-w": `${width}px` } as CSSProperties}
    >
      {open && (
        <div className="p-5 pb-6 sm:p-8">
          <div className="mb-5 flex items-start justify-between gap-6">
            <h2 id={titleId} tabIndex={-1} className={hideTitle ? "sr-only" : "text-3xl sm:text-4xl"}>{title}</h2>
            <button type="button" className="btn btn-plain btn-small ml-auto shrink-0" onClick={() => ref.current?.close()}>
              {closeLabel}
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
