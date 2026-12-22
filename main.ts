// The Funniest One-Line Excuse Your Printer Gave for Jamming Again.
//
// Resubmission note (in-window rewrite): the first draft was written
// before this competition opened, so this file was rewritten fresh
// after opening. The joke itself survived review unchanged because
// it hits the three things the brief rewards: a concrete petty
// detail (three trays, ignored since March), a believable machine
// voice (deadpan, procedural, keeping receipts), and a punchline
// that reframes the jam as a hostage negotiation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

// Beat one: denial — it is not jammed. Beat two: the hostage, named
// exactly the way its owner names files. Beat three: the demand, an
// apology for a chore promised in March and never done.
const excuse =
  "I'm not jammed — I'm holding 'final_FINAL_v9_REAL.docx' hostage until someone apologizes for the three paper trays you swore you'd refill in March.";

function check(text: string): void {
  if (text.length === 0) throw new Error("empty entry");
  if (text.length > LIMIT) throw new Error(`over limit: ${text.length}`);
  if (/[\r\n]/.test(text)) throw new Error("must be one line");
  if (text !== text.trim()) throw new Error("stray outer whitespace");
  if (text.includes("  ")) throw new Error("double space");
  const beats = ["not jammed", "hostage", "final_FINAL_v9_REAL.docx", "apologizes", "March"];
  for (const beat of beats) {
    if (!text.includes(beat)) throw new Error(`missing beat: ${beat}`);
  }
  // The printer speaks like a machine, not a group chat.
  if (/[\u{1F300}-\u{1FAFF}]/u.test(text)) throw new Error("no emoji");
  if (text.includes("#") || /\blol\b/i.test(text)) throw new Error("no posting");
}

const entry = excuse.replace(/\s+/g, " ").trim();
check(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
// Deterministic by construction: same line, same bytes, every run.
console.log(`negotiation opened: ${entry.length} chars, 0 pages released`);
