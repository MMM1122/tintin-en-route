import { describe, expect, it } from "vitest";
import {
  ALPHABET, caesar, dotSeconds, fromMorse, invertKey, letterFrequencies, markFor, morseTimeline, MORSE,
  sameMessage, substitute, toMorse, vigenere, vigenereSteps,
} from "@/lib/cipher-engine";
import { caesarPuzzle, frequencyPuzzle, morsePuzzle, smallAds, vigenerePuzzle } from "@/content/puzzles";

describe("morse", () => {
  it("encodes and decodes known text", () => {
    expect(toMorse("SOS")).toBe("... --- ...");
    expect(toMorse("look twice")).toBe(".-.. --- --- -.- / - .-- .. -.-. .");
    expect(fromMorse(toMorse(morsePuzzle.message))).toBe(morsePuzzle.message);
  });
  it("has a unique code for every character", () => {
    expect(new Set(Object.values(MORSE)).size).toBe(Object.keys(MORSE).length);
  });
  it("marks unreadable groups", () => expect(fromMorse("... ......")).toBe("S?"));
  it("measures PARIS as 50 units including the word gap", () => {
    expect(morseTimeline("PARIS").reduce((n, b) => n + b.units, 0) + 7).toBe(50);
    expect(dotSeconds(20)).toBeCloseTo(0.06);
  });
  it("separates dots from dashes by duration", () => {
    expect(markFor(90, 100)).toBe(".");
    expect(markFor(320, 100)).toBe("-");
  });
});

describe("caesar", () => {
  it("matches the textbook example and wraps", () => {
    expect(caesar("ATTACK", 3)).toBe("DWWDFN");
    expect(caesar("XYZ", 3)).toBe("ABC");
  });
  it("round-trips at every shift", () => {
    for (let s = -30; s <= 30; s++) expect(caesar(caesar(caesarPuzzle.message, s), -s)).toBe(caesarPuzzle.message);
  });
});

describe("vigenere", () => {
  it("matches the textbook example", () => {
    expect(vigenere("ATTACKATDAWN", "LEMON", "encrypt")).toBe("LXFOPVEFRNHR");
    expect(vigenere("LXFOPVEFRNHR", "LEMON", "decrypt")).toBe("ATTACKATDAWN");
  });
  it("does not spend key letters on spaces", () => {
    expect(vigenereSteps("AB C", "XY", "encrypt").map((s) => s.key)).toEqual(["X", "Y", "", "X"]);
  });
  it("only opens with the right keyword", () => {
    const secret = vigenere(vigenerePuzzle.message, vigenerePuzzle.keyword, "encrypt");
    expect(vigenere(secret, vigenerePuzzle.keyword, "decrypt")).toBe(vigenerePuzzle.message);
    expect(vigenere(secret, "TELESCOPE", "decrypt")).not.toBe(vigenerePuzzle.message);
  });
  it("hides the keyword in the initials of the lost-property advertisement", () => {
    const ad = smallAds.find((a) => a.key)!;
    expect(ad.body.split(/\s+/).map((w) => w[0]).join("").toUpperCase()).toBe(vigenerePuzzle.keyword);
  });
});

describe("substitution", () => {
  it("uses a true permutation with no letter left as itself", () => {
    expect([...frequencyPuzzle.key].sort().join("")).toBe(ALPHABET);
    [...ALPHABET].forEach((c, i) => expect(frequencyPuzzle.key[i]).not.toBe(c));
  });
  it("round-trips", () => {
    const secret = substitute(frequencyPuzzle.message, frequencyPuzzle.key);
    expect(substitute(secret, invertKey(frequencyPuzzle.key))).toBe(frequencyPuzzle.message);
  });
  it("makes the hint about E and T true for this message", () => {
    const top = Object.entries(letterFrequencies(frequencyPuzzle.message)).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([c]) => c);
    expect(top[0]).toBe("E");
    expect(top).toContain("T");
  });
});

it("compares answers without fussing over spacing or case", () => {
  expect(sameMessage("look  twice!", "LOOK TWICE")).toBe(true);
  expect(sameMessage("", "")).toBe(false);
});
