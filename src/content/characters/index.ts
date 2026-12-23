import type { Character, CharacterId } from "../types";

export const characters: Record<CharacterId, Character> = {
  reporter: {
    id: "reporter",
    name: "The Reporter",
    role: "The Bellhaven Courier",
    caption: "Curious, independent, and occasionally too sure of it.",
  },
  pip: {
    id: "pip",
    name: "Pip",
    role: "Terrier, unsalaried",
    caption: "Has a postage stamp on his flank and opinions about sandwiches.",
  },
  finch: {
    id: "finch",
    name: "Professor Finch",
    role: "Chair of Improbable Mechanics",
    caption: "Keeps seven pencils in her hair and is looking for an eighth.",
  },
  marlow: {
    id: "marlow",
    name: "Captain Marlow",
    role: "Navigator, retired",
    caption: "Has been everywhere twice. The accounts do not match.",
  },
  postmaster: {
    id: "postmaster",
    name: "The Postmaster",
    role: "Unknown",
    caption: "Nobody at the Post Office has heard of him. Or her.",
  },
  lisle: {
    id: "lisle",
    name: "Edmund Lisle",
    role: "Courier",
    caption: "First week in the job. New shoes.",
  },
  tack: {
    id: "tack",
    name: "Bruno Tack",
    role: "Porter, Bellhaven station",
    caption: "Rides up to Orlen Halt and back every night.",
  },
  varga: {
    id: "varga",
    name: "Ilse Varga",
    role: "Contralto",
    caption: "Travelling to Karst with one nephew and nine trunks.",
  },
  brandt: {
    id: "brandt",
    name: "Anselm Brandt",
    role: "Conductor, train No. 9",
    caption: "Has reported the lamps. Has reported them again.",
  },
  renn: {
    id: "renn",
    name: "Odile Renn",
    role: "Telegraph clerk, Bellhaven",
    caption: "Eleven years on the night key without one wrong letter.",
  },
};
