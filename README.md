# The World Is a Clue

**The world is full of mysteries for those who dare to look.**

An illustrated adventure to walk around in. You are a reporter in the harbour town of Bellhaven. A telegram has vanished from a locked train compartment, something on a mountain whispers at nine every evening, and the dog knows more than he is letting on.

Everything runs in the browser. There is no server code, no account, no database and no paid service. What a player does in the story never leaves their browser. On Vercel, page views are counted with Vercel Web Analytics; anywhere else, nothing is counted. Every picture is drawn in code and every sound is made while you listen.

> This is an independent, original work. It is inspired by the general spirit of mid-century European adventure comics. It uses no characters, artwork, stories or music from any of them, and it is not affiliated with or endorsed by any rights holder.

## Start it on your machine

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build, including type checking |
| `npm start` | Serves the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript on its own |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Plays the game in a real browser (Playwright). Run `npm run build` first, and `npx playwright install chromium` once |

## Put it on Vercel

The site needs no environment variables and no settings beyond the defaults.

**From the dashboard.** Choose *Add New… → Project*, import this repository, leave the framework as *Next.js*, and press *Deploy*. Every push to the production branch then deploys itself, and every other branch gets a preview address.

**From a terminal.**

```bash
npx vercel          # a preview
npx vercel --prod   # production
```

If visitors are asked to log in to Vercel, open the project's *Settings → Deployment Protection* and turn off *Vercel Authentication* for production.

Any host that can run `npm run build` and `npm start` will do as well. Every page is prerendered as static HTML.

## What is in it

| Address | Place |
|---|---|
| `/` | The opening: dawn in Bellhaven, a delivery bicycle, a telegram under the door. It can be skipped |
| `/newsroom` | The main room. Everything on and around the desk does something |
| `/bellhaven` | The harbour, a retired captain, a telegraph office and a ticking parcel |
| `/atlas` | The map. Train, ship, aeroplane, passport stamps and postcards |
| `/cases` | The filing cabinet |
| `/cases/missing-telegram` | **Case 001.** Eighteen facts, five witnesses, an evidence board, and a question that may be the wrong one |
| `/cipher-room` | Morse, Caesar, Vigenère, and a laundry list for frequency analysis |
| `/laboratory` | Pendulum waves, Lissajous figures, the Impossible Machine, two optical illusions |
| `/observatory` | **Case 002.** Find the beat in the noise, predict tonight's figure, and check what the signal does and does not show |
| `/journal` | The expedition journal: stamps, places, cases, messages, curiosities, notes, printing, export, reset |
| `/how-did-you-think` | A plain description of how you went about the case. No scores and no types |
| `/unmapped` | Not on the map |
| `/about` | Who, what, and what is not finished |

<details>
<summary>How to find the hidden things (spoilers)</summary>

1. **The Republic of Perhaps.** On the atlas, press the empty stretch of sea marked "nothing here".
2. **Pip's secret collection.** Look in his basket in the newsroom. One object matters to Case 001: the green splinter, after you have met the green smear.
3. **The newspaper from tomorrow.** Open the newspaper and lift the turned-up corner.
4. **The invisible ink letter.** Desk drawer. Move the lamp over it by mouse, finger or arrow keys, or use the button.
5. **The midnight visitor.** Be in the newsroom between midnight and one, or turn the office clock to twelve and let go.
6. **The bottom drawer.** The Konami code anywhere, or the combination lock on the filing cabinet by touch.
7. **Failed inventions.** Under the jar in the laboratory.
8. **Clearly a lamp.** Press the newsroom lamp seven times and read the front page.
9. **Wrong number.** Pick up the telephone.
10. **The map under the map.** Find the six scratched marks (newsroom, Bellhaven, the train corridor, cipher room, laboratory, observatory). The atlas then shows somewhere new.

</details>

## How it is put together

```text
src/
  app/                 one folder for each address, and very little in it
  components/
    environments/      whole places: newsroom, atlas, train, laboratory and so on
    illustrations/     the drawing kit and every picture (SVG)
    investigation/     Case 001: scenes, evidence board, theories, reframing, ending
    puzzles/           the cipher room's equipment
    laboratory/        the four experiments
    observatory/       Case 002
    journal/           journal, reflection
    interactions/      things you can pick up, shared by several places
    audio/ ui/         sound panel; shell, sheets, notices, travel
  content/             all the writing and all the facts, typed, with no layout in it
  lib/
    audio-engine/      generated music, ambience and effects (Web Audio)
    cipher-engine/     Morse, Caesar, Vigenère, letter counting
    reasoning-engine/  what each fact bears on, comparison, filing a story
    science/           pendulums, Lissajous figures, the machine, the signal
    event-logger/      the local record of play, and the counts made from it
    journal/           the printed and exported summary
    persistence/       localStorage that never throws
  store/               progress, sound and interface state (Zustand)
  styles/              paper, scenes, opening
tests/unit  tests/e2e
docs/
```

To change what somebody says, edit `src/content`. To change what is true, edit `src/lib` and expect a test to complain.

The libraries used in the finished site are Next.js, React, Tailwind CSS and Zustand. Animation is CSS, SVG and a little canvas.

## More to read

- [Implemented, deferred, and known limitations](docs/STATUS.md)
- [Testing summary](docs/TESTING.md)
- [Art direction](docs/ART_DIRECTION.md)
- [Asset provenance and licences](docs/ASSET_LICENSES.md)
- [Research notes](docs/RESEARCH_NOTES.md)
