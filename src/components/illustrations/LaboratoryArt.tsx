import { restingControls, runMachine } from "@/lib/science/machine";
import { MachineArt } from "../laboratory/Machine";
import { C, Hatch, Ink, r2, Shade } from "./kit";
import { BellhavenDistance } from "./Town";

/** Under the glass roof: a room where nothing is quite switched off. */
export function LaboratoryBackdrop() {
  return (
    <>
      <rect width="1600" height="900" fill="#D9CFA9" />
      <Ink w={3.2}>
        <path d="M0 0H1600V40H0Z" fill={C.walnut} />
        {/* big round window over the town */}
        <circle cx="300" cy="222" r="150" fill={C.oak} />
      </Ink>
      <clipPath id="lab-w"><circle cx="300" cy="222" r="132" /></clipPath>
      <g clipPath="url(#lab-w)"><g transform="translate(118 66) scale(.34)"><BellhavenDistance /></g></g>
      <Ink w={3.2} fill="none"><circle cx="300" cy="222" r="132" /><path d="M300 90V354M168 222H432M207 129l186 186M393 129 207 315" strokeWidth="5" /></Ink>
      <Ink w={3.2}>
        <path d="M0 560H1600V740H0Z" fill={C.sage} /><path d="M0 552H1600V568H0Z" fill={C.walnut} />
        {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i * 104 + 20} 590h72v128h-72Z`} fill="none" strokeWidth="2" opacity=".5" />)}
        <path d="M0 740H1600V900H0Z" fill={C.oak} /><path d="M0 740H1600V756H0Z" fill={C.walnut} />
        <path d="M0 800H1600M0 850H1600M160 756v44M420 756v44M700 756v44M980 756v44M1300 756v44M300 800v50M600 800v50M900 800v50M1180 800v50M1460 800v50" strokeWidth="1.800" opacity=".55" />
        {/* blackboard */}
        <path d="M500 96H812V292H500Z" fill={C.walnut} /><path d="M514 110H798V278H514Z" fill={C.moss} />
        <g fill="none" stroke={C.ivory} strokeWidth="2.600" opacity=".9"><path d="M536 196C560 130 590 130 612 196S664 262 688 196 742 130 766 196" /><path d="M530 196H782M536 122v146" /><path d="M700 236l8 14 12-32h52" /></g><g fill={C.ivory} stroke="none"><text x="548" y="262" fontFamily="var(--font-hand)" fontSize="26">T = 2π</text><text x="724" y="246" fontFamily="var(--font-hand)" fontSize="24">L/g</text><text x="640" y="140" fontFamily="var(--font-hand)" fontSize="21">why not?</text></g>
        <path d="M494 292H818V302H494Z" fill={C.oak} />
        {/* ceiling ropes, a small aeroplane, an unwise umbrella */}
        <path d="M930 40V92M1012 40V88" strokeWidth="2" /><g className="a-sway o-top"><path d="M890 98C930 84 1040 84 1066 100L1076 84 1090 104C1040 122 930 122 890 108Z" fill={C.mustard} /><path d="M950 96 912 134H960L1000 100Z" fill={C.brick} /><path d="M886 82v42" strokeWidth="5" /></g>
        {/* shelf */}
        <path d="M850 256H1100V272H850Z" fill={C.oak} /><path d="M870 272v22M1080 272v22" strokeWidth="6" />
        <path d="M864 256v-52h32v52Z" fill={C.mist} /><path d="M870 256v-30h20v30Z" fill={C.brick} strokeWidth="2" /><path d="M860 204h40v-10h-40Z" fill={C.oak} /><path d="M906 256v-40h28v40Z" fill={C.straw} /><path d="M902 216h36v-9h-36Z" fill={C.oak} />
        <circle cx="1064" cy="222" r="26" fill={C.sea} /><path d="M1064 196c-20 16-20 36 0 52M1040 214h48" fill="none" strokeWidth="2.200" /><path d="M1048 256h32M1064 248v8" strokeWidth="5" />
      </Ink>
      <Hatch d="M0 40H150V552H0Z" o={0.16} /><Shade d="M1380 40H1600V740H1380Z" o={0.1} />
      <path d="M176 300 60 740H420L420 290Z" fill={C.ivory} opacity=".22" />
    </>
  );
}

export const PendulumRack = () => (
  <Ink w={3.2}>
    <Shade d="M66 742H470L500 762H56Z" o={0.26} />
    <path d="M86 410 60 742M454 410 480 742" strokeWidth="15" /><path d="M86 410 60 742M454 410 480 742" strokeWidth="8" stroke={C.walnut} /><path d="M66 396H474V420H66Z" fill={C.walnut} /><path d="M52 730H490V748H52Z" fill={C.walnut} />
    {Array.from({ length: 11 }, (_, i) => { const x = 108 + i * 32.4; const L = 262 - i * 13; const a = Math.sin(i * 0.62) * 15; return <g key={i} transform={`rotate(${r2(a)} ${r2(x)} 420)`}><path d={`M${r2(x)} 420v${L}`} strokeWidth="1.800" /><circle cx={r2(x)} cy={420 + L} r="13" fill={i % 5 ? C.brick : C.mustard} strokeWidth="2.600" /></g>; })}
  </Ink>
);

export const Scope = () => (
  <Ink w={3.2}>
    <path d="M736 588H1050V610H736Z" fill={C.walnut} /><path d="M760 610V742M1026 610V742" strokeWidth="15" /><path d="M760 610V742M1026 610V742" strokeWidth="8" stroke={C.walnut} /><path d="M760 690H1026" strokeWidth="6" />
    <path d="M776 372H1010V588H776Z" fill={C.brick} /><Shade d="M984 372H1010V588H984Z" /><circle cx="870" cy="466" r="78" fill={C.mustard} /><circle cx="870" cy="466" r="66" fill={C.midnight} />
    <path d={`M${Array.from({ length: 121 }, (_, i) => { const t = (i / 120) * Math.PI * 2; return `${r2(870 + Math.sin(3 * t + 1.2) * 46)} ${r2(466 + Math.sin(2 * t) * 46)}`; }).join("L")}Z`} fill="none" stroke={C.straw} strokeWidth="3.400" />
    <circle cx="978" cy="410" r="14" fill={C.ivory} /><circle cx="978" cy="452" r="14" fill={C.ivory} /><circle cx="978" cy="494" r="14" fill={C.mustard} /><path d="M978 410l6-9M978 452l-8-7M978 494v-11" strokeWidth="3" /><path d="M792 560h70v14h-70Z" fill={C.ivory} strokeWidth="2" />
    <path d="M790 372c-14-40 30-40 22-76M996 372c14-30-14-44 0-78" fill="none" strokeWidth="4" stroke={C.ink} />
  </Ink>
);

export const MachineInRoom = () => (
  <g transform="translate(1040 318) scale(.62)"><MachineArt c={{ ...restingControls, lever: true }} out={runMachine({ ...restingControls, lever: true })} /></g>
);
export const MachineTable = () => <Ink w={3.2}><path d="M1062 596H1480V616H1062Z" fill={C.walnut} /><path d="M1086 616V742M1456 616V742" strokeWidth="15" /><path d="M1086 616V742M1456 616V742" strokeWidth="8" stroke={C.walnut} /></Ink>;

export const IllusionBox = () => (
  <Ink w={3.2}>
    <path d="M1506 330H1620V750H1506Z" fill={C.violet} /><path d="M1494 306H1620V334H1494Z" fill={C.mustard} /><path d="M1520 352H1620V560H1520Z" fill={C.ivory} /><path d="M1538 420h44v44h-44ZM1556 402h44v44h-44ZM1538 420l18-18M1582 420l18-18M1582 464l18-18M1538 464l18-18" fill="none" strokeWidth="3.400" /><path d="M1520 580H1620V730H1520Z" fill={C.ink} opacity=".25" /><circle cx="1536" cy="650" r="8" fill={C.mustard} /><text x="1562" y="526" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="22" fill={C.ink} stroke="none">look in</text>
  </Ink>
);

export const NotebookUnderJar = () => (
  <Ink w={2.8}><path d="M948 256v-14h82v14Z" fill={C.brick} /><path d="M954 246h76" stroke={C.ivory} strokeWidth="4" /><path d="M966 242v-44c0-16 44-16 44 0v44Z" fill={C.mist} opacity=".85" /><path d="M974 242c0-18 28-18 28 0Z" fill={C.forest} strokeWidth="2" /><path d="M988 228v-12m0 0c-10 0-10-8-4-10m4 10c10 0 10-8 4-10" fill="none" strokeWidth="2.400" /></Ink>
);
