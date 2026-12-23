// Generates the paper-grain tile used across the site.
// Original procedural artwork: run `node scripts/make-textures.mjs` to rebuild.
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc(body), body.length + 4);
  return out;
};

function png(w, h, pixel) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const o = y * (w * 4 + 1) + 1 + x * 4;
      const [r, g, b, a] = pixel(x, y);
      raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; raw[o + 3] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0)),
  ]);
}

mkdirSync("public/textures", { recursive: true });
const N = 180;
const rand = rng(417);
const field = new Float32Array(N * N).map(() => rand());
// Tileable soft noise: average each cell with wrapped neighbours, then keep the extremes.
const soft = (x, y) => {
  let t = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) t += field[((y + j + N) % N) * N + ((x + i + N) % N)];
  return t / 9;
};
writeFileSync("public/textures/grain.png", png(N, N, (x, y) => {
  const v = field[y * N + x] * 0.45 + soft(x, y) * 0.55 - 0.5;
  // dark ink flecks and pale paper flecks
  return v < 0 ? [70, 48, 28, Math.min(46, Math.round(-v * 110))] : [255, 250, 235, Math.min(52, Math.round(v * 130))];
}));
