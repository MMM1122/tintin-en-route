# Art direction

The site should feel like an illustrated adventure book that somebody has let you climb into. It should never feel like an application with pictures in it.

## The rules of the drawing

1. **One ink.** Every outline is `#203448`, never black. Lines are 2.4 to 4 units thick on a 1600 by 900 picture, with round joins.
2. **Flat colour.** No gradients inside objects. The few exceptions are light itself: the lighthouse beam and the lamp.
3. **Shadow is a shape.** Shade is either a flat dark shape at 15 to 25 percent, or hatching from the shared patterns. No blurs and no glows.
4. **Paper grain on top.** One small texture sits over every scene and sheet, so that pictures and pages look printed on the same stock.
5. **Compose off centre.** Something in front, something happening in the middle, something far away. Leave a quiet area for the eye.
6. **A joke in the corner.** Each picture carries at least one small thing that nobody asked for.

The drawing kit is in `src/components/illustrations/kit.tsx`: `C` (palette), `Ink` (outline group), `Shade`, `Hatch`, `Pane`, `ridge`, and `wobble`, a seeded random source. The seed makes a hand-drawn irregularity identical on the server and in the browser.

## Palette

| Name | Hex | Use |
|---|---|---|
| Warm paper | `#F4E9D2` | Pages, aprons, daylight |
| Ivory | `#FFF8E8` | Sheets, labels, snow in lamplight |
| Ink navy | `#203448` | All lines and all text |
| Brick red | `#B94B3C` | The one loud colour: main buttons, focus, things that matter |
| Mustard | `#D9AB45` | Brass, lamplight, hover |
| Forest green | `#476B58` | Railway, hills, blackboards |
| Ocean blue | `#729DAF` | Sea and distance |
| Midnight | `#172638` | Night, surrounds |

About twenty further mixes of these eight live in the kit (rose, straw, sage, slate and so on). A new colour should be mixed from them, not brought in from outside.

Each place leans on a different part of the palette: Bellhaven on rose, straw and sky; the newsroom on forest, oak and brick; the railway on midnight, slate and brick; the cipher room on night, walnut and mustard; the laboratory on paper, sage and brick; the observatory on midnight, deep blue and one red light.

## Lettering

| Face | Role |
|---|---|
| Young Serif | Titles, names, anything that would be painted on a sign |
| Alegreya Sans | Reading and controls |
| Special Elite | Telegrams, tape, cipher text |
| Patrick Hand | Notes, labels tied to objects, asides |

The typewriter and the handwriting are for things that were typed or handwritten. They are not decoration.

## People

Each person can be recognised by silhouette alone.

- **The Reporter.** Green beret, round glasses, mustard coat, navy scarf. Friendly and slightly too sure.
- **Pip.** A wiry ginger terrier with one dark upright ear, one folded one, a damp cream beard, and a patch on his flank shaped like a postage stamp. He does not speak and is not described as speaking.
- **Professor Finch.** Tall and narrow. Grey hair held by seven pencils, goggles, green apron.
- **Captain Marlow.** Broad and low. A white moustache wider than his face, brick waistcoat, a rolled chart.
- **The Postmaster.** Violet coat, brass horn on the cap, and an envelope always where the face would be. The identity is not decided anywhere in the source either.

The cast on the train (Lisle, Tack, Varga, Brandt) and Odile Renn follow the same scheme: one hat, one colour, one habit.

## Movement

Things move because something is happening: a bicycle passes, a wheel turns, ink spreads, a stamp comes down. Looping motion is slow, small, and stops when the scene is off screen or the tab is hidden. With reduced motion switched on, all of it settles at once into its final position.

## Interface

Controls are objects from the story: luggage labels, telegrams, index cards, brass knobs. Corners are square. Shadows are offset and solid, like badly registered printing. There are no glass panels, no pill buttons, no floating particles and no emoji.

## Words

Dry, warm and short. The narrator is amused and never sarcastic about the player. Hints say where to look, not what to think.
