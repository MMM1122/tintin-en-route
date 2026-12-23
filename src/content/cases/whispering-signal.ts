
/**
 * CASE 002: THE WHISPERING OBSERVATORY
 * Everyone on the mountain says a star is sending the signal. The signal keeps clock time, and stars do not.
 * It comes from a relay on the observatory's own roof, wound by the wind, left by the first keeper.
 */

/** Figures drawn by the two aerials on successive nights. Each is the next pair of Fibonacci numbers. */
export const nightFigures: [number, number][] = [[1, 2], [2, 3], [3, 5], [5, 8]];
export const nextFigure: [number, number] = [8, 13];

/** Groups of pulses heard between the figures: A = 1, B = 2 … */
export const pulseMessage = "STAY CURIOUS";
export const pulseGroups = pulseMessage.split(" ").map((w) => [...w].map((c) => c.charCodeAt(0) - 64));

/** Minutes after 20:00 at which the whispering began, over nine nights. */
export const signalStarts = [60, 60, 60, 60, 60, 60, 60, 60, 60];
export const starRise = signalStarts.map((_, n) => 62 - n * 3.93);
export const windSpeed = [14, 22, 9, 31, 17, 12, 26, 19, 11];

export type OverlayId = "star" | "clock" | "wind";
export const overlays: Record<OverlayId, { label: string; note: string }> = {
  star: {
    label: "The rising of Vesperine",
    note: "Any star rises about four minutes earlier each night. By the ninth night, Vesperine is up half an hour ahead of the whisper.",
  },
  clock: {
    label: "The town clock at nine",
    note: "Nine nights, nine o’clock. To the minute.",
  },
  wind: {
    label: "The wind on the summit",
    note: "Gales and calms, and the whisper starts at the same time in both.",
  },
};

export const explanations = [
  { id: "star", text: "The star Vesperine is sending it.", verdict: "Then it would arrive four minutes earlier each night. It does not. Professor Finch crosses out the name of a planet, sadly." },
  { id: "chance", text: "It is only static that happens to repeat.", verdict: "Static does not count in Fibonacci numbers. Static does not count at all." },
  { id: "clockwork", text: "It comes from something that keeps clock time.", verdict: "" },
  { id: "captain", text: "It is Captain Marlow.", verdict: "He was asked. He said yes, but he also said he invented Tuesday." },
] as const;

export const roofLetter = [
  "To whoever climbs up here:",
  "I wound this relay to whisper at nine each night, and told nobody.",
  "I wanted to know how long it would be before someone stopped asking which star, and asked whether.",
  "Thank you for checking.",
  "M. Aldric, first keeper",
];


/** What the notebook says about the next step, and small remarks about the summit. */
export const arrival = {
  signal: "The dish has been scribbling since nine. It looks like nonsense.",
  figures: "It repeats. Now see what it draws on the round glass, inside.",
  predict: "Four nights, four figures. What comes fifth?",
  pulses: "The fifth figure came. Then something else did.",
  explain: "The Professor is quite sure what is sending it. She has a log.",
  done: "It was on the roof. The wind is still winding it.",
  star: "It is a very good star, blue-white and steady. It rises over the south ridge a little earlier each evening, like everything else up there.",
  roof: "A brass box on the ridge of the dome, with three little sails that turn in the wind. Everyone says it is a lightning conductor. Nobody can say who told them.",
  after: "Professor Finch has cancelled the plaque. She has kept the hat on, though. She says there is another box on the next mountain.",
};
