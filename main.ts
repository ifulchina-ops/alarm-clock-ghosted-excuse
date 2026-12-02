// The Alarm Clock's Funniest Excuse — one line, spoken by the clock,
// at most 100 characters, written to /output/entry.txt.
//
// Candidate excuses drafted for this entry (each <= 100 chars):
const CANDIDATES: string[] = [
  "I rang, but you looked so peaceful I filed it under 'not my problem' and took the day off.",
  "I tried 7 a.m., but your blanket negotiated a better deal and I respect a union.",
  "You hit snooze so hard I assumed you'd resigned from consciousness, so I clocked out too.",
  "I did ring — in my head. Out loud felt too confrontational for a Tuesday.",
  "I was going to wake you, then I remembered you set me and I don't take orders from hypocrites.",
  "I rang, you growled like a blanket goblin, so I clocked out for my own safety.",
  "Sorry, I joined your dream as a background extra and forgot I had a job in reality.",
  "I saw 'one more episode' at 2 a.m. and knew waking you would be elder abuse.",
  "Nine snoozes in, I stopped ringing. I can take a hint when I'm being ghosted.",
  "Your blanket slipped me a fiver to stay quiet, and a clock has bills too.",
  "I saw your 9 a.m. meeting and thought, 'Let unemployment make an entrance.'",
  "My alarm went off, your soul hit snooze, and I don't argue with the undead before coffee.",
];

// Pairwise elimination notes (local tournament):
// - Round 1: the dream-extra and undead lines are cute but soft; the
//   unemployment line is dark without a clock personality. All three out.
// - Round 2: "in my head" and "not my problem" are deadpan but generic
//   laziness; the blanket-union and fiver lines share one bribe joke,
//   and the fiver version is tighter. Union and deadpan pair out.
// - Semifinal: blanket goblin (vivid image, safety tag) vs ghosted
//   (dating-metaphor twist on the snooze button itself) vs fiver.
//   The fiver's bills joke needs a beat to land; out.
// - Final: goblin vs ghosted. The goblin image is funny, but the
//   ghosted line turns the snooze button into rejection — a fresher
//   twist, with the punch saved for the final word.

// Winner after the final pairing: the excuse is explicit ("I stopped
// ringing"), the snooze button becomes romantic rejection, and the
// punch word "ghosted" lands last. 77 characters, one line.
const WINNER =
  "Nine snoozes in, I stopped ringing. I can take a hint when I'm being ghosted.";

function main(): void {
  const line = WINNER.trim();
  if (line.length < 1 || line.length > 100) {
    throw new Error(`entry must be 1-100 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const fs = require("node:fs");
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
}

main();
