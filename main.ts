import { writeFileSync } from "node:fs";

// One line, two jobs: it is a funny excuse for being late to work, and it
// reads as an App Store pitch for the app that wrote it. The benefit lands
// in the first clause ("writes your late excuse in one tap"), the embedded
// sample excuse carries the joke (a GPS rerouting through an ex's wedding
// is specific and visual, not the usual traffic/flat-tire cliche). The
// middle sentence names a concrete control the shopper gets (pick a formal
// or funny tone) instead of a vague promise, and the close invites the
// download with the price ("free") and the payoff ("arrive forgiven").
const line =
  "LateAgain writes your late excuse in one tap: \"Sorry, my GPS rerouted me through my ex's wedding.\" Pick formal or funny tones. Download free, arrive forgiven.";

writeFileSync("/output/entry.txt", line + "\n", "utf8");
