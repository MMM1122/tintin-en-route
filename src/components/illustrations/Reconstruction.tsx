import type { ReactNode } from "react";
import type { reconstruction } from "@/content/cases/missing-telegram";
import { C, Hatch, Ink, r2, Shade } from "./kit";
import { Bust } from "./Portrait";

/** The six panels that close Case 001. Each is drawn in a 400 by 300 box. */

const Envelope = ({ x, y, r = 0, s = 1, children }: { x: number; y: number; r?: number; s?: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0H120V78H0Z" fill={C.ivory} /><path d="M0 0 60 44 120 0" fill={C.paper} />{children}</g>
);
const Speed = ({ d }: { d: string }) => <path d={d} stroke={C.ink} strokeWidth="3" fill="none" />;

const panels: Record<(typeof reconstruction)[number]["scene"], ReactNode> = {
  garbled: (
    <>
      <rect width="400" height="300" fill={C.peach} stroke="none" /><path d="M0 0H400V60H0Z" fill={C.straw} stroke="none" />
      <path d="M250 26H380V150H250Z" fill={C.night} /><path d="M315 26V150M250 88H380" /><circle cx="350" cy="58" r="13" fill={C.ivory} strokeWidth="2" />
      <g transform="translate(20 26) scale(.86)"><Bust id="renn" /></g>
      <path d="M0 232H400V300H0Z" fill={C.oak} /><path d="M276 182H376V232H276Z" fill={C.walnut} /><circle cx="302" cy="206" r="13" fill={C.mustard} /><circle cx="348" cy="206" r="13" fill={C.mustard} />
      <path d="M290 182C286 150 240 170 210 210S120 260 60 246l4 24c70 16 140-10 168-44s50-34 52-22Z" fill={C.ivory} /><g fill={C.ink} stroke="none" fontFamily="var(--font-type)" fontSize="17"><text x="76" y="266" transform="rotate(-4 76 266)">S GN L R</text><text x="172" y="252" transform="rotate(-34 172 252)">P AT ?</text></g>
      <path d="M296 164l-8-16M314 160l2-18M332 166l12-13" strokeWidth="4" />
    </>
  ),
  window: (
    <>
      <rect width="400" height="300" fill={C.moss} stroke="none" /><path d="M84 -4H336V218H84Z" fill={C.night} /><path d="M84 60H336" stroke={C.slate} strokeWidth="2" />
      <g transform="translate(150 28) rotate(15 110 260) scale(.8)"><Bust id="lisle" /></g>
      <path d="M66 -6H84V218H66ZM336 -6H354V218H336Z" fill={C.oak} /><path d="M40 218H380V244H40Z" fill={C.oak} /><path d="M0 244H400V300H0Z" fill={C.forest} />
      <Envelope x={92} y={176} r={-9} s={0.8}><text x="86" y="70" fontFamily="var(--font-type)" fontSize="15" fill={C.ink} stroke="none">B</text></Envelope>
      <Speed d="M296 40q22 8 30 28M306 24q28 10 40 36" /><path d="M-6 300V236c22-16 48-10 60 6l40-24c14-4 18 10 8 18L58 280v20Z" fill={C.violet} /><path d="M74 230l26-14c14-4 18 10 8 18l-18 12Z" fill={C.skinD} />
    </>
  ),
  bench: (
    <>
      <rect width="400" height="300" fill={C.night} stroke="none" /><path d="M0 150H400V300H0Z" fill={C.slate} /><path d="M0 150H400V166H0Z" fill={C.steel} /><path d="M0 214H400M0 262H400M90 166v48M240 166v48M160 214v48M320 214v48" strokeWidth="1.8" opacity=".5" />
      <path d="M330 150V20" strokeWidth="9" /><path d="M306 30h48l-8-24h-32Z" fill={C.straw} /><path d="M300 30H360L400 150H240Z" fill={C.straw} opacity=".2" stroke="none" />
      <g transform="translate(262 92) scale(.6)"><Bust id="tack" /></g><path d="M262 256h150v50h-150Z" fill={C.forest} />
      <path d="M40 160v90M216 160v90" strokeWidth="9" /><path d="M20 84H236V108H20ZM20 118H236V142H20ZM10 160H246V182H10Z" fill={C.forest} /><path d="M28 108v13M60 142v16M196 108v20" stroke={C.forest} strokeWidth="6" />
      <g transform="rotate(-5 128 100)"><path d="M78 78h100v40H78Z" fill={C.ivory} /><text x="128" y="105" textAnchor="middle" fontFamily="var(--font-type)" fontSize="18" fill={C.brick} stroke="none">WET PAINT</text></g>
      <Envelope x={92} y={206} r={-5} s={0.72}><path d="M20 62q22 8 40-2" stroke={C.forest} strokeWidth="8" /></Envelope><Speed d="M262 226H196M280 240H200M254 254H210" />
    </>
  ),
  seal: (
    <>
      <rect width="400" height="300" fill={C.brick} stroke="none" /><path d="M210 -4H390V148H210Z" fill={C.midnight} /><path d="M210 118c60-16 120-10 180-2v34H210Z" fill={C.snow} />
      <g transform="translate(224 116)"><path d="M0-22H50V0H0ZM56-22H106V0H56Z" fill={C.brickDark} /><g fill={C.straw} strokeWidth="1.8">{[6, 20, 34, 62, 76, 90].map((x) => <path key={x} d={`M${x} -17h9v9h-9Z`} />)}</g><path d="M112-24h36l6 24h-42Z" fill={C.forest} /><circle cx="150" cy="-40" r="9" fill={C.mist} /><circle cx="136" cy="-52" r="12" fill={C.mist} /></g>
      <path d="M200 -4H210V148H200ZM196 148H400V160H196Z" fill={C.oak} />
      <circle cx="98" cy="88" r="68" fill={C.oak} /><circle cx="98" cy="88" r="55" fill={C.ivory} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M98 38v9" strokeWidth={i % 3 ? 2.4 : 5} transform={`rotate(${i * 30} 98 88)`} />)}<path d="M98 88V56" strokeWidth="7" transform="rotate(2.500 98 88)" /><path d="M98 92V44" strokeWidth="4" transform="rotate(30 98 88)" /><circle cx="98" cy="88" r="5" fill={C.brick} />
      <path d="M0 210H400V300H0Z" fill={C.oak} /><Envelope x={120} y={176} r={-3} s={1.3}><circle cx="60" cy="42" r="16" fill={C.brick} /><path d="M54 42l4 5 9-11" strokeWidth="3" stroke={C.ivory} /><text x="72" y="72" fontFamily="var(--font-type)" fontSize="13" fill={C.ink} stroke="none">417-A</text></Envelope>
      <path d="M330 150l44 10-14 62-44-10Z" fill={C.walnut} transform="rotate(8 350 190)" /><path d="M318 214l46 6-3 16-46-6Z" fill={C.mustard} />
    </>
  ),
  sandwich: (
    <>
      <rect width="400" height="300" fill={C.midnight} stroke="none" /><path d="M0 0H400V300H0Z" fill="url(#k-hatch-light)" opacity=".08" stroke="none" />
      <g fill={C.ivory}><ellipse cx="176" cy="92" rx="17" ry="20" /><ellipse cx="224" cy="92" rx="17" ry="20" /></g><g fill={C.ink} stroke="none"><circle cx="180" cy="102" r="7" /><circle cx="220" cy="102" r="7" /></g><path d="M156 64q18-14 34-4M212 60q18-10 34 4" stroke={C.slate} strokeWidth="5" fill="none" />
      <g><path d="M90 206H310V276H90Z" fill={C.night} /><path d="M104 206 118 172H282L296 206Z" fill={C.violet} /><g fill={C.mustard}><path d="M130 198h26v30h-26ZM244 198h26v30h-26Z" /></g></g>
      <g transform="translate(150 118)"><path d="M0 46 50 4 104 40Z" fill={C.sand} /><path d="M2 46H102v8H2Z" fill={C.mustard} /><path d="M-2 54H106l-4 12H4Z" fill={C.sand} /><path d="M50 4q-10 12 2 16t2 14" fill={C.midnight} strokeWidth="2" /></g>
      <g fill={C.straw} stroke="none" fontFamily="var(--font-title)"><text x="58" y="182" fontSize="34" transform="rotate(-14 58 182)">click</text><text x="286" y="172" fontSize="34" transform="rotate(12 286 172)">click</text></g>
    </>
  ),
  blank: (
    <>
      <rect width="400" height="300" fill={C.mustard} stroke="none" />
      <g stroke={C.ivory} strokeWidth="11">{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <path key={i} d={`M${r2(200 + Math.cos(a) * 128)} ${r2(130 + Math.sin(a) * 118)}L${r2(200 + Math.cos(a) * 330)} ${r2(130 + Math.sin(a) * 300)}`} />; })}</g>
      <g transform="translate(96 12) scale(.9)"><Bust id="lisle" /></g><Speed d="M96 60 76 44M92 90H66M304 60l20-16M308 90h26" />
      <path d="M0 246H400V300H0Z" fill={C.oak} /><path d="M20 214H170V276H20Z" fill={C.oak} /><path d="M20 214 34 168H156L170 214Z" fill={C.walnut} /><path d="M86 214h18v16H86Z" fill={C.mustard} />
      <g transform="rotate(6 280 220)"><path d="M218 156H346V284H218Z" fill="#FFFDF5" /><text x="282" y="186" textAnchor="middle" fontFamily="var(--font-title)" fontSize="19" fill={C.ink} stroke="none">Received</text><path d="M234 196H330M234 256H330" strokeWidth="2" /></g><path d="M200 230c18-14 34-10 34 2s-14 18-30 20Z" fill={C.skinA} />
      <Shade d="M20 262H170V276H20Z" /><Hatch d="M0 280H400V300H0Z" o={0.3} />
    </>
  ),
};

export const Panel = ({ scene, className }: { scene: (typeof reconstruction)[number]["scene"]; className?: string }) => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true"><Ink w={3}>{panels[scene]}</Ink></svg>
);
