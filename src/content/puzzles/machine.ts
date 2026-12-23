/** What the Professor would like to know about her own machine. */
export const machineQuestions = [
  { id: "gear", ask: "The gear turns because of", options: ["the lever", "the valve", "the crank", "the blue lamp"], answer: 0 },
  { id: "blue", ask: "The blue lamp follows", options: ["the gear", "the lever itself", "the amber lamp", "the crank"], answer: 1 },
  { id: "amber", ask: "The amber lamp follows", options: ["the lever itself", "the blue lamp", "the gear, turned upside down by the switch", "the crank, on a good day"], answer: 2 },
  { id: "teapot", ask: "The teapot pours when", options: ["the valve is open", "the blue lamp is lit", "the gear turns", "the gear turns and the valve is open"], answer: 3 },
  { id: "crank", ask: "The crank is there", options: ["to start the gear", "to stop the teapot", "for morale", "to light the amber lamp"], answer: 2 },
] as const;

export const finchLines = [
  "“Do sit down. Not there, that one hums.”",
  "“People ask what it is for. I ask them what they are for. It passes the morning.”",
  "“If two things always happen together, poke one of them. Then look at the other.”",
  "“I had eight pencils in spring. I am not accusing the dog. I am describing the dog.”",
];
export const finchAfterSignal = "“Fibonacci, on a relay, on a roof! And I was so fond of that planet.”";
