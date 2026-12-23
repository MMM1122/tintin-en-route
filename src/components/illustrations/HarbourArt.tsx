import { C, Hatch, Ink, Shade } from "./kit";
import { Bust } from "./Portrait";
import { BellhavenDistance, Gulls, Sailboat } from "./Town";

export function HarbourBackdrop() {
  return (
    <>
      <BellhavenDistance sunX={470} />
      <Gulls at={[[640, 150], [700, 190], [330, 250], [1300, 90]]} />
      <Ink w={3}>
        <Sailboat x={760} y={618} s={1} sail={C.mustard} /><Sailboat x={600} y={596} s={0.7} sail={C.sage} hull={C.brick} />
        <path d="M0 668H1600V900H0Z" fill={C.sand} /><path d="M0 668H1600V690H0Z" fill={C.paper} />
      </Ink>
      <g stroke={C.ink} strokeWidth="2" opacity=".45" fill="none"><path d="M0 736H1600M0 800H1600M90 690v46M260 690v46M470 690v46M640 690v46M850 690v46M1040 690v46M1240 690v46M1440 690v46M180 736v64M400 736v64M610 736v64M800 736v64M1010 736v64M1200 736v64M1400 736v64M60 800v100M320 800v100M560 800v100M780 800v100M1000 800v100M1260 800v100M1500 800v100" /></g>
    </>
  );
}

/** The seaward end of Bellhaven station, with the famous bench. */
export function PlatformTwo() {
  return (
    <Ink w={3.2}>
      <path d="M36 300V706M402 300V706" strokeWidth="13" /><path d="M36 300V706M402 300V706" strokeWidth="6" stroke={C.moss} />
      <path d="M36 380C70 380 84 350 84 316M402 380C368 380 354 350 354 316" fill="none" strokeWidth="5" />
      <path d="M-20 316H470L436 250H-20Z" fill={C.slate} /><path d="M-20 294H458M-20 272H448" strokeWidth="1.8" strokeDasharray="18 9" opacity=".6" />
      <path d={`M-20 316H470${Array.from({ length: 14 }, () => "l-17.500 20-17.500-20").join("")}`} fill={C.ivory} strokeWidth="2.4" />
      <path d="M96 360H344V412H96Z" fill={C.ivory} /><text x="220" y="396" textAnchor="middle" fontFamily="var(--font-title)" fontSize="30" fill={C.ink} stroke="none">Bellhaven · 2</text>
      <path d="M130 360v-28M310 360v-28" />
    </Ink>
  );
}
export const WetBench = () => (
  <Ink w={3}>
    <Shade d="M84 706H372L400 726H74Z" o={0.26} />
    <path d="M100 640v66M344 640v66M112 560v90M332 560v90" strokeWidth="9" /><path d="M88 560H356V580H88ZM88 590H356V610H88ZM80 632H364V650H80Z" fill={C.forest} />
    <path d="M200 650l60 0-6 6h-48Z" fill={C.sage} strokeWidth="1.6" />
    <g transform="rotate(-6 250 560)"><path d="M196 530h112v44h-112Z" fill={C.ivory} /><text x="252" y="560" textAnchor="middle" fontFamily="var(--font-type)" fontSize="20" fill={C.brick} stroke="none">WET PAINT</text></g>
  </Ink>
);
export const Parcel = () => (
  <Ink w={3}>
    <Shade d="M712 780H850L872 796H700Z" o={0.26} />
    <path d="M712 700H846V780H712Z" fill={C.oak} /><path d="M712 700 730 676H862L846 700Z" fill={C.straw} /><path d="M846 700 862 676V752L846 780Z" fill={C.walnut} />
    <path d="M776 700V780M776 700l14-24M712 736H846l16-24" fill="none" stroke={C.ivory} strokeWidth="4" /><path d="M776 700c-26-22-34 4 0 0ZM776 700c22-24 38 0 0 0Z" fill="none" stroke={C.ivory} strokeWidth="4" />
    <path d="M724 746h40v22h-40Z" fill={C.ivory} strokeWidth="1.8" /><path d="M730 754h26M730 761h18" strokeWidth="1.6" />
  </Ink>
);
export const Bollard = () => (
  <Ink w={3}><path d="M452 740V690C440 684 440 664 460 662H500C520 664 520 684 508 690V740Z" fill={C.ink} /><path d="M446 708c22 12 48 12 70 0M448 720c20 12 46 12 66 0" fill="none" stroke={C.sand} strokeWidth="6" /><path d="M516 712C560 760 640 700 690 668" fill="none" stroke={C.sand} strokeWidth="5" /></Ink>
);
export const TelegraphOffice = () => (
  <Ink w={3.2}>
    <Shade d="M960 806H1290L1330 828H950Z" o={0.26} />
    <path d="M968 440H1278V806H968Z" fill={C.straw} /><Shade d="M1220 440H1278V806H1220Z" /><path d="M944 440 990 374H1256L1302 440Z" fill={C.brick} /><path d="M970 418H1276M986 396H1262" strokeWidth="1.8" strokeDasharray="16 9" opacity=".6" />
    <path d="M1110 374V300M1090 312h40M1096 328h28" strokeWidth="5" /><path d="M1090 312C1300 340 1500 270 1610 230M1130 312C1300 332 1480 290 1610 260" fill="none" strokeWidth="2" />
    <path d="M984 456H1262V496H984Z" fill={C.moss} strokeWidth="2.6" /><text x="1123" y="485" textAnchor="middle" fontFamily="var(--font-title)" fontSize="26" fill={C.straw} stroke="none">Telegraph Office</text>
    <path d="M1012 520H1160V700H1012Z" fill={C.paper} /><svg x="1024" y="532" width="124" height="150" viewBox="24 44 194 236" preserveAspectRatio="xMidYMid slice"><rect width="240" height="290" fill={C.walnut} /><Bust id="renn" /></svg><path d="M1024 532H1148V682H1024Z" fill="none" />
    <path d="M1000 700H1172V720H1000Z" fill={C.oak} /><path d="M1030 700v-10h36v10" fill={C.ivory} strokeWidth="2.2" />
    <path d="M1186 552H1256V806H1186Z" fill={C.moss} /><path d="M1198 566h46v90h-46Z" fill={C.mist} strokeWidth="2.4" /><circle cx="1246" cy="690" r="5" fill={C.mustard} strokeWidth="2" />
    <Hatch d="M1012 740H1160V806H1012Z" o={0.24} />
  </Ink>
);
export const NoticeBoard = () => (
  <Ink w={3}>
    <path d="M1338 560V800M1442 560V800" strokeWidth="9" /><path d="M1322 540H1458V690H1322Z" fill={C.oak} /><path d="M1312 540 1390 508 1468 540Z" fill={C.moss} />
    <g strokeWidth="2"><path d="M1334 554h48v40h-48Z" fill={C.ivory} transform="rotate(-3 1358 574)" /><path d="M1394 556h50v56h-50Z" fill={C.mist} /><path d="M1336 606h50v66h-50Z" fill={C.blush} /><path d="M1398 624h46v44h-46Z" fill={C.ivory} transform="rotate(4 1420 646)" /><path d="M1342 566h32M1342 576h24M1402 570h34M1402 582h34M1402 594h20M1344 622h34M1344 634h34M1344 646h22M1404 640h32M1404 650h22" /></g>
  </Ink>
);
export const CourierDoor = () => (
  <Ink w={3.4}>
    <path d="M1492 236H1610V806H1492Z" fill={C.brick} /><path d="M1478 236H1610V210H1478Z" fill={C.paper} /><path d="M1492 440H1610V492H1492Z" fill={C.moss} /><text x="1508" y="477" fontFamily="var(--font-title)" fontSize="22" fill={C.straw} stroke="none">Courier</text>
    <path d="M1516 526H1610V806H1516Z" fill={C.paper} /><path d="M1532 544H1610V806H1532Z" fill={C.forest} /><path d="M1548 562H1610V670H1548Z" fill={C.straw} /><path d="M1510 280H1610V400H1510Z" fill={C.paper} /><path d="M1522 292H1610V388H1522Z" fill={C.night} /><path d="M1504 806H1610V822H1504Z" fill={C.sand} />
  </Ink>
);
