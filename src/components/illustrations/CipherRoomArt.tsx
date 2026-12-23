import { C, Hatch, Ink, r2, Shade, wobble } from "./kit";
import { Stars } from "./Landscapes";

/** The room above the presses, where the Courier listens to everybody else's business. */
export function CipherRoomBackdrop() {
  const r = wobble(41);
  return (
    <>
      <rect width="1600" height="900" fill="#2A4657" />
      <g fill="none" stroke={C.night} strokeWidth="3" opacity=".7">{Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${i * 80} 0V600`} />)}</g>
      <path d="M0 0H1600V46H0Z" fill={C.midnight} />
      <Ink w={3.2}>
        <path d="M0 46H1600V60H0Z" fill={C.mustard} />
        {/* wires round the room */}
        <path d="M0 96C200 120 300 84 470 100S800 70 815 230M815 230C830 60 1100 110 1200 84S1500 120 1600 96" fill="none" strokeWidth="4" stroke={C.midnight} />
        <g fill={C.ivory} strokeWidth="2.4">{[180, 470, 1040, 1280].map((x, i) => <path key={x} d={`M${x} ${[108, 100, 98, 90][i]}m-9-8h18v16h-18Z`} />)}</g>
        {/* night window */}
        <path d="M54 130H262V424H54Z" fill={C.oak} /><path d="M70 146H246V408H70Z" fill={C.midnight} />
      </Ink>
      <clipPath id="cr-win"><path d="M70 146H246V408H70Z" /></clipPath>
      <g clipPath="url(#cr-win)">
        <g transform="translate(70 146)"><Stars n={34} w={176} h={200} seed={17} /></g>
        <Ink w={2.6}><circle cx="206" cy="190" r="20" fill={C.ivory} /><path d="M70 380l40-26 40 26v40H70ZM150 372l50-34 50 34v50H150Z" fill={C.night} /><path d="M120 408 144 220 168 408M126 360h36M130 320h28M136 280h16M144 220v-30" fill="none" stroke={C.steel} strokeWidth="3.400" /><path className="a-flicker" d="M130 196a20 20 0 0 1 28 0M122 184a32 32 0 0 1 44 0" fill="none" stroke={C.straw} strokeWidth="3" /></Ink>
      </g>
      <Ink w={3.2}>
        <path d="M158 146V408M70 276H246" /><path d="M40 424H276V440H40Z" fill={C.oak} />
        {/* hooks and headphones */}
        <path d="M560 176v12" strokeWidth="6" /><path d="M536 262C526 196 594 196 584 262" fill="none" strokeWidth="7" /><path d="M524 250h20v38h-20ZM576 250h20v38h-20Z" fill={C.brick} /><path d="M534 288c4 60 30 70 24 130" fill="none" strokeWidth="2.600" />
        {/* the bench */}
        <path d="M0 600H1600V632H0Z" fill={C.oak} /><path d="M0 632H1600V900H0Z" fill={C.walnut} />
        <path d="M0 632H1600" strokeWidth="4" />
        {[40, 440, 840, 1240].map((x) => <g key={x}><path d={`M${x} 668H${x + 330}V800H${x}Z`} fill={C.oak} /><path d={`M${x + 14} 682H${x + 316}V786H${x + 14}Z`} fill="none" stroke={C.walnut} strokeWidth="2.400" /><circle cx={x + 165} cy="734" r="13" fill={C.mustard} /></g>)}
        {/* spools of used tape */}
        <g fill={C.ivory}><circle cx="96" cy="568" r="32" /><circle cx="96" cy="568" r="11" fill={C.walnut} /><path d="M124 584c50 10 60 14 120 14" fill="none" stroke={C.ink} strokeWidth="13" /><path d="M124 584c50 10 60 14 120 14" fill="none" stroke={C.ivory} strokeWidth="7" /></g>
        {/* codebooks */}
        <path d="M250 560H410V600H250Z" fill={C.brick} /><path d="M264 528H400V560H264Z" fill={C.forest} /><path d="M256 500H386V528H256Z" fill={C.straw} /><path d="M280 560V600M290 528V560M280 500V528" strokeWidth="6" stroke={C.mustard} />
        {/* bench lamp */}
        <path d="M1500 600V452L1430 400" fill="none" strokeWidth="13" /><path d="M1500 600V452L1430 400" fill="none" strokeWidth="6" stroke={C.mustard} /><path d="M1462 600h78l-10-18h-58Z" fill={C.ink} /><path d="M1384 430 1440 360 1476 396 1420 462Z" fill={C.forest} />
      </Ink>
      <path d="M1384 430 1420 462 1270 600H1010Z" fill={C.straw} opacity=".24" /><path d="M620 600 560 632H1080L1030 600Z" fill={C.midnight} opacity=".25" />
      <Hatch d="M0 632H1600V660H0Z" o={0.4} />
      <g fill={C.ivory} opacity=".5">{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={r.range(1080, 1380)} cy={r.range(430, 590)} r="1.800" />)}</g>
    </>
  );
}

export const WallWheel = () => (
  <Ink w={3.2}>
    <path d="M430 118V176M404 118H456" strokeWidth="9" />
    <circle cx="430" cy="308" r="134" fill={C.mustard} /><circle cx="430" cy="308" r="104" fill={C.ivory} /><circle cx="430" cy="308" r="72" fill={C.brick} /><circle cx="430" cy="308" r="15" fill={C.mustard} />
    {Array.from({ length: 26 }, (_, i) => <path key={i} d="M430 174v30M430 204v32" transform={`rotate(${r2((i * 360) / 26)} 430 308)`} strokeWidth="1.800" />)}
    <g fontFamily="var(--font-type)" fontSize="17" textAnchor="middle" stroke="none" fill={C.ink}>{Array.from({ length: 13 }, (_, i) => <text key={i} x="430" y="195" transform={`rotate(${r2((i * 720) / 26 + 7)} 430 308)`}>{String.fromCharCode(65 + i * 2)}</text>)}</g>
    <path d="M430 160l12-22h-24Z" fill={C.brick} /><Shade d="M430 442a134 134 0 0 0 134-134h-30a104 104 0 0 1-104 104Z" />
    {/* the letter for train No. 9 */}
    <g transform="rotate(-5 400 500)"><path d="M350 452H452V548H350Z" fill={C.ivory} /><path d="M364 474h70M364 488h74M364 502h60M364 516h72M364 530h40" strokeWidth="2.200" /><circle cx="400" cy="458" r="6" fill={C.brick} strokeWidth="2" /></g>
  </Ink>
);

export const Receiver = () => (
  <Ink w={3.4}>
    {/* valves */}
    {[700, 760, 870, 930].map((x, i) => <g key={x}><path d={`M${x - 17} 262V214c0-24 34-24 34 0v48Z`} fill={C.mist} opacity=".9" /><path className="a-flicker" style={{ ["--t" as string]: `${4 + i}s` }} d={`M${x - 7} 254v-30l7-10 7 10v30`} fill="none" stroke={C.brick} strokeWidth="4" /><path d={`M${x - 21} 258h42v14h-42Z`} fill={C.ink} /></g>)}
    <path d="M620 600V344C620 290 662 272 720 272H910C968 272 1010 290 1010 344V600Z" fill={C.oak} /><path d="M644 584V352C644 312 676 296 724 296H906C954 296 986 312 986 352V584Z" fill={C.walnut} />
    <path d="M690 404a125 104 0 0 1 250 0Z" fill={C.straw} /><path d="M712 404a103 84 0 0 1 206 0" fill="none" strokeWidth="2" />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d="M815 308v14" transform={`rotate(${-75 + i * 15} 815 404)`} strokeWidth={i % 5 ? 2 : 4} />)}
    <path className="a-sway o-bottom" style={{ ["--t" as string]: "3.200s" }} d="M815 404 846 322" stroke={C.brick} strokeWidth="5" /><path d="M690 404H940V416H690Z" fill={C.mustard} />
    <path d="M668 440H790V566H668Z" fill={C.ochre} /><Hatch kind="cross" d="M668 440H790V566H668Z" o={0.7} />
    <circle cx="870" cy="480" r="36" fill={C.mustard} /><path d="M870 480 892 456" strokeWidth="6" /><circle cx="946" cy="466" r="16" fill={C.ivory} /><circle cx="946" cy="512" r="16" fill={C.brick} /><path d="M820 540H966V566H820Z" fill={C.ivory} strokeWidth="2.400" /><text x="893" y="559" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="20" fill={C.ink} stroke="none">warm up first</text>
    <Shade d="M986 352C986 330 978 310 960 300C996 306 1010 322 1010 344V600H986Z" />
    {/* the key */}
    <path d="M700 604H900V628H700Z" fill={C.ink} /><path d="M724 592H862" strokeWidth="13" /><path d="M724 592H862" strokeWidth="6" stroke={C.mustard} /><path d="M786 604v-18" strokeWidth="7" /><path d="M846 572h36v14h-36Z" fill={C.brick} />
  </Ink>
);

export const LetterSquare = () => (
  <Ink w={3.2}>
    <path d="M1078 150H1330V456H1078Z" fill={C.walnut} /><path d="M1096 168H1312V438H1096Z" fill={C.ivory} />
    <g fontFamily="var(--font-type)" fontSize="13.500" fill={C.ink} stroke="none">{Array.from({ length: 13 }, (_, r) => <text key={r} x="1106" y={188 + r * 20} textLength="196">{Array.from({ length: 13 }, (_, c) => String.fromCharCode(65 + ((r + c) % 26))).join(" ")}</text>)}</g>
    <path d="M1096 250H1312M1206 168V438" stroke={C.brick} strokeWidth="13" opacity=".34" />
    {/* the postcard, tucked into the frame */}
    <g transform="rotate(7 1270 430)"><path d="M1196 372H1356V480H1196Z" fill={C.ivory} /><path d="M1206 382H1346V470H1206Z" fill={C.sky} strokeWidth="2" /><path d="M1206 438c30-10 60 8 90 0s40-4 50 0v32H1206Z" fill={C.sea} strokeWidth="2" /><path d="M1262 436l22 0-4 10h-16ZM1272 436v-30l20 26Z" fill={C.ivory} strokeWidth="2" /></g>
  </Ink>
);

export const WashingLine = () => (
  <Ink w={3}>
    <path d="M1340 116C1420 140 1520 140 1610 108" fill="none" strokeWidth="3" />
    <g className="a-sway o-top"><path d="M1392 132H1500V330H1392Z" fill={C.ivory} /><path d="M1406 160H1484M1406 178H1476M1406 196H1486M1406 214H1470M1406 232H1484M1406 250H1450M1406 268H1482M1406 286H1466" strokeWidth="2.200" /><path d="M1410 118h12v30h-12ZM1470 122h12v30h-12Z" fill={C.straw} strokeWidth="2.200" /></g>
    <g className="a-sway o-top" style={{ ["--t" as string]: "6.200s" }}><path d="M1532 134h40v92l28 26c10 12-4 28-20 20l-48-34Z" fill={C.brick} /><path d="M1532 148h40M1532 164h40" stroke={C.ivory} strokeWidth="6" /><path d="M1546 116h12v28h-12Z" fill={C.straw} strokeWidth="2.200" /></g>
  </Ink>
);

export const BenchPaper = () => (
  <Ink w={3}><path d="M1086 600 1106 564H1300L1326 600Z" fill={C.ivory} /><path d="M1118 574H1210M1114 584H1206M1224 574h66M1226 584h76M1110 592h90" strokeWidth="2.200" /><path d="M1126 552h70v26h-70Z" fill="none" strokeWidth="0" /></Ink>
);
