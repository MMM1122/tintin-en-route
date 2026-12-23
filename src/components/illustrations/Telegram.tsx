import type { ReactNode } from "react";

/** A telegram form: printed heading, pasted strips. */
export function Telegram({ lines, from, to, stamp, children, className = "" }: {
  lines: readonly string[]; from?: string; to?: string; stamp?: string; children?: ReactNode; className?: string;
}) {
  return (
    <div className={`telegram relative px-5 pt-4 pb-6 sm:px-8 ${className}`}>
      <div className="mb-4 flex items-end justify-between gap-4 border-b-[2.5px] border-ink pb-2">
        <span className="font-title text-2xl leading-none sm:text-3xl">Telegram</span>
        <span className="text-right text-sm leading-tight">{from && <>from {from}<br /></>}{to && <>to {to}</>}</span>
      </div>
      <div className="text-lg sm:text-xl">{lines.map((l, i) => <p key={i} className="strip">{l}</p>)}</div>
      {stamp && (
        <span aria-hidden="true" className="absolute right-5 bottom-5 hidden -rotate-12 border-[3px] border-brick px-2 pt-1 text-base leading-tight text-brick opacity-85 sm:block">{stamp}</span>
      )}
      {children}
    </div>
  );
}
