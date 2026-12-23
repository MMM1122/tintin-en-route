import { C, Hatch, Ink, r2, Shade, wobble } from "./kit";
import { House } from "./Town";

export type Weather = "clear" | "fog" | "rain" | "snow" | "night";
export const weatherOrder: Weather[] = ["clear", "rain", "fog", "snow", "night"];

const skies: Record<Weather, [string, string, string]> = {
  clear: [C.sky, C.mist, C.ocean],
  fog: [C.mist, C.snow, C.steel],
  rain: [C.slate, C.steel, C.deep],
  snow: [C.steel, C.snow, C.sea],
  night: [C.midnight, C.night, C.deep],
};

/** Walls, floor, rug: the parts of the room that hold still. */
export function RoomShell() {
  return (
    <>
      <rect width="1600" height="560" fill={C.sage} />
      <g stroke="#7E9A81" strokeWidth="13">
        {Array.from({ length: 32 }, (_, i) => <path key={i} d={`M${i * 50 + 25} 0V560`} />)}
      </g>
      <Shade d="M0 0H300C210 180 180 400 176 560H0Z" o={0.12} />
      <Ink w={3}>
        <path d="M0 0H1600V52H0Z" fill={C.ivory} /><path d="M0 52H1600V70H0Z" fill={C.sand} />
        <path d="M0 540H1600V712H0Z" fill={C.walnut} /><path d="M0 528H1600V546H0Z" fill={C.oak} />
        <path d="M0 694H1600V716H0Z" fill={C.oak} />
      </Ink>
      <g stroke={C.umber} strokeWidth="2.4" fill="none">
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 150 + 18} 566h114v106h-114Z`} />)}
      </g>
      <path d="M0 714H1600V900H0Z" fill={C.oak} />
      <g stroke={C.umber} strokeWidth="2.4" opacity=".7">
        <path d="M0 752H1600M0 806H1600M0 868H1600" />
        <path d="M120 716 90 752M420 716 400 752M760 716v36M1130 716l12 36M1460 716l26 36M230 752l-36 54M560 752l-14 54M920 752l6 54M1290 752l30 54M60 806 10 868M380 806l-34 62M1090 806l22 62M1450 806l44 62" />
      </g>
      <Ink w={3}>
        <path d="M150 900C190 806 480 772 800 772S1410 806 1450 900Z" fill={C.brick} />
        <path d="M214 900C260 824 520 796 800 796S1340 824 1386 900" fill="none" stroke={C.mustard} strokeWidth="6" />
        <path d="M262 900C310 838 540 814 800 814S1290 838 1338 900" fill="none" stroke={C.ivory} strokeWidth="2.4" strokeDasharray="4 12" />
      </Ink>
    </>
  );
}

export function CeilingFan() {
  return (
    <Ink w={3}>
      <path d="M700 52V94" strokeWidth="7" />
      <g transform="translate(700 104) scale(1 .2)">
        <g className="a-spin o-center" style={{ ["--t" as string]: "9s" }}>
          <circle r="190" fill="none" stroke="none" />
          {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M20 -14 60 -26 182 -34C194 -20 194 20 182 34L60 26 20 14Z" fill={C.walnut} strokeWidth="4" />)}
        </g>
      </g>
      <path d="M678 94h44l-8 22h-28Z" fill={C.mustard} /><path d="M700 116v16" /><circle cx="700" cy="136" r="5" fill={C.brick} />
    </Ink>
  );
}

export function WindowView({ weather }: { weather: Weather }) {
  const [top, mid, sea] = skies[weather];
  const rnd = wobble(91);
  const dark = weather === "night";
  return (
    <g>
      <clipPath id="nr-window"><rect x="886" y="118" width="268" height="306" /></clipPath>
      <g clipPath="url(#nr-window)">
        <rect x="880" y="110" width="280" height="320" fill={top} /><path d="M880 220q70-26 140 0t140-4v220H880Z" fill={mid} />
        {weather === "clear" && <circle cx="940" cy="180" r="26" fill={C.straw} stroke={C.ink} strokeWidth="2.4" />}
        {dark && (
          <>
            <path d="M1100 156a28 28 0 1 0 20 46 24 24 0 0 1-20-46Z" fill={C.ivory} stroke={C.ink} strokeWidth="2.4" />
            <g fill={C.ivory}>{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={rnd.range(890, 1150)} cy={rnd.range(124, 280)} r={rnd.range(1, 2.6)} />)}</g>
          </>
        )}
        <Ink w={2.4}>
          <path d="M880 318H1160V430H880Z" fill={sea} />
          <path d="M936 306v-40M940 268c16 10 22 22 22 32h-22ZM932 276c-10 8-14 16-14 24h14Z" fill={C.ivory} /><path d="M914 306h52l-8 12h-36Z" fill={C.brick} />
          <House x={1010} base={432} w={74} h={96} wall={C.blush} roof={C.brick} kind="stepped" seed={4} rows={2} detail={false} />
          <House x={1084} base={432} w={84} h={130} wall={C.straw} roof={C.slate} kind="gable" seed={8} rows={3} detail={false} />
          <House x={872} base={434} w={86} h={54} wall={C.mist} roof={C.brickDark} kind="hip" seed={6} rows={1} detail={false} />
        </Ink>
        {dark && <rect x="880" y="280" width="280" height="150" fill={C.midnight} opacity=".5" />}
        {weather === "fog" && <g fill={C.ivory}><path className="a-sway" d="M840 300q80-30 160 0t190-6v60H840Z" opacity=".72" /><path d="M860 360q80-22 160 4t150-6v90H860Z" opacity=".86" /></g>}
        {weather === "rain" && (
          <g className="weather-fall" stroke={C.ivory} strokeWidth="2.4" strokeLinecap="round" opacity=".8" style={{ ["--fall" as string]: "0.75s" }}>
            {Array.from({ length: 52 }, (_, i) => <path key={i} d={`M${rnd.range(880, 1200)} ${rnd.range(-200, 420)}l-8 24`} />)}
          </g>
        )}
        {weather === "snow" && (
          <g className="weather-fall" fill={C.ivory} style={{ ["--fall" as string]: "7s" }}>
            {Array.from({ length: 64 }, (_, i) => <circle key={i} cx={rnd.range(884, 1160)} cy={rnd.range(-200, 420)} r={rnd.range(2, 4.6)} />)}
          </g>
        )}
        {/* somebody's umbrella goes by */}
        <g className="passer"><Ink w={2.4}><path d="M0 430C4 396 56 396 60 430q-10-8-20 0-10-8-20 0-10-8-20 0Z" fill={weather === "clear" ? C.mustard : C.brick} /><path d="M30 405v-8" /></Ink></g>
      </g>
    </g>
  );
}

export function WindowFrame() {
  return (
    <Ink w={3.2}>
      <path d="M872 104H1168V438H872ZM888 120V422H1012V120ZM1028 120V422H1152V120Z" fill={C.ivory} fillRule="evenodd" />
      <path d="M888 250h124M1028 250h124" strokeWidth="8" stroke={C.ink} /><path d="M888 250h124M1028 250h124" strokeWidth="3.4" stroke={C.ivory} />
      <path d="M856 438H1184V460H856Z" fill={C.ivory} />
      <path d="M836 92H1204" strokeWidth="9" /><circle cx="832" cy="92" r="8" fill={C.mustard} /><circle cx="1208" cy="92" r="8" fill={C.mustard} />
      <path d="M842 94C880 94 902 94 910 94 908 190 886 270 846 316 846 360 852 420 850 492 838 498 826 498 818 492 820 350 826 200 842 94Z" fill={C.brick} />
      <path d="M1198 94C1160 94 1138 94 1130 94 1132 190 1154 270 1194 316 1194 360 1188 420 1190 492 1202 498 1214 498 1222 492 1220 350 1214 200 1198 94Z" fill={C.brick} />
      <path d="M866 96C864 180 854 250 836 306M888 96C886 160 874 220 852 270M1174 96C1176 180 1186 250 1204 306M1152 96C1154 160 1166 220 1188 270" fill="none" strokeWidth="2" />
      <path d="M824 306q14 14 28 6M1216 306q-14 14-28 6" stroke={C.mustard} strokeWidth="6" fill="none" />
    </Ink>
  );
}

export function WallMap() {
  return (
    <Ink w={3}>
      <path d="M262 118H712V418H262Z" fill={C.walnut} /><path d="M278 134H696V402H278Z" fill={C.ocean} />
      <path d="M278 134H696V402H278Z" fill="none" stroke={C.ivory} strokeWidth="2" strokeDasharray="1 7" />
      <g fill={C.sand} strokeWidth="2.4">
        <path d="M430 180C470 150 540 156 580 172S664 190 672 232 640 282 610 292 580 340 540 344 470 324 452 300 398 262 400 232 410 192 430 180Z" />
        <path d="M318 196c20-14 44 0 40 18s-10 36-28 34-32-38-12-52Z" fill={C.sage} />
        <path d="M352 320c14-8 30 0 30 14s-18 22-34 16-10-24 4-30Z" fill={C.sage} strokeDasharray="5 5" />
        <path d="M600 330c20-10 52-6 60 12s-16 34-40 32-40-34-20-44Z" fill={C.straw} />
      </g>
      <path d="M500 236l14-26 12 18 14-32 20 40ZM560 226l10-18 12 18Z" fill={C.ivory} strokeWidth="2" />
      <path d="M452 288C500 268 520 262 540 230S590 200 600 196" fill="none" stroke={C.brick} strokeWidth="4" strokeDasharray="9 7" />
      {[[452, 288], [540, 230], [600, 196]].map(([x, y]) => <g key={x}><path d={`M${x} ${y}v-14`} strokeWidth="2.4" /><circle cx={x} cy={y - 18} r="6" fill={C.brick} strokeWidth="2.2" /></g>)}
      <g transform="translate(320 364)"><circle r="19" fill={C.paper} strokeWidth="2.2" /><path d="M0 -26 5 0 0 26 -5 0Z" fill={C.brick} strokeWidth="2" /><path d="M-26 0 0 -4 26 0 0 4Z" fill={C.ink} strokeWidth="1" /></g>
      <Shade d="M278 134H470L340 402H278Z" fill={C.ivory} o={0.13} />
    </Ink>
  );
}

export function WallClock({ hours, minutes }: { hours: number; minutes: number }) {
  return (
    <Ink w={3.2}>
      <path d="M766 238h34l-6 82h-22Z" fill={C.oak} />
      <g className="a-sway o-top" style={{ ["--t" as string]: "2s" }}><path d="M783 226v96" strokeWidth="4" stroke={C.mustard} /><circle cx="783" cy="324" r="12" fill={C.mustard} /></g>
      <path d="M758 226H808V244H758Z" fill={C.oak} />
      <circle cx="783" cy="184" r="54" fill={C.oak} /><circle cx="783" cy="184" r="43" fill={C.ivory} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M783 ${i % 3 ? 148 : 146}v${i % 3 ? 5 : 10}`} strokeWidth={i % 3 ? 2 : 4} transform={`rotate(${i * 30} 783 184)`} />)}
      <path d="M783 190v-24" strokeWidth="6" transform={`rotate(${r2(hours * 30 + minutes / 2)} 783 184)`} />
      <path d="M783 192v-40" strokeWidth="3.6" transform={`rotate(${minutes * 6} 783 184)`} />
      <circle cx="783" cy="184" r="4" fill={C.brick} strokeWidth="2" />
    </Ink>
  );
}

export function FilingCabinet() {
  return (
    <Ink w={3}>
      <Shade d="M204 760 262 786H70L40 760Z" o={0.24} />
      <path d="M38 372H206V764H38Z" fill={C.forest} /><Shade d="M180 372H206V764H180Z" />
      {[384, 478, 572].map((y, i) => (
        <g key={y}>
          <path d={`M50 ${y}H194v84H50Z`} fill={C.sage} strokeWidth="2.6" /><path d={`M92 ${y + 16}h60v24h-60Z`} fill={C.ivory} strokeWidth="2.2" />
          <text x="122" y={y + 35} textAnchor="middle" fontFamily="var(--font-type)" fontSize="13.500" fill={C.ink} stroke="none">{["SOLVED", "ODD", "VERY ODD"][i]}</text>
          <path d={`M104 ${y + 54}q18 16 36 0`} fill="none" strokeWidth="5" />
        </g>
      ))}
      {/* the bottom drawer does not quite close */}
      <path d="M44 668H200V756H44Z" fill={C.midnight} /><path d="M66 668l10-20h40l6 20M112 668l12-14h38l4 14" fill={C.ivory} strokeWidth="2.2" />
      <path d="M36 678H208V764H36Z" fill={C.sage} strokeWidth="2.6" /><path d="M96 700h52v40H96Z" fill={C.mustard} strokeWidth="2.4" /><path d="M122 706v8M118 710l4-5 4 5M122 734v-8M118 730l4 5 4-5M102 720h9M106 716l-5 4 5 4M142 720h-9M138 716l5 4-5 4" strokeWidth="2" fill="none" />
      {/* plant, thriving on neglect */}
      <path d="M92 334H152L144 372H100Z" fill={C.brick} /><path d="M88 326H156V340H88Z" fill={C.brick} />
      <g className="a-sway o-bottom" style={{ ["--t" as string]: "7s" }} fill={C.moss} strokeWidth="2.4">
        <path d="M120 326C112 284 84 268 62 270 70 300 92 318 120 326ZM122 326C130 280 160 262 184 268 176 300 152 318 122 326ZM120 326C104 292 106 254 122 232 140 256 138 294 122 326Z" /><path d="M121 322V250" fill="none" strokeWidth="1.8" />
      </g>
    </Ink>
  );
}

export function StreetDoor() {
  return (
    <Ink w={3.2}>
      <path d="M1378 176H1560V716H1378Z" fill={C.oak} /><path d="M1396 194H1542V716H1396Z" fill={C.moss} />
      <path d="M1414 214H1524V430H1414Z" fill={C.mist} /><Shade d="M1414 214H1480L1414 360Z" fill={C.ivory} o={0.5} />
      <g transform="translate(1469 318) scale(-1 1)"><text textAnchor="middle" fontFamily="var(--font-title)" fontSize="25" fill={C.brick} stroke="none">Courier</text><text y="-28" textAnchor="middle" fontFamily="var(--font-title)" fontSize="13" fill={C.brick} stroke="none">The Bellhaven</text></g>
      <path d="M1414 456H1524V570H1414ZM1414 592H1524V694H1414Z" fill={C.forest} strokeWidth="2.6" />
      <circle cx="1410" cy="500" r="9" fill={C.mustard} /><path d="M1444 640h50v9h-50Z" fill={C.mustard} strokeWidth="2.2" />
    </Ink>
  );
}

export function CoatStand() {
  return (
    <Ink w={3}>
      <path d="M1330 250V716M1330 700l-34 26M1330 700l34 26" strokeWidth="8" /><path d="M1330 268c-26 0-32-10-34-24M1330 268c26 0 32-10 34-24M1330 300c-18 0-22-6-24-16" fill="none" strokeWidth="7" />
      <path d="M1300 262C1280 330 1270 430 1276 520 1300 532 1346 532 1360 520 1364 420 1356 320 1342 266Z" fill={C.mustard} />
      <path d="M1300 262c10 12 30 14 42 4M1322 280C1316 360 1314 440 1318 526M1290 400l18 4M1294 452l22 4" fill="none" strokeWidth="2.4" /><path d="M1308 330h28M1308 372h28" stroke={C.umber} strokeWidth="6" />
      <path d="M1336 240c4-20 60-24 68-2-14 12-52 14-68 2Z" fill={C.forest} transform="rotate(-8 1364 236) translate(-26 -4)" />
    </Ink>
  );
}

export function Gramophone({ playing }: { playing: boolean }) {
  return (
    <Ink w={3}>
      <path d="M1190 612H1330V628H1190Z" fill={C.oak} /><path d="M1204 628l-8 112M1316 628l8 112" strokeWidth="9" /><path d="M1202 676h116" strokeWidth="5" />
      <path d="M1200 566H1312V612H1200Z" fill={C.walnut} /><path d="M1212 578h88v22h-88Z" fill={C.oak} strokeWidth="2.2" />
      <g transform="translate(1256 560) scale(1 .22)"><g className={playing ? "a-spin o-center" : undefined} style={{ ["--t" as string]: "2.2s" }}><circle r="52" fill={C.midnight} strokeWidth="5" /><circle r="17" fill={C.brick} strokeWidth="5" /><path d="M-40 0A40 40 0 0 1 0 -40" fill="none" stroke={C.steel} strokeWidth="4" /></g></g>
      <path d="M1310 588h16v-16" fill="none" strokeWidth="5" />
      <path d="M1296 556C1300 520 1280 506 1262 498" fill="none" strokeWidth="9" /><path d="M1296 556C1300 520 1280 506 1262 498" fill="none" stroke={C.mustard} strokeWidth="4" />
      <path d="M1270 508C1240 496 1200 470 1176 412 1210 400 1262 388 1312 408 1300 452 1290 484 1270 508Z" fill={C.mustard} />
      <ellipse cx="1244" cy="408" rx="69" ry="24" fill={C.ochre} transform="rotate(-2 1244 408)" /><ellipse cx="1246" cy="410" rx="30" ry="9" fill={C.umber} strokeWidth="2" />
      <path d="M1214 428C1230 462 1248 486 1266 502M1276 428C1276 460 1274 484 1270 502" fill="none" strokeWidth="1.8" />
    </Ink>
  );
}

export function Desk() {
  return (
    <Ink w={3.4}>
      <Shade d="M330 860H1230L1280 900H280Z" o={0.3} />
      <path d="M356 562H1150L1204 668H302Z" fill={C.oak} /><path d="M302 668H1204V694H302Z" fill={C.walnut} />
      <path d="M322 694H560V884H322ZM946 694H1184V884H946Z" fill={C.oak} /><path d="M560 694H946V760H560Z" fill={C.walnut} /><Shade d="M560 760H946V884H560Z" o={0.36} />
      <path d="M964 710H1166V786H964ZM964 800H1166V874H964Z" fill={C.oak} strokeWidth="2.6" /><circle cx="1065" cy="748" r="8" fill={C.mustard} strokeWidth="2.4" /><circle cx="1065" cy="838" r="8" fill={C.mustard} strokeWidth="2.4" />
      <Hatch d="M322 694H340V884H322ZM946 694H956V884H946Z" />
      <path d="M430 582H700L690 652H398Z" fill={C.moss} strokeWidth="2" opacity=".55" />
      <path d="M340 648h160M1010 584h110M780 650h90" strokeWidth="1.6" opacity=".6" />
    </Ink>
  );
}

export const DeskDrawer = () => (
  <Ink w={2.6}>
    <path d="M340 710H542V786H340Z" fill={C.oak} /><circle cx="441" cy="748" r="8" fill={C.mustard} strokeWidth="2.4" />
    <path d="M396 711l6 9h78l5-9" fill={C.ivory} strokeWidth="2" />
    <path d="M340 800H542V874H340Z" fill={C.oak} /><circle cx="441" cy="838" r="8" fill={C.mustard} strokeWidth="2.4" />
  </Ink>
);

export function RadioSet() {
  return (
    <Ink w={3}>
      <path d="M388 576V478C388 436 420 414 458 414S528 436 528 478V576Z" fill={C.walnut} /><path d="M400 566V482C400 448 426 428 458 428S516 448 516 482V566Z" fill={C.oak} strokeWidth="2" />
      <path d="M418 500V482C418 458 436 446 458 446S498 458 498 482V500Z" fill={C.sand} strokeWidth="2.2" /><path d="M432 498V462M445 498V450M458 498V446M471 498V450M484 498V462" strokeWidth="3" />
      <path d="M416 512h84v18h-84Z" fill={C.straw} strokeWidth="2.2" /><path d="M424 518v6M434 518v6M444 518v6M454 518v6M464 518v6M474 518v6M484 518v6" strokeWidth="1.6" /><path className="a-sway o-bottom" d="M459 512v18" stroke={C.brick} strokeWidth="3" />
      <circle cx="432" cy="550" r="9" fill={C.ivory} strokeWidth="2.4" /><circle cx="484" cy="550" r="9" fill={C.ivory} strokeWidth="2.4" /><path d="M432 550v-7M484 550l5-5" strokeWidth="2.4" />
      <path d="M516 426C540 390 540 340 530 300" fill="none" strokeWidth="2.4" />
    </Ink>
  );
}

export function DeskLamp({ on }: { on: boolean }) {
  return (
    <>
      {on && <path d="M556 474 430 662H790L664 474Z" fill={C.straw} opacity=".42" />}
      <Ink w={3}>
        <path d="M574 594h72l-8-14h-56Z" fill={C.mustard} /><path d="M610 580V474" strokeWidth="9" /><path d="M610 580V474" stroke={C.mustard} strokeWidth="4" />
        <path d="M546 476C546 440 566 422 610 422S674 440 674 476Z" fill={on ? C.forest : C.moss} /><path d="M546 476H674" strokeWidth="5" />
        <path d="M562 462C564 446 576 438 592 434" fill="none" stroke={C.sage} strokeWidth="4" /><path d="M610 422v-10" /><circle cx="610" cy="409" r="5" fill={C.mustard} strokeWidth="2.2" />
        <path d="M644 476v26" strokeWidth="2" /><circle cx="644" cy="505" r="4" fill={C.brick} strokeWidth="2" />
      </Ink>
    </>
  );
}

export const Typewriter = () => (
  <Ink w={3}>
    <g className="a-flutter o-bottom"><path d="M716 482V398H842V482Z" fill={C.ivory} /><path d="M730 416h84M730 430h96M730 444h60M730 458h88" strokeWidth="2.2" opacity=".7" /></g>
    <path d="M692 484H866V504H692Z" fill={C.ink} /><circle cx="688" cy="494" r="9" fill={C.steel} strokeWidth="2.4" /><circle cx="870" cy="494" r="9" fill={C.steel} strokeWidth="2.4" />
    <path d="M706 504H852L880 584H678Z" fill={C.brick} /><path d="M724 512H834L842 534H716Z" fill={C.ink} strokeWidth="2" />
    <g fill={C.ivory} strokeWidth="1.8">{[546, 559, 572].map((y, r) => Array.from({ length: 9 + r }, (_, i) => <circle key={`${r}${i}`} cx={r2(712 - r * 6 + i * (16.4 - r * 0.6))} cy={y} r="4.6" />))}</g>
  </Ink>
);

export const Telephone = ({ ringing }: { ringing: boolean }) => (
  <g className={ringing ? "ringing o-bottom" : undefined}>
    <Ink w={3}>
      <path d="M940 584C940 552 956 536 974 530V518H1012V530C1030 536 1046 552 1046 584Z" fill={C.ink} /><circle cx="993" cy="560" r="17" fill={C.ivory} strokeWidth="2.4" />
      <circle cx="993" cy="560" r="11" fill="none" strokeWidth="4" strokeDasharray="1 5.500" /><circle cx="993" cy="560" r="4" fill={C.brick} strokeWidth="1.6" />
      <path d="M936 512C932 494 946 488 960 492 982 500 1004 500 1026 492 1040 488 1054 494 1050 512 1046 520 1030 522 1024 512 1004 518 982 518 962 512 956 522 940 520 936 512Z" fill={C.ink} />
      <path d="M950 498c14 6 72 6 86 0" stroke={C.slate} strokeWidth="2.4" fill="none" />
      {ringing && <g stroke={C.brick} strokeWidth="4" fill="none"><path d="M922 486l-14-12M934 472l-8-16M1064 486l14-12M1052 472l8-16" /></g>}
    </Ink>
  </g>
);

export const TeaCup = () => (
  <Ink w={2.8}>
    <g fill="none" stroke={C.ivory} strokeWidth="4.500">
      <path className="a-steam" d="M1086 530c-8-10 8-16 0-28" /><path className="a-steam" style={{ animationDelay: "1.6s" }} d="M1102 530c8-10-8-16 0-28" />
    </g>
    <ellipse cx="1094" cy="590" rx="36" ry="7" fill={C.ivory} /><path d="M1070 548H1118C1118 576 1108 588 1094 588S1070 576 1070 548Z" fill={C.ivory} /><path d="M1118 554c16-2 16 20-4 20" fill="none" strokeWidth="4" /><path d="M1072 558h44" stroke={C.ocean} strokeWidth="4" /><ellipse cx="1094" cy="548" rx="24" ry="5" fill={C.walnut} strokeWidth="2.2" />
  </Ink>
);

export const DeskNewspaper = () => (
  <Ink w={2.6}>
    <path d="M330 658 356 604 510 600 500 656Z" fill={C.ivory} /><path d="M366 614 502 610 500 622 361 626Z" fill={C.ink} strokeWidth="1" />
    <path d="M360 634l58-1M356 643l60-1M430 632l66-2M428 641l68-2M426 650l68-2" strokeWidth="2" /><path d="M330 658l2 8 170-2-2-8" fill={C.sand} />
  </Ink>
);

export const DeskTelegram = ({ urgent }: { urgent: boolean }) => (
  <g className={urgent ? "a-bob" : undefined} style={{ ["--t" as string]: "2.6s" }}>
    <Ink w={2.8}>
      <path d="M560 662 580 606 726 602 734 658Z" fill={C.straw} /><path d="M590 616l64-2M586 628l130-3M583 640l116-3" stroke={C.ivory} strokeWidth="8" /><path d="M590 616l64-2M586 628l130-3M583 640l116-3" strokeWidth="1.8" strokeDasharray="7 4" />
      <circle cx="712" cy="646" r="10" fill={C.violet} strokeWidth="2.2" />
    </Ink>
  </g>
);

export const LabNotebook = () => (
  <Ink w={2.8}>
    <path d="M774 660 786 606 908 604 914 656Z" fill={C.forest} /><path d="M774 660v9l140-4v-9Z" fill={C.ivory} /><path d="M794 607l-10 52" stroke={C.mustard} strokeWidth="5" />
    <path d="M822 648c4-34 60-34 64 0M822 648h64" fill="none" stroke={C.straw} strokeWidth="3" /><path d="M854 648l18-20" stroke={C.straw} strokeWidth="3" />
    <path d="M900 604l24-22 6 6-24 22Z" fill={C.mustard} strokeWidth="2" />
  </Ink>
);

export const Passport = () => (
  <Ink w={2.8}>
    <path d="M982 658 992 602 1064 604 1070 660Z" fill={C.brick} /><path d="M982 658l88 2v7l-88-2Z" fill={C.ivory} /><circle cx="1027" cy="628" r="13" fill="none" stroke={C.straw} strokeWidth="3" /><path d="M1014 628h26M1027 615v26M1008 650h40" stroke={C.straw} strokeWidth="2.4" />
    <path d="M1056 612 1116 604l6 14-60 10Z" fill={C.ivory} strokeWidth="2" /><path d="M1068 618l42-6" strokeWidth="2" strokeDasharray="5 3" />
  </Ink>
);

export const Basket = () => (
  <Ink w={3}>
    <ellipse cx="180" cy="822" rx="104" ry="24" fill={C.walnut} /><ellipse cx="180" cy="816" rx="88" ry="17" fill={C.brickDark} />
  </Ink>
);
export const BasketFront = () => (
  <Ink w={3}>
    <path d="M76 820C80 858 110 878 180 878S280 858 284 820C260 844 230 848 180 848S100 844 76 820Z" fill={C.sand} />
    <path d="M94 842l18 26M124 850l16 28M160 852l12 28M196 852l10 28M230 850l8 24M258 842l4 20M112 868l12-18M144 876l14-26M178 878l16-28M214 876l12-28M246 866l10-24" strokeWidth="2" opacity=".7" fill="none" />
    <path d="M150 854h64v20h-64Z" fill={C.ivory} strokeWidth="2.2" /><text x="182" y="871" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="19" fill={C.ink} stroke="none">PIP</text>
  </Ink>
);
