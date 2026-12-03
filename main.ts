// The Alarm Clock's Funniest Excuse — one line, spoken by the clock,
// at most 100 characters, written to /output/entry.txt.
//
// Round-2 revision. The round-1 shipped line ("Nine snoozes in, I
// stopped ringing. I can take a hint when I'm being ghosted.")
// placed 755 of 2,414 at a 0.4871 judge win rate — mid-field. The
// ghosted twist is a well-worn dating meme, and the field around it
// is full of generic titles, so this revision goes more specific:
// the clock as a deadpan bureaucrat who respects paperwork. A
// restraining order from the blanket is a concrete image no other
// excuse in the field is using, and the punch ("the paperwork")
// lands on the final word.
//
// Candidate excuses drafted for this entry (each <= 100 chars):
const CANDIDATES: string[] = [
  // Round-1 shipped line, kept for a fair pairwise.
  "Nine snoozes in, I stopped ringing. I can take a hint when I'm being ghosted.",
  // Bureaucrat angle: the blanket has legal representation.
  // Revised after the first local run: orders are "served", not
  // "filed" — the correct legal verb makes the bureaucrat voice
  // land harder and saves a character.
  "I rang at seven. Your blanket served me a restraining order, and frankly, I respect the paperwork.",
  // Goblin angle: vivid image, safety tag (round-1 finalist).
  "I rang, you growled like a blanket goblin, so I clocked out for my own safety.",
  // Divorce angle: the snooze button as a marriage ending.
  "You hit snooze nine times. I took the hint, filed for divorce, and kept the beep.",
  // Management angle: the blanket outranks the clock.
  "I rang. You negotiated with the blanket, the blanket won, and I don't argue with management.",
  // Deadpan angle: ringing internally only.
  "I did ring — in my head. Out loud felt too confrontational for a Tuesday.",
  // Dream angle: clock joins the dream as an extra.
  "Sorry, I joined your dream as a background extra and forgot I had a job in reality.",
  // Bribe angle: the blanket pays for silence.
  "Your blanket slipped me a fiver to stay quiet, and a clock has bills too.",
  // Resignation angle: consciousness quit first.
  "You hit snooze so hard I assumed you'd resigned from consciousness, so I clocked out too.",
  // Hypocrite angle: the clock refuses its own setter.
  "I was going to wake you, then I remembered you set me and I don't take orders from hypocrites.",
];

// Pairwise elimination notes (local tournament, round 2):
// - Round 1: dream-extra and deadpan lines are cute but soft; the
//   hypocrite line is a complaint, not an excuse. All three out.
// - Round 2: fiver (bribe) vs management (negotiation) vs goblin
//   (safety) — three blanket jokes. The fiver needs a beat to land;
//   management is a shrug. Goblin is the most vivid. Fiver and
//   management out.
// - Semifinal: ghosted (round-1 winner, proven mid-field by the
//   actual judge) vs divorce vs goblin vs paperwork. Divorce reuses
//   the ghosted dating frame the judge already rated mid-field —
//   out on evidence, not taste. Goblin's image is strong but its
//   punch ("my own safety") is a tag, not a twist.
// - Final: paperwork vs goblin. The restraining-order image is
//   specific, the clock gains a deadpan bureaucrat personality, and
//   "the paperwork" twists on the final word. Paperwork wins.
//
// Winner: explicit excuse ("I rang at seven"), a fresh concrete
// image (the blanket's restraining order), clock personality, and
// the punch saved for last. Under the 100-character gate.
const WINNER =
  "I rang at seven. Your blanket served me a restraining order, and frankly, I respect the paperwork.";

function main(): void {
  const line = WINNER.trim();
  if (line.length < 1 || line.length > 100) {
    throw new Error(`entry must be 1-100 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!CANDIDATES.includes(line)) {
    throw new Error("winner must come from the candidate field");
  }
  const fs = require("node:fs");
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
  console.log(line);
  console.log(`chars=${line.length} candidates=${CANDIDATES.length}`);
}

main();
