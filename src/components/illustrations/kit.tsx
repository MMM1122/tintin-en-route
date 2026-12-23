import type { ReactNode, SVGProps } from "react";

/**
 * The drawing kit. One ink, one line weight system, flat colour, and shadow made of hatching.
 * See docs/ART_DIRECTION.md.
 */
export const C = {
  paper: "#F4E9D2", ivory: "#FFF8E8", ink: "#203448", brick: "#B94B3C", mustard: "#D9AB45",
  forest: "#476B58", ocean: "#729DAF", midnight: "#172638",
  // mixed from the same eight inks
  brickDark: "#8E3830", rose: "#E3A48C", blush: "#F0C9AE", peach: "#F3CFA0", sand: "#E6CF9F",
  straw: "#EBCB7E", ochre: "#B58431", oak: "#A56F43", walnut: "#74492F", umber: "#4E3327",
  sage: "#8BA58C", moss: "#34523F", mist: "#BFD3D3", sky: "#A9C8CE", sea: "#4E7F92", deep: "#335E72",
  slate: "#54687A", steel: "#8C9BA3", snow: "#E9F0EC", violet: "#5B4A86", night: "#22384F",
  skinA: "#F2CDAA", skinB: "#D9A074", skinC: "#8A5A3C", skinD: "#EBBB94", skinE: "#C88B62",
} as const;

export const r2 = (n: number) => Math.round(n * 100) / 100;

/** Seeded random numbers, so a hand-drawn wobble is the same on the server and in the browser. */
export function wobble(seed: number) {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return { next, range: (a: number, b: number) => r2(a + next() * (b - a)), pick: <T,>(l: readonly T[]) => l[Math.floor(next() * l.length)] };
}

/** An inked group. Everything inside inherits the outline. */
export const Ink = ({ w = 3, children, ...rest }: { w?: number; children: ReactNode } & SVGProps<SVGGElement>) => (
  <g stroke={C.ink} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" {...rest}>
    {children}
  </g>
);

/** Flat shadow laid over colour, with no outline of its own. */
export const Shade = ({ d, o = 0.2, fill = C.midnight }: { d: string; o?: number; fill?: string }) => (
  <path d={d} fill={fill} opacity={o} stroke="none" />
);
export const Hatch = ({ d, o = 0.5, kind = "hatch" }: { d: string; o?: number; kind?: "hatch" | "cross" | "dots" | "hatch-light" }) => (
  <path d={d} fill={`url(#k-${kind})`} opacity={o} stroke="none" />
);

/** Shared print textures. Rendered once, near the top of the document. */
export const KitDefs = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
    <defs>
      <pattern id="k-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(48)">
        <path d="M0 0V9" stroke={C.ink} strokeWidth="2.4" />
      </pattern>
      <pattern id="k-hatch-light" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(48)">
        <path d="M0 0V11" stroke={C.ivory} strokeWidth="2.2" />
      </pattern>
      <pattern id="k-cross" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M0 0V9M0 0H9" stroke={C.ink} strokeWidth="1.6" />
      </pattern>
      <pattern id="k-dots" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
        <circle cx="3" cy="3" r="1.7" fill={C.ink} />
      </pattern>
    </defs>
  </svg>
);

/** A pane or mullioned window. */
export function Pane({ x, y, w, h, cols = 2, rows = 2, glass = C.mist, frame = C.ivory, lit = false }: {
  x: number; y: number; w: number; h: number; cols?: number; rows?: number; glass?: string; frame?: string; lit?: boolean;
}) {
  return (
    <g>
      <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} fill={frame} />
      <rect x={x} y={y} width={w} height={h} fill={lit ? C.straw : glass} strokeWidth="1.8" />
      {Array.from({ length: cols - 1 }, (_, i) => <path key={`c${i}`} d={`M${r2(x + (w * (i + 1)) / cols)} ${y}v${h}`} strokeWidth="1.8" />)}
      {Array.from({ length: rows - 1 }, (_, i) => <path key={`r${i}`} d={`M${x} ${r2(y + (h * (i + 1)) / rows)}h${w}`} strokeWidth="1.8" />)}
    </g>
  );
}

/** A ridge of mountains: outline plus the shaded faces that make it read as solid. */
export function ridge(points: [number, number][], base: number) {
  const top = points.map(([x, y]) => `${x} ${y}`).join(" L");
  const [first] = points;
  const last = points[points.length - 1];
  return `M${first[0]} ${base} L${top} L${last[0]} ${base}Z`;
}
