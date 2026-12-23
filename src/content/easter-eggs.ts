import type { EasterEgg, EggId } from "./types";

export const easterEggs: Record<EggId, EasterEgg> = {
  "impossible-country": {
    id: "impossible-country",
    title: "The Republic of Perhaps",
    found: "A country that appears on no other map. Its border is drawn in pencil.",
  },
  "pip-collection": {
    id: "pip-collection",
    title: "Pip’s Secret Collection",
    found: "Six useless objects, one of which turned out not to be.",
  },
  "tomorrow-paper": {
    id: "tomorrow-paper",
    title: "The Newspaper From Tomorrow",
    found: "Dated tomorrow. The weather forecast is suspiciously confident.",
  },
  "invisible-ink": {
    id: "invisible-ink",
    title: "The Invisible Ink Letter",
    found: "A blank letter that was not. It only wanted some light.",
  },
  "midnight-visitor": {
    id: "midnight-visitor",
    title: "The Midnight Visitor",
    found: "Somebody was in the newsroom at midnight. They left it tidier than they found it.",
  },
  "konami-archive": {
    id: "konami-archive",
    title: "The Bottom Drawer",
    found: "Documents the Courier decided not to print, and could not bear to burn.",
  },
  "failed-inventions": {
    id: "failed-inventions",
    title: "Professor Finch’s Failed Inventions",
    found: "“Failed” is her word. Pip still uses the umbrella.",
  },
  "fourth-wall": {
    id: "fourth-wall",
    title: "Clearly a Lamp",
    found: "You investigated a lamp until it became news.",
  },
  "final-secret": {
    id: "final-secret",
    title: "The Map Under the Map",
    found: "Six marks from six places, and a coastline nobody had drawn.",
  },
  "wrong-number": {
    id: "wrong-number",
    title: "Wrong Number",
    found: "You answered the telephone. It was for the previous owner of the telephone.",
  },
};

export const pipCollection = [
  { id: "button", name: "A brass button", note: "From a uniform nobody has reported missing." },
  { id: "glove", name: "One left glove", note: "He has met the right one. They did not get on." },
  { id: "ticket", name: "A ferry ticket to nowhere", note: "Return." },
  { id: "splinter", name: "A green splinter", note: "Bench wood from platform two, Bellhaven. The paint is still tacky." },
  { id: "stick", name: "A stick", note: "It is an excellent stick." },
  { id: "eraser", name: "Professor Finch’s eighth pencil", note: "She has been looking for it since spring." },
] as const;

export const failedInventions = [
  { id: "compass", name: "The Moral Compass", note: "Points toward unfinished business. Has pointed at the washing-up since March." },
  { id: "curiosity", name: "The Curiosity Gauge", note: "Measures curiosity. Broke when I wondered how it worked." },
  { id: "umbrella", name: "The Retrospective Umbrella", note: "Predicts yesterday’s weather with perfect accuracy." },
  { id: "overconfidence", name: "The Overconfidence Detector", note: "Detects overconfidence in others. Refuses to be calibrated." },
  { id: "teaspoon", name: "The Silent Teaspoon", note: "Makes no sound. I have lost it four times." },
  { id: "alarm", name: "The Considerate Alarm Clock", note: "Waits until you are awake before ringing." },
] as const;

export const archiveDocuments = [
  { title: "Correction", body: "In yesterday’s edition we described the Mayor’s speech as brief. We regret the error." },
  { title: "Expense claim, refused", body: "One camel, return. One camel, single. One explanation, not enclosed." },
  { title: "Letter to the editor", body: "Sir, I read your article on forgetfulness with great interest. Sir, I read your article on forgetfulness with great interest." },
  { title: "Staff notice", body: "Whoever is feeding the filing cabinet, please stop. It is not a pet. That is a different object in the room." },
  { title: "Case 000, closed", body: "Who has been moving the pencils? Solved: gravity. The slope of the desk was entered in evidence." },
] as const;

export const phoneCalls = [
  "“Is that the fish exchange?” It is not. “Then why did you answer?”",
  "Somebody breathing. Then, very quietly: “Wrong question.” Click.",
  "“This is Captain Marlow. If a parcel ticks, that is normal. If it stops, ring me back.”",
  "“Congratulations! You have been selected.” They will not say for what.",
  "It is you, from the other telephone. You both apologise.",
] as const;
