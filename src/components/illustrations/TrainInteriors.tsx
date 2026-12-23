import { registerRows } from "@/content/cases/missing-telegram";
import { C, Hatch, Ink, Shade, wobble } from "./kit";
import { Peak, Pine, Stars } from "./Landscapes";

function SnowView({ x, y, w, h, id, seed = 4, frost = true }: { x: number; y: number; w: number; h: number; id: string; seed?: number; frost?: boolean }) {
  const r = wobble(seed);
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} rx="10" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={C.midnight} /><rect x={x} y={y + h * 0.4} width={w} height={h} fill={C.night} />
        <g transform={`translate(${x} ${y})`}><Stars n={36} w={w} h={h * 0.7} seed={seed} /></g>
        <Ink w={2.4}><Peak x={x - 40} y={y + h * 0.86} w={w * 0.8} h={h * 0.56} seed={seed} /><Peak x={x + w * 0.4} y={y + h * 0.86} w={w * 0.8} h={h * 0.42} fill={C.steel} seed={seed + 3} />
          <path d={`M${x - 5} ${y + h * 0.82}q${w * 0.5} ${-h * 0.08} ${w + 10} ${h * 0.02}V${y + h + 5}H${x - 5}Z`} fill={C.snow} /><Pine x={x + w * 0.22} y={y + h * 0.98} s={h / 520} /><Pine x={x + w * 0.8} y={y + h * 1.02} s={h / 400} /></Ink>
        <g fill={C.ivory} className="weather-fall" style={{ ["--fall" as string]: "8s" }}>{Array.from({ length: 34 }, (_, i) => <circle key={i} cx={r.range(x, x + w)} cy={r.range(y - 220, y + h)} r={r.range(1.6, 4)} />)}</g>
        {frost && <g fill="none" stroke={C.ivory} strokeWidth="2.4" strokeLinecap="round" opacity=".85">
          {[[x, y + h, 1, -1], [x + w, y + h, -1, -1], [x, y, 1, 1], [x + w, y, -1, 1]].map(([fx, fy, sx, sy], i) => <g key={i} transform={`translate(${fx} ${fy}) scale(${sx * (h / 330)} ${sy * (h / 330)})`}><path d="M0 0C24 30 52 40 92 42M0 0C14 40 18 66 14 100M0 0C34 14 60 12 96 4M22 26l4 18M40 35l2 20M58 40l0 16M12 50l14 6M15 72l14 4M34 12l10-12M58 12l12-10" /></g>)}
        </g>}
      </g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="none" stroke={C.ink} strokeWidth="3.500" />
    </g>
  );
}

const Panelling = ({ top = 60, bottom = 720, tint = C.oak as string }: { top?: number; bottom?: number; tint?: string }) => (
  <Ink w={3}>
    <path d={`M0 0H1600V${bottom}H0Z`} fill={tint} />
    <path d={`M0 0H1600V${top}H0Z`} fill={C.ivory} /><path d={`M0 ${top}H1600v14H0Z`} fill={C.mustard} />
  </Ink>
);

/** Compartment 4. The bench, the window, the table and a great deal of worry. */
export function CompartmentArt() {
  return (
    <>
      <Panelling />
      <g stroke={C.walnut} strokeWidth="2.4" fill="none"><path d="M40 96H470V560H40ZM1130 96H1310V560H1130ZM60 116H450V330H60ZM1150 116H1290V330H1150Z" /></g>
      <SnowView x={548} y={130} w={504} h={330} id="tr-c4" seed={21} />
      <Ink w={3.2}>
        <path d="M524 106H1076V484H524ZM548 130V460H1052V130Z" fill={C.walnut} fillRule="evenodd" /><path d="M508 484H1092V506H508Z" fill={C.walnut} />
        <path d="M800 130V460" strokeWidth="9" stroke={C.walnut} /><path d="M524 96H590C586 220 570 320 530 420V96ZM1076 96H1010C1014 220 1030 320 1070 420V96Z" fill={C.forest} /><path d="M550 100C550 200 544 290 532 380M1050 100C1050 200 1056 290 1068 380" fill="none" strokeWidth="2" />
        {/* luggage rack */}
        <path d="M60 176H460M1140 176H1300" strokeWidth="7" stroke={C.mustard} /><path d="M90 176V96M430 176V96M1164 176V96M1276 176V96" strokeWidth="4" /><path d="M120 172V112H280V172Z" fill={C.brick} /><path d="M180 112v-10h40v10M120 134H280" fill="none" /><path d="M296 172V124H404V172Z" fill={C.straw} /><path d="M320 124V172M380 124V172" stroke={C.umber} strokeWidth="6" />
        <path d="M120 226H300M120 226V300H300V226" fill={C.ivory} /><path d="M132 288l40-40 26 22 30-36 60 54Z" fill={C.sea} strokeWidth="2.2" />
        {/* wall lamp */}
        <path d="M490 250V216" strokeWidth="5" /><path d="M466 256H514L504 216H476Z" fill={C.straw} />
        {/* seats */}
        <path d="M-10 420C80 396 260 396 330 420L352 640H-10Z" fill={C.brick} /><path d="M-10 420C80 396 260 396 330 420L334 452C260 430 80 430-10 452Z" fill={C.ivory} /><path d="M110 444V640M222 442V640" strokeWidth="2.2" /><path d="M-10 636H400C420 636 424 706 404 720H-10Z" fill={C.brick} /><Shade d="M-10 690H414L404 720H-10Z" />
        <path d="M1110 420C1180 396 1260 396 1320 420V640H1090Z" fill={C.brick} /><path d="M1110 420C1180 396 1260 396 1320 420V452C1260 430 1180 430 1107 452Z" fill={C.ivory} /><path d="M1210 444V640" strokeWidth="2.2" /><path d="M1050 636H1330V720H1046C1034 706 1034 650 1050 636Z" fill={C.brick} /><Shade d="M1042 690H1330V720H1046Z" />
        <path d="M0 720H1600V900H0Z" fill={C.umber} /><path d="M0 720H400V758H0ZM1050 720H1330V758H1050Z" fill={C.walnut} />
        <path d="M430 900C450 800 520 760 800 760S1010 800 1030 900Z" fill={C.moss} /><path d="M470 900C490 820 560 786 800 786S980 820 994 900" fill="none" stroke={C.mustard} strokeWidth="4" />
      </Ink>
      <Hatch d="M0 74H40V420H0Z" o={0.35} />
      <Shade d="M524 506H1076L1160 720H440Z" fill={C.ivory} o={0.12} />
    </>
  );
}
export const FoldingTable = () => (
  <Ink w={3.2}><path d="M560 636H1000L1040 676H520Z" fill={C.oak} /><path d="M520 676H1040V694H520Z" fill={C.walnut} /><path d="M764 694V840M796 694V840" strokeWidth="8" /><path d="M720 850H840L820 834H740Z" fill={C.ink} /></Ink>
);
export const SeatedCase = () => (
  <Ink w={3}>
    <path d="M590 566H764V656H590Z" fill={C.oak} /><path d="M640 566v-14c0-10 74-10 74 0v14" fill="none" strokeWidth="6" /><path d="M590 566H764V604C720 616 634 616 590 604Z" fill={C.walnut} /><path d="M662 594h30v26h-30Z" fill={C.mustard} strokeWidth="2.4" /><path d="M677 602v8" strokeWidth="4" /><Hatch d="M740 604H764V656H740Z" />
  </Ink>
);
export const TableEnvelope = () => (
  <Ink w={2.8}><path d="M820 668 842 630 980 636 984 672Z" fill={C.ivory} /><path d="M842 630 908 656 980 636" fill="none" strokeWidth="2.2" /><path d="M852 660q14 5 30 1" stroke={C.forest} strokeWidth="6" fill="none" /></Ink>
);
export const BoltedDoor = () => (
  <Ink w={3.2}>
    <path d="M1340 90H1580V760H1340Z" fill={C.walnut} /><path d="M1362 112H1558V760H1362Z" fill={C.oak} /><path d="M1386 140H1534V400H1386Z" fill={C.night} /><Shade d="M1386 140H1470L1386 320Z" fill={C.ivory} o={0.24} />
    <path d="M1386 640H1534V740H1386Z" fill={C.walnut} strokeWidth="2.4" /><path d="M1372 470H1440V492H1372Z" fill={C.mustard} /><path d="M1352 476H1400V486H1352Z" fill={C.steel} /><path d="M1420 470v-10" strokeWidth="7" />
    <path d="M1380 530H1412V586H1380Z" fill={C.mustard} strokeWidth="2.6" /><path d="M1396 542v14" strokeWidth="5" /><path d="M1396 570h34" strokeWidth="9" /><path d="M1396 570h34" strokeWidth="4" stroke={C.mustard} />
    <text x="1460" y="300" textAnchor="middle" fontFamily="var(--font-title)" fontSize="64" fill={C.straw} stroke="none" transform="translate(2920 0) scale(-1 1)">4</text>
  </Ink>
);

/** The corridor: three compartment doors, one warm pipe. */
export function CorridorArt() {
  const door = (x: number, n: string, open?: boolean) => (
    <g key={x}>
      <path d={`M${x} 150H${x + 250}V730H${x}Z`} fill={C.walnut} /><path d={`M${x + 18} 168H${x + 232}V730H${x + 18}Z`} fill={open ? C.straw : C.oak} />
      {open ? <><path d={`M${x + 18} 168H${x + 232}V730H${x + 18}Z`} fill={C.brickDark} /><path d={`M${x + 18} 560H${x + 232}V650H${x + 18}Z`} fill={C.brick} /><path d={`M${x + 60} 200H${x + 190}V330H${x + 60}Z`} fill={C.night} /></>
        : <><path d={`M${x + 44} 200H${x + 206}V450H${x + 44}Z`} fill={C.night} /><Shade d={`M${x + 44} 200H${x + 130}L${x + 44} 380Z`} fill={C.ivory} o={0.22} /><path d={`M${x + 44} 610H${x + 206}V706H${x + 44}Z`} fill={C.walnut} strokeWidth="2.400" /><circle cx={x + 204} cy="530" r="9" fill={C.mustard} /></>}
      <path d={`M${x + 98} 108H${x + 152}V146H${x + 98}Z`} fill={C.ivory} strokeWidth="2.6" /><text x={x + 125} y="138" textAnchor="middle" fontFamily="var(--font-title)" fontSize="30" fill={C.ink} stroke="none">{n}</text>
    </g>
  );
  return (
    <>
      <Panelling tint={C.oak} bottom={740} />
      <g stroke={C.walnut} strokeWidth="2.4" fill="none"><path d="M30 200H190V640H30ZM520 200H620V640H520ZM930 200H1050V640H930Z" /></g>
      <Ink w={3.2}>
        {door(236, "4")}{door(652, "5", true)}
        <path d="M0 740H1600V900H0Z" fill={C.umber} /><path d="M0 730H1600V748H0Z" fill={C.walnut} /><path d="M0 782H1600V880H0Z" fill={C.brick} /><path d="M0 796H1600M0 866H1600" stroke={C.mustard} strokeWidth="5" />
      </Ink>
      <SnowView x={1110} y={170} w={430} h={300} id="tr-cor" seed={33} />
      <Ink w={3.2}>
        <path d="M1090 150H1560V490H1090ZM1110 170V470H1540V170Z" fill={C.walnut} fillRule="evenodd" /><path d="M1076 490H1574V508H1076Z" fill={C.mustard} />
        {/* the pipe */}
        <path d="M1060 660H1600M1060 690H1600" strokeWidth="19" /><path d="M1060 660H1600M1060 690H1600" strokeWidth="12" stroke={C.steel} /><path d="M1130 640V712M1480 640V712" strokeWidth="9" />
        <path d="M578 250V214M1066 250V214" strokeWidth="5" />{[578, 1066].map((x) => <path key={x} d={`M${x - 24} 256H${x + 24}L${x + 14} 216H${x - 14}Z`} fill={C.straw} />)}
        <path d="M1180 580H1360V600H1180Z" fill={C.walnut} /><path d="M1200 600l-10 160M1340 600l10 160" strokeWidth="8" />
      </Ink>
    </>
  );
}
export const FloorCase = () => (
  <Ink w={3}><Shade d="M930 806H1080L1096 820H920Z" o={0.3} /><path d="M930 742H1078V806H930Z" fill={C.ink} /><path d="M930 742C930 726 1078 726 1078 742Z" fill={C.slate} /><path d="M980 734v-10h46v10" fill="none" strokeWidth="5" /><path d="M952 748h18v16h-18ZM1038 748h18v16h-18Z" fill={C.mustard} strokeWidth="2.200" /><path d="M984 776h42v18h-42Z" fill={C.ivory} strokeWidth="2" /></Ink>
);

export function MailVanArt() {
  const r = wobble(63);
  return (
    <>
      <rect width="1600" height="740" fill={C.moss} />
      <g stroke={C.forest} strokeWidth="3">{Array.from({ length: 27 }, (_, i) => <path key={i} d={`M${i * 62} 0V740`} />)}</g>
      <Ink w={3.2}>
        <path d="M0 0H1600V56H0Z" fill={C.ivory} /><path d="M0 56H1600V70H0Z" fill={C.mustard} />
        {/* pigeonholes */}
        <path d="M60 120H640V600H60Z" fill={C.walnut} />
        {Array.from({ length: 5 }, (_, row) => Array.from({ length: 6 }, (_, c) => {
          const x = 76 + c * 93; const y = 136 + row * 91; const n = Math.floor(r.next() * 4);
          return <g key={`${row}${c}`}><path d={`M${x} ${y}h82v78h-82Z`} fill={C.umber} strokeWidth="2.4" />{Array.from({ length: n }, (_, k) => <path key={k} d={`M${x + 8 + k * 17} ${y + 78}v${-34 - r.next() * 26 | 0}h14V${y + 78}Z`} fill={r.pick([C.ivory, C.straw, C.sand, C.mist, C.blush])} strokeWidth="2" />)}</g>;
        }))}
        <path d="M44 600H656V626H44Z" fill={C.oak} />
        {/* window slit and lamp */}
        <path d="M1240 110H1560V240H1240Z" fill={C.night} /><path d="M1240 226c80-20 220-20 320 0v14H1240Z" fill={C.snow} strokeWidth="2.2" />
        <path d="M900 0V96" strokeWidth="5" /><path d="M850 130H950L926 92H874Z" fill={C.forest} /><path d="M880 130a20 14 0 0 0 40 0Z" fill={C.straw} />
        <path d="M0 740H1600V900H0Z" fill={C.oak} /><path d="M0 790H1600M0 846H1600M200 740v50M520 740v50M900 740v50M1300 740v50M340 790v56M760 790v56M1120 790v56" strokeWidth="2" opacity=".6" />
        {/* sacks */}
        <path d="M60 860C40 760 70 700 120 690 104 676 110 660 140 660S180 676 164 690C220 700 250 760 230 860Z" fill={C.sand} /><path d="M116 692q26 12 52 0" fill="none" strokeWidth="5" stroke={C.brick} /><text x="146" y="790" textAnchor="middle" fontFamily="var(--font-type)" fontSize="26" fill={C.ink} stroke="none">KARST</text>
        <path d="M200 880C186 800 210 752 250 744 238 730 246 718 268 718S300 730 288 744C330 752 354 800 340 880Z" fill={C.straw} /><path d="M246 746q22 10 44 0" fill="none" strokeWidth="5" stroke={C.brick} />
      </Ink>
      <path d="M850 130H950L1160 740H640Z" fill={C.straw} opacity=".13" />
    </>
  );
}
export const Clipboard = () => (
  <Ink w={3}><path d="M690 230H850V460H690Z" fill={C.oak} /><path d="M702 250H838V448H702Z" fill={C.ivory} /><path d="M742 218h56v26h-56Z" fill={C.steel} /><path d="M716 280h108M716 300h108M716 320h108M716 340h108M716 360h70M716 380h108M716 400h60" strokeWidth="2.2" /><path d="M770 200v18" /></Ink>
);
export const RuleNotice = () => (
  <Ink w={3}><path d="M900 236H1040V430H900Z" fill={C.straw} transform="rotate(1.500 970 330)" /><path d="M916 262h106M916 284h106M916 300h106M916 316h84M916 340h106M916 356h106M916 372h60M916 400h90" strokeWidth="2.2" /><circle cx="970" cy="244" r="6" fill={C.brick} strokeWidth="2" /><path d="M1040 420l-30 16-6-20" fill={C.sand} strokeWidth="2.200" /></Ink>
);
export const WireDesk = () => (
  <Ink w={3.2}>
    <path d="M1090 600H1570V626H1090Z" fill={C.oak} /><path d="M1110 626V780M1550 626V780" strokeWidth="13" /><path d="M1110 626V780M1550 626V780" strokeWidth="6" stroke={C.oak} />
    {/* key */}
    <path d="M1130 578H1270V600H1130Z" fill={C.walnut} /><path d="M1150 566H1240" strokeWidth="9" stroke={C.mustard} /><path d="M1150 566H1240" strokeWidth="2" /><path d="M1196 578v-16" strokeWidth="6" /><circle cx="1246" cy="558" r="11" fill={C.ink} />
    {/* picture-telegraph */}
    <path d="M1320 470H1540V600H1320Z" fill={C.walnut} /><path d="M1336 486H1524V540H1336Z" fill={C.ink} /><path d="M1350 498H1510V528H1350Z" fill={C.ivory} strokeWidth="2.4" /><path className="a-sway o-center" d="M1430 484v60" stroke={C.brick} strokeWidth="5" /><circle cx="1356" cy="570" r="12" fill={C.mustard} strokeWidth="2.400" /><circle cx="1396" cy="570" r="12" fill={C.mustard} strokeWidth="2.400" /><path d="M1430 562h80M1430 576h80" strokeWidth="2.4" />
    <path d="M1350 498V440H1510V498" fill={C.ivory} /><path d="M1366 456h120M1366 470h90" strokeWidth="2" />
    <path d="M1280 600C1290 640 1310 660 1310 720" fill="none" strokeWidth="2.400" />
  </Ink>
);

/* ---------- close-ups for the magnifying glass, 800 by 480 ---------- */

export const CloseUps = {
  briefcase: () => (
    <Ink w={4}>
      <rect width="800" height="480" fill={C.moss} stroke="none" />
      <path d="M130 150H600V410H130Z" fill={C.oak} /><path d="M260 150v-34c0-26 200-26 200 0v34" fill="none" strokeWidth="13" /><path d="M260 150v-34c0-26 200-26 200 0v34" fill="none" strokeWidth="5" stroke={C.walnut} />
      <path d="M130 150H600V254C480 284 250 284 130 254Z" fill={C.walnut} /><path d="M144 164H586V244M144 164V244" fill="none" strokeWidth="1.8" strokeDasharray="8 6" />
      <path d="M366 204h70v64h-70Z" fill={C.mustard} /><circle cx="401" cy="230" r="7" fill={C.ink} /><path d="M401 232v18" strokeWidth="6" />
      <path d="M156 380l40 18M560 380l-40 18" strokeWidth="2.400" /><Hatch d="M560 260H600V410H560Z" />
      <path d="M690 40C640 120 700 200 640 270" fill="none" stroke={C.mustard} strokeWidth="6" strokeDasharray="11 6" /><g fill={C.mustard}><circle cx="628" cy="296" r="24" /><circle cx="628" cy="296" r="9" fill={C.moss} /><path d="M620 320h14v76h-14ZM634 366h18v10h-18ZM634 384h14v10h-14Z" /></g>
    </Ink>
  ),
  envelope: () => (
    <Ink w={3.6}>
      <rect width="800" height="480" fill={C.oak} stroke="none" />
      <g transform="rotate(-3 214 220)"><path d="M50 96H380V340H50Z" fill={C.ivory} /><path d="M50 96 215 222 380 96" fill={C.paper} /><path d="M50 340 170 208M380 340 260 208" fill="none" strokeWidth="2" /></g>
      <path d="M76 282C92 262 120 264 138 272S166 266 160 282 118 296 96 292 72 292 76 282Z" fill={C.forest} stroke="none" opacity=".9" /><path d="M160 278l22 -3M150 286l24 2" stroke={C.forest} strokeWidth="4" />
      <text x="308" y="318" fontFamily="var(--font-type)" fontSize="13" fill={C.ink} stroke="none">417-B</text>
      <g transform="rotate(4 600 240)"><path d="M470 70H740V410H470Z" fill="#FFFDF5" /><text x="605" y="126" textAnchor="middle" fontFamily="var(--font-title)" fontSize="34" fill={C.ink} stroke="none">Received</text><path d="M496 146H714" strokeWidth="2" /><text x="605" y="190" textAnchor="middle" fontFamily="var(--font-type)" fontSize="15" fill={C.ink} stroke="none">the message numbered above,</text><text x="605" y="214" textAnchor="middle" fontFamily="var(--font-type)" fontSize="15" fill={C.ink} stroke="none">complete and in good order.</text><text x="500" y="330" fontFamily="var(--font-type)" fontSize="15" fill={C.ink} stroke="none">Signed</text><path d="M562 332H712" strokeWidth="2" /><text x="605" y="386" textAnchor="middle" fontFamily="var(--font-type)" fontSize="11" fill={C.ink} stroke="none">Telegraph Office, Bellhaven</text></g>
    </Ink>
  ),
  door: () => (
    <Ink w={4}>
      <rect width="800" height="480" fill={C.oak} stroke="none" />
      <path d="M60 -10H380V490H60Z" fill={C.walnut} /><path d="M100 -10H340V170H100Z" fill={C.night} /><path d="M380 -10V490" strokeWidth="6" />
      <path d="M200 196H400V238H200Z" fill={C.mustard} /><path d="M230 208H440V226H230Z" fill={C.steel} /><path d="M290 208v-20" strokeWidth="13" /><path d="M392 190h44v54h-44Z" fill={C.mustard} />
      <path d="M270 262h60v86h-60Z" fill={C.mustard} /><circle cx="300" cy="292" r="8" fill={C.ink} /><path d="M300 294v22" strokeWidth="7" />
      <path d="M470 50H760V360H470Z" fill={C.night} /><Peak x={470} y={360} w={290} h={150} seed={3} />
      <g fill="none" stroke={C.ivory} strokeWidth="3" strokeLinecap="round">{[[470, 360, 1, -1], [760, 360, -1, -1], [470, 50, 1, 1], [760, 50, -1, 1]].map(([x, y, a, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`}><path d="M4 4C40 46 80 70 140 76M4 4C26 60 34 100 28 150M4 4C60 26 100 24 146 12M34 38l6 28M62 58l4 32M90 68l0 26M20 78l22 8M26 112l22 6M54 20l16-14M92 22l18-12M110 72l18 14M30 134l14 10" /></g>)}</g>
      <path d="M454 34H776V376H454ZM470 50V360H760V50Z" fill={C.walnut} fillRule="evenodd" />
    </Ink>
  ),
  "music-case": () => (
    <Ink w={4}>
      <rect width="800" height="480" fill={C.brick} stroke="none" />
      <path d="M150 210 180 40H620L650 210Z" fill={C.slate} /><path d="M176 196 202 58H598L624 196Z" fill={C.violet} />
      <path d="M240 150 520 108" strokeWidth="24" /><path d="M240 150 520 108" strokeWidth="15" stroke={C.midnight} /><path d="M520 108l44-14 8 32-48 4Z" fill={C.midnight} /><g fill={C.steel} strokeWidth="2">{[270, 306, 342, 378, 414, 450, 486].map((x) => <circle key={x} cx={x} cy={146 - (x - 270) * 0.15} r="7" />)}</g>
      <path d="M420 184 476 132 536 174Z" fill={C.sand} /><path d="M424 184H532v8H424Z" fill={C.mustard} strokeWidth="2.400" /><path d="M420 192h116l-4 10H424Z" fill={C.sand} /><g fill={C.sand} strokeWidth="1.6"><circle cx="404" cy="190" r="4" /><circle cx="392" cy="182" r="3" /><circle cx="552" cy="188" r="4" /></g>
      <path d="M140 210H660V420H140Z" fill={C.ink} /><path d="M140 210H660V236H140Z" fill={C.slate} />
      {[270, 530].map((x) => <g key={x}><path d={`M${x - 26} 224h52v50h-52Z`} fill={C.mustard} /><path d={`M${x - 12} 236h24v24h-24Z`} fill={C.ochre} strokeWidth="2.4" /></g>)}
      <path d="M320 296H480V366H320Z" fill={C.ivory} /><text x="400" y="326" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="23" fill={C.ink} stroke="none">T. VARGA, aged 9</text><text x="400" y="350" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="14" fill={C.ink} stroke="none">if found, please do not play</text>
    </Ink>
  ),
  manifest: () => (
    <Ink w={3}>
      <rect width="800" height="480" fill={C.moss} stroke="none" /><path d="M60 30H740V460H60Z" fill={C.ivory} />
      <g fill={C.ink} stroke="none" fontFamily="var(--font-type)"><text x="400" y="74" textAnchor="middle" fontFamily="var(--font-title)" fontSize="28">Train No. 9 · Mail manifest</text><text x="400" y="104" textAnchor="middle" fontSize="17">Departed Bellhaven 23:50</text>
        <g fontSize="16" fontFamily="var(--font-sans)" fontWeight="800"><text x="84" y="156">Item</text><text x="160" y="156">Description</text><text x="440" y="156">Seal</text><text x="548" y="156">Weight</text><text x="648" y="156">Loaded</text></g>
        <g fontSize="17"><text x="84" y="212">415</text><text x="160" y="212">Map, Min. of Works</text><text x="548" y="212">12 g</text><text x="84" y="266">416</text><text x="160" y="266">Letter, Karst Museum</text><text x="548" y="266">11 g</text><text x="84" y="338">417</text><text x="160" y="338">Priority telegram, Karst</text><text x="548" y="338">4 g</text></g>
        <g fontFamily="var(--font-hand)" fontSize="26" fill={C.sea}><text x="654" y="214">B.T.</text><text x="654" y="268">B.T.</text></g></g>
      <circle cx="458" cy="206" r="15" fill={C.brick} /><circle cx="458" cy="260" r="15" fill={C.brick} /><path d="M80 170H720M80 230H720M80 286H720M80 364H720M142 136V420M424 136V420M530 136V420M632 136V420" strokeWidth="1.800" />
    </Ink>
  ),
  rule12: () => (
    <Ink w={3}>
      <rect width="800" height="480" fill={C.forest} stroke="none" /><path d="M120 30H680V452H120Z" fill={C.straw} transform="rotate(-1 400 240)" /><circle cx="400" cy="48" r="9" fill={C.brick} />
      <g fill={C.ink} stroke="none" textAnchor="middle"><text x="400" y="104" fontFamily="var(--font-title)" fontSize="30">Regulations for Night Mail</text><g fontFamily="var(--font-type)" fontSize="19"><text x="400" y="154" fontSize="23">RULE 12</text><text x="400" y="190">Priority messages. Two envelopes are cut.</text><text x="400" y="224">The B, plain, is handed to the courier</text><text x="400" y="250">for his signature.</text><text x="400" y="284">The A, sealed in red wax, is surrendered</text><text x="400" y="310">only against the signed B.</text></g><text x="400" y="414" fontFamily="var(--font-hand)" fontSize="27" fill={C.slate}>New couriers: this means YOU.</text></g>
      <path d="M160 340H640" strokeWidth="1.8" />
    </Ink>
  ),
  register: ({ marked = [] }: { marked?: number[] }) => (
    <Ink w={2.6}>
      <rect width="800" height="480" fill={C.oak} stroke="none" /><path d="M30 20H770V462H30Z" fill={C.ivory} />
      <g fill={C.ink} stroke="none"><text x="54" y="52" fontFamily="var(--font-title)" fontSize="21">Register of Telegrams, Bellhaven</text><text x="746" y="52" textAnchor="end" fontFamily="var(--font-type)" fontSize="16">p. 31</text>
        <g fontFamily="var(--font-sans)" fontWeight="800" fontSize="14"><text x="54" y="84">No.</text><text x="110" y="84">Received</text><text x="196" y="84">To</text><text x="420" y="84">Remarks</text></g>
        {registerRows.map((row, i) => {
          const y = 116 + i * 42;
          return <g key={row.no} fontFamily="var(--font-hand)" fontSize="20"><text x="54" y={y}>{row.no}</text><text x="118" y={y}>{row.time}</text><text x="196" y={y} fontSize={row.to.length > 20 ? 17 : 20}>{row.to}</text><text x="420" y={y}><tspan fill={C.violet} fontSize="26" stroke={C.violet} strokeWidth=".8">{row.remark[0]}</tspan>{row.remark.slice(1)}</text>{marked.includes(i) && <circle cx="427" cy={y - 8} r="16" fill="none" stroke={C.brick} strokeWidth="3" />}</g>;
        })}</g>
      <path d={registerRows.map((_, i) => `M46 ${126 + i * 42}H754`).join("")} strokeWidth="1" opacity=".6" /><path d="M100 68V452M186 68V452M410 68V452" strokeWidth="1.400" />
      <g transform="rotate(-7 690 402)"><path d="M626 372H754V430H626Z" fill="none" stroke={C.brick} strokeWidth="2.6" /><g fill={C.brick} stroke="none" textAnchor="middle" fontFamily="var(--font-type)"><text x="690" y="390" fontSize="10">417-A SEALED</text><text x="690" y="410" fontSize="17">00 05</text><text x="690" y="423" fontSize="8">BELLHAVEN TELEGRAPH OFFICE</text></g><path d="M630 384c30 8 60-6 118 6M634 404c40-8 70 8 116-2M640 418c30 6 70-6 104 0" stroke={C.brick} strokeWidth="6" opacity=".34" fill="none" /></g>
      <circle cx="604" cy="408" r="13" fill={C.brick} strokeWidth="2" />
    </Ink>
  ),
};
