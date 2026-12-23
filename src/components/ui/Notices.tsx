"use client";

import { useEffect, useRef } from "react";
import { C, Ink } from "@/components/illustrations/kit";
import { useUi, type Notice } from "@/store/ui";

const marks: Record<Notice["kind"], React.ReactNode> = {
  clue: <><circle cx="17" cy="16" r="10" fill={C.sky} /><path d="M25 24l10 11" strokeWidth="6" /></>,
  egg: <><path d="M6 14h28v20H6Z" fill={C.mustard} /><path d="M4 8h32v8H4Z" fill={C.brick} /><path d="M20 8V34" /></>,
  symbol: <path d="M20 4 24 16 36 20 24 24 20 36 16 24 4 20 16 16Z" fill={C.mustard} />,
  stamp: <><path d="M14 18c4-6-2-14 6-14s2 8 6 14Z" fill={C.oak} /><path d="M7 18h26v9H7Z" fill={C.brick} /><path d="M6 34h28" /></>,
  note: <><path d="M8 5h24v30H8Z" fill={C.ivory} /><path d="M13 13h14M13 20h14M13 27h8" /></>,
  solved: <><path d="M5 6h30v28H5Z" fill={C.ivory} /><path d="M11 21l6 7 13-16" stroke={C.brick} strokeWidth="5" /></>,
};

function Slip({ notice }: { notice: Notice }) {
  const dismiss = useUi((s) => s.dismiss);
  useEffect(() => {
    const t = setTimeout(() => dismiss(notice.id), 6500);
    return () => clearTimeout(t);
  }, [dismiss, notice.id]);
  return (
    <button type="button" onClick={() => dismiss(notice.id)} className="notice sheet pointer-events-auto flex w-full items-center gap-3 px-4 py-3 text-left">
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true"><Ink w={2.6} fill="none">{marks[notice.kind]}</Ink></svg>
      <span>
        <span className="block font-title text-lg leading-tight">{notice.title}</span>
        {notice.text && <span className="block text-base leading-snug">{notice.text}</span>}
      </span>
    </button>
  );
}

export function Notices() {
  const notices = useUi((s) => s.notices);
  const box = useRef<HTMLDivElement>(null);
  // Shown in the top layer, and raised again for each new slip, so an open sheet never covers the news.
  useEffect(() => {
    const el = box.current;
    if (!el?.showPopover) return;
    if (el.matches(":popover-open")) el.hidePopover();
    if (notices.length) el.showPopover();
  }, [notices]);
  return (
    <div ref={box} popover="manual" role="status" aria-live="polite" className="no-print pointer-events-none fixed inset-auto right-3 bottom-4 m-0 hidden overflow-visible border-0 bg-transparent p-0 text-ink open:flex w-[min(340px,calc(100vw-24px))] flex-col gap-3">
      {notices.map((n) => <Slip key={n.id} notice={n} />)}
    </div>
  );
}
