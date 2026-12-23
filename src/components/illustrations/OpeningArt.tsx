import { C, Hatch, Ink, Shade, wobble } from "./kit";
import { BellhavenDistance, Gulls, House, Sailboat } from "./Town";

function Cobbles() {
  const rnd = wobble(77);
  const stones = [];
  for (let row = 0; row < 9; row++) {
    const y = 716 + row * row * 2.1 + row * 6;
    const size = 26 + row * 7;
    for (let x = rnd.range(-20, 10); x < 1600; x += size * rnd.range(1.5, 3.4)) {
      stones.push(`M${Math.round(x)} ${Math.round(y + rnd.range(0, 8))}q${size / 2} ${-size * 0.22} ${size} 0`);
    }
  }
  return <path d={stones.join("")} fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" opacity=".45" />;
}

export function StreetLamp({ x, y, s = 1, lit = true }: { x: number; y: number; s?: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lit && <circle cx="0" cy="-322" r="74" fill={C.straw} opacity=".4" stroke="none" />}
      <path d="M-16 0H16L10 -26H-10Z" fill={C.ink} /><path d="M0 -20V-280" strokeWidth="9" /><path d="M-22 -240H22" strokeWidth="5" />
      <path d="M-18 -288H18L27 -346H-27Z" fill={lit ? C.straw : C.mist} /><path d="M0 -288V-346" strokeWidth="2" />
      <path d="M-33 -346H33L14 -370H-14Z" fill={C.moss} /><path d="M0 -370v-12" /><path d="M-20 -288H20v8H-20Z" fill={C.moss} />
    </g>
  );
}

/** The paper round. Rides through once per visit. */
export function Bicycle() {
  const wheel = (x: number) => (
    <g>
      <circle cx={x} cy="0" r="37" fill="none" strokeWidth="6" />
      <g className="a-spin o-center" style={{ ["--t" as string]: "1.1s" }}><circle cx={x} cy="0" r="33" fill="none" stroke="none" /><path d={`M${x - 33} 0h66M${x} -33v66M${x - 23} -23l46 46M${x + 23} -23l-46 46`} strokeWidth="1.6" /></g>
    </g>
  );
  return (
    <Ink w={3.4}>
      {wheel(0)}{wheel(128)}
      <path d="M0 0 44 -58H108L128 0M44 -58 58 2 108 -58M0 0H58M38 -72 58 2" fill="none" stroke={C.brick} strokeWidth="6" />
      <path d="M108 -58 102 -86h22" fill="none" strokeWidth="5" /><path d="M26 -74h28" strokeWidth="8" />
      {/* rider */}
      <path d="M58 2l20-2M44 -80 78 -40 66 0" fill="none" stroke={C.slate} strokeWidth="13" /><path d="M60 4h22" strokeWidth="9" />
      <path d="M30 -78C28 -116 44 -142 66 -146C84 -142 88 -120 84 -104L58 -74Z" fill={C.forest} />
      <path d="M68 -132 98 -108 116 -88" fill="none" stroke={C.forest} strokeWidth="13" /><circle cx="117" cy="-88" r="7" fill={C.skinE} />
      <path d="M64 -148c-4-20 8-32 24-30 16 0 20 16 14 28-8 14-30 14-38 2Z" fill={C.skinE} />
      <path d="M58 -164C62 -188 100 -190 106 -170L122 -164 104 -162C88 -168 72 -166 58 -164Z" fill={C.brick} />
      <circle cx="96" cy="-156" r="2.6" fill={C.ink} stroke="none" /><path d="M94 -146q6 2 9-1" fill="none" strokeWidth="2.4" />
      <path d="M12 -92 48 -100 56 -62 20 -54Z" fill={C.sand} /><path d="M12 -98l30-8M10 -106l32-6" stroke={C.ivory} strokeWidth="7" /><path d="M18 -84l28-7" strokeWidth="2" />
    </Ink>
  );
}

/** The front of The Bellhaven Courier. Door centred on x = 1290. */
function CourierOffice() {
  return (
    <Ink w={3.4}>
      <path d="M1106 822V262H1610V822Z" fill={C.brick} />
      <g stroke={C.brickDark} strokeWidth="2" fill="none" opacity=".8">
        <path d="M1120 300h34M1180 318h30M1130 420h28M1140 470h30M1118 560h32M1156 610h24M1120 690h26M1420 470h30M1566 330h28M1540 480h34M1460 456h22M1396 300h30M1230 470h28" />
      </g>
      <path d="M1090 262H1610V232H1090Z" fill={C.paper} /><path d="M1100 232 1132 170H1610V232Z" fill={C.slate} />
      <path d="M1140 214h440M1130 196h450" strokeWidth="1.6" strokeDasharray="16 10" opacity=".6" />
      {/* upstairs */}
      {[1150, 1296, 1442].map((x, i) => (
        <g key={x}>
          <rect x={x} y="296" width="92" height="124" fill={C.paper} /><rect x={x + 10} y="306" width="72" height="104" fill={i === 1 ? C.straw : C.night} strokeWidth="2.4" />
          <path d={`M${x + 46} 306v104M${x + 10} 342h72`} stroke={C.paper} strokeWidth="5" /><path d={`M${x - 8} 420h108v12h-108Z`} fill={C.paper} />
        </g>
      ))}
      <g><path d="M1330 398c-2-18 6-26 4-38 6 4 12 4 18 0-2 12 6 20 4 38Z" fill={C.ink} /><path d="M1356 396c14 4 16-8 10-16" fill="none" strokeWidth="4" /></g>
      {/* fascia */}
      <path d="M1106 452H1610V516H1106Z" fill={C.moss} /><path d="M1118 462H1610M1118 506H1610" stroke={C.mustard} strokeWidth="2" />
      <text x="1364" y="497" textAnchor="middle" fontFamily="var(--font-title)" fontSize="38" fill={C.straw} stroke="none" letterSpacing="1">The Bellhaven Courier</text>
      {/* shop window with type and blinds */}
      <rect x="1400" y="546" width="180" height="196" fill={C.paper} /><rect x="1412" y="558" width="156" height="172" fill={C.night} />
      <path d="M1412 558h156v66h-156Z" fill={C.straw} /><path d="M1412 572h156M1412 586h156M1412 600h156M1412 614h156" strokeWidth="1.6" />
      <path d="M1430 730v-46h52v46M1494 730v-70h22v70M1524 730v-40h30v40" fill={C.oak} />
      <Shade d="M1412 558H1470L1412 690Z" fill={C.ivory} o={0.22} />
      <path d="M1390 742h200v20h-200Z" fill={C.paper} />
      {/* door */}
      <path d="M1212 822V536H1368V822Z" fill={C.paper} /><rect x="1228" y="552" width="124" height="44" fill={C.straw} /><path d="M1290 552v44" />
      <rect x="1228" y="608" width="124" height="214" fill={C.moss} /><rect x="1246" y="626" width="88" height="90" fill={C.straw} /><path d="M1290 626v90M1246 670h88" strokeWidth="2.4" />
      <rect x="1246" y="742" width="88" height="56" fill={C.forest} strokeWidth="2.4" /><path d="M1262 730h34v8h-34Z" fill={C.mustard} strokeWidth="2.2" /><circle cx="1338" cy="730" r="6" fill={C.mustard} strokeWidth="2.4" />
      <path d="M1196 822H1384V840H1196Z" fill={C.sand} />
      <Shade d="M1106 516H1610V534H1106Z" o={0.24} />
      <Hatch d="M1106 534H1146V822H1106Z" o={0.4} />
      <g className="a-sway o-top"><path d="M1160 560v18" /><path d="M1120 578h80v52h-80Z" fill={C.ivory} /><text x="1160" y="600" textAnchor="middle" fontFamily="var(--font-type)" fontSize="15" fill={C.ink} stroke="none">REPORTER</text><text x="1160" y="620" textAnchor="middle" fontFamily="var(--font-type)" fontSize="15" fill={C.ink} stroke="none">IS IN</text></g>
    </Ink>
  );
}

export function OpeningArt({ riding = true }: { riding?: boolean }) {
  return (
    <>
      <BellhavenDistance sunX={420} />
      <Gulls at={[[520, 190], [566, 224], [250, 250], [860, 120], [330, 300]]} />
      <Ink w={3}>
        {/* harbour wall */}
        <path d="M0 640H700L760 600H1120V740H0Z" fill={C.sand} /><Hatch d="M0 662H1120V712H0Z" o={0.32} />
        <path d="M0 640H706" strokeWidth="5" />
        <path d="M60 640v-22h16v22M250 640v-22h16v22M452 640v-22h16v22M640 640v-22h16v22" fill={C.ink} />
        <Sailboat x={160} y={612} s={1.05} sail={C.mustard} /><Sailboat x={392} y={618} s={0.86} sail={C.brick} hull={C.moss} />
        <House x={770} base={740} w={150} h={210} wall={C.straw} roof={C.brickDark} kind="stepped" cols={2} rows={2} seed={3} shop={C.brick} />
        <House x={926} base={742} w={140} h={250} wall={C.mist} roof={C.brick} kind="gable" cols={2} rows={3} seed={9} shop={C.forest} />
        <path d="M0 712H1600V900H0Z" fill={C.sand} />
      </Ink>
      <path d="M0 780C400 756 900 760 1106 772V822H1600V900H0Z" fill={C.ochre} opacity=".28" />
      <Cobbles />
      <CourierOffice />
      <Ink w={3.2}><StreetLamp x={1066} y={828} s={1.12} /></Ink>
      <Shade d="M1050 832H1160L1240 860H1060Z" o={0.16} />
      {riding && <g className="opening-bike"><g transform="translate(0 842)"><Bicycle /></g></g>}
      <Ink w={3}>
        {/* foreground: crates and rope, cropped by the frame */}
        <path d="M-20 900V772H150V900Z" fill={C.oak} /><path d="M-20 804H150M-20 846H150M30 772V900M112 772V900" strokeWidth="2.4" />
        <text x="66" y="832" textAnchor="middle" fontFamily="var(--font-type)" fontSize="21" fill={C.ink} stroke="none">KARST</text>
        <path d="M128 900v-80h104v80Z" fill={C.walnut} /><path d="M128 846h104M180 820v80" strokeWidth="2.4" />
        <path d="M16 772c6-26 62-26 70 0" fill="none" strokeWidth="8" stroke={C.sand} /><path d="M16 772c6-26 62-26 70 0" fill="none" strokeDasharray="2 8" />
      </Ink>
    </>
  );
}

/** Close-up: the gap under the door, and a floorboard waiting for news. */
export function DoorstepArt() {
  return (
    <>
      <rect width="1600" height="900" fill={C.walnut} />
      <Ink w={4}>
        <path d="M0 0H1600V470H0Z" fill={C.moss} />
        <path d="M150 -10H690V330H150ZM910 -10H1450V330H910Z" fill={C.forest} /><path d="M184 -10H656V296H184ZM944 -10H1416V296H944Z" fill={C.moss} />
        <path d="M0 400H1600V470H0Z" fill={C.forest} /><path d="M1500 60v120" strokeWidth="26" stroke={C.mustard} />
        <path d="M0 470H1600V506H0Z" fill={C.straw} />
      </Ink>
      <path d="M0 506H1600L1720 900H-120Z" fill={C.oak} />
      <path d="M130 506H1470L1290 900H310Z" fill={C.straw} opacity=".5" />
      <Ink w={3} fill="none"><path d="M-40 640H1640M-60 780H1660M220 506 60 900M520 506 440 900M800 506V900M1080 506 1160 900M1380 506 1540 900" opacity=".7" /></Ink>
      <Hatch d="M0 506H1600V560H0Z" o={0.45} />
      <path d="M0 506H1600V522H0Z" fill={C.ink} />
    </>
  );
}
