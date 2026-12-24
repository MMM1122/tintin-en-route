# Research notes

For developers and researchers. Nothing in this document is shown to players.

**Status: conceptual.** The site is a story. It has not been validated as a measure of anything, no study has been run with it, and it collects and transmits no record of play. (The copy hosted on Vercel counts page views, which say nothing about how anyone reasoned.) The ideas below are possibilities, not findings.

## 1. What the case was built to show

Most reasoning puzzles fix the question and vary the difficulty of the answer. Case 001 does the opposite. Its facts are easy to find, and most of them sit badly with the question everyone is asking. The solution becomes available only after the player changes the question from *who stole it* to *was it ever here*.

That makes three separate steps visible that are often collapsed into one:

1. **Generating** explanations: starter theories, and theories the player writes.
2. **Weighing** them: threads that support or contradict, which either hold or are marked loose.
3. **Restructuring** the problem: choosing a different question, which changes which explanations can be stated at all.

A player can collect every fact and still not solve the case. The game never makes the third step on their behalf.

## 2. Ideas behind the reflection page

The page explains seven ideas in two or three sentences each. These are the sources we had in mind. The page is a simplification, and the literature contains real disagreement about several of them.

| Idea on the page | Starting points |
|---|---|
| Confirmation bias | Wason (1960); Klayman and Ha (1987), who argue that testing cases expected to fit is often sensible; Nickerson (1998), a review |
| Hypothesis generation | Klahr and Dunbar (1988); Thomas, Dougherty, Sprenger and Harbison (2008) |
| Representational restructuring | Ohlsson (1992); Knoblich, Ohlsson, Haider and Rhenius (1999) |
| Exploration and exploitation | Cohen, McClure and Yu (2007); Hills and colleagues (2015) |
| Belief revision, evidence evaluation, incomplete information | Treated in general terms. The rule of thumb used is the standard likelihood one: a fact tells between two stories to the degree that it is better expected under one than under the other |

## 3. What is recorded, and where

`src/lib/event-logger` keeps a list of events in `localStorage`, in the player's own browser, capped at 1,500. Each has a type, an optional reference, an optional value, and the number of whole seconds since the first event. For example:

```json
{ "t": 412, "type": "link.made", "ref": "door>h-key", "value": "contradicts" }
```

Event types: `visit`, `evidence.found`, `evidence.inspected`, `witness.asked`, `hypothesis.created`, `hypothesis.revised`, `link.made`, `link.removed`, `compare`, `insight.found`, `question.reframed`, `statement.audited`, `theory.filed`, `case.solved`, `cipher.solved`, `experiment.explored`, `observatory.step`, `egg.found`, `symbol.found`.

The journal's reset button erases the list. No code in the site sends it anywhere.

`summarise()` turns the list into counts. It deliberately produces no score, no comparison with other people and no category.

## 4. What the counts do not mean

- **They are not traits.** One evening with one story, played once, says nothing stable about a person.
- **"Awkward facts" is a designer's table.** Whether a fact counts against a theory is decided by `bearings` in the case file. It is an editorial judgement by the author of the story and has not been checked against independent raters.
- **Time is noisy.** Seconds are counted while the page is visible, which is not the same as thinking.
- **Reframing is prompted.** After five facts the board offers a way to question the question. A player who uses it has not necessarily had the idea unaided.
- **Order is confounded.** The train is laid out in a particular way and most people will walk it in that order.
- **Nobody plays twice.** Once the twist is known the case cannot be used as a repeated measure.

## 5. Questions it might one day help with

All of these would need a proper design, ethical review and consent.

- Does recording a *prediction* before seeing the evening's figure (Case 002) change how readily people give up the professor's explanation?
- When people sort statements into observation, inference, assumption and unknown, do they question the premise sooner than people who do not?
- Do players revise a theory at the moment a contradiction appears, or only after an editor rejects their story?
- How does the offer to reframe interact with how many facts have already been gathered? Offering it at three facts and at ten would be a simple comparison.
- Does noticing that a familiar case had a false premise carry over to an unrelated problem? Transfer of this kind is generally hard to obtain, and a null result should be expected.

## 6. What would have to be built first

1. A parallel case with the same structure and different surface content, so that a person can be observed more than once.
2. Independent ratings of how strongly each fact bears on each theory, replacing the author's table.
3. A version without the reframing prompt, to separate noticing from accepting an offer.
4. An explicit consent screen, a data-export file the participant can read, and an opt-in upload to a service run by the researchers. None of this exists today, and it should not be added quietly.
5. A pre-registered analysis plan. The event log is rich enough to support a great many unplanned comparisons, which is a hazard and not an advantage.

Until then the right description of this project is: a story about changing your mind.

## 7. The mathematics

- **Pendulum wave.** Pendulum *n* of *N* completes *k + n* swings in a common period, with length found from the small-angle formula *L = g(T/2π)²*. The row falls out of step and returns at the common period. See Berg (1991) and Flaten and Parendo (2001).
- **Lissajous figures.** *x = A sin(at + δ)*, *y = B sin(bt)*. For a closed figure with *a* and *b* in lowest terms, the number of touches on the top and side edges gives the ratio, which is how the operator reads it from the glass.
- **The signal in Case 002** is fictional. It is a fixed pattern with a 6.4 second period buried in seeded noise. Cutting the recording into strips of a trial length and averaging them is a real technique, known as epoch folding.
- **The nightly ratios** (1:2, 2:3, 3:5, 5:8, then 8:13) are successive Fibonacci numbers, so the next night can be predicted before it is seen.

## References

- Berg, R. E. (1991). Pendulum waves: A demonstration of wave motion using pendula. *American Journal of Physics, 59*(2), 186–187. https://doi.org/10.1119/1.16608
- Cohen, J. D., McClure, S. M., & Yu, A. J. (2007). Should I stay or should I go? How the human brain manages the trade-off between exploitation and exploration. *Philosophical Transactions of the Royal Society B, 362*(1481), 933–942. https://doi.org/10.1098/rstb.2007.2098
- Flaten, J. A., & Parendo, K. A. (2001). Pendulum waves: A lesson in aliasing. *American Journal of Physics, 69*(7), 778–782. https://doi.org/10.1119/1.1349543
- Hills, T. T., Todd, P. M., Lazer, D., Redish, A. D., & Couzin, I. D. (2015). Exploration versus exploitation in space, mind, and society. *Trends in Cognitive Sciences, 19*(1), 46–54. https://doi.org/10.1016/j.tics.2014.10.004
- Klahr, D., & Dunbar, K. (1988). Dual space search during scientific reasoning. *Cognitive Science, 12*(1), 1–48. https://doi.org/10.1207/s15516709cog1201_1
- Klayman, J., & Ha, Y.-W. (1987). Confirmation, disconfirmation, and information in hypothesis testing. *Psychological Review, 94*(2), 211–228. https://doi.org/10.1037/0033-295X.94.2.211
- Knoblich, G., Ohlsson, S., Haider, H., & Rhenius, D. (1999). Constraint relaxation and chunk decomposition in insight problem solving. *Journal of Experimental Psychology: Learning, Memory, and Cognition, 25*(6), 1534–1555. https://doi.org/10.1037/0278-7393.25.6.1534
- Nickerson, R. S. (1998). Confirmation bias: A ubiquitous phenomenon in many guises. *Review of General Psychology, 2*(2), 175–220. https://doi.org/10.1037/1089-2680.2.2.175
- Ohlsson, S. (1992). Information-processing explanations of insight and related phenomena. In M. T. Keane & K. J. Gilhooly (Eds.), *Advances in the Psychology of Thinking* (Vol. 1). Harvester Wheatsheaf.
- Thomas, R. P., Dougherty, M. R., Sprenger, A. M., & Harbison, J. I. (2008). Diagnostic hypothesis generation and human judgment. *Psychological Review, 115*(1), 155–185. https://doi.org/10.1037/0033-295X.115.1.155
- Wason, P. C. (1960). On the failure to eliminate hypotheses in a conceptual task. *Quarterly Journal of Experimental Psychology, 12*(3), 129–140. https://doi.org/10.1080/17470216008416717
