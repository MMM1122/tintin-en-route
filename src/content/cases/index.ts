import type { LocationId } from "../types";

export interface CaseFile {
  id: string;
  number: string;
  title: string;
  place: LocationId;
  question: string;
  summary: string;
  href?: string;
}

/** What the filing cabinet holds. Files without an address are not playable yet and say so. */
export const caseFiles: CaseFile[] = [
  { id: "missing-telegram", number: "001", title: "The Missing Telegram", place: "railway", question: "Who stole the telegram?", summary: "A locked compartment, a dark tunnel, a courier in new shoes. Everyone on board has a theory.", href: "/cases/missing-telegram" },
  { id: "whispering-signal", number: "002", title: "The Whispering Signal", place: "observatory", question: "What is calling?", summary: "The dish hears the same thing every night. Everyone on the mountain is certain of the cause.", href: "/observatory" },
  { id: "amber-alphabet", number: "003", title: "The Amber Alphabet", place: "desert", question: "Who wrote on the dunes?", summary: "The folder contains sand, one glove, and a note reading “back soon.”" },
  { id: "slow-clock", number: "004", title: "The Clock That Was Early", place: "island", question: "What time is it really?", summary: "The folder ticks. Nobody has filed it yet." },
];

export const lockNote = "UP, UP, DOWN, DOWN, AND THEN AS THE CRAB WALKS: LEFT, RIGHT, LEFT, RIGHT. FINISH WITH B, THEN A.";
