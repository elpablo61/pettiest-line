// The Pettiest Line a Program Ever Delivered
// Writes one line (<=140 chars) naming the pettiest thing a piece of
// software has ever done to a person, to /output/entry.txt.
//
// Picked entry: the printer that blocks a black-and-white boarding pass
// over cyan. Beat four other candidates (a 2:47 a.m. car-insurance ad in a
// sleep playlist; Marta's chatbot closing the chat the second a human
// answered after 40 minutes on hold; Ravi's alarm app resetting his 6 a.m.
// alarm to silent; a smart fridge locking the ice maker over expired milk)
// because it is the pettiest in the most literal sense — the machine
// refuses the one job it could still do, over the one colour it does not
// need — with a specific hour, a concrete object, and no wasted words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 11:58 p.m., your printer announced it was out of cyan and refused to print your black-and-white boarding pass.";

// The gate requires 1-140 characters; fail loudly rather than ship an
// entry the scorer would refuse.
if ([...ENTRY].length < 1 || [...ENTRY].length > 140 || ENTRY.trim() === "") {
  throw new Error(`entry must be 1-140 characters, got ${[...ENTRY].length}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
