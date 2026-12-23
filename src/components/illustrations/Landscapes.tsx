import { C, Hatch, Ink, r2, Shade, wobble } from "./kit";

export const Pine = ({ x, y, s = 1, snow = true, fill = C.moss as string }: { x: number; y: number; s?: number; snow?: boolean; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-7 0V-24H7V0Z" fill={C.umber} />
    <path d="M0 -168 26 -118 14 -120 40 -72 24 -75 54 -20H-54L-24 -75 -40 -72 -14 -120 -26 -118Z" fill={fill} />
    <Shade d="M0 -168 26 -118 14 -120 40 -72 24 -75 54 -20H8Z" />
    {snow && <path d="M0 -168 26 -118C16 -126 8 -118 0 -124 -8 -118 -16 -126 -26 -118ZM-40 -72-20 -108C-14 -100 -6 -106 0 -100 8 -108 14 -100 20 -108L40 -72C28 -82 14 -72 4 -80-8 -72-26 -82-40 -72ZM-54 -20-32 -58C-22 -50-10 -56 0 -48 12 -56 22 -50 32 -58L54 -20C34 -32 18 -20 2 -28-16 -20-34 -32-54 -20Z" fill={C.snow} strokeWidth="2" />}
  </g>
);

/** A mountain with one lit face, one hatched face and a ragged snow line. */
export const Peak = ({ x, y, w, h, fill = C.slate as string, snow = 0.42, seed = 1 }: { x: number; y: number; w: number; h: number; fill?: string; snow?: number; seed?: number }) => {
  const rnd = wobble(seed * 131);
  const ax = r2(x + w * rnd.range(0.42, 0.56));
  const top = y - h;
  const at = (side: -1 | 1, f: number) => [r2(ax + (side < 0 ? (x - ax) : (x + w - ax)) * f), r2(top + h * f)];
  const [lx, ly] = at(-1, snow);
  const [rx, ry] = at(1, snow);
  const span = rx - lx;
  const teeth = [0.16, 0.3, 0.44, 0.58, 0.72, 0.86].map((f, i) => `${r2(lx + span * f)} ${r2(ly + (ry - ly) * f + (i % 2 ? -h * 0.05 : h * 0.09))}`).join(" L");
  const spine = `L${r2(ax + w * 0.05)} ${r2(top + h * 0.3)} L${r2(ax - w * 0.03)} ${r2(top + h * 0.55)} L${r2(ax + w * 0.08)} ${y}`;
  return (
    <g>
      <path d={`M${x} ${y} L${ax} ${top} L${x + w} ${y}Z`} fill={fill} />
      <path d={`M${lx} ${ly} L${ax} ${top} L${rx} ${ry} L${teeth.split(" L").reverse().join(" L")}Z`} fill={C.snow} strokeWidth="2.2" />
      <Shade d={`M${ax} ${top}${spine} H${x + w}Z`} o={0.26} />
      <Hatch d={`M${ax} ${top}${spine} H${r2(x + w * 0.86)} L${r2(ax + w * 0.18)} ${r2(top + h * 0.62)}Z`} o={0.28} />
    </g>
  );
};

export const Stars = ({ n, w, h, seed = 3, y0 = 0 }: { n: number; w: number; h: number; seed?: number; y0?: number }) => {
  const rnd = wobble(seed);
  return (
    <g fill={C.ivory}>
      {Array.from({ length: n }, (_, i) => {
        const x = rnd.range(0, w);
        const y = r2(y0 + rnd.next() * rnd.next() * h);
        const s = rnd.range(1, 3);
        return i % 9 === 0
          ? <path key={i} d={`M${x} ${r2(y - s * 3.4)}l${s} ${r2(s * 2.4)} ${r2(s * 2.4)} ${s}-${r2(s * 2.4)} ${s}-${s} ${r2(s * 2.4)}-${s}-${r2(s * 2.4)}-${r2(s * 2.4)}-${s} ${r2(s * 2.4)}-${s}Z`} />
          : <circle key={i} cx={x} cy={y} r={r2(s * 0.8)} />;
      })}
    </g>
  );
};

const Carriage = ({ x, lit = [1, 1, 1, 1, 1], color = C.brick as string, label }: { x: number; lit?: number[]; color?: string; label?: string }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M-10 -10H0M214 -10h10" strokeWidth="6" />
    <path d="M0 -96H214V-8H0Z" fill={color} /><path d="M-4 -96C10 -116 204 -116 218 -96Z" fill={C.ink} /><path d="M0 -40H214" stroke={C.mustard} strokeWidth="3" />
    {lit.map((on, i) => <rect key={i} x={12 + i * 40} y="-86" width="28" height="34" fill={on ? C.straw : C.midnight} strokeWidth="2.4" />)}
    {label && <text x="107" y="-20" textAnchor="middle" fontFamily="var(--font-title)" fontSize="16" fill={C.straw} stroke="none">{label}</text>}
    {[34, 66, 148, 180].map((w) => <g key={w}><circle cx={w} cy="0" r="13" fill={C.ink} /><circle cx={w} cy="0" r="4" fill={C.steel} stroke="none" /></g>)}
  </g>
);

/** Train No. 9, facing right. Rails at y = 14. About 1170 long, funnel at the right-hand end. */
export function NightTrain() {
  return (
    <Ink w={3}>
      <Carriage x={0} color={C.moss} lit={[0, 0, 1, 0, 0]} label="MAIL" /><Carriage x={228} lit={[1, 1, 0, 1, 1]} /><Carriage x={456} lit={[1, 0, 1, 1, 0]} />
      <path d="M684 -80H780V-8H684Z" fill={C.ink} /><path d="M684 -80c12-16 20-6 32-14s24 10 38 0 16 4 26 14Z" fill={C.midnight} />
      {/* cab and boiler */}
      <path d="M790 -128H872V-8H790Z" fill={C.forest} /><path d="M780 -128C790 -146 872 -146 882 -128Z" fill={C.ink} /><rect x="804" y="-114" width="42" height="40" fill={C.straw} />
      <path d="M822 -74c-2-16 4-26 14-24 9 2 8 14 4 24Z" fill={C.ink} />
      <path d="M872 -104H1066C1078 -94 1078 -44 1066 -34H872Z" fill={C.forest} /><path d="M910 -104V-34M960 -104V-34M1014 -104V-34" stroke={C.mustard} strokeWidth="5" />
      <Shade d="M872 -58H1072L1066 -34H872Z" /><path d="M872 -88H1064" stroke={C.sage} strokeWidth="4" />
      <path d="M924 -104c0-22 34-22 34 0Z" fill={C.mustard} /><path d="M976 -104c0-16 26-16 26 0Z" fill={C.brick} />
      <path d="M1024 -104 1018 -156H1060L1052 -104Z" fill={C.ink} /><path d="M1010 -156H1068V-168H1010Z" fill={C.brick} />
      <path d="M1066 -90h14v40h-14Z" fill={C.brick} /><circle cx="1088" cy="-86" r="11" fill={C.straw} /><path d="M1098 -92 1420 -150V-20L1098 -80Z" fill={C.straw} opacity=".28" stroke="none" />
      <path d="M784 -34H1080L1112 6H1076L1062 -14H784Z" fill={C.brick} /><text x="838" y="-46" textAnchor="middle" fontFamily="var(--font-title)" fontSize="26" fill={C.straw} stroke="none">9</text>
      {[838, 908, 978].map((x) => <g key={x}><circle cx={x} cy="-12" r="27" fill={C.ink} /><circle cx={x} cy="-12" r="20" fill={C.brick} strokeWidth="2" /><path d={`M${x - 20} -12h40M${x} -32v40M${x - 14} -26l28 28M${x + 14} -26l-28 28`} strokeWidth="2.4" /></g>)}
      <path d="M838 -4H978" strokeWidth="8" /><path d="M838 -4H978" stroke={C.steel} strokeWidth="4" />
      {[704, 742, 1032, 1062].map((x) => <circle key={x} cx={x} cy="0" r="14" fill={C.ink} />)}
    </Ink>
  );
}

/** Hero: the midnight train crossing the viaduct below Mount Aldric. */
export function RailwayArt({ still = false }: { still?: boolean }) {
  const smoke = [[1330, 372, 26], [1290, 340, 36], [1236, 312, 46], [1166, 290, 56], [1080, 276, 66], [978, 270, 74], [860, 276, 78], [734, 292, 74], [610, 312, 64], [500, 330, 50], [412, 342, 34]];
  return (
    <>
      <rect width="1600" height="900" fill={C.midnight} />
      <path d="M0 180C360 130 700 210 1060 168S1460 150 1600 176V900H0Z" fill={C.night} /><path d="M0 330C360 290 700 360 1060 318S1460 300 1600 326V900H0Z" fill="#2B4A62" />
      <Stars n={120} w={1600} h={520} seed={12} />
      <circle cx="330" cy="190" r="86" fill={C.ivory} stroke={C.ink} strokeWidth="3" /><path d="M296 150a20 20 0 1 0 .1 0M356 206a13 13 0 1 0 .1 0M330 236a8 8 0 1 0 .1 0" fill={C.sand} opacity=".8" />
      <Ink w={3}>
        <Peak x={-120} y={640} w={560} h={330} fill={C.slate} seed={2} /><Peak x={980} y={640} w={700} h={470} fill={C.slate} seed={5} /><Peak x={330} y={640} w={640} h={400} fill="#5F7787" seed={9} snow={0.5} /><Peak x={760} y={660} w={470} h={250} fill={C.steel} seed={14} snow={0.55} />
        {/* smoke, printed in one piece */}
        <g fill={C.mist} strokeWidth="0">{smoke.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + 3} fill={C.ink} />)}{smoke.map(([x, y, r], i) => <circle key={`f${i}`} cx={x} cy={y} r={r} />)}{smoke.map(([x, y, r], i) => <circle key={`s${i}`} cx={x + r * 0.16} cy={y - r * 0.18} r={r * 0.72} fill={C.snow} />)}</g>
        {/* valley and viaduct */}
        <path d="M0 640C300 600 520 680 800 660S1300 610 1600 640V900H0Z" fill={C.snow} /><path d="M0 760C300 700 620 800 900 780S1400 730 1600 770V900H0Z" fill={C.mist} />
        <path d="M-10 552H1610V590H-10Z" fill={C.sand} /><path d="M-10 552H1610" strokeWidth="6" />
        {Array.from({ length: 9 }, (_, i) => {
          const x = i * 196 - 50;
          const deep = 760 + Math.sin(i * 0.8) * 34;
          return <g key={i}><path d={`M${x} 590H${x + 46}V${r2(deep)}H${x - 6}Z`} fill={C.sand} /><Shade d={`M${x + 28} 590H${x + 46}V${r2(deep)}H${x + 26}Z`} /><path d={`M${x + 46} 690V660C${x + 50} 606 ${x + 190} 606 ${x + 196} 660V690`} fill="none" /><path d={`M${x + 46} 590V662C${x + 50} 608 ${x + 190} 608 ${x + 196} 662V590Z`} fill={C.sand} /><Hatch d={`M${x + 46} 590V662C${x + 50} 608 ${x + 190} 608 ${x + 196} 662V590Z`} o={0.25} /></g>;
        })}
        <g className={still ? undefined : "train-in"}><g transform="translate(238 538)"><NightTrain /></g></g>
        <Pine x={90} y={880} s={1.7} /><Pine x={230} y={905} s={1.25} /><Pine x={1500} y={890} s={1.9} /><Pine x={1370} y={910} s={1.2} /><Pine x={1240} y={905} s={0.8} /><Pine x={360} y={905} s={0.7} />
      </Ink>
      {!still && <g fill={C.ivory} className="weather-fall" style={{ ["--fall" as string]: "9s" }}>{(() => { const r = wobble(8); return Array.from({ length: 90 }, (_, i) => <circle key={i} cx={r.range(0, 1600)} cy={r.range(-220, 900)} r={r.range(1.6, 5)} />); })()}</g>}
    </>
  );
}

/** Hero: the observatory on its summit. The sky does most of the talking. */
export function ObservatorySky() {
  return (
    <>
      <rect width="1600" height="900" fill={C.midnight} />
      <path d="M0 520C380 440 760 560 1120 486S1480 470 1600 500V900H0Z" fill={C.night} /><path d="M0 640C380 580 760 680 1120 610S1480 600 1600 624V900H0Z" fill="#2B4A62" />
      <path d="M-40 420C260 300 520 260 760 130S1240 -60 1400 -80L1560 20C1300 60 1080 180 880 290S320 470 -40 560Z" fill="#30506B" opacity=".65" />
      <path d="M-40 470C300 350 560 300 800 180S1280 10 1460 -30" fill="none" stroke={C.ocean} strokeWidth="30" opacity=".16" />
      <Stars n={330} w={1600} h={980} seed={29} />
      {/* star trails about the pole */}
      <g fill="none" stroke={C.ocean} strokeWidth="1.8" opacity=".5">
        {[90, 140, 196, 258, 326, 400, 480].map((r, i) => <circle key={r} cx="470" cy="210" r={r} strokeDasharray={`${40 + i * 22} ${70 + i * 34}`} strokeDashoffset={i * 57} />)}
      </g>
    </>
  );
}

export function Dish({ x, y, s = 1, tilt = -28 }: { x: number; y: number; s?: number; tilt?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-70 0 0 -120 70 0M-44 -44H44M-70 0 44 -44M70 0-44 -44" fill="none" strokeWidth="6" /><path d="M-22 -120H22L14 -150H-14Z" fill={C.steel} />
      <g transform={`rotate(${tilt} 0 -160)`}>
        <path d="M-150 -196C-120 -110 120 -110 150 -196Z" fill={C.ivory} /><Shade d="M20 -132C90 -138 136 -160 150 -196H70C64 -170 46 -146 20 -132Z" /><path d="M-100 -196C-90 -160 -60 -136 -30 -132M-40 -196C-38 -166 -24 -140 0 -131M40 -196C38 -166 24 -140 0 -131" fill="none" strokeWidth="2" />
        <ellipse cx="0" cy="-196" rx="150" ry="24" fill={C.mist} /><path d="M-120 -194 0 -292 120 -194M0 -292V-196" fill="none" strokeWidth="4" /><circle cx="0" cy="-296" r="11" fill={C.brick} />
      </g>
    </g>
  );
}

export function Dome({ x, y, s = 1, lit = true }: { x: number; y: number; s?: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-190 0V-150H190V0Z" fill={C.paper} /><Shade d="M90 -150H190V0H90Z" /><Hatch d="M140 -150H190V0H140Z" o={0.3} />
      <path d="M-206 -150H206V-170H-206Z" fill={C.sand} />
      <path d="M-190 -170C-190 -390 190 -390 190 -170Z" fill={C.forest} /><Shade d="M60 -322C140 -300 190 -240 190 -170H96C96 -230 86 -290 60 -322Z" /><path d="M-120 -170C-120 -250 -96 -310 -60 -326M126 -170C126 -240 104 -296 70 -320" fill="none" strokeWidth="2.4" />
      <path d="M-34 -170C-40 -260 -26 -340 6 -350 34 -344 40 -260 34 -170Z" fill={lit ? C.straw : C.midnight} /><path d="M2 -350V-170" strokeWidth="2.4" />
      <g transform="rotate(24 0 -200)"><path d="M-15 -372H15V-190H-15Z" fill={C.brick} /><path d="M-20 -386H20V-368H-20Z" fill={C.mustard} /><path d="M-15 -300H15" stroke={C.mustard} strokeWidth="5" /></g>
      {[-140, 118].map((wx) => <g key={wx}><path d={`M${wx - 17} -50v-44a17 17 0 0 1 34 0v44Z`} fill={lit ? C.straw : C.midnight} /><path d={`M${wx} -110v60M${wx - 17} -80h34`} strokeWidth="2.4" /></g>)}
      <path d="M-34 0V-86A34 34 0 0 1 34 -86V0Z" fill={C.brick} /><circle cx="20" cy="-44" r="5" fill={C.mustard} strokeWidth="2" /><path d="M0 -118V0" strokeWidth="2.4" />
      <path d="M-60 0H60V12H-60Z" fill={C.sand} />
    </g>
  );
}

export function ObservatoryArt() {
  return (
    <>
      <ObservatorySky />
      <Ink w={3}>
        <Peak x={-200} y={900} w={760} h={420} fill={C.slate} seed={3} /><Peak x={1080} y={900} w={760} h={360} fill={C.slate} seed={8} />
        <path d="M120 900C330 800 420 730 560 716H1090C1250 730 1350 810 1520 900Z" fill={C.snow} /><Hatch d="M900 716H1090C1250 730 1350 810 1520 900H1140C1100 830 1010 760 900 716Z" o={0.22} />
        <Dome x={760} y={724} /><Dish x={1120} y={742} s={0.95} />
      </Ink>
    </>
  );
}

export function DesertArt() {
  return (
    <>
      <rect width="1600" height="900" fill={C.peach} /><path d="M0 150C400 110 900 190 1600 130V900H0Z" fill={C.straw} /><path d="M0 300C400 270 900 330 1600 280V900H0Z" fill={C.mustard} />
      <Ink w={3.2}>
        <circle cx="1130" cy="300" r="120" fill={C.ivory} />
        <path d="M0 520C240 440 420 420 640 480S1140 560 1600 420V900H0Z" fill="#CE8F3E" /><path d="M640 480C760 512 900 530 1060 520 900 600 700 620 520 620Z" fill={C.ochre} stroke="none" />
        {/* a ruined signal tower, buried to the shoulders */}
        <g transform="translate(470 470)"><path d="M-110 90 -84 -190H84L110 90Z" fill={C.sand} /><Shade d="M30 -190H84L110 90H40Z" /><path d="M-96 -190h40v-34h36v34h40v-34h36v34h40v26H-96Z" fill={C.sand} /><circle cx="0" cy="-90" r="42" fill={C.brick} /><path d="M0 -90m-22 0a22 22 0 1 1 22 22 13 13 0 1 1 13-13M-60 -6h30l10-18 14 32 14-32 10 18h30" fill="none" /></g>
        <path d="M0 640C360 560 640 700 1000 640S1420 560 1600 590V900H0Z" fill={C.ochre} /><Hatch d="M1000 640C1200 606 1420 560 1600 590V700C1400 640 1180 660 1000 640Z" o={0.4} />
        <path d="M0 800C400 700 900 840 1600 720V900H0Z" fill={C.walnut} />
        {/* expedition of three, one of them a camel */}
        <g transform="translate(980 632)"><path d="M0 0V-44C-6 -70 12 -80 24 -66 34 -88 52 -84 58 -62 72 -60 78 -44 76 0H64V-34H18V0Z" fill={C.oak} /><path d="M76 -46C90 -50 92 -76 88 -90l22-2c4 8-2 14-10 14-2 22-8 38-24 44Z" fill={C.oak} /><path d="M-40 0v-46c0-14 20-14 20 0V0Z" fill={C.brick} /><circle cx="-30" cy="-60" r="9" fill={C.skinE} /><path d="M-46 -64h32l-8-10h-16Z" fill={C.ivory} /></g>
      </Ink>
    </>
  );
}

export function IslandArt() {
  const gear = (cx: number, cy: number, r: number, n: number, fill: string, t: string) => (
    <g transform={`translate(${cx} ${cy})`}><g className="a-spin o-center" style={{ ["--t" as string]: t }}>
      {Array.from({ length: n }, (_, i) => <path key={i} d={`M-9 ${-r - 14}H9L13 ${-r + 4}H-13Z`} transform={`rotate(${r2((360 / n) * i)})`} fill={fill} />)}
      <circle r={r} fill={fill} /><circle r={r * 0.62} fill="none" /><circle r={r * 0.2} fill={C.ink} />{[0, 60, 120].map((a) => <path key={a} d={`M${-r * 0.62} 0H${r * 0.62}`} transform={`rotate(${a})`} strokeWidth="6" />)}
    </g></g>
  );
  return (
    <>
      <rect width="1600" height="900" fill={C.mist} /><path d="M0 200C400 160 900 240 1600 180V900H0Z" fill={C.sky} /><path d="M0 560H1600V900H0Z" fill={C.sea} />
      <Ink w={3.2}>
        <path d="M300 230c14-30 60-30 74-6 30-14 60 2 62 24H250c0-18 24-28 50-18Z" fill={C.ivory} /><path d="M1240 150c14-26 52-26 64-4 26-12 54 2 56 20h-170c2-16 24-26 50-16Z" fill={C.ivory} />
        <path d="M350 600C420 470 540 420 640 400 760 330 980 330 1060 430 1180 460 1240 530 1280 600Z" fill={C.forest} />
        {gear(640, 330, 104, 14, C.mustard, "24s")}{gear(858, 270, 72, 10, C.brick, "17s")}{gear(1010, 370, 92, 12, C.steel, "21s")}
        <path d="M520 600V470H1130V600Z" fill={C.sand} />{[560, 650, 740, 830, 920, 1010].map((x) => <path key={x} d={`M${x} 560v-34a20 20 0 0 1 40 0v34Z`} fill={C.night} />)}
        <path d="M792 600V360H880V600Z" fill={C.paper} /><circle cx="836" cy="420" r="34" fill={C.ivory} /><path d="M836 420V396M836 420l16 8" strokeWidth="5" /><path d="M780 360H892L836 280Z" fill={C.moss} />
        <path d="M560 470V390H600V470ZM1070 470V400H1106V470Z" fill={C.brickDark} />
        <path d="M300 600C500 572 1140 572 1330 600 1300 640 340 640 300 600Z" fill={C.straw} />
      </Ink>
      <g stroke={C.ivory} strokeWidth="4" strokeLinecap="round" opacity=".7"><path d="M120 690h120M420 720h200M900 700h160M1240 740h180M260 800h160M720 820h220M1160 830h120" /></g>
    </>
  );
}

export function UnmappedArt() {
  return (
    <>
      <rect width="1600" height="900" fill={C.ivory} />
      <g fill="none" stroke={C.steel} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 14">
        <path d="M120 640C300 420 520 480 700 380S1060 160 1240 260 1500 520 1480 700" /><path d="M300 760C500 620 760 700 900 580S1180 420 1300 520" /><path d="M540 300l60-90 50 70 40-60 80 120" />
      </g>
      <g fill="none" stroke={C.ink} strokeWidth="4" strokeLinejoin="round"><path d="M700 640 860 520 1020 640 1180 520V760L1020 880 860 760 700 880Z" fill={C.paper} /><path d="M860 520V760M1020 640V880" /></g>
    </>
  );
}
