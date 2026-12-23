import { C, Hatch, Ink, Shade, wobble } from "./kit";

const LAND = "M560 566C524 592 540 640 585 668 606 702 660 716 700 760 742 814 800 850 880 862 960 900 1080 906 1180 880 1290 880 1384 830 1402 744 1430 660 1386 600 1400 520 1420 430 1384 330 1332 270 1300 190 1230 132 1130 128 1040 112 960 150 902 192 842 200 792 250 772 310 724 340 692 400 694 452 652 480 602 524 560 566Z";
const ISLANDS = [
  "M176 372C184 324 250 300 300 322 340 338 336 392 318 420 290 456 222 462 194 436 176 420 172 396 176 372Z",
  "M470 820c18-14 50-10 54 8s-22 34-42 28-28-24-12-36Z",
  "M1482 300c16-22 52-20 60 4s-14 46-40 42-34-26-20-46Z",
  "M1500 640c10-12 34-10 38 4s-12 26-26 22-20-16-12-26Z",
  "M620 890c12-10 36-6 38 6s-16 20-30 18-18-16-8-24Z",
];

const mountains = (list: [number, number, number][]) => list.map(([x, y, s], i) => (
  <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-34 24 -4 -30 34 24Z" fill={C.ivory} /><path d="M-4 -30 4 -8 -2 4 8 24H34Z" fill={C.steel} strokeWidth="2" /><path d="M-34 24 -4 -30 34 24" fill="none" />
  </g>
));

function Woods({ spots }: { spots: [number, number][] }) {
  return <g fill={C.forest} strokeWidth="2">{spots.map(([x, y], i) => <path key={i} d={`M${x} ${y}v7M${x} ${y - 24}l10 24h-20Z`} />)}</g>;
}

/** The whole sheet, apart from anything that can be touched. 1600 by 1000. */
export function AtlasSheet() {
  const rnd = wobble(41);
  return (
    <>
      <rect width="1600" height="1000" fill={C.sand} />
      <rect x="34" y="34" width="1532" height="932" fill="#8DB3BD" />
      {/* graticule */}
      <g stroke={C.ivory} strokeWidth="1.6" opacity=".45" fill="none">
        {[230, 430, 630, 830, 1030, 1230, 1430].map((x) => <path key={x} d={`M${x} 34C${x - 26 + (x - 800) * 0.05} 340 ${x - 26 + (x - 800) * 0.05} 660 ${x} 966`} />)}
        {[190, 370, 550, 730, 880].map((y) => <path key={y} d={`M34 ${y}C540 ${y + 26} 1060 ${y + 26} 1566 ${y}`} />)}
      </g>
      <g stroke={C.ivory} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".75">
        {Array.from({ length: 26 }, (_, i) => { const x = rnd.range(60, 1500); const y = rnd.range(80, 940); return <path key={i} d={`M${x} ${y}q7-8 14 0 7-8 14 0`} />; }).filter((_, i) => ![2, 6].includes(i))}
      </g>
      {/* water lines around every coast */}
      <g fill="none" strokeLinejoin="round">
        {[[62, 0.16], [44, 0.24], [26, 0.42]].map(([w, o]) => <g key={w} stroke={C.ivory} strokeWidth={w} opacity={o}><path d={LAND} />{ISLANDS.map((d) => <path key={d} d={d} strokeWidth={w * 0.6} />)}</g>)}
      </g>
      <Ink w={3.4}><path d={LAND} fill={C.paper} />{ISLANDS.map((d, i) => <path key={d} d={d} fill={i === 0 ? "#CBD3B0" : C.paper} strokeWidth="2.8" />)}</Ink>
      <clipPath id="at-land"><path d={LAND} /></clipPath>
      <g clipPath="url(#at-land)">
        <path d="M480 470C640 520 760 600 800 760S820 880 780 940H480Z" fill={C.sage} opacity=".55" />
        <path d="M900 660C1010 600 1200 620 1420 590V940H880C860 840 850 720 900 660Z" fill={C.straw} opacity=".85" />
        <path d="M860 100H1420V330C1260 360 1100 330 1000 380 900 400 860 300 860 100Z" fill={C.snow} />
        <Hatch d="M540 540C520 600 560 660 610 690L640 660C600 640 580 590 600 550Z" o={0.3} />
        <g fill="none" stroke={C.ocean} strokeWidth="5" strokeLinecap="round"><path d="M1040 330C1000 400 1060 460 1010 520S900 560 860 620 720 640 640 652" /><path d="M1240 330C1280 420 1240 500 1300 560S1370 580 1420 590" /></g>
        <g fill="none" stroke={C.ochre} strokeWidth="3" strokeLinecap="round">
          {[[960, 720], [1060, 690], [1010, 780], [1110, 830], [1240, 700], [1290, 770], [1210, 840], [960, 830], [1320, 660]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x - 34} ${y}q17-18 34 0 17-18 34 0`} />)}
        </g>
      </g>
      <Ink w={2.6}>
        {mountains([[870, 300, 0.9], [930, 262, 1.1], [1000, 230, 1.2], [1210, 250, 1.3], [1270, 300, 1.1], [1060, 300, 1.15], [990, 330, 0.95], [1150, 340, 1.1], [860, 372, 0.8], [1240, 380, 0.85], [960, 398, 0.7], [1310, 380, 0.8], [1040, 190, 0.9]])}
        <Woods spots={[[742, 470], [764, 482], [786, 468], [720, 490], [808, 486], [752, 508], [776, 516], [1080, 500], [1104, 512], [1126, 498], [1150, 516], [1092, 534], [1128, 540], [1176, 496], [700, 700], [722, 712], [746, 702], [768, 720], [732, 734], [790, 706]]} />
        {/* the railway, with sleepers */}
        <g fill="none"><path d="M622 630C666 596 690 560 742 548S830 520 846 470 880 420 905 404 990 420 1040 440 1160 420 1200 450" strokeWidth="9" stroke={C.ink} /><path d="M622 630C666 596 690 560 742 548S830 520 846 470 880 420 905 404 990 420 1040 440 1160 420 1200 450" strokeWidth="5" stroke={C.ivory} strokeDasharray="9 9" /></g>
        <g><path d="M1186 440h30v20h-30ZM1194 440v-14l8-8 8 8v14" fill={C.brick} strokeWidth="2.4" /></g>
        {/* oasis and obelisk */}
        <path d="M1060 760c10-8 34-8 40 2s-10 14-24 14-24-8-16-16Z" fill={C.ocean} strokeWidth="2.2" /><path d="M1072 756c-2-14 2-22 6-28M1078 728c-10-6-18 0-20 6M1078 728c4-10 14-8 18-2M1078 728c10 0 14 6 14 12" fill="none" />
      </Ink>
      {/* sea life, reported by Captain Marlow */}
      <Ink w={2.8}>
        <g transform="translate(470 470)"><path d="M-60 0c10-40 80-46 112-16 14 12 30 4 36-12l18 8-8 20c-20 30-60 34-100 30-30 0-60-6-58-30Z" fill={C.slate} /><path d="M-60 6c20 14 60 14 88 8" fill="none" stroke={C.ivory} /><circle cx="-34" cy="-8" r="3" fill={C.ivory} strokeWidth="1" /><path d="M-20 -40c-2-20-14-22-22-16M-20 -40c2-20 14-22 22-16" fill="none" stroke={C.ivory} /></g>
        <g transform="translate(1486 500)" fill={C.forest}><path d="M-50 20c0-34 34-34 34 0M0 20c0-28 28-28 28 0M42 20c-2-40 6-62 26-62 18 0 24 14 18 22l-20 2c-4 10-4 24-2 38" /><circle cx="70" cy="-30" r="2.6" fill={C.ink} /></g>
        <path d="M1420 520h36M1548 522h24M1476 534h40" stroke={C.ivory} strokeWidth="3" />
      </Ink>
      {/* lettering */}
      <g fontFamily="var(--font-title)" fill={C.ink} opacity=".82">
        <text x="1010" y="640" fontSize="36" letterSpacing="13" transform="rotate(-5 1010 640)">ALDERMARK</text>
        <text x="78" y="560" fontSize="24" letterSpacing="4" fill={C.ivory} opacity="1" transform="rotate(7 78 560)">The Sea of Second Thoughts</text>
        <text x="1220" y="478" fontSize="19">Karst</text>
        <text x="1466" y="388" fontSize="15" opacity=".9">Isle of Mild</text><text x="1460" y="406" fontSize="15" opacity=".9">Regret</text>
        <text x="600" y="936" fontSize="15" opacity=".9">Gull Rock</text>
      </g>
      {/* cartouche */}
      <Ink w={3.2}>
        <path d="M70 128H452V284H70Z" fill={C.ivory} /><path d="M82 140H440V272H82Z" fill="none" strokeWidth="1.8" />
        <path d="M70 128c-18 6-18 26 0 28M452 128c18 6 18 26 0 28M70 284c-18-6-18-26 0-28M452 284c18-6 18-26 0-28" fill={C.brick} />
        <text x="261" y="192" textAnchor="middle" fontFamily="var(--font-title)" fontSize="33" fill={C.brick} stroke="none">The Uncharted World</text>
        <text x="261" y="222" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="21" fill={C.ink} stroke="none">surveyed on foot, and from memory</text>
        <path d="M140 244h242M140 238v12M200.500 240v8M261 238v12M321.500 240v8M382 238v12" strokeWidth="2.2" /><text x="261" y="266" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="13" fill={C.ink} stroke="none">one league, more or less</text>
      </Ink>
      {/* compass rose */}
      <Ink w={2.6}>
        <g transform="translate(1470 840)">
          <circle r="66" fill={C.ivory} /><circle r="56" fill="none" strokeWidth="1.6" strokeDasharray="2 6" />
          {[45, 135, 225, 315].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -48 8 -8H-8Z" fill={C.sand} strokeWidth="2" />)}
          {[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -82 12 -12 0 0Z" fill={a ? C.ink : C.brick} /><path d="M0 -82-12 -12 0 0Z" fill={C.ivory} /></g>)}
          <circle r="7" fill={C.mustard} />
        </g>
      </Ink>
      {/* neatline */}
      <Ink w={3}>
        <rect x="34" y="34" width="1532" height="932" fill="none" strokeWidth="4" /><rect x="50" y="50" width="1500" height="900" fill="none" strokeWidth="2" />
        <path d="M34 42H1566M34 958H1566" strokeWidth="13" strokeDasharray="50 50" strokeLinecap="butt" /><path d="M42 34V966M1558 34V966" strokeWidth="13" strokeDasharray="50 50" strokeLinecap="butt" />
      </Ink>
      {/* folds in the paper */}
      <g opacity=".5"><Shade d="M534 0H546V1000H534Z" o={0.1} /><Shade d="M1066 0H1078V1000H1066Z" o={0.1} /><Shade d="M0 494H1600V504H0Z" o={0.1} /><Shade d="M546 0H700L546 1000Z" fill={C.ivory} o={0.14} /><Shade d="M1078 0H1230L1078 1000Z" fill={C.ivory} o={0.14} /></g>
    </>
  );
}

/* ---------- landmarks, drawn around their own origin ---------- */

export const Landmarks = {
  bellhaven: () => <Ink w={2.6}><path d="M-52 10V-22L-36 -40-20 -22V10Z" fill={C.straw} /><path d="M-20 10V-34L-2 -56 16 -34V10Z" fill={C.brick} /><path d="M16 10V-20L30 -36 46 -20V10Z" fill={C.mist} /><path d="M-10 10v-16h16v16M-42 -8h10v8h-10ZM26 -12h10v9h-10ZM-8 -28h12v10h-12Z" fill={C.night} strokeWidth="2" /><path d="M-66 10H58" /></Ink>,
  railway: () => <Ink w={2.6}><path d="M-46 16C-46 -40 46 -40 46 16Z" fill={C.slate} /><path d="M-24 16C-24 -18 24 -18 24 16Z" fill={C.midnight} /><path d="M-14 16V-2H14V16Z" fill={C.forest} /><circle cy="4" r="6" fill={C.straw} /><path d="M-8 -2v-8h16v8" fill={C.brick} /><circle cx="-14" cy="-52" r="9" fill={C.ivory} /><circle cx="0" cy="-60" r="12" fill={C.ivory} /><circle cx="16" cy="-66" r="9" fill={C.ivory} /></Ink>,
  observatory: () => <Ink w={2.6}><path d="M-60 40-6 -18H8L62 40Z" fill={C.ivory} /><path d="M10 -14 62 40H24Z" fill={C.steel} strokeWidth="2" /><path d="M-30 -14V-40H30V-14Z" fill={C.paper} /><path d="M-30 -40C-30 -78 30 -78 30 -40Z" fill={C.forest} /><path d="M-4 -40C-4 -56 0 -68 8 -68 14 -62 12 -50 12 -40Z" fill={C.straw} strokeWidth="2" /><path d="M4 -56 26 -84" strokeWidth="8" /><path d="M4 -56 26 -84" stroke={C.brick} strokeWidth="3.500" /></Ink>,
  desert: () => <Ink w={2.6}><path d="M-16 14-10 -56 0 -70 10 -56 16 14Z" fill={C.sand} /><path d="M0 -70 10 -56 16 14H4Z" fill={C.ochre} strokeWidth="2" /><path d="M-6 -40h8M-7 -28q5-6 10 0M-8 -14h10" strokeWidth="2" fill="none" /><path d="M-54 14C-30 0 30 4 56 14Z" fill={C.straw} /></Ink>,
  island: () => <Ink w={2.6}><g className="a-spin o-center" style={{ ["--t" as string]: "18s" }}>{Array.from({ length: 10 }, (_, i) => <path key={i} d="M-5 -38H5L7 -28H-7Z" transform={`translate(0 -14) rotate(${i * 36})`} fill={C.mustard} strokeWidth="2.2" />)}<circle cy="-14" r="29" fill={C.mustard} /><circle cy="-14" r="16" fill={C.paper} /><path d="M-16 -14H16M0 -30V2" /></g><path d="M20 20V-24H38V20Z" fill={C.brick} /><path d="M-40 20H52" /></Ink>,
  unmapped: () => <Ink w={2.6}><path d="M-44 16V-24L-15 -36 15 -24 44 -36V4L15 16-15 4Z" fill={C.ivory} /><path d="M-15 -36V4M15 -24V16" /><path d="M-6 -18c0-14 18-12 14 0-2 6-8 4-8 12M0 4v.1" fill="none" stroke={C.brick} strokeWidth="4" /></Ink>,
} as const;

/* ---------- vehicles, facing right ---------- */

export const Vehicles = {
  train: () => <Ink w={2.6}><path d="M-46 6V-14H-18V6ZM-12 6V-20H6V6Z" fill={C.brick} /><path d="M6 6V-12H34C40 -10 40 2 36 6Z" fill={C.forest} /><path d="M24 -12v-12h8v12" fill={C.ink} /><path d="M-40 -8h6v7h-6ZM-28 -8h6v7h-6ZM-8 -14h9v9h-9Z" fill={C.straw} strokeWidth="1.800" />{[-38, -26, -6, 8, 20, 32].map((x) => <circle key={x} cx={x} cy="8" r="5" fill={C.ink} />)}</Ink>,
  ship: () => <Ink w={2.6}><path d="M-44 -2H48L36 18H-32Z" fill={C.ink} /><path d="M-40 6H42" stroke={C.brick} strokeWidth="4" /><path d="M-26 -2V-14H28V-2Z" fill={C.ivory} /><path d="M-8 -14V-36H6V-14ZM12 -14V-32H24V-14Z" fill={C.brick} /><path d="M-8 -30H6M12 -26H24" /></Ink>,
  plane: () => <Ink w={2.6}><path d="M-46 -4C-30 -12 24 -14 40 -4 46 0 44 8 36 10H-20C-34 8 -42 4 -46 -4Z" fill={C.brick} /><path d="M-46 -4-52 -24H-40L-28 -8Z" fill={C.brick} /><path d="M-14 -26H26V-20H-14ZM-18 8H24V14H-18Z" fill={C.mustard} /><path d="M-6 -20V8M16 -20V8" /><path d="M46 -16V16" strokeWidth="4" /><circle cx="4" cy="-14" r="6" fill={C.skinE} /><path d="M-2 14v8M12 14v8" /><circle cx="-2" cy="24" r="4" fill={C.ink} /><circle cx="12" cy="24" r="4" fill={C.ink} /></Ink>,
  foot: () => <Ink w={2.6}><circle cy="-34" r="8" fill={C.skinE} /><path d="M-10 -38c2-8 18-8 20 0Z" fill={C.forest} /><path d="M-10 -24H10L13 4H-13Z" fill={C.mustard} /><path d="M-6 4-9 18M6 4l3 14" /></Ink>,
} as const;

/** A country drawn in pencil, for anyone who looks where there is nothing. */
export function RepublicOfPerhaps() {
  return (
    <g className="pencil" fill="none" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path pathLength="1" d="M516 236C530 196 588 184 622 206 660 214 672 250 650 278 636 316 580 322 552 304 520 296 504 268 516 236Z" fill={C.ivory} />
      <path pathLength="1" d="M560 214C566 240 600 244 596 270S580 296 584 312" stroke={C.ocean} /><path pathLength="1" d="M536 268l10-16 10 16M552 268l8-12 10 12" />
      <path pathLength="1" d="M620 246v.1" strokeWidth="9" stroke={C.brick} />
      <g stroke="none" fill={C.ink} fontFamily="var(--font-hand)" className="pencil-words"><text x="586" y="174" textAnchor="middle" fontSize="27">Republic of Perhaps</text><text x="612" y="236" fontSize="17" textAnchor="middle">Maybe (cap.)</text><text x="606" y="290" fontSize="15">R. Probably</text></g>
    </g>
  );
}

