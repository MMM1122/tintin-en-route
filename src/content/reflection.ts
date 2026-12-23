/** Short explanations for the reflection page. Sources are listed in docs/RESEARCH_NOTES.md. */
export const concepts = {
  generation: { name: "Hypothesis generation", text: "Coming up with possible explanations is a different job from choosing between them. A list that leaves out the true answer cannot be fixed by choosing from it more carefully." },
  contrary: { name: "Confirmation bias", text: "The common habit of looking for, and leaning on, whatever fits what we already think. It is not a flaw that some people have and others lack. Going to look at an awkward fact is one ordinary way round it." },
  evaluation: { name: "Evidence evaluation", text: "Asking what a fact is worth: who saw it, from where, and would it look the same if you were wrong? The porter told the truth. What he saw fitted several stories equally well." },
  revision: { name: "Belief revision", text: "Changing what you think, or how firmly you think it, when something new turns up. How far to move depends on how much better the new fact fits one story than its rivals." },
  incomplete: { name: "Incomplete information", text: "Most questions have to be answered before everything is known. It helps to keep a separate list of what nobody knows, because an unknown and an assumption look alike until somebody asks." },
  restructuring: { name: "Representational restructuring", text: "Sometimes a problem gives way when it is described differently, not when it is searched harder. The facts on the board did not change when the question did. What they could mean did." },
  exploration: { name: "Exploration and exploitation", text: "Time spent looking somewhere new is time not spent on the best idea so far, and the other way about. There is no correct balance in general. It depends on what is still unknown and how long the train is stopped." },
} as const;
