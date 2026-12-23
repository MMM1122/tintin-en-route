import { ALPHABET, MORSE } from "@/lib/cipher-engine";

/** Morse drawn as ink on tape. The words are given to screen readers as text. */
export const Marks = ({ code, className = "h-3" }: { code: string; className?: string }) => {
  let x = 1;
  const bars = [...code].map((c, i) => {
    const w = c === "-" ? 15 : 5;
    const bar = <rect key={i} x={x} y="1" width={w} height="6" />;
    x += w + 4;
    return bar;
  });
  return <svg viewBox={`0 0 ${Math.max(8, x - 3)} 8`} className={`inline-block w-auto ${className}`} fill="currentColor" role="img" aria-label={[...code].map((c) => (c === "-" ? "dash" : "dot")).join(" ")}>{bars}</svg>;
};

export const Codebook = ({ onPick }: { onPick?: (letter: string) => void }) => (
  <div className="border-[2.5px] border-ink bg-straw p-3">
    <p className="mb-2 font-title text-xl">The codebook</p>
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-x-3 gap-y-0.5">
      {[...ALPHABET].map((l) => (
        <li key={l}>
          {onPick
            ? <button type="button" className="flex w-full items-center gap-2 px-1 hover:bg-ivory" onClick={() => onPick(l)}><b className="w-5 text-left font-type text-lg font-normal">{l}</b><Marks code={MORSE[l]} /></button>
            : <span className="flex items-center gap-2 px-1"><b className="w-5 font-type text-lg font-normal">{l}</b><Marks code={MORSE[l]} /></span>}
        </li>
      ))}
    </ul>
  </div>
);
