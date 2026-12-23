"use client";

import { C } from "@/components/illustrations/kit";
import { hiddenSymbols } from "@/content/destinations";
import type { SymbolId } from "@/content/types";
import { audio } from "@/lib/audio-engine";
import { allSymbols, useProgress } from "@/store/progress";
import { useUi } from "@/store/ui";
import { Hotspot } from "./Hotspot";

/** The six marks, each drawn in a 40 by 40 box. */
export const glyphs: Record<SymbolId, string> = {
  key: "M14 12a8 8 0 1 0 0 .1M20 17 34 31M29 26l-5 5M34 31l-5 5",
  anchor: "M20 6a4 4 0 1 0 .1 0M20 14V34M12 19H28M6 24c1 9 8 11 14 11s13-2 14-11",
  wheel: "M20 5a15 15 0 1 0 .1 0M20 5V35M5 20H35M9.5 9.5l21 21M30.5 9.5l-21 21",
  wave: "M3 14c6-9 11-9 17 0s11 9 17 0M3 27c6-9 11-9 17 0s11 9 17 0",
  pendulum: "M8 5H32M20 5 29 28M29 28a5 5 0 1 0 .1 0M10 30q-3-8 0-15",
  star: "M20 4 24 16 36 20 24 24 20 36 16 24 4 20 16 16Z",
};

export const Glyph = ({ id, size = 40, color = C.ink, width = 3, className }: { id: SymbolId; size?: number; color?: string; width?: number; className?: string }) => (
  <svg viewBox="0 0 40 40" width={size} height={size} className={className} aria-hidden="true">
    <path d={glyphs[id]} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** A mark hidden in the scenery. Faint until found, then inked. */
export function SymbolMark({ id, x, y, size = 34, color = C.ink, rotate = 0, faint = 0.42 }: {
  id: SymbolId; x: number; y: number; size?: number; color?: string; rotate?: number; faint?: number;
}) {
  const found = useProgress((s) => s.symbols.includes(id));
  const findSymbol = useProgress((s) => s.findSymbol);
  const notify = useUi((s) => s.notify);
  const info = hiddenSymbols.find((s) => s.id === id)!;
  const take = () => {
    if (!findSymbol(id)) return;
    const n = useProgress.getState().symbols.length;
    audio.motif("egg");
    notify({
      kind: "symbol",
      title: info.name,
      text: n >= allSymbols.length ? "That is all six. The atlas has started to rustle." : `A mark scratched where nobody looks. ${n} of 6.`,
    });
  };
  return (
    <Hotspot secret sound={null} label={found ? `${info.name}, already copied down` : "A small scratched mark"} box={[x - 6, y - 6, size + 12, size + 12]} onActivate={take}>
      <g transform={`translate(${x} ${y}) rotate(${rotate} ${size / 2} ${size / 2}) scale(${size / 40})`}>
        <path d={glyphs[id]} fill="none" stroke={found ? C.brick : color} strokeOpacity={found ? 1 : faint} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Hotspot>
  );
}
