import localFont from "next/font/local";

export const title = localFont({ src: "../fonts/young-serif-latin-400-normal.woff2", variable: "--f-title", display: "swap" });
export const sans = localFont({
  src: [
    { path: "../fonts/alegreya-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/alegreya-sans-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/alegreya-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/alegreya-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/alegreya-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--f-sans",
  display: "swap",
});
export const type = localFont({ src: "../fonts/special-elite-latin-400-normal.woff2", variable: "--f-type", display: "swap", preload: false });
export const hand = localFont({ src: "../fonts/patrick-hand-latin-400-normal.woff2", variable: "--f-hand", display: "swap" });
