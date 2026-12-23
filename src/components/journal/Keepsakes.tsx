import type { ReactNode } from "react";
import { C, Ink } from "@/components/illustrations/kit";

export const PressedFlower = ({ className, hue = C.brick }: { className?: string; hue?: string }) => (
  <svg viewBox="0 0 90 170" className={className} aria-hidden="true"><Ink w={2.4}>
    <path d="M46 164C42 120 50 90 44 56" fill="none" stroke={C.forest} strokeWidth="4" /><path d="M46 120c20-4 28-18 30-30-18 0-28 12-30 30ZM44 98C26 92 18 80 18 68c16 2 26 14 26 30Z" fill={C.sage} strokeWidth="1.800" />
    {[0, 60, 120, 180, 240, 300].map((d) => <path key={d} d="M44 44C34 34 34 16 44 10c10 6 10 24 0 34Z" fill={hue} opacity=".85" strokeWidth="1.600" transform={`rotate(${d + 12} 44 44)`} />)}<circle cx="44" cy="44" r="8" fill={C.mustard} strokeWidth="1.800" />
  </Ink><path d="M10 134h70v13H10Z" fill={C.straw} opacity=".85" transform="rotate(-7 45 140)" /></svg>
);

export const TicketStub = ({ from, to, no, className }: { from: string; to: string; no: string; className?: string }) => (
  <svg viewBox="0 0 230 92" className={className} role="img" aria-label={`Ticket stub, ${from} to ${to}`}><Ink w={2.6}>
    <path d="M4 6H226V34a12 12 0 0 0 0 24V86H4V74l7-6-7-7 7-7-7-7 7-7-7-7 7-7-7-6Z" fill={C.rose} /><path d="M170 8V84" strokeDasharray="4 6" /></Ink>
    <g fill={C.ink}><text x="24" y="34" fontFamily="var(--font-title)" fontSize="19">{from}</text><text x="24" y="58" fontFamily="var(--font-title)" fontSize="19">{to}</text><text x="24" y="76" fontFamily="var(--font-type)" fontSize="12">single, second class</text><text x="192" y="51" textAnchor="middle" fontFamily="var(--font-type)" fontSize="13">{no}</text></g>
  </svg>
);

/** A photograph with a strip of tape. */
export const Snapshot = ({ children, caption, tilt = -2, className = "" }: { children: ReactNode; caption: string; tilt?: number; className?: string }) => (
  <figure className={`relative border-2 border-ink bg-[#fffdf5] p-2 pb-1 shadow-[3px_4px_0_rgb(23_38_56/.25)] ${className}`} style={{ rotate: `${tilt}deg` }}>
    <span aria-hidden="true" className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-3 bg-straw/90" />
    {children}<figcaption className="px-1 pt-1 font-hand text-lg leading-tight">{caption}</figcaption>
  </figure>
);
