import type {
  AuditStatement, Bearing, Evidence, EvidenceId, Framing, FramingId, Hypothesis, Insight, InsightId, Mechanism, Witness,
} from "../types";

/**
 * CASE 001: THE MISSING TELEGRAM
 *
 * What really happened (never shown until the case is closed):
 *
 *  21:40  Telegram 417 reaches Bellhaven garbled. Odile Renn asks the Observatory to repeat it.
 *  22:50  Edmund Lisle, on his first trip, collects the plain envelope 417-B. It holds only the
 *         receipt he is meant to sign. He takes it for the telegram and never goes back.
 *  23:41  On the platform he drops it. It slides under the freshly painted green bench.
 *         Bruno Tack watches him put it in the briefcase.
 *  23:50  Train No. 9 leaves.
 *  00:05  At Bellhaven the repeat arrives. Renn seals the true telegram, 417-A, and stamps the time.
 *  00:32  The lamps fail in the Long Tunnel, as they do every night. Tobias Varga opens his clarinet
 *         case, which has two latches, to get at his sandwich.
 *  00:40  Lisle opens the briefcase, finds a blank form, and concludes there has been a theft.
 */

export const caseMeta = {
  id: "missing-telegram",
  number: "001",
  title: "The Missing Telegram",
  place: "Train No. 9, stopped by snow at Orlen Halt",
  clock: "01:10",
};

export const evidence: Record<EvidenceId, Evidence> = {
  lisle: {
    id: "lisle",
    title: "The courier’s account",
    kind: "testimony",
    source: "Edmund Lisle",
    card: "“The telegram was in this briefcase.”",
    text: "“The telegram was in this briefcase. I locked it at Bellhaven and it never left my knees. After the tunnel I opened it, and there was a blank form where the telegram should have been.”",
  },
  sighting: {
    id: "sighting",
    title: "What the porter saw",
    kind: "testimony",
    source: "Bruno Tack",
    card: "23:41. An envelope went into the briefcase.",
    text: "“Nineteen minutes to midnight, platform two. He puts an envelope in the briefcase, he turns the key, he checks it four times. I saw it with these eyes.”",
  },
  slide: {
    id: "slide",
    title: "The envelope that slid",
    kind: "testimony",
    source: "Bruno Tack",
    card: "It slid under the bench. Fresh paint, green.",
    text: "“He dropped it first. Went skating down the platform like a curling stone, nothing on it to catch, and right under the bench. They’d only painted that bench at supper. Green. I told him to mind his cuffs.”",
  },
  blackout: {
    id: "blackout",
    title: "The conductor’s lamp log",
    kind: "document",
    source: "Anselm Brandt",
    card: "Lamps out 00:32 to 00:36. Same as every night.",
    text: "“Long Tunnel. Lamps failed 00:32, restored 00:36. Total darkness. Dynamo belt.” The line above it says the same for last night. So do the eleven lines above that.",
  },
  clicks: {
    id: "clicks",
    title: "Two clicks in the dark",
    kind: "testimony",
    source: "Ilse Varga",
    card: "Click, click. “Like a case being opened.”",
    text: "“In the tunnel, quite close by. Click, and then click. Two latches, one after the other, like a case being opened by somebody who hoped not to be heard. I have perfect pitch. The first was a B flat.”",
  },
  briefcase: {
    id: "briefcase",
    title: "The briefcase",
    kind: "object",
    source: "Compartment 4",
    card: "One lock. No scratches. Opens with a clunk.",
    text: "Stiff new leather with a single brass lock in the middle. The key hangs on a chain round the courier’s neck. No scratches near the keyhole. It opens with one heavy clunk.",
  },
  "music-case": {
    id: "music-case",
    title: "A clarinet case",
    kind: "object",
    source: "Corridor, outside compartment 5",
    card: "Two spring latches. Crumbs, recent.",
    text: "A label reads T. VARGA, AGED NINE. Two spring latches. Inside: one clarinet, and half a cheese sandwich that has not yet gone hard.",
  },
  envelope: {
    id: "envelope",
    title: "The envelope left behind",
    kind: "object",
    source: "Inside the briefcase, 00:40",
    card: "Plain flap. Marked 417-B. Green smear.",
    text: "Cream paper with a plain gummed flap. In one corner, very small: 417-B. On the back, a smear of green, now dry. Inside is a printed form: RECEIVED the message numbered above. Signed ________.",
  },
  manifest: {
    id: "manifest",
    title: "Delivery manifest, train No. 9",
    kind: "document",
    source: "Mail van",
    card: "Departed 23:50. Line 417 is half empty.",
    text: "Departed Bellhaven 23:50. Item 415: sealed, 12 g, loaded. Item 416: sealed, 11 g, loaded. Item 417: priority telegram for Karst, seal blank, 4 g, loaded blank. Nobody has initialled it.",
  },
  door: {
    id: "door",
    title: "The compartment door",
    kind: "object",
    source: "Compartment 4",
    card: "Bolted inside. Window frozen, frost unbroken.",
    text: "The conductor’s pass key turns the lock but does not move the bolt, and the bolt was shut from inside until 00:40. The window is frozen in its frame. The frost has not been broken.",
  },
  marlow: {
    id: "marlow",
    title: "The captain’s account",
    kind: "testimony",
    source: "Captain Marlow",
    card: "“A tall figure. Grey hat. Middle of the tunnel.”",
    text: "“Middle of the tunnel, a tall figure in a grey hat steps out of number four. Saw him plain as Cape Horn.” The captain’s watch is on Valparaíso time. He sees no reason to change it.",
  },
  register: {
    id: "register",
    title: "Telegraph register, page 31",
    kind: "document",
    source: "Sent by wire from Bellhaven",
    card: "Eight lines. Line 417 is the last.",
    text: "Eight messages, 410 to 417, in Odile Renn’s square hand. The first letter of each remark has been gone over in violet ink. A time-clock stamp sits beside line 417, badly smudged.",
  },
  acrostic: {
    id: "acrostic",
    title: "Violet letters",
    kind: "document",
    source: "Telegraph register, remarks column",
    card: "Read downwards: HELD HERE.",
    text: "Reading only the violet initials, from line 410 to line 417: H, E, L, D, H, E, R, E.",
  },
  stamp: {
    id: "stamp",
    title: "The time-clock stamp",
    kind: "document",
    source: "Telegraph register, line 417",
    card: "“417-A sealed. Bellhaven, 00 05.”",
    text: "Under the glass the smudge comes clear. 417-A SEALED. BELLHAVEN TELEGRAPH OFFICE. 00 05. The clock is set by the harbour gun, which has never been wrong.",
  },
  rule12: {
    id: "rule12",
    title: "Rule 12",
    kind: "document",
    source: "Notice in the mail van",
    card: "Two envelopes. B is plain, A is sealed.",
    text: "“Priority messages. Two envelopes are cut. The B, plain, is handed to the courier for his signature. The A, sealed in red wax, is surrendered only against the signed B.”",
  },
  clerk: {
    id: "clerk",
    title: "Wire from the night clerk",
    kind: "testimony",
    source: "Odile Renn, by telegraph",
    card: "“He came at 2250. Took his envelope.”",
    text: "COURIER CAME 2250 STOP TOOK HIS ENVELOPE STOP VERY POLITE STOP SAID HE WOULD NOT KEEP ME STOP",
  },
  repeat: {
    id: "repeat",
    title: "Second wire from the clerk",
    kind: "testimony",
    source: "Odile Renn, by telegraph",
    card: "“Message came garbled. Asked for a repeat.”",
    text: "MESSAGE CAME GARBLED 2140 STOP ASKED OBSERVATORY TO REPEAT STOP REPEAT CAME JUST AFTER MIDNIGHT STOP SEALED IT AT ONCE STOP WHY DO YOU ASK STOP",
  },
  splinter: {
    id: "splinter",
    title: "A splinter, courtesy of Pip",
    kind: "object",
    source: "Pip’s basket",
    card: "Bench wood. Bellhaven green, still tacky.",
    text: "A splinter of bench slat with fresh green paint on it. Pip collected it from platform two at Bellhaven this evening, for reasons of his own.",
  },
};

export const evidenceOrder: EvidenceId[] = [
  "lisle", "envelope", "briefcase", "door", "sighting", "slide", "blackout", "clicks", "music-case",
  "marlow", "manifest", "rule12", "clerk", "register", "stamp", "acrostic", "repeat", "splinter",
];

/** The register page. Violet initials run down the remarks column. */
export const registerRows = [
  { no: 410, time: "18:12", to: "Harbour Board", remark: "Handed to sender’s wife" },
  { no: 411, time: "18:40", to: "Hotel Corona", remark: "Express fee paid in stamps" },
  { no: 412, time: "19:05", to: "Dr. Amsel", remark: "Late by two minutes" },
  { no: 413, time: "19:31", to: "Karst Opera", remark: "Duplicate made" },
  { no: 414, time: "20:02", to: "Fish Exchange", remark: "Haddock, not haddocks" },
  { no: 415, time: "20:47", to: "Ministry of Works", remark: "Enclosed one map" },
  { no: 416, time: "21:15", to: "Karst Museum", remark: "Reply already paid" },
  { no: 417, time: "21:40", to: "Geographical Society, Karst", remark: "Error corrected" },
];

export const witnesses: Record<"lisle" | "tack" | "varga" | "brandt" | "marlow", Witness> = {
  lisle: {
    id: "lisle",
    place: "compartment",
    greeting: "He is holding the briefcase the way other people hold a baby.",
    lines: [
      { id: "lisle-what", ask: "What happened?", gives: "lisle", answer: evidence.lisle.text },
      { id: "lisle-read", ask: "Did you read the telegram?", answer: "“Read it? It’s confidential. One doesn’t open an envelope. One carries it.”" },
      { id: "lisle-window", ask: "How was it handed to you?", answer: "“Through the little window at the telegraph office. The clerk had her headphones on. She said something about signing, but I had a train to catch, so I bowed.”" },
      { id: "lisle-two", ask: "One envelope, or two?", needs: ["rule12"], answer: "“One, naturally. Why would there be—” He goes the colour of the envelope." },
    ],
  },
  tack: {
    id: "tack",
    place: "mailvan",
    greeting: "He is sorting parcels by weight, by throwing them.",
    lines: [
      { id: "tack-saw", ask: "Did you see the courier board?", gives: "sighting", answer: evidence.sighting.text },
      { id: "tack-look", ask: "What did the envelope look like?", needs: ["sighting"], gives: "slide", answer: evidence.slide.text },
      { id: "tack-manifest", ask: "Why is line 417 blank?", needs: ["manifest"], answer: "“I initial what’s handed to me. Fifteen and sixteen were handed to me. Seventeen, the young man said he had it. So I left it for whoever had it.”" },
    ],
  },
  varga: {
    id: "varga",
    place: "corridor",
    greeting: "She is wearing two fur coats and regrets neither.",
    lines: [
      { id: "varga-heard", ask: "Did you notice anything in the tunnel?", gives: "clicks", answer: evidence.clicks.text },
      { id: "varga-travel", ask: "Are you travelling alone?", answer: "“With my nephew Tobias, who plays the clarinet. I say plays.”" },
      { id: "varga-sandwich", ask: "Whose clarinet case is that?", needs: ["music-case"], answer: "“Tobias’s. He cannot sleep without a sandwich, and he cannot be seen with one, because I have forbidden it. Why, what has he done?”" },
    ],
  },
  brandt: {
    id: "brandt",
    place: "corridor",
    greeting: "He has a pass key, a pencil, and a long memory for small complaints.",
    lines: [
      { id: "brandt-lights", ask: "Why did the lights go out?", gives: "blackout", answer: evidence.blackout.text },
      { id: "brandt-key", ask: "Could you have opened compartment 4?", answer: "“The lock, yes. The bolt, no. Nobody could, short of an axe. I have asked for an axe.”" },
      { id: "brandt-courier", ask: "What did you make of the courier?", answer: "“He asked me what time we would arrive, thanked me, and asked again. A nervous young man, but he never left his seat.”" },
    ],
  },
  marlow: {
    id: "marlow",
    place: "corridor",
    greeting: "He has found the only warm pipe on the train and is defending it.",
    lines: [
      { id: "marlow-saw", ask: "What did you see, Captain?", gives: "marlow", answer: evidence.marlow.text },
      { id: "marlow-ferret", ask: "Has this happened before?", answer: "“Nineteen-eleven. This very tunnel. Trained ferrets. They got away with a wheel of cheese and a bishop’s hat.”" },
      { id: "marlow-dark", ask: "How did you see him in the dark?", needs: ["marlow", "blackout"], answer: "A long pause. “It may have been a coat,” says the captain. “On a hook. In a different year.”" },
    ],
  },
};

export const insights: Insight[] = [
  { id: "one-lock", pair: ["clicks", "briefcase"], kind: "conflict", text: "Two clicks in the dark. The briefcase has one lock, and it goes clunk." },
  { id: "two-latches", pair: ["clicks", "music-case"], kind: "match", text: "Two clicks. Two latches. One sandwich, recently interrupted." },
  { id: "dark", pair: ["marlow", "blackout"], kind: "conflict", text: "The captain saw a grey hat. For those four minutes nobody could have seen their own hand." },
  { id: "same-paint", pair: ["slide", "envelope"], kind: "match", text: "The same green is on the envelope found after the tunnel. The bench is on platform two, at Bellhaven." },
  { id: "same-paint", pair: ["splinter", "envelope"], kind: "match", text: "The same green is on the envelope found after the tunnel. Pip’s splinter comes from platform two, at Bellhaven." },
  { id: "clock", pair: ["manifest", "stamp"], kind: "conflict", text: "The train departed at 23:50. Envelope 417-A was sealed at 00:05, in Bellhaven." },
  { id: "b-envelope", pair: ["rule12", "envelope"], kind: "match", text: "The envelope from the briefcase is plain and marked B. According to the rule, the message travels in A." },
  { id: "four-grams", pair: ["rule12", "manifest"], kind: "conflict", text: "The sealed items weigh eleven and twelve grams. Item 417 weighed four, and the seal column is blank." },
  { id: "which-envelope", pair: ["sighting", "rule12"], kind: "conflict", text: "The porter saw an envelope. The rule says there were two." },
  { id: "said-telegram", pair: ["lisle", "sighting"], kind: "conflict", text: "The courier says “telegram.” The porter only ever says “envelope.”" },
  { id: "sealed-room", pair: ["lisle", "door"], kind: "conflict", text: "Something vanished from a room that was bolted from inside, behind frost nobody broke." },
  { id: "held-blank", pair: ["acrostic", "manifest"], kind: "match", text: "The register whispers HELD HERE. The manifest’s “loaded” column is blank." },
  { id: "every-night", pair: ["blackout", "clicks"], kind: "match", text: "The clicks came during the blackout. The blackout comes every night." },
];

export const mechanismLabel: Record<Mechanism, string> = {
  taken: "was taken out of the briefcase on the train",
  swapped: "was swapped for a blank on the train",
  courier: "was made to vanish by the courier",
  mislaid: "is still on the train, in the wrong place",
  "never-aboard": "was never on the train",
  unsure: "met some other fate",
};

export const starterHypotheses: Hypothesis[] = [
  { id: "h-key", text: "Someone with a pass key took it in the tunnel", mechanism: "taken", history: [] },
  { id: "h-swap", text: "The blackout was arranged so the envelope could be swapped", mechanism: "swapped", history: [] },
  { id: "h-courier", text: "The courier is lying", mechanism: "courier", history: [] },
];

/** How each fact bears on each kind of theory, with the reason a careful editor would give. */
export const bearings: Record<EvidenceId, Record<Exclude<Mechanism, "unsure">, Bearing>> = {
  lisle: { taken: "supports", swapped: "supports", courier: "neutral", "never-aboard": "neutral", mislaid: "neutral" },
  sighting: { taken: "neutral", swapped: "neutral", courier: "neutral", "never-aboard": "neutral", mislaid: "neutral" },
  slide: { taken: "neutral", swapped: "contradicts", courier: "neutral", "never-aboard": "supports", mislaid: "neutral" },
  blackout: { taken: "neutral", swapped: "contradicts", courier: "neutral", "never-aboard": "neutral", mislaid: "neutral" },
  clicks: { taken: "neutral", swapped: "neutral", courier: "neutral", "never-aboard": "neutral", mislaid: "neutral" },
  briefcase: { taken: "contradicts", swapped: "contradicts", courier: "supports", "never-aboard": "neutral", mislaid: "neutral" },
  "music-case": { taken: "contradicts", swapped: "contradicts", courier: "neutral", "never-aboard": "neutral", mislaid: "neutral" },
  envelope: { taken: "contradicts", swapped: "contradicts", courier: "neutral", "never-aboard": "supports", mislaid: "neutral" },
  manifest: { taken: "contradicts", swapped: "contradicts", courier: "contradicts", "never-aboard": "supports", mislaid: "contradicts" },
  door: { taken: "contradicts", swapped: "contradicts", courier: "supports", "never-aboard": "neutral", mislaid: "neutral" },
  marlow: { taken: "neutral", swapped: "neutral", courier: "neutral", "never-aboard": "neutral", mislaid: "neutral" },
  register: { taken: "neutral", swapped: "neutral", courier: "neutral", "never-aboard": "neutral", mislaid: "neutral" },
  acrostic: { taken: "contradicts", swapped: "contradicts", courier: "contradicts", "never-aboard": "supports", mislaid: "contradicts" },
  stamp: { taken: "contradicts", swapped: "contradicts", courier: "contradicts", "never-aboard": "supports", mislaid: "contradicts" },
  rule12: { taken: "contradicts", swapped: "contradicts", courier: "neutral", "never-aboard": "supports", mislaid: "neutral" },
  clerk: { taken: "neutral", swapped: "neutral", courier: "neutral", "never-aboard": "neutral", mislaid: "neutral" },
  repeat: { taken: "contradicts", swapped: "contradicts", courier: "contradicts", "never-aboard": "supports", mislaid: "contradicts" },
  splinter: { taken: "neutral", swapped: "contradicts", courier: "neutral", "never-aboard": "supports", mislaid: "neutral" },
};

/** Said when a link does not hold. Never says what the answer is. */
export const looseNotes: Partial<Record<EvidenceId, string>> = {
  lisle: "He tells you what he believed was in the envelope. Did he look?",
  sighting: "He saw an envelope. Did he see the telegram?",
  slide: "It places an envelope on the platform. It says nothing about who touched it later.",
  blackout: "It was dark. It is dark at that spot every night.",
  clicks: "Something opened. Are you sure what?",
  briefcase: "The lock shows no sign of a thief. It shows no sign of anything.",
  "music-case": "It explains a sound. Read it again beside Madame Varga’s account.",
  envelope: "Look at what the envelope is, and not only at what it is missing.",
  manifest: "Nobody signed for it. That cuts in one direction only.",
  door: "It tells you who could not get in. It does not tell you what was inside.",
  marlow: "The captain is excellent company. That is not the same as evidence.",
  register: "The page is full of small marks. Get closer before you lean on it.",
  acrostic: "An odd thing to write. Which theories would it embarrass?",
  stamp: "Check that time against the timetable.",
  rule12: "Two envelopes. Ask which one your theory is about.",
  clerk: "He took his envelope, she says. She does not say what was in it.",
  repeat: "Mind the hour at which the message was finished.",
  splinter: "Pip vouches for the bench. The rest is up to you.",
};

export const framings: Record<FramingId, Framing> = {
  "who-stole": { id: "who-stole", question: "Who stole the telegram?", presumesTheft: true, reply: "The question everyone on the train is asking." },
  "who-had-key": { id: "who-had-key", question: "Who else had a key?", presumesTheft: true, reply: "A sharper question. It is still looking for a thief." },
  "when-in-tunnel": { id: "when-in-tunnel", question: "When, exactly, was it taken?", presumesTheft: true, reply: "Precise. It is still quite sure that something was taken." },
  "anything-stolen": { id: "anything-stolen", question: "Was anything actually stolen?", presumesTheft: false, reply: "The corridor goes quiet. Nobody has asked that yet." },
  "ever-aboard": { id: "ever-aboard", question: "Was the telegram ever on the train?", presumesTheft: false, reply: "Pip sits up." },
  "right-object": { id: "right-object", question: "Are we investigating the correct object?", presumesTheft: false, reply: "You look at the envelope again. It looks back." },
};

export const framingOrder: FramingId[] = [
  "who-had-key", "anything-stolen", "when-in-tunnel", "right-object", "ever-aboard",
];

export const audit: AuditStatement[] = [
  { id: "a-envelope", text: "The porter saw an envelope go into the briefcase.", kind: "observation", note: "He was there, he looked, and he says only what he saw." },
  { id: "a-telegram", text: "The telegram went into the briefcase.", kind: "assumption", note: "Everyone says so. Nobody saw it, not even the courier." },
  { id: "a-dark", text: "The lamps were out from 00:32 to 00:36.", kind: "observation", note: "Written down at the time, by a man who enjoys writing it down." },
  { id: "a-opened", text: "Somebody opened a case during the blackout.", kind: "inference", note: "Reasoned from a sound. Good reasoning, as far as it goes. Which case is another matter." },
  { id: "a-contents", text: "What was inside the envelope when it left Bellhaven.", kind: "unknown", note: "Nobody on this train can tell you. That ought to bother somebody." },
  { id: "a-theft", text: "A theft took place.", kind: "assumption", note: "It was decided at 00:41 and has not been examined since." },
];

/** Replies from the news desk when a story will not stand up. */
export const rebuttals: { needs: EvidenceId; mechanisms: Mechanism[]; text: string }[] = [
  { needs: "stamp", mechanisms: ["taken", "swapped", "courier", "mislaid"], text: "CLOCK STAMP SAYS SEALED 0005 STOP TRAIN LEFT 2350 STOP EXPLAIN THAT AND I WILL PRINT IT STOP EDITOR" },
  { needs: "slide", mechanisms: ["swapped"], text: "IF THE BLANK WAS PLANTED IN THE TUNNEL HOW DID BELLHAVEN BENCH PAINT GET ON IT STOP EDITOR" },
  { needs: "door", mechanisms: ["taken", "swapped"], text: "BOLTED ROOM FROZEN WINDOW STOP DID YOUR THIEF ARRIVE BY POST STOP EDITOR" },
  { needs: "briefcase", mechanisms: ["taken", "swapped"], text: "NO SCRATCH ON THE LOCK STOP KEY ROUND COURIERS NECK STOP HOW STOP EDITOR" },
  { needs: "envelope", mechanisms: ["courier"], text: "A LIAR WOULD HAVE BROUGHT A BETTER STORY THAN A BLANK FORM STOP WHAT IS THAT FORM STOP EDITOR" },
];
/** What a player may claim. The last two only occur to people who have questioned the theft. */
export const theftMechanisms: Mechanism[] = ["taken", "swapped", "courier", "unsure"];
export const openMechanisms: Mechanism[] = ["never-aboard", "mislaid"];

export const REFRAME_AFTER = 5;

export const genericRebuttal = "WHICH OF THESE FACTS WOULD STAND UP IN PRINT STOP NOT PAYING FOR A HUNCH STOP EDITOR";
export const unsureRebuttal = "SOME OTHER FATE IS NOT A HEADLINE STOP WHAT BECAME OF IT STOP EDITOR";
export const notReframedReply = "YOUR STORY ANSWERS A QUESTION YOU HAVE NOT ASKED STOP LOOK AT THE TOP OF YOUR BOARD STOP EDITOR";
export const needClockReply = "I LIKE IT STOP BUT HOW DO WE KNOW IT WAS STILL IN BELLHAVEN STOP FIND ME A CLOCK STOP EDITOR";
export const needEnvelopeReply = "I LIKE IT STOP BUT THEN WHAT WAS IN THE BRIEFCASE STOP EXPLAIN THE ENVELOPE STOP EDITOR";
export const needMoreReply = "THREE FACTS OR NO FRONT PAGE STOP EDITOR";

/** Evidence that pins the true telegram to Bellhaven, and evidence that explains the envelope. */
export const clockEvidence: EvidenceId[] = ["stamp", "repeat", "acrostic"];
export const envelopeEvidence: EvidenceId[] = ["envelope", "rule12", "manifest", "slide", "splinter"];

export const reconstruction = [
  { time: "21:40", scene: "garbled", text: "The message reaches Bellhaven in pieces. Odile Renn asks for it again." },
  { time: "22:50", scene: "window", text: "Edmund Lisle, first week, collects an envelope. It is the receipt. He bows and runs." },
  { time: "23:41", scene: "bench", text: "It skates under a wet bench. The porter sees it go into the briefcase." },
  { time: "00:05", scene: "seal", text: "The true telegram is sealed at last. Its train left a quarter of an hour ago." },
  { time: "00:34", scene: "sandwich", text: "In the tunnel, in the dark, two latches open. It is about a sandwich." },
  { time: "00:40", scene: "blank", text: "A blank form. A gasp. By 00:41 the whole train is looking for a thief." },
] as const;

export const heldTelegram = [
  "SIGNAL REPEATS EVERY NIGHT STOP",
  "EVERYONE HERE CERTAIN OF THE CAUSE STOP",
  "PLEASE SEND SOMEONE WHO IS NOT STOP",
];

/* ---------- things that can be examined ---------- */

export interface Spot {
  id: string;
  /** What you are choosing to look at. Never what you will find. */
  label: string;
  note: string;
  /** Centre and radius on the 800 by 480 drawing. */
  at: [number, number, number];
  sound?: "latch" | "thud" | "click";
  gives?: EvidenceId;
}
export type ObjectId = "briefcase" | "envelope" | "door" | "music-case" | "manifest" | "rule12" | "register";
export interface CaseObject {
  id: ObjectId;
  title: string;
  place: "compartment" | "corridor" | "mailvan";
  spots: Spot[];
}

export const objects: Record<ObjectId, CaseObject> = {
  briefcase: {
    id: "briefcase", title: "The briefcase", place: "compartment",
    spots: [
      { id: "lock", label: "The lock", note: "Brass, and only one of it. Not a scratch near the keyhole.", at: [400, 236, 60] },
      { id: "chain", label: "The key", note: "It hangs on a chain round the courier’s neck. He has not taken it off since Bellhaven, including for soup.", at: [610, 330, 70] },
      { id: "clasp", label: "The clasp", note: "New leather, stiff hinge. It opens with one heavy clunk.", at: [250, 170, 70], sound: "thud" },
    ],
  },
  envelope: {
    id: "envelope", title: "The envelope left behind", place: "compartment",
    spots: [
      { id: "flap", label: "The flap", note: "Plain gum. Nobody has sealed it with anything.", at: [214, 130, 80] },
      { id: "corner", label: "The corner", note: "A number, very small: 417-B.", at: [330, 312, 46] },
      { id: "smear", label: "The mark on the back", note: "A smear of green, dry now.", at: [120, 276, 60] },
      { id: "form", label: "The paper inside", note: "A printed form. RECEIVED the message numbered above. Signed, and then a line with nobody on it.", at: [600, 240, 110] },
    ],
  },
  door: {
    id: "door", title: "The compartment door", place: "compartment",
    spots: [
      { id: "bolt", label: "The bolt", note: "Shot home from inside until 00:40. It cannot be reached from the corridor.", at: [300, 216, 56] },
      { id: "keyhole", label: "The keyhole", note: "The conductor’s pass key turns this. It does nothing to the bolt.", at: [300, 300, 46] },
      { id: "frost", label: "The window", note: "Frozen into its frame. The frost ferns run unbroken from corner to corner.", at: [610, 200, 130] },
    ],
  },
  "music-case": {
    id: "music-case", title: "A small black case", place: "corridor",
    spots: [
      { id: "label", label: "The label", note: "T. VARGA, AGED NINE. IF FOUND, PLEASE DO NOT PLAY.", at: [400, 330, 80] },
      { id: "latches", label: "The latches", note: "Two of them, on springs. Click. Click.", at: [270, 250, 60], sound: "latch" },
      { id: "inside", label: "Inside", note: "A clarinet. Also half a cheese sandwich, which has not gone hard yet.", at: [400, 130, 100] },
    ],
  },
  manifest: {
    id: "manifest", title: "Delivery manifest", place: "mailvan",
    spots: [
      { id: "heading", label: "The heading", note: "Train No. 9. Departed Bellhaven 23:50.", at: [400, 78, 90] },
      { id: "others", label: "Items 415 and 416", note: "Sealed, 12 grams. Sealed, 11 grams. Both initialled B.T. in the “loaded” column.", at: [400, 232, 60] },
      { id: "line417", label: "Item 417", note: "The seal column is blank. Four grams. Nobody has initialled it.", at: [430, 330, 60] },
    ],
  },
  rule12: {
    id: "rule12", title: "A notice nobody reads", place: "mailvan",
    spots: [
      { id: "rule", label: "Rule 12", note: evidence.rule12.text, at: [400, 220, 120] },
      { id: "footnote", label: "The pencil underneath", note: "“New couriers: this means you.”", at: [400, 408, 60] },
    ],
  },
  register: {
    id: "register", title: "Telegraph register, page 31", place: "mailvan",
    spots: [
      { id: "stamp", label: "The smudged stamp beside line 417", note: evidence.stamp.text, at: [690, 402, 60], gives: "stamp" },
    ],
  },
};

export interface WireRequest { id: string; ask: string; needs?: EvidenceId[]; gives: EvidenceId; reply: string }
export const wires: WireRequest[] = [
  { id: "wire-clerk", ask: "Did the courier collect telegram 417?", gives: "clerk", reply: evidence.clerk.text },
  { id: "wire-register", ask: "Please send a picture of the register page", needs: ["manifest"], gives: "register", reply: "PICTURE FOLLOWS STOP PLEASE DO NOT TAP THE MACHINE STOP" },
  { id: "wire-repeat", ask: "Why was 417 sealed at five past midnight?", needs: ["stamp"], gives: "repeat", reply: evidence.repeat.text },
];

/** Loose ends, shown on the board until something explains them. */
export const looseEnds: { when: EvidenceId; until: InsightId[] | EvidenceId[]; text: string }[] = [
  { when: "clicks", until: ["two-latches"], text: "What clicked twice in the dark?" },
  { when: "envelope", until: ["b-envelope"], text: "What is 417-B for?" },
  { when: "slide", until: ["same-paint"], text: "Where does green paint go when it is wet?" },
  { when: "manifest", until: ["four-grams", "held-blank", "clock"], text: "Why is line 417 half empty?" },
  { when: "register", until: ["stamp"], text: "What does that smudged stamp say?" },
  { when: "register", until: ["acrostic"], text: "Why are some letters violet?" },
  { when: "stamp", until: ["clock"], text: "Where was the train at five past midnight?" },
  { when: "acrostic", until: [], text: "Who wrote in the register, if not the clerk?" },
];

/** The editor, asked for help. First one that applies is sent. */
export const hints: { unless: EvidenceId[] | InsightId[]; needs?: EvidenceId[]; text: string }[] = [
  { unless: ["envelope"], text: "START WITH WHAT IS IN FRONT OF YOU STOP COMPARTMENT FOUR STOP EDITOR" },
  { unless: ["sighting", "clicks", "marlow"], text: "TALK TO PEOPLE STOP THEN DOUBT THEM POLITELY STOP EDITOR" },
  { unless: ["slide"], needs: ["sighting"], text: "PORTER SAW MORE THAN HE SAID STOP ASK A DULLER QUESTION STOP EDITOR" },
  { unless: ["music-case"], needs: ["clicks"], text: "SOMETHING CLICKED TWICE STOP HAVE YOU LOOKED DOWN IN THE CORRIDOR STOP EDITOR" },
  { unless: ["rule12"], text: "THE MAIL VAN HAS A NOTICE NOBODY READS STOP BE SOMEBODY STOP EDITOR" },
  { unless: ["register"], text: "YOU HAVE A TELEGRAPH KEY AND A CLERK AT THE OTHER END STOP USE BOTH STOP EDITOR" },
  { unless: ["stamp"], needs: ["register"], text: "THAT REGISTER PAGE HAS A SMUDGE STOP I PAY YOU TO LOOK AT SMUDGES STOP EDITOR" },
  { unless: ["clock"], needs: ["stamp", "manifest"], text: "LAY THE STAMP BESIDE THE MANIFEST STOP READ BOTH TIMES ALOUD STOP EDITOR" },
  { unless: ["b-envelope"], needs: ["rule12", "envelope"], text: "LAY THE NOTICE BESIDE THE ENVELOPE STOP EDITOR" },
  { unless: [], text: "EVERYONE HAS AN ANSWER STOP HAS ANYONE CHECKED THE QUESTION STOP EDITOR" },
];

export const frontPage = {
  headline: "Telegram Not Stolen. Telegram Not Even There.",
  standfirst: "It was in Bellhaven all night, with its seal on. The train was searched twice.",
  next: "So what did it say?",
  lead: "Odile Renn sent it on by the morning train, against a signature this time. The Society in Karst read it, shrugged, and passed it to you.",
};
