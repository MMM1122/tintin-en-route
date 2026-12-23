/** Plain messages and settings for the cipher room. The engines do the encoding at run time. */

export const morsePuzzle = {
  id: "morse",
  title: "The Night Signal",
  intro: "The receiver has been tapping since dusk. Nobody has written it down.",
  message: "LOOK TWICE",
  replyPrompt: "The sender is waiting. Key three letters back: WHO",
  reply: "WHO",
  response: "A pause. Then, briskly: WRONG QUESTION. The line goes dead, and somewhere a bicycle bell rings.",
};

export const caesarPuzzle = {
  id: "caesar",
  title: "The Letter for Train No. 9",
  intro: "Pushed under the door, addressed to “whoever is on the nine.”",
  message: "THE STATION CLOCK HAS NO REASON TO LIE",
  shift: 9,
  hint: "Turn the wheel until the letters start behaving. The train number may be more than a train number.",
  after: "Worth remembering, if you happen to be investigating a train.",
};

export const vigenerePuzzle = {
  id: "vigenere",
  title: "The Postmaster’s Card",
  intro: "A postcard of the sea. On the back, nonsense, and the words: “The key is in the paper. Someone has lost something.”",
  message: "THE MAP IS INCOMPLETE ON PURPOSE LOOK WHERE NOTHING IS DRAWN",
  keyword: "LANTERN",
  hint: "Read the small advertisements in the Courier. One of them is oddly capitalised.",
  after: "There is a map on the newsroom wall. There is a good deal of nothing on it.",
};

export const frequencyPuzzle = {
  id: "frequency",
  title: "The Professor’s Laundry List",
  intro: "Professor Finch enciphers everything. She has forgotten the key to this one, and she is out of socks.",
  message:
    "SEVEN SHIRTS ONE LABORATORY COAT THE COAT HAS BEEN ON FIRE BUT ONLY THE LEFT SLEEVE PLEASE DO NOT EMPTY THE POCKETS THE THING IN THE POCKET IS ASLEEP ALSO THREE SOCKS I KNOW THERE SHOULD BE FOUR THE FOURTH IS AN EXPERIMENT",
  /** Substitution alphabet: plain A..Z map to these letters. */
  key: "QMRTYLNEWZGKDVXAHJUISPBOCF",
  hint: "E is the commonest letter in English, and T is close behind. Tall bars first.",
};

/** The Courier's small advertisements. The third one hides the Vigenère keyword in its initials. */
export const smallAds = [
  { title: "For sale", body: "Trombone, one careful owner, one careless neighbour. Apply 4 Quay Street, not after nine." },
  { title: "Situation vacant", body: "Lighthouse keeper. Must enjoy own company and somebody else’s soup." },
  { title: "Lost", body: "Lost: A Navigator’s Telescope. Every Reward Negotiable.", key: true },
  { title: "Notice", body: "The Harbour Board reminds citizens that the bench on platform two is WET PAINT. Green. You were told." },
];
