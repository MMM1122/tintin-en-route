import { C, Hatch, Ink, r2, Shade, wobble } from "./kit";

type Roof = "gable" | "stepped" | "hip" | "bell";

/** One harbour house, seen from the front. `base` is the ground line. */
export function House({ x, base, w, h, wall, roof, kind = "gable", cols = 2, rows = 3, seed = 1, shop, detail = true, rise }: {
  x: number; base: number; w: number; h: number; wall: string; roof: string; kind?: Roof; cols?: number; rows?: number;
  seed?: number; shop?: string; detail?: boolean; rise?: number;
}) {
  const rnd = wobble(seed * 97 + 13);
  const top = base - h;
  const peak = rise ?? r2(w * 0.62);
  const mid = x + w / 2;
  const roofPath = {
    gable: `M${x - 7} ${top + 4} L${mid} ${top - peak} L${x + w + 7} ${top + 4}Z`,
    hip: `M${x - 9} ${top + 3} L${x + w * 0.2} ${top - peak * 0.7} H${x + w * 0.8} L${x + w + 9} ${top + 3}Z`,
    bell: `M${x} ${top} C${x + w * 0.02} ${top - peak * 0.4} ${x + w * 0.24} ${top - peak * 0.3} ${x + w * 0.3} ${top - peak * 0.72} C${x + w * 0.36} ${top - peak} ${x + w * 0.64} ${top - peak} ${x + w * 0.7} ${top - peak * 0.72} C${x + w * 0.76} ${top - peak * 0.3} ${x + w * 0.98} ${top - peak * 0.4} ${x + w} ${top}Z`,
    stepped: (() => {
      const steps = 4;
      const sx = w / (steps * 2 + 1);
      const sy = peak / steps;
      let d = `M${x} ${top}`;
      for (let i = 0; i < steps; i++) d += `v${r2(-sy)}h${r2(sx)}`;
      d += `h${r2(sx)}`;
      for (let i = 0; i < steps; i++) d += `h${i ? r2(sx) : 0}v${r2(sy)}`;
      return `${d}h${r2(sx)}Z`;
    })(),
  }[kind];
  const front = kind === "stepped" || kind === "bell";
  const cw = w / cols;
  const groundH = shop ? Math.min(h * 0.36, 90) : 0;
  const rh = (h - groundH - 8) / rows;
  const ww = Math.min(cw * 0.46, 34);
  const wh = Math.min(rh * 0.6, ww * 1.6);
  const chimney = x + w * (rnd.next() > 0.5 ? 0.76 : 0.16);
  return (
    <g>
      <path d={`M${r2(chimney)} ${r2(top - peak * 0.62)}v${r2(-peak * 0.34)}h${r2(w * 0.12)}v${r2(peak * 0.5)}Z`} fill={C.rose} />
      {front && <path d={roofPath} fill={wall} />}
      <rect x={x} y={top} width={w} height={h} fill={wall} />
      {front ? <path d={`M${x + 3} ${top}h${w - 6}`} stroke={wall} strokeWidth="5" /> : <path d={roofPath} fill={roof} />}
      <Shade d={`M${x + w * 0.8} ${top + 2}H${x + w - 1}V${base}H${x + w * 0.8}Z`} o={0.13} />
      {detail && !front && (
        <path
          d={[0.3, 0.55, 0.8].map((f) => `M${r2(mid - (w / 2) * f + 3)} ${r2(top - peak * (1 - f))}H${r2(mid + (w / 2) * f - 3)}`).join("")}
          strokeWidth="1.4" strokeDasharray="9 6" opacity=".55" fill="none"
        />
      )}
      {front && <circle cx={mid} cy={r2(top - peak * 0.36)} r={r2(w * 0.075)} fill={C.night} strokeWidth="2" />}
      {Array.from({ length: rows }, (_, row) =>
        Array.from({ length: cols }, (_, col) => {
          const wx = r2(x + cw * (col + 0.5) - ww / 2);
          const wy = r2(top + 10 + rh * row + (rh - wh) * 0.32);
          const lit = rnd.next() < 0.26;
          const shutters = detail && rnd.next() < 0.36;
          return (
            <g key={`${row}-${col}`}>
              {shutters && <path d={`M${wx - ww * 0.42} ${wy}h${r2(ww * 0.36)}v${r2(wh)}h${r2(-ww * 0.36)}ZM${r2(wx + ww * 1.06)} ${wy}h${r2(ww * 0.36)}v${r2(wh)}h${r2(-ww * 0.36)}Z`} fill={roof} strokeWidth="1.6" />}
              <rect x={wx} y={wy} width={r2(ww)} height={r2(wh)} fill={lit ? C.straw : C.night} strokeWidth="2" />
              <path d={`M${r2(wx + ww / 2)} ${wy}v${r2(wh)}M${wx} ${r2(wy + wh * 0.42)}h${r2(ww)}`} stroke={C.ivory} strokeWidth="1.8" />
              {detail && <path d={`M${wx - 3} ${r2(wy + wh + 1)}h${r2(ww + 6)}`} strokeWidth="3" />}
            </g>
          );
        }),
      )}
      {shop && (
        <g>
          <rect x={r2(x + w * 0.1)} y={r2(base - groundH + 12)} width={r2(w * 0.5)} height={r2(groundH - 26)} fill={C.mist} strokeWidth="2.4" />
          <rect x={r2(x + w * 0.68)} y={r2(base - groundH + 12)} width={r2(w * 0.22)} height={r2(groundH - 12)} fill={roof} strokeWidth="2.4" />
          <path d={awning(x + w * 0.04, base - groundH, w * 0.92, 20)} fill={shop} strokeWidth="2.4" />
        </g>
      )}
    </g>
  );
}

function awning(x: number, y: number, w: number, h: number) {
  const n = Math.max(3, Math.round(w / 18));
  const s = w / n;
  let d = `M${r2(x)} ${r2(y)}h${r2(w)}l5 ${h}`;
  for (let i = 0; i < n; i++) d += `q${r2(-s / 2 - 1)} 9 ${r2(-(w + 10) / n)} 0`;
  return `${d}Z`;
}

export function Gulls({ at, s = 1 }: { at: [number, number][]; s?: number }) {
  return (
    <g fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round">
      {at.map(([x, y], i) => (
        <g key={i} className="a-bob" style={{ ["--t" as string]: `${3 + (i % 4) * 0.7}s` }}>
          <path d={`M${x} ${y}q${8 * s} ${-9 * s} ${15 * s} 0q${8 * s} ${-9 * s} ${15 * s} 1`} />
        </g>
      ))}
    </g>
  );
}

export function Sailboat({ x, y, s = 1, sail = C.brick as string, hull = C.ivory as string }: { x: number; y: number; s?: number; sail?: string; hull?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="a-bob" style={{ ["--t" as string]: "5s" }}>
        <path d="M0 0V-92" strokeWidth="4" /><path d="M5 -90C40 -64 52 -34 54 -12H5Z" fill={sail} /><path d="M-5 -78C-26 -52 -34 -30 -36 -12H-5Z" fill={C.paper} />
        <path d="M-48 -4H62C56 16 46 24 36 26H-26C-38 22 -46 10 -48 -4Z" fill={hull} /><path d="M-44 8H58" stroke={C.brick} strokeWidth="4" />
      </g>
    </g>
  );
}

export function Lighthouse({ x, y, s = 1, lit = true }: { x: number; y: number; s?: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lit && (
        <>
          <linearGradient id="beam"><stop offset="0" stopColor={C.ivory} stopOpacity=".9" /><stop offset="1" stopColor={C.straw} stopOpacity="0" /></linearGradient>
          <path d="M0 -192 420 -270V-130Z" fill="url(#beam)" stroke="none" />
        </>
      )}
      <path d="M-26 0 -17 -168H17L26 0Z" fill={C.ivory} />
      <path d="M-24 -36 -21.400 -84H21.400L24 -36ZM-19.300 -124 -17 -168H17L19.300 -124Z" fill={C.brick} />
      <Shade d="M8 -168H17L26 0H10Z" />
      <path d="M-25 -168H25V-178H-25Z" fill={C.ink} />
      <rect x="-13" y="-206" width="26" height="28" fill={C.straw} /><path d="M0 -206v28" strokeWidth="2" />
      <path d="M-19 -206C-14 -226 14 -226 19 -206Z" fill={C.brick} /><path d="M0 -222v-14" />
      <rect x="-6" y="-66" width="12" height="20" fill={C.night} strokeWidth="2" /><path d="M-9 0v-22a9 9 0 0 1 18 0V0Z" fill={C.night} />
    </g>
  );
}

const WALLS = [C.paper, C.blush, C.straw, C.ivory, C.sage, C.rose, C.sand, C.mist] as const;
const ROOFS = [C.brick, C.brickDark, C.forest, C.slate, C.brick, C.walnut] as const;

/** A terrace of houses following a hill. */
export function Terrace({ from, to, ground, seed, size, detail = true }: {
  from: number; to: number; ground: (x: number) => number; seed: number; size: [number, number]; detail?: boolean;
}) {
  const rnd = wobble(seed);
  const houses = [];
  let x = from;
  let i = 0;
  while (x < to) {
    const w = rnd.range(size[0] * 0.8, size[0] * 1.25);
    const h = rnd.range(size[1] * 0.75, size[1] * 1.3);
    houses.push(
      <House key={i} x={r2(x)} base={ground(x + w / 2)} w={w} h={h} seed={seed * 31 + i} detail={detail}
        wall={WALLS[Math.floor(rnd.next() * WALLS.length)]} roof={ROOFS[Math.floor(rnd.next() * ROOFS.length)]}
        kind={rnd.pick(["gable", "gable", "stepped", "hip", "bell", "stepped"] as Roof[])}
        cols={w > size[0] * 1.05 ? 3 : 2} rows={h > size[1] ? 4 : 3} />,
    );
    x = r2(x + w + rnd.range(-3, 5));
    i++;
  }
  return <g>{houses}</g>;
}

/** The harbour gun clock: it has never been wrong. */
export function ClockTower({ x, base, hands = [5, 12] }: { x: number; base: number; hands?: [number, number] }) {
  const [h, m] = hands;
  return (
    <g transform={`translate(${x} ${base})`}>
      <path d="M-42 0V-300H42V0Z" fill={C.sand} /><Shade d="M18 -300H42V0H18Z" o={0.16} />
      <path d="M-50 -300H50V-316H-50Z" fill={C.paper} />
      <path d="M-38 -316V-392H38V-316Z" fill={C.paper} />
      <path d="M-22 -318v-36a22 22 0 0 1 44 0v36Z" fill={C.night} /><path d="M-10 -330a10 14 0 0 1 20 0l4 10h-28Z" fill={C.mustard} strokeWidth="2.4" />
      <path d="M-50 -392H50L0 -500Z" fill={C.forest} /><path d="M0 -500V-540M-12 -526H16l-6-6M16 -526l-6 6" fill="none" />
      <Shade d="M0 -500 50 -392H8Z" />
      <circle cx="0" cy="-246" r="33" fill={C.ivory} /><circle cx="0" cy="-246" r="25" fill="none" strokeWidth="1.6" strokeDasharray="1.500 11.600" />
      <path d="M0 -246v-15" strokeWidth="5" transform={`rotate(${h * 30} 0 -246)`} /><path d="M0 -246v-23" transform={`rotate(${m * 30} 0 -246)`} />
      {[-180, -110].map((y) => <rect key={y} x="-9" y={y} width="18" height="34" fill={C.night} strokeWidth="2.2" />)}
    </g>
  );
}

export const hill = (x: number) => r2(560 - Math.max(0, x - 660) * 0.2 - Math.sin((x - 660) / 210) * 16);

/** Everything beyond the street: dawn sky, sea, headland and town. */
export function BellhavenDistance({ sunX = 430 }: { sunX?: number }) {
  return (
    <g>
      <rect width="1600" height="470" fill={C.sky} />
      <path d="M0 128C300 96 620 150 900 118S1400 84 1600 118V470H0Z" fill={C.mist} />
      <path d="M0 226C260 190 520 246 820 214S1380 196 1600 222V470H0Z" fill={C.ivory} />
      <path d="M0 310C240 284 560 330 880 300S1400 290 1600 312V470H0Z" fill={C.blush} />
      <path d="M0 382C280 362 640 394 900 376S1400 368 1600 384V470H0Z" fill={C.peach} />
      {/* printed sun, with rays that stop politely at the clouds */}
      <g fill={C.ivory} opacity=".55">
        {[-72, -54, -36, -18, 0, 18, 36, 54, 72].map((a) => <path key={a} d={`M${sunX} 452L${sunX - 38} -900H${sunX + 38}Z`} transform={`rotate(${a} ${sunX} 452)`} />)}
      </g>
      <Ink w={3}>
        <path d={`M${sunX - 88} 452a88 88 0 0 1 176 0Z`} fill={C.straw} />
        <path d="M690 176c12-22 44-26 60-8 22-14 54-4 56 16 22-2 34 10 34 22H646c0-18 20-32 44-30Z" fill={C.ivory} />
        <path d="M108 120c10-16 32-20 46-6 18-10 42-2 44 14 18 0 26 8 26 16H72c2-14 16-24 36-24Z" fill={C.ivory} />
        <path d="M1240 74c12-20 40-22 54-6 20-10 46-2 50 14 18 0 28 10 28 18H1196c2-14 20-26 44-26Z" fill={C.ivory} />
        {/* sea */}
        <path d="M0 450H1600V720H0Z" fill={C.ocean} />
      </Ink>
      <path d="M0 520C300 508 520 534 900 520V720H0Z" fill={C.sea} />
      <g stroke={C.straw} strokeWidth="7" strokeLinecap="round">
        {[462, 476, 490, 505, 522, 540].map((y, i) => <path key={y} d={`M${sunX - 80 + i * 13} ${y}h${160 - i * 25}`} strokeDasharray={i % 2 ? "46 16" : undefined} />)}
      </g>
      <g stroke={C.ivory} strokeWidth="2.6" strokeLinecap="round" opacity=".8">
        <path d="M60 486h42M180 506h28M612 484h50M700 512h36M90 556h60M240 580h44M560 566h70M20 612h52M380 612h60" />
      </g>
      <Ink w={3}>
        <path d="M0 452C40 420 90 408 150 404C200 402 236 424 262 452Z" fill={C.forest} />
        <Hatch d="M0 452C40 420 90 408 150 404C120 424 80 436 60 452Z" o={0.4} />
        <Lighthouse x={164} y={408} s={0.8} />
        <Sailboat x={330} y={496} s={0.5} sail={C.ivory} />
        <Sailboat x={600} y={478} s={0.36} />
      </Ink>
      {/* the town, stacked up its hill in three printings */}
      <Ink w={2.2}>
        <path d="M640 560C760 470 900 330 1140 300C1340 280 1500 270 1600 262V720H640Z" fill={C.sage} />
        <g opacity=".96"><Terrace from={1030} to={1600} ground={(x) => 392 - (x - 1000) * 0.05} seed={5} size={[58, 74]} detail={false} /></g>
        <Shade d="M1000 200H1600V420H1000Z" o={0} />
        <Terrace from={850} to={1600} ground={(x) => 478 - (x - 860) * 0.08} seed={11} size={[74, 92]} detail={false} />
      </Ink>
      <Ink w={2.8}><ClockTower x={958} base={520} /></Ink>
      <Ink w={2.6}><Terrace from={700} to={1600} ground={(x) => 590 - (x - 700) * 0.02} seed={23} size={[92, 116]} /></Ink>
    </g>
  );
}
