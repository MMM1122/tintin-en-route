# Testing summary

Last full run: 23 December 2026, against a production build, on Node.js 22 with Chromium.

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | No errors, no warnings |
| Types | `npm run typecheck` | No errors |
| Unit tests | `npm test` | 51 of 51 pass |
| Browser tests | `npm run test:e2e` | 134 of 134 pass: 67 scenarios, each on a 1440 × 810 desktop and a 390 × 844 touch screen |
| Production build | `npm run build` | Succeeds. All pages are static |

## Unit tests (`tests/unit`)

- **Ciphers.** Morse, Caesar and Vigenère in both directions against known values; every puzzle's stored message really does encipher and decipher; letter counts.
- **Science.** Pendulum periods against the small-angle formula; the tuned row realigns at the common period; Lissajous ratios; the folding score peaks at the true period of the signal and not elsewhere; every combination of the Impossible Machine.
- **The case.** Every fact is reachable, weighed and annotated. The register spells its message. A theft cannot be published however many facts support it. The true account cannot be published without changing the question, or without a clock fact and an envelope fact.
- **Records.** Reflection counts, the line of thought, awkward facts, the exported journal.

## Browser tests (`tests/e2e`)

Any error in the browser console fails the test it happens in.

- **Pages.** All thirteen open, have a heading, and never scroll sideways. Every control has a name. Every internal link answers. A wrong address gets a drawn page.
- **Case 001** from the platform to the front page, including a rejected theft, a changed question, a revised theory and a reload at the end.
- **Ciphers**, including a wrong Vigenère keyword and a reply on the Morse key. **All four experiments. The whole of Case 002**, including a wrong prediction.
- **All ten hidden things**, with both ways of reaching midnight and both ways into the bottom drawer. All six marks, and the last map.
- **Journal.** Notes and name survive a reload; export contains what was done; the print view replaces the journal; reset asks first.
- **Sound.** No audio context exists before the first key press. Levels and mute survive a reload.
- **Keyboard.** Everything in the newsroom can be reached with Tab. Every scripted action in a picture is done with focus and Enter, not with the mouse.
- **Reduced motion.** Nothing loops.
- **Accessibility.** Axe finds no WCAG 2.1 A or AA violations on the pages, in the sheets that open in the newsroom, cipher room, laboratory and observatory, or on the evidence board, ending and reflection page. One rule, that a control's name must contain its visible text, is set aside inside the pictures, where the "visible text" is lettering in the drawing. It applies everywhere else.

## Looked at by eye

Every scene and sheet at 1440 × 810. All of the main scenes and most sheets at 390 × 844 and 1024 × 768. The print view.

## Not tested

Safari, Firefox, physical phones, screen readers, and how the music sounds. See the known limitations in `STATUS.md`.
