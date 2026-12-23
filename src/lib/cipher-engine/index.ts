/** Classical ciphers. Pure functions, no presentation, no shortcuts. */

const A = 65;
export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const mod = (n: number, m: number) => ((n % m) + m) % m;
const isLetter = (c: string) => c >= "A" && c <= "Z";

/** Compare answers the way a person would: letters and digits only. */
export const normalise = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
export const sameMessage = (a: string, b: string) => normalise(a) === normalise(b) && normalise(a).length > 0;

/* ---------- Morse ---------- */

export const MORSE: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---",
  K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-",
  U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
  "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-", "5": ".....",
  "6": "-....", "7": "--...", "8": "---..", "9": "----.",
};
const FROM_MORSE: Record<string, string> = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));

/** "SOS NOW" becomes "... --- ... / -. --- .--". Unknown characters are dropped. */
export function toMorse(text: string): string {
  return text
    .toUpperCase()
    .split(/\s+/)
    .map((word) => [...word].map((c) => MORSE[c]).filter(Boolean).join(" "))
    .filter(Boolean)
    .join(" / ");
}

/** Inverse of toMorse. Unreadable groups become "?". */
export function fromMorse(code: string): string {
  return code
    .trim()
    .split(/\s*\/\s*/)
    .map((word) => word.split(/\s+/).filter(Boolean).map((g) => FROM_MORSE[g] ?? "?").join(""))
    .join(" ")
    .trim();
}

export interface MorseBeat {
  on: boolean;
  /** Length in dot units. */
  units: number;
  /** Index of the letter being sent, ignoring spaces. */
  letter: number;
}

/** Standard timing: dash 3, gap in letter 1, between letters 3, between words 7. */
export function morseTimeline(text: string): MorseBeat[] {
  const beats: MorseBeat[] = [];
  let letter = 0;
  const words = toMorse(text).split(" / ").filter(Boolean);
  words.forEach((word, w) => {
    if (w > 0) beats.push({ on: false, units: 7, letter: letter - 1 });
    word.split(" ").forEach((group, g) => {
      if (g > 0) beats.push({ on: false, units: 3, letter: letter - 1 });
      [...group].forEach((mark, m) => {
        if (m > 0) beats.push({ on: false, units: 1, letter });
        beats.push({ on: true, units: mark === "-" ? 3 : 1, letter });
      });
      letter++;
    });
  });
  return beats;
}

/** Seconds per dot unit at a given speed in words per minute (PARIS standard). */
export const dotSeconds = (wpm: number) => 1.2 / wpm;

/** Turn key-down durations (ms) into marks, using a threshold of two dot units. */
export const markFor = (ms: number, dotMs: number): "." | "-" => (ms < dotMs * 2 ? "." : "-");

/* ---------- Caesar ---------- */

export function caesar(text: string, shift: number): string {
  return [...text.toUpperCase()]
    .map((c) => (isLetter(c) ? String.fromCharCode(A + mod(c.charCodeAt(0) - A + shift, 26)) : c))
    .join("");
}

/* ---------- Vigenère ---------- */

export interface VigenereStep {
  input: string;
  /** Empty for spaces and punctuation, which are passed through and do not use up a key letter. */
  key: string;
  shift: number;
  output: string;
}

export function vigenereSteps(text: string, keyword: string, direction: "encrypt" | "decrypt"): VigenereStep[] {
  const key = keyword.toUpperCase().replace(/[^A-Z]/g, "");
  let k = 0;
  return [...text.toUpperCase()].map((c) => {
    if (!isLetter(c) || key.length === 0) return { input: c, key: "", shift: 0, output: c };
    const keyLetter = key[k++ % key.length];
    const shift = keyLetter.charCodeAt(0) - A;
    return { input: c, key: keyLetter, shift, output: caesar(c, direction === "encrypt" ? shift : -shift) };
  });
}

export const vigenere = (text: string, keyword: string, direction: "encrypt" | "decrypt") =>
  vigenereSteps(text, keyword, direction).map((s) => s.output).join("");

/* ---------- Substitution and frequency analysis ---------- */

export function substitute(text: string, key: string): string {
  return [...text.toUpperCase()].map((c) => (isLetter(c) ? key[c.charCodeAt(0) - A] : c)).join("");
}

export function invertKey(key: string): string {
  const out = Array<string>(26);
  [...key].forEach((c, i) => (out[c.charCodeAt(0) - A] = ALPHABET[i]));
  return out.join("");
}

export function letterFrequencies(text: string): Record<string, number> {
  const letters = [...text.toUpperCase()].filter(isLetter);
  const counts: Record<string, number> = Object.fromEntries([...ALPHABET].map((c) => [c, 0]));
  letters.forEach((c) => counts[c]++);
  const n = letters.length || 1;
  return Object.fromEntries(Object.entries(counts).map(([c, v]) => [c, v / n]));
}

/** Typical letter frequencies in English prose, as fractions. */
export const ENGLISH: Record<string, number> = {
  A: 0.082, B: 0.015, C: 0.028, D: 0.043, E: 0.127, F: 0.022, G: 0.02, H: 0.061, I: 0.07, J: 0.0015,
  K: 0.0077, L: 0.04, M: 0.024, N: 0.067, O: 0.075, P: 0.019, Q: 0.001, R: 0.06, S: 0.063, T: 0.091,
  U: 0.028, V: 0.0098, W: 0.024, X: 0.0015, Y: 0.02, Z: 0.0007,
};
