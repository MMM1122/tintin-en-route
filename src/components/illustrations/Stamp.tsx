import type { Destination } from "@/content/types";
import { C } from "./kit";

const inks: Record<Destination["stamp"]["shape"], string> = { circle: C.brick, ticket: C.violet, diamond: C.deep, shield: C.forest };

/** A passport stamp. Slightly crooked, because border officials are only human. */
export function Stamp({ destination, className, rotate = -8 }: { destination: Destination; className?: string; rotate?: number }) {
  const { word, date, shape } = destination.stamp;
  const ink = inks[shape];
  const outline = {
    circle: <><circle cx="100" cy="100" r="86" /><circle cx="100" cy="100" r="74" strokeWidth="2" /></>,
    ticket: <><path d="M10 48H190v24a14 14 0 0 0 0 28v0a14 14 0 0 0 0 28v24H10v-24a14 14 0 0 0 0-28v0a14 14 0 0 0 0-28Z" /><path d="M24 60H176M24 140H176" strokeWidth="2" /></>,
    diamond: <><path d="M100 8 196 100 100 192 4 100Z" /><path d="M100 26 178 100 100 174 22 100Z" strokeWidth="2" /></>,
    shield: <><path d="M22 28H178V110C178 154 132 178 100 190 68 178 22 154 22 110Z" /><path d="M34 40H166V108C166 144 128 166 100 176 72 166 34 144 34 108Z" strokeWidth="2" /></>,
  }[shape];
  return (
    <svg viewBox="0 0 200 200" className={className} style={{ rotate: `${rotate}deg` }} role="img" aria-label={`Stamp: ${destination.name}`}>
      <g fill="none" stroke={ink} strokeWidth="5" strokeLinejoin="round" opacity=".88">{outline}</g>
      <g fill={ink} textAnchor="middle" opacity=".92">
        <text x="100" y="106" fontFamily="var(--font-title)" fontSize="20" textLength={word.length > 9 ? 138 : undefined} lengthAdjust="spacingAndGlyphs">{word}</text>
        <text x="100" y="126" fontFamily="var(--font-type)" fontSize="11.500">{date}</text>
        <path transform="translate(25 16) scale(.75)" d="M100 58l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1Z" />
      </g>
    </svg>
  );
}
