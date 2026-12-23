import { C, Ink } from "./kit";

export type PipPose = "sit" | "sleep" | "stand" | "alert";

const GINGER = "#C9803F";
const CREAM = "#F7E5C4";

/** The mark on Pip's flank: a perforated postage stamp. */
const StampPatch = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M0 0q3 3 6 0q3 3 6 0q3 3 6 0q3 3 6 0q-3 3 0 6q-3 3 0 6q-3 3 0 6q-3 3 0 6q-3-3-6 0q-3-3-6 0q-3-3-6 0q-3-3-6 0q3-3 0-6q3-3 0-6q3-3 0-6q3-3 0-6Z" fill={CREAM} strokeWidth="1.6" />
    <path d="M6 17l5-8 4 5 3-3 2 6Z" fill={C.ink} stroke="none" />
  </g>
);

const Head = ({ blink = true, ears = "mixed" }: { blink?: boolean; ears?: "mixed" | "up" }) => (
  <g>
    {/* far ear, folded unless something is interesting */}
    {ears === "up"
      ? <path d="M34 10 C32 -4 38 -12 44 -16 C51 -8 53 4 50 14Z" fill={GINGER} />
      : <path d="M32 8 C38 -4 50 -6 56 2 C60 10 54 20 47 22 C44 14 38 10 32 8Z" fill={GINGER} />}
    <path d="M6 24 C1 8 16 -2 31 3 C45 6 51 16 51 28 C60 30 70 32 72 39 C74 50 62 58 50 58 C38 66 18 62 10 52 C5 44 7 34 6 24Z" fill={GINGER} />
    {/* wiry muzzle and beard, permanently damp */}
    <path d="M42 29 C52 27 70 31 72 38 C74 44 71 49 68 52 L70 62 L62 59 L61 69 L53 62 L48 70 L44 61 L35 65 L37 56 C29 50 32 34 42 29Z" fill={CREAM} strokeWidth="2" />
    <path d="M47 52q10 2 19-3M43 57l2 4M54 56l1 4" fill="none" strokeWidth="1.9" />
    {/* eyebrows with opinions */}
    <path d="M28 21 L33 14 L37 19 L42 13 L45 20 C40 25 33 26 28 21Z" fill={CREAM} strokeWidth="1.8" />
    {/* near ear, always up, always dark */}
    <path d="M8 20 C-1 4 0 -10 5 -18 C16 -12 25 -2 25 9 C20 16 14 18 8 20Z" fill={C.ink} />
    <path d="M11 11C6 2 6-5 8-9C14-4 18 3 18 8Z" fill={C.brick} stroke="none" opacity=".55" />
    <path d="M66 32 C74 28 80 33 78 38 C74 44 67 42 65 37Z" fill={C.ink} />
    <g className={blink ? "a-blink o-center" : undefined}><ellipse cx="38" cy="30" rx="3" ry="4" fill={C.ink} stroke="none" /></g>
  </g>
);

/** Pip, facing right. Drawn in a box of about 150 by 130, standing on y = 130. */
export function Pip({ pose = "sit", wag = false }: { pose?: PipPose; wag?: boolean }) {
  if (pose === "sleep") {
    return (
      <Ink w={2.6}>
        <g className="a-breathe o-bottom">
          <path d="M10 130 C-2 104 16 76 56 74 C104 70 138 88 140 114 C140 126 132 131 120 131 Z" fill={GINGER} />
          <StampPatch x={50} y={82} r={-14} />
          <path d="M18 122 C4 118 0 104 10 98 C16 104 24 110 34 112" fill={GINGER} />
        </g>
        <g transform="translate(74 70) scale(.92)">
          <path d="M4 40 C0 24 16 12 32 16 C48 18 60 30 72 40 C80 46 76 58 62 60 L14 62 C6 56 4 48 4 40Z" fill={GINGER} />
          <path d="M42 34 C56 36 78 42 78 50 C76 57 72 60 68 62 L58 58 L54 63 L48 58 L42 63 L40 56 C37 48 38 40 42 34Z" fill={CREAM} strokeWidth="1.8" />
          <path d="M10 30 C2 20 -6 22 -8 34 C-8 46 0 54 10 52 C16 46 16 38 10 30Z" fill={C.ink} />
          <path d="M72 44c6-2 10 2 8 6-4 4-9 2-9-1Z" fill={C.ink} />
          <path d="M38 40q5 5 10 1" fill="none" />
        </g>
      </Ink>
    );
  }
  const standing = pose === "stand";
  return (
    <Ink w={2.6}>
      <g className={wag ? "a-wag" : "a-sway"} style={{ transformOrigin: standing ? "22px 76px" : "20px 112px" }}>
        <path d={standing ? "M24 80 C10 72 6 56 12 44 C20 48 26 60 32 70Z" : "M22 118 C2 116 -8 102 -4 90 C6 92 16 100 26 106Z"} fill={GINGER} />
      </g>
      {standing ? (
        <g>
          <path d="M30 90l-4 40h13l5-34ZM92 88l2 42h13l-2-44Z" fill={C.ochre} />
          <path d="M22 72 C34 60 74 62 100 56 C112 66 114 84 108 98 C84 106 46 106 28 100 C20 92 18 82 22 72Z" fill={GINGER} />
          <path d="M22 88l-6 42h14l9-32ZM80 92l2 38h14l3-38Z" fill={GINGER} />
          <path d="M94 62c10 8 14 22 10 38l-10 2c-6-12-6-28 0-40Z" fill={CREAM} strokeWidth="1.8" />
          <StampPatch x={46} y={68} r={-6} />
        </g>
      ) : (
        <g className="a-breathe o-bottom">
          <path d="M26 130 C8 124 10 98 28 82 C44 68 60 62 72 54 L104 62 C110 82 108 108 102 130Z" fill={GINGER} />
          <path d="M96 62 C108 80 106 112 100 130 L82 130 C78 108 80 82 88 66Z" fill={CREAM} strokeWidth="1.8" />
          <path d="M82 100l-4 30h-14l4-26M100 96l4 34H88" fill={GINGER} />
          <path d="M28 130 C20 116 30 100 46 102 C60 106 62 122 58 130Z" fill={GINGER} />
          <path d="M26 130h36" />
          <StampPatch x={40} y={80} r={-12} />
        </g>
      )}
      {/* neckerchief */}
      <path d={standing ? "M84 60 C94 68 108 66 114 56 L106 82Z" : "M70 62 C82 72 100 72 108 62 L96 88Z"} fill={C.brick} />
      <g transform={standing ? "translate(74 0)" : pose === "alert" ? "translate(62 2) rotate(-7)" : "translate(60 6)"}>
        <Head ears={pose === "alert" ? "up" : "mixed"} />
      </g>
    </Ink>
  );
}
