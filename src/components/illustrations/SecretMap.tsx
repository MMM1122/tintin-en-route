import { Dome, Peak, Pine } from "./Landscapes";
import { ClockTower, Gulls, House, Lighthouse, Sailboat } from "./Town";
import { Pip } from "./Pip";
import { C, Ink, r2, Shade, wobble } from "./kit";

type P = [number, number];

/** A smooth closed line through a ring of points. */
const smooth = (pts: P[]) => {
  const n = pts.length;
  let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const [a, b, c, e] = [pts[(i - 1 + n) % n], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]];
    d += `C${r2(b[0] + (c[0] - a[0]) / 6)} ${r2(b[1] + (c[1] - a[1]) / 6)} ${r2(c[0] - (e[0] - b[0]) / 6)} ${r2(c[1] - (e[1] - b[1]) / 6)} ${r2(c[0])} ${r2(c[1])}`;
  }
  return `${d}Z`;
};

/** The spine of the country, from its western cape to the end of its long southern peninsula. */
const spine: P[] = [
  [440, 372], [448, 318], [478, 256], [534, 200], [610, 170], [690, 168], [762, 194], [812, 244], [834, 310], [820, 376],
  [778, 432], [724, 474], [684, 518], [666, 570], [664, 618],
];
const coast = (() => {
  const rnd = wobble(77);
  const left: P[] = [];
  const right: P[] = [];
  spine.forEach(([x, y], i) => {
    const a = spine[Math.max(0, i - 1)];
    const b = spine[Math.min(spine.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [nx, ny] = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
    const w = i === 0 || i === spine.length - 1 ? 46 : 64;
    left.push([x + nx * (w + rnd.range(-9, 13)), y + ny * (w + rnd.range(-9, 13))]);
    right.push([x - nx * (w + rnd.range(-9, 13)), y - ny * (w + rnd.range(-9, 13))]);
  });
  return smooth([...left, ...right.reverse()]);
})();
const islet = (() => {
  const rnd = wobble(5);
  return smooth(Array.from({ length: 11 }, (_, i) => {
    const t = (i / 11) * Math.PI * 2;
    const r = rnd.range(72, 88);
    return [664 + Math.cos(t) * r * 1.08, 790 + Math.sin(t) * r * 0.86] as P;
  }));
})();

const swell = (() => {
  const rnd = wobble(12);
  return Array.from({ length: 44 }, () => `M${rnd.range(20, 900)} ${rnd.range(30, 880)}q9-9 18 0t18 0`).join("");
})();

/** The territory itself. Only from far enough away does its shape mean anything. */
export function SecretMap() {
  return (
    <>
      <rect width="1600" height="900" fill={C.sky} />
      <path d={swell} fill="none" stroke={C.sea} strokeWidth="3" strokeLinecap="round" opacity=".55" />
      <g fill="none" stroke={C.mist} strokeLinejoin="round"><path d={coast} strokeWidth="78" opacity=".55" /><path d={islet} strokeWidth="78" opacity=".55" /></g>
      <g fill="none" stroke={C.snow} strokeLinejoin="round"><path d={coast} strokeWidth="36" opacity=".8" /><path d={islet} strokeWidth="36" opacity=".8" /></g>
      <Ink w={3.4}><path d={coast} fill={C.sage} /><path d={islet} fill={C.sage} /></Ink>
      <g fill="none" stroke={C.straw} strokeWidth="6" opacity=".9"><path d={coast} transform="translate(9 5) scale(.988)" /></g>

      {/* the river, which turns round and has another look */}
      <path d="M872 330C834 318 800 330 792 352S820 388 836 370 822 330 796 300 770 262 772 236" fill="none" stroke={C.ink} strokeWidth="17" strokeLinecap="round" />
      <path d="M876 331C834 318 800 330 792 352S820 388 836 370 822 330 796 300 770 262 772 236" fill="none" stroke={C.ocean} strokeWidth="11" strokeLinecap="round" />

      <Ink w={2.4}>
        <Peak x={668} y={206} w={104} h={92} fill={C.slate} seed={4} /><Peak x={742} y={214} w={78} h={66} fill={C.steel} seed={9} />
        {/* the railway, on its own viaduct */}
        <path d="M596 224C660 246 736 232 796 268" fill="none" strokeWidth="5" /><path d="M596 224C660 246 736 232 796 268" fill="none" strokeWidth="13" strokeDasharray="2.500 9" strokeLinecap="butt" />
        <g transform="translate(690 236) rotate(1)"><path d="M-40 0v-20h26V0ZM-10 0v-20h26V0Z" fill={C.brick} /><path d="M20 0v-24h12v8h18V0Z" fill={C.forest} /><path d="M44-16v-10h6v10" fill={C.ink} /><g fill={C.ink}><circle cx="-32" r="4" /><circle cx="-20" r="4" /><circle cx="-2" r="4" /><circle cx="10" r="4" /><circle cx="28" r="4.500" /><circle cx="44" r="4.500" /></g><g fill={C.snow} strokeWidth="1.800"><circle cx="42" cy="-36" r="7" /><circle cx="30" cy="-46" r="9" /><circle cx="13" cy="-53" r="11" /></g></g>
        {/* the harbour */}
        <House x={536} base={196} w={30} h={34} wall={C.rose} roof={C.brick} detail={false} rows={2} /><House x={568} base={190} w={28} h={42} wall={C.straw} roof={C.slate} kind="stepped" detail={false} rows={2} /><House x={504} base={210} w={30} h={30} wall={C.ivory} roof={C.forest} detail={false} rows={2} />
        <path d="M524 150 486 122M534 142 498 114" strokeWidth="4.500" /><g transform="translate(446 112)"><Sailboat x={0} y={0} s={0.42} /></g>
        <Lighthouse x={596} y={148} s={0.3} lit={false} />
        {/* the door in the hill */}
        <path d="M394 372C398 316 424 286 458 288S506 324 508 380Z" fill={C.forest} /><Shade d="M476 294C498 314 506 346 508 380H480Z" />
        <path d="M430 376v-42a19 19 0 0 1 38 0v42Z" fill={C.night} /><path d="M430 376v-42q0-12 8-17l-16 14v50Z" fill={C.brick} /><path d="M452 376l12 24M446 376l-6 26" stroke={C.sand} strokeWidth="5" />
        <path d="M438 370v-32a11 11 0 0 1 22 0v32Z" fill={C.straw} stroke="none" opacity=".8" />
        {[[500, 278], [524, 262], [492, 256]].map(([x, y]) => <Pine key={x} x={x} y={y} s={0.42} snow={false} />)}
        {/* the southern forest and the clock */}
        {[[748, 470], [772, 452], [716, 498], [738, 496], [700, 520], [792, 434], [766, 474]].map(([x, y]) => <Pine key={`${x}${y}`} x={x} y={y} s={0.46} snow={false} fill={C.forest} />)}
        <g transform="translate(664 616) scale(.36)"><ClockTower x={0} base={0} hands={[11, 58]} /></g>
        <path d="M688 604h34v14h-34ZM612 598h24v18h-24Z" fill={C.paper} /><path d="M684 604l21-16 21 16ZM608 598l16-14 16 14Z" fill={C.brick} />
        {/* the light left on */}
        <g transform="translate(664 812)"><Dome x={0} y={0} s={0.34} /></g><Pine x={606} y={820} s={0.4} snow={false} /><Pine x={722} y={824} s={0.36} snow={false} />
      </Ink>
      <path d="M590 712l5 14 15 1-12 9 4 15-12-9-12 9 4-15-12-9 15-1Z" fill={C.straw} stroke={C.ink} strokeWidth="2.400" strokeLinejoin="round" />

      {/* somebody has already been here */}
      <Ink w={3}><g className="a-bob" style={{ ["--t" as string]: "5s" }}><path d="M232 640H392C382 684 356 700 312 700S242 682 232 640Z" fill={C.brick} /><path d="M240 658H384" stroke={C.ivory} strokeWidth="5" /><path d="M356 636 414 700M414 700l16 8-6 10-16-8Z" fill={C.oak} strokeWidth="5" /></g></Ink>
      <g className="a-bob" style={{ ["--t" as string]: "5s" }}><g transform="translate(244 548) scale(.72)"><Pip pose="alert" wag /></g><path d="M236 640H388" stroke={C.ink} strokeWidth="7" strokeLinecap="round" /></g>
      <Gulls at={[[300, 210], [352, 244], [900, 120], [892, 742], [250, 420]]} s={0.9} />
      <Compass />
    </>
  );
}

const Compass = () => (
  <g transform="translate(176 182)"><Ink w={2.6}>
    <circle r="66" fill={C.ivory} /><circle r="54" fill="none" strokeWidth="1.600" /><path d="M0-86 12-12 86 0 12 12 0 86-12 12-86 0-12-12Z" fill={C.brick} /><path d="M0-86 12-12 0 0ZM86 0 12 12 0 0ZM0 86-12 12 0 0ZM-86 0-12-12 0 0Z" fill={C.paper} /></Ink>
    <text y="-100" textAnchor="middle" fontFamily="var(--font-title)" fontSize="30" fill={C.ink}>?</text></g>
);

/** What is there before anyone has looked properly: paper, folds and somebody's rubbed-out pencil. */
export const BlankPaper = () => (
  <>
    <rect width="1600" height="900" fill={C.ivory} />
    <g fill="none" stroke={C.steel} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 13" opacity=".7"><path d="M60 700C240 560 300 720 460 660S900 760 1100 640 1400 700 1560 560" /><path d="M900 80C1040 160 1200 60 1340 150S1500 240 1580 180" /><path d="M120 470q90-70 200-20" /></g>
    <g stroke={C.sand} strokeWidth="3"><path d="M400 0V900M800 0V900M1200 0V900M0 450H1600" /></g>
    <Shade d="M400 0h26V900h-26ZM1200 0h26V900h-26Z" o={0.045} /><Shade d="M800 0h-26V900h26ZM0 450H1600v22H0Z" o={0.04} />
  </>
);
