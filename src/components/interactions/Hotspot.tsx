"use client";

import type { KeyboardEvent, ReactNode, SyntheticEvent } from "react";
import { C } from "@/components/illustrations/kit";
import { audio, type Effect } from "@/lib/audio-engine";

/**
 * Something in a picture that can be picked up, opened or walked to.
 * Behaves as a button for pointers, keyboards and screen readers, and shows a luggage tag with its name.
 */
export function Hotspot({
  label, tag, box: [x, y, w, h], onActivate, children, sound = "click", tagSide = "top", still = false, role = "button", secret = false,
}: {
  label: string;
  tag?: string;
  box: [number, number, number, number];
  onActivate: (target: Element) => void;
  children?: ReactNode;
  sound?: Effect | null;
  tagSide?: "top" | "bottom";
  still?: boolean;
  role?: "button" | "link";
  /** Hidden things have no tag and no hover movement, but can still be reached by keyboard. */
  secret?: boolean;
}) {
  const act = (e: SyntheticEvent<SVGGElement>) => {
    audio.unlock();
    if (sound) audio.effect(sound);
    onActivate(e.currentTarget);
  };
  const onKeyDown = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      act(e);
    }
  };
  const text = tag ?? label;
  const tw = text.length * 10.9 + 36;
  const tx = Math.min(1590 - tw, Math.max(10, x + w / 2 - tw / 2));
  const ty = tagSide === "top" ? y - 50 : y + h + 12;

  return (
    <g className="hot" role={role} tabIndex={0} aria-label={label} onClick={act} onKeyDown={onKeyDown} data-still={still || secret || undefined}>
      <rect x={x} y={y} width={w} height={h} fill="transparent" />
      <g className="hot-body" aria-hidden="true">{children}</g>
      <g className="hot-ring" fill="none">
        <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} stroke={C.ivory} strokeWidth="9" />
        <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} stroke={C.brick} strokeWidth="4.5" strokeDasharray="16 9" />
      </g>
      {!secret && (
        <g className="hot-tag" aria-hidden="true">
          <path d={`M${tx} ${ty}h${tw}l0 38h-${tw}l-12-19Z`} fill={C.ivory} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
          <circle cx={tx + 5} cy={ty + 19} r="4.5" fill={C.brick} stroke={C.ink} strokeWidth="2" />
          <text x={tx + 21} y={ty + 27} fontFamily="var(--font-hand)" fontSize="25" fill={C.ink}>{text}</text>
        </g>
      )}
    </g>
  );
}
