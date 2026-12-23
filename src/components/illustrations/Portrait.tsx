import type { ReactNode } from "react";
import type { CharacterId } from "@/content/types";
import { characters } from "@/content/characters";
import { C, Hatch, Ink, Shade } from "./kit";
import { Pip } from "./Pip";

/** Eyes, nose and mouth: as little as possible. */
const Face = ({ x = 120, y = 122, gap = 34, look = 0, brow = "calm", mouth, nose }: {
  x?: number; y?: number; gap?: number; look?: number; brow?: "calm" | "up" | "worried" | "stern"; mouth: string; nose: string;
}) => {
  const l = x - gap / 2;
  const r = x + gap / 2;
  const brows = {
    calm: `M${l - 9} ${y - 14}q8-6 16-2M${r - 7} ${y - 16}q8-4 16 2`,
    up: `M${l - 9} ${y - 20}q8-8 17-3M${r - 8} ${y - 23}q9-5 17 3`,
    worried: `M${l - 9} ${y - 12}q7-8 16-10M${r - 7} ${y - 22}q9 2 16 10`,
    stern: `M${l - 10} ${y - 19}l18 6M${r - 8} ${y - 13}l18-6`,
  }[brow];
  return (
    <g>
      <g className="a-blink o-center">
        <ellipse cx={l + look} cy={y} rx="3.4" ry="4.6" fill={C.ink} stroke="none" />
        <ellipse cx={r + look} cy={y} rx="3.4" ry="4.6" fill={C.ink} stroke="none" />
      </g>
      <path d={brows} fill="none" strokeWidth="3.4" />
      <path d={nose} fill="none" strokeWidth="2.6" />
      <path d={mouth} fill="none" strokeWidth="2.6" />
    </g>
  );
};

const Reporter = () => (
  <>
    <path d="M22 282 C26 224 60 204 92 196 L150 196 C186 204 214 226 220 282Z" fill={C.mustard} />
    <path d="M120 206V282M150 200c10 24 14 52 14 82" fill="none" />
    <path d="M100 232h40M100 260h40" strokeWidth="7" stroke={C.umber} />
    <path d="M96 172v30c10 14 40 14 50 0v-32Z" fill={C.skinE} />
    <Shade d="M96 184c14 16 36 16 50 2v14c-14 10-36 10-50 0Z" o={0.18} />
    <path d="M70 196c22 22 76 24 100 0l8 20c-30 26-88 26-116 0Z" fill={C.ink} />
    <path d="M150 214l22 48 16-8-18-48Z" fill={C.ink} />
    <path d="M76 100 C72 150 88 186 120 188 C154 186 168 150 164 102 C160 66 82 64 76 100Z" fill={C.skinE} />
    <path d="M76 124c-12-6-16 8-10 18 4 6 10 6 13 4M164 124c12-6 16 8 10 18-4 6-10 6-13 4" fill={C.skinE} />
    <path d="M70 118 C54 92 66 56 92 54 C104 36 142 36 152 56 C178 58 186 92 170 120 C166 108 162 98 150 94 C132 100 116 92 108 82 C100 94 84 98 76 100 C74 106 72 112 70 118Z" fill={C.umber} />
    <path d="M92 66c6-6 14-8 20-6M130 58c10 0 16 6 18 12M160 82c4 6 6 12 6 18M80 78c-4 6-6 12-6 18" fill="none" stroke={C.oak} strokeWidth="2.4" />
    <g fill={C.ivory} fillOpacity=".38"><circle cx="101" cy="126" r="16" /><circle cx="140" cy="126" r="16" /></g>
    <path d="M117 124q4-3 7 0M85 124l-8-4M156 124l8-4" fill="none" />
    <Face y={127} gap={38} look={1} brow="up" nose="M122 132q7 12-3 14" mouth="M106 160q16 11 32-3" />
    <path d="M60 60 C78 34 158 28 184 60 C166 74 82 76 60 60Z" fill={C.forest} />
    <path d="M118 36q4-12 8-1" fill="none" />
    <Shade d="M66 62c22 14 96 14 114 0-20 14-94 12-114 0Z" />
  </>
);

const Finch = () => (
  <g transform="translate(14 42) scale(.87)">
    <path d="M26 290 C32 232 70 212 98 206 L146 206 C176 212 208 234 214 290Z" fill={C.ivory} />
    <path d="M72 290 C74 246 84 226 92 214 L152 214 C162 226 170 248 170 290Z" fill={C.forest} />
    <path d="M92 214 88 196M152 214l4-18" strokeWidth="6" stroke={C.moss} />
    <rect x="96" y="246" width="50" height="30" fill={C.moss} strokeWidth="2.2" />
    <path d="M104 246v-14M112 246v-20M120 246v-12" strokeWidth="5" stroke={C.mustard} />
    <path d="M104 170v38c10 10 26 10 36 0v-40Z" fill={C.skinA} />
    <path d="M100 206l22 14 22-14-6 24-16-8-16 8Z" fill={C.brick} />
    <path d="M80 108 C76 150 96 192 122 196 C146 192 162 150 158 106 C152 74 88 74 80 108Z" fill={C.skinA} />
    <path d="M158 122c10-6 14 6 10 14-3 6-8 7-12 5" fill={C.skinA} />
    <circle cx="168" cy="146" r="5" fill={C.mustard} strokeWidth="2" />
    {/* the hair, and most of the pencils */}
    {[[150, 62, 48], [136, 44, 16], [92, 48, -42], [80, 74, -78]].map(([x, y, a]) => (
      <g key={a} transform={`translate(${x} ${y}) rotate(${a})`}>
        <path d="M-4 0V-44H4V0Z" fill={C.mustard} strokeWidth="2.2" /><path d="M-4 -44 0 -56 4 -44Z" fill={C.blush} strokeWidth="2.2" /><path d="M0 -56v3" strokeWidth="4" />
      </g>
    ))}
    <path d="M76 116 C62 96 66 74 80 66 C62 48 78 16 104 22 C116 2 152 6 152 28 C176 32 176 58 160 68 C174 78 172 100 162 114 C160 96 150 84 138 80 C122 88 96 84 88 86 C82 94 78 104 76 116Z" fill={C.steel} />
    <path d="M92 60c10-10 26-14 40-8M104 36c8-4 20-6 28 0M146 48c6 4 8 12 4 18M84 74c-4 6-6 12-6 18" fill="none" stroke={C.ivory} strokeWidth="2.6" />
    {/* goggles */}
    <path d="M78 92 160 90" strokeWidth="9" stroke={C.umber} />
    <circle cx="100" cy="90" r="17" fill={C.sky} /><circle cx="138" cy="89" r="17" fill={C.sky} />
    <path d="M92 84l8-6M130 83l8-6" stroke={C.ivory} />
    <Face y={126} gap={34} look={-2} brow="up" nose="M118 122 C108 138 98 148 104 154 C110 158 116 154 120 152" mouth="M108 172q14 7 28-6" />
    <path d="M92 142q-3 6 1 11M148 140q4 6 1 12" fill="none" strokeWidth="1.8" />
  </g>
);

const Marlow = () => (
  <>
    <path d="M10 282 C12 220 52 200 84 192 L158 192 C196 202 226 224 230 282Z" fill={C.brick} />
    <path d="M100 200l20 34 22-34" fill={C.ivory} />
    <path d="M120 234V282" /><circle cx="130" cy="250" r="4" fill={C.mustard} strokeWidth="2" /><circle cx="130" cy="272" r="4" fill={C.mustard} strokeWidth="2" />
    <Hatch d="M12 282C14 236 36 214 62 202C48 230 44 256 46 282Z" o={0.4} />
    <path d="M178 282l26-92 28 8-22 84Z" fill={C.paper} /><path d="M204 190c4-8 26-2 28 8-6 6-24 2-28-8Z" fill={C.ivory} />
    <path d="M196 226l22 6M192 242l22 6" stroke={C.ocean} strokeWidth="2.4" />
    <path d="M66 116 C62 170 84 206 120 206 C160 206 178 168 174 114 C170 62 72 60 66 116Z" fill={C.skinC} />
    <path d="M66 122c-14-6-18 10-11 22 4 7 11 7 15 4M174 122c14-6 18 10 11 22-4 7-11 7-15 4" fill={C.skinC} />
    <circle cx="56" cy="152" r="5" fill="none" stroke={C.mustard} />
    <path d="M92 92q10-12 28-13" fill="none" stroke={C.oak} strokeWidth="4" />
    <Face y={120} gap={46} brow="calm" nose="M112 126c-14 10-12 24 6 24s22-12 8-24" mouth="" />
    <path d="M90 108q8-9 18-4M134 104q10-5 18 4" fill="none" stroke={C.ivory} strokeWidth="8" />
    {/* the moustache arrives first */}
    <path d="M120 150 C104 140 78 146 62 170 C52 184 40 184 34 178 C40 200 70 206 92 194 C104 190 114 184 120 174 C126 184 136 190 148 194 C170 206 200 200 206 178 C200 184 188 184 178 170 C162 146 136 140 120 150Z" fill={C.ivory} />
    <path d="M78 176c12-4 22-10 28-18M162 176c-12-4-22-10-28-18M92 186c8-2 16-8 20-14M148 186c-8-2-16-8-20-14" fill="none" strokeWidth="1.8" />
    <path d="M176 124c16 30 10 60-8 78" fill="none" stroke={C.mustard} strokeWidth="2.4" strokeDasharray="5 4" />
  </>
);

const Postmaster = () => (
  <>
    <path d="M20 282 C24 210 66 186 94 178 L148 178 C182 190 214 214 220 282Z" fill={C.violet} />
    <path d="M94 178 60 118 84 108 120 168 156 108 180 118 148 178 120 214Z" fill="#46386B" />
    <path d="M80 104 C76 146 96 176 120 178 C146 176 164 146 160 104Z" fill={C.midnight} />
    <Hatch d="M20 282C24 230 50 200 80 186C62 220 58 250 58 282Z" o={0.5} />
    <path d="M60 96 C62 48 90 34 120 34 C152 34 178 48 180 96 C150 84 90 84 60 96Z" fill={C.violet} />
    <path d="M48 104 C80 82 160 82 192 104 C160 112 82 112 48 104Z" fill={C.midnight} />
    <path d="M60 92c36-14 84-14 120 0" fill="none" stroke={C.mustard} strokeWidth="5" />
    {/* post horn */}
    <g fill="none" stroke={C.mustard} strokeWidth="4"><circle cx="118" cy="62" r="10" /><path d="M128 62c8 0 10 2 16-4M144 52v12M108 66l-10 4" /></g>
    {/* a letter where a face might be */}
    <g transform="rotate(-7 120 150)">
      <rect x="76" y="122" width="92" height="60" fill={C.ivory} />
      <path d="M76 122l46 34 46-34" fill="none" />
      <circle cx="122" cy="152" r="9" fill={C.brick} />
    </g>
    <path d="M160 168c10-6 22-2 24 8 4 12-4 26-16 26-10 0-18-10-14-20" fill={C.ivory} />
    <path d="M160 176l-12 2M160 184l-12 2" />
    <g className="a-blink o-center" fill={C.straw} stroke="none"><circle cx="104" cy="116" r="2.6" /><circle cx="138" cy="112" r="2.6" /></g>
  </>
);

const Lisle = () => (
  <>
    <path d="M44 282 C46 232 78 216 98 210 L144 210 C168 216 196 234 198 282Z" fill={C.slate} />
    <path d="M98 208l22 40 24-40-8-14h-32Z" fill={C.ivory} />
    <path d="M114 218h14l6 44-13 14-13-14Z" fill={C.brick} />
    <path d="M98 208 84 232l22 12M144 208l14 24-22 12" fill={C.slate} />
    <path d="M106 170v34c8 8 22 8 30 0v-34Z" fill={C.skinA} />
    <path d="M84 104 C80 150 100 182 120 184 C142 182 160 150 156 104 C150 72 90 72 84 104Z" fill={C.skinA} />
    <path d="M84 116c-20-14-28 6-20 22 6 10 16 10 22 4M156 116c20-14 28 6 20 22-6 10-16 10-22 4" fill={C.blush} />
    <path d="M80 112 C70 76 92 56 118 62 C144 52 172 72 160 112 C156 92 146 82 122 76 C100 80 86 92 80 112Z" fill="#C06A34" />
    <path d="M120 62c-2 6-2 10 0 15M96 74c6-4 14-8 22-8M144 72c-6-4-12-6-20-6" fill="none" strokeWidth="2" />
    <g fill={C.ivory}><ellipse cx="103" cy="124" rx="9" ry="10" strokeWidth="2.2" /><ellipse cx="137" cy="124" rx="9" ry="10" strokeWidth="2.2" /></g>
    <Face y={125} gap={34} brow="worried" nose="M120 130q6 10-3 13" mouth="M108 164q6-7 12-2t12-1" />
    <path d="M168 92c4 8 6 10 6 14a6 6 0 0 1-12 0c0-4 2-6 6-14Z" fill={C.sky} strokeWidth="2" />
    <path d="M100 206c4 26 14 40 22 48M140 206c-4 24-10 38-18 48" fill="none" stroke={C.mustard} strokeWidth="2.6" strokeDasharray="4 3" />
    <g fill={C.mustard} strokeWidth="2"><circle cx="122" cy="260" r="6" /><path d="M120 266h4v14h-4Z" /></g>
  </>
);

const Tack = () => (
  <>
    <path d="M12 282 C14 226 48 206 82 198 L160 198 C196 208 226 228 228 282Z" fill={C.ivory} />
    <path d="M74 282 C70 246 78 222 90 200 L152 200 C164 222 172 248 168 282Z" fill={C.forest} />
    <path d="M106 200l14 26 16-26" fill={C.ivory} /><path d="M120 226V282" /><g fill={C.mustard} strokeWidth="2"><circle cx="128" cy="244" r="4" /><circle cx="128" cy="266" r="4" /></g>
    <path d="M94 176v28c16 14 38 14 54 0v-28Z" fill={C.skinD} />
    <path d="M94 196c12 14 40 14 54 0l4 12c-18 14-44 14-62 0Z" fill={C.brick} />
    <path d="M70 104 L72 156 C76 182 98 194 120 194 C144 194 166 182 170 156 L172 104Z" fill={C.skinD} />
    <Hatch d="M72 148c14 8 30 6 48 6s36 2 50-6c0 30-24 46-50 46s-48-16-48-46Z" kind="dots" o={0.34} />
    <path d="M70 118c-12-6-17 8-11 20 4 7 11 7 14 4M172 118c12-6 17 8 11 20-4 7-11 7-14 4" fill={C.skinD} />
    <Face y={122} gap={46} brow="calm" nose="M112 124c-12 14-8 26 8 24 14-1 14-14 4-24" mouth="M102 170q20 9 40-2" />
    <path d="M58 98 C54 58 84 44 120 44 C160 44 188 58 184 98 C150 86 92 86 58 98Z" fill={C.moss} />
    <path d="M52 104 C84 84 158 84 190 104 C162 114 82 114 52 104Z" fill={C.ink} />
    <rect x="102" y="58" width="38" height="22" fill={C.mustard} strokeWidth="2.2" /><path d="M116 62v14h7a4 4 0 0 0 0-7h-7h6a3.5 3.5 0 0 0 0-7Z" fill="none" strokeWidth="2.4" />
  </>
);

const Varga = () => (
  <>
    <path d="M4 282 C-2 220 26 190 70 184 C92 206 150 206 172 184 C218 190 244 222 238 282Z" fill={C.umber} />
    <path d="M14 246q10-8 8-22M36 266q10-12 6-28M60 278q8-14 2-30M200 270q-8-12-4-28M220 250q-10-8-8-24M178 278q-8-14-2-30M30 214q10 0 16-8M214 216q-10 0-18-8" fill="none" stroke={C.oak} strokeWidth="3" />
    <path d="M100 168v34c10 16 32 16 42 0v-34Z" fill={C.skinB} />
    <path d="M86 200c18 20 52 20 70 0" fill="none" stroke={C.ivory} strokeWidth="9" strokeDasharray="1 11" />
    <path d="M78 106 C76 152 96 184 122 186 C148 184 166 152 162 106 C156 72 84 72 78 106Z" fill={C.skinB} />
    {/* hair in one dramatic wave, with the white streak she insists is natural */}
    <path d="M70 150 C46 126 48 74 80 54 C100 34 152 34 170 58 C196 82 192 128 172 152 C176 126 170 104 152 92 C128 92 102 88 92 76 C84 96 74 118 70 150Z" fill={C.ink} />
    <path d="M94 74 C102 52 134 46 158 62 C140 58 118 62 106 82 C102 82 98 80 94 74Z" fill={C.ivory} />
    <path d="M160 58 C178 18 196 8 214 10 C212 34 196 54 172 68Z" fill={C.brick} /><path d="M166 62C182 40 196 24 208 16" fill="none" strokeWidth="2" />
    <Face y={124} gap={40} look={2} brow="stern" nose="M122 126q10 14-4 17" mouth="" />
    <path d="M92 119q9-8 19-1M133 118q10-7 19 1" fill="none" strokeWidth="4" />
    <path d="M106 160q8-6 15-2 8-4 15 2-7 12-15 12t-15-12Z" fill={C.brick} /><path d="M106 160q15 6 30 0" fill="none" strokeWidth="1.8" />
    <circle cx="148" cy="152" r="2.4" fill={C.ink} stroke="none" />
    <g fill={C.mustard} strokeWidth="2.2"><path d="M74 148l7 14-7 12-7-12Z" /><path d="M168 148l7 14-7 12-7-12Z" /></g>
  </>
);

const Brandt = () => (
  <>
    <path d="M30 282 C32 226 70 208 94 202 L148 202 C176 210 208 228 210 282Z" fill={C.ink} />
    <path d="M102 202l18 20 20-20" fill={C.ivory} /><path d="M120 222V282" stroke={C.slate} />
    <g fill={C.mustard} strokeWidth="2"><circle cx="102" cy="240" r="5" /><circle cx="138" cy="240" r="5" /><circle cx="102" cy="264" r="5" /><circle cx="138" cy="264" r="5" /></g>
    <path d="M36 246l26-14M206 246l-26-14" stroke={C.mustard} strokeWidth="5" />
    <path d="M104 178v24c10 10 26 10 36 0v-24Z" fill={C.skinD} />
    <path d="M82 96 C78 160 100 198 120 200 C142 198 162 158 158 96Z" fill={C.skinD} />
    <path d="M82 118c-11-5-15 8-9 18 3 6 9 6 12 4M158 118c11-5 15 8 9 18-3 6-9 6-12 4" fill={C.skinD} />
    <path d="M82 110 C70 130 74 166 92 176 C96 160 92 136 88 112ZM158 110c12 20 8 56-10 66-4-16 0-40 4-64Z" fill={C.ivory} />
    <path d="M80 140q6 4 10 14M160 140q-6 4-10 14" fill="none" strokeWidth="1.8" />
    <Face y={124} gap={36} brow="stern" nose="M120 122 C122 140 128 150 120 154 C116 156 112 152 112 150" mouth="M106 172h28" />
    <path d="M100 140q4 4 8 2M132 142q4 2 8-2" fill="none" strokeWidth="1.8" />
    <path d="M68 92V60C86 42 154 42 172 60v32C146 82 94 82 68 92Z" fill={C.ink} />
    <path d="M68 92V76c26-11 78-11 104 0v16c-26-10-78-10-104 0Z" fill={C.brick} />
    <path d="M60 100 C90 84 150 84 180 100 C152 108 88 108 60 100Z" fill={C.midnight} />
    <circle cx="120" cy="66" r="9" fill={C.mustard} strokeWidth="2.2" /><path d="M120 60v12M114 66h12" strokeWidth="2" />
    <path d="M166 112l26-20 5 6-26 20Z" fill={C.mustard} strokeWidth="2" /><path d="M192 92l9-4-4 10Z" fill={C.ink} strokeWidth="1.6" />
  </>
);

const Renn = () => (
  <>
    <path d="M30 282 C32 228 70 210 96 204 L146 204 C176 212 208 230 210 282Z" fill={C.ocean} />
    <path d="M100 204l20 22 22-22" fill={C.ivory} /><path d="M120 226V282" />
    <path d="M44 252l30-8M196 252l-30-8" stroke={C.brick} strokeWidth="7" />
    <path d="M102 172v32c10 10 28 10 38 0v-32Z" fill={C.skinE} />
    <path d="M80 104 C76 150 98 186 121 188 C146 186 166 150 162 104 C154 74 88 74 80 104Z" fill={C.skinE} />
    <path d="M70 158 C58 118 62 72 92 60 C112 48 142 50 156 64 C182 78 184 122 172 158 L154 158 C162 134 162 112 156 98 L88 98 C80 114 80 136 88 158Z" fill={C.midnight} />
    <path d="M86 104 C92 92 104 100 112 94 C122 100 138 92 158 104 C158 90 154 78 150 72 H92Z" fill={C.midnight} stroke="none" /><path d="M86 104 C92 92 104 100 112 94 C122 100 138 92 158 104" fill="none" />
    <path d="M96 70c10-6 22-8 34-6" fill="none" stroke={C.slate} strokeWidth="3" />
    <Face y={126} gap={38} brow="calm" nose="M121 130q7 12-4 14" mouth="M108 162q14 7 26 0" />
    <path d="M64 120 C58 40 184 40 178 120" fill="none" strokeWidth="8" />
    <path d="M64 120 C58 40 184 40 178 120" fill="none" stroke={C.steel} strokeWidth="3" />
    <rect x="52" y="112" width="24" height="42" rx="9" fill={C.brick} /><rect x="166" y="112" width="24" height="42" rx="9" fill={C.brick} />
    <path d="M178 154c6 40-10 60 6 90" fill="none" />
  </>
);

const PipPortrait = () => (
  <g transform="translate(14 78) scale(1.45)"><Pip pose="alert" /></g>
);

const art: Record<CharacterId, { bg: string; band: string; draw: () => ReactNode }> = {
  reporter: { bg: C.ocean, band: C.sea, draw: Reporter },
  pip: { bg: C.sage, band: C.forest, draw: PipPortrait },
  finch: { bg: C.straw, band: C.mustard, draw: Finch },
  marlow: { bg: C.sky, band: C.ocean, draw: Marlow },
  postmaster: { bg: C.night, band: C.midnight, draw: Postmaster },
  lisle: { bg: C.sage, band: C.forest, draw: Lisle },
  tack: { bg: C.blush, band: C.rose, draw: Tack },
  varga: { bg: C.brick, band: C.brickDark, draw: Varga },
  brandt: { bg: C.mist, band: C.ocean, draw: Brandt },
  renn: { bg: C.peach, band: C.straw, draw: Renn },
};

export function Portrait({ id, className, decorative = false }: { id: CharacterId; className?: string; decorative?: boolean }) {
  const { bg, band, draw: Draw } = art[id];
  return (
    <svg viewBox="0 0 240 280" className={className} role={decorative ? undefined : "img"} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : `${characters[id].name}, ${characters[id].role}`}>
      <rect width="240" height="280" fill={bg} />
      <path d="M0 280V176C60 150 176 206 240 160V280Z" fill={band} />
      <Ink w={3}><Draw /></Ink>
      <rect x="1.5" y="1.5" width="237" height="277" fill="none" stroke={C.ink} strokeWidth="3" />
    </svg>
  );
}

/** The same drawing without its frame, for standing people in a scene. */
export function Bust({ id }: { id: CharacterId }) {
  const { draw: Draw } = art[id];
  return <Ink w={3}><Draw /></Ink>;
}

const clothes: Partial<Record<CharacterId, { coat: string; legs: string; long?: boolean; w?: [number, number] }>> = {
  finch: { coat: C.forest, legs: C.slate, long: true, w: [70, 186] },
  marlow: { coat: C.brick, legs: C.ink, w: [22, 220] },
  brandt: { coat: C.ink, legs: C.midnight, w: [40, 202] },
  tack: { coat: C.forest, legs: C.umber, w: [60, 184] },
  varga: { coat: C.umber, legs: C.brick, long: true, w: [6, 236] },
  lisle: { coat: C.slate, legs: C.slate, w: [50, 192] },
  postmaster: { coat: C.violet, legs: C.midnight, long: true, w: [22, 218] },
};

/** A standing figure, 240 wide and about 560 tall, feet at y = 560. */
export function Figure({ id }: { id: CharacterId }) {
  const k = clothes[id] ?? { coat: C.slate, legs: C.ink };
  const [l, r] = k.w ?? [40, 200];
  const hem = k.long ? 470 : 380;
  const mid = (l + r) / 2;
  return (
    <g>
      <Ink w={3}>
        <path d={`M${mid - 44} ${hem - 30}V540H${mid - 6}V${hem - 30}ZM${mid + 6} ${hem - 30}V540H${mid + 44}V${hem - 30}Z`} fill={k.legs} />
        <path d={`M${mid - 48} 540h44v20h-60c0-12 6-18 16-20ZM${mid + 4} 540h44c10 2 16 8 16 20h-60Z`} fill={C.umber} />
        <path d={`M${l} 268C${l - 2} 320 ${l + 4} ${hem - 30} ${l + 10} ${hem}H${r - 10}C${r - 4} ${hem - 30} ${r + 2} 320 ${r} 268Z`} fill={k.coat} />
        <Shade d={`M${r - 34} 268H${r}C${r + 2} 320 ${r - 4} ${hem - 30} ${r - 10} ${hem}H${r - 44}Z`} />
        <path d={`M${mid} 276V${hem}`} />
      </Ink>
      <Bust id={id} />
    </g>
  );
}
