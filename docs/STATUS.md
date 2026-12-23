# Status

## Implemented

**The world**
- Opening sequence with bicycle, birds, clock, train whistle, camera approach and the telegram under the door. It can be hurried or skipped.
- Newsroom with sixteen things to use: telegram, map, filing cabinet, radio, notebook, passport, newspaper, gramophone, window with five kinds of weather, telephone, lamp, clock, drawer, street door, Pip, and Pip's basket.
- Bellhaven harbour, the Midnight Railway (platform, compartment, corridor, mail van) and the Whispering Observatory.
- Atlas with moving train, ship and aeroplane, routes, postcards, and passport stamps.

**Case 001: The Missing Telegram**
- Eighteen facts from objects, documents, events and five people. Comparison of any two facts. Contradictions marked.
- An evidence board with movable cards, threads for and against, loose threads, open questions, and theories the player can write, revise and remove.
- A sheet for sorting statements into observation, inference, assumption and unknown.
- Reframing. After five facts the player may change the question. The game does not do it for them, and no theory that denies a theft can be stated until they have.
- An editor who answers a weak story with the specific fact it cannot explain.
- An illustrated reconstruction and a closing reflection.

**Case 002: The Whispering Signal**
- Find the repeat in a noisy recording, match four nightly figures, commit to a prediction, read the message, then sort evidence for and against the professor's explanation.

**Cipher room.** Morse with adjustable speed, printed tape and a working key; Caesar on a wheel that turns by mouse, touch or keyboard; Vigenère with each step shown; frequency analysis. All use real algorithms.

**Laboratory.** Pendulum wave, Lissajous figures, the Impossible Machine, Necker cube and face-or-vase cabinet.

**Journal.** Automatic records, name, notes, printable summary, text export, reset with confirmation. Kept in the browser.

**Reflection page.** Counts, a drawn line of thought with a written equivalent, and seven short explanations.

**Sound.** Seven generated scenes, five short motifs, eighteen effects, four volume controls and mute. Nothing plays before the first touch or key press.

**Hidden things.** Ten, listed in the README.

## Deferred

| Not built | What is there instead |
|---|---|
| The Amber Desert (Case 003) | A postcard on the atlas and a labelled drawer. Both say it is not open yet |
| The Clockwork Island (Case 004) | The same |
| Consent, upload and analysis tools for research | A discussion in `RESEARCH_NOTES.md` |
| Languages other than English | All writing is in `src/content`, except short interface labels |
| Moving a journal from one device to another | Text export, which cannot be read back in |

## Known limitations

- **Tested in Chromium only.** The site uses standard features, but Safari and Firefox have not been tried, and no physical phone has been used.
- **Nobody has judged the sound by ear.** The tests show that audio starts only after a touch, and that levels and mute are kept. Balance and musical taste need a listener.
- **No session with a screen reader user.** Every control has a name and automated checks pass, but that is not the same thing.
- **The pictures have many stops for the Tab key**, seventeen or so in the newsroom. On tall screens the same things are offered as a plain list.
- **Progress belongs to one browser.** Clearing site data erases it. There is no account to restore it from.
- **The record of play is capped at 1,500 events.** After a very long game the oldest drop off, and counts on the reflection page could fall short.
- **The case is not random.** Once you know how it ends, you know.
- **On a phone the pictures pan sideways** instead of shrinking, so some objects start off screen. All of them are in the list below the picture.
