// The Funniest One-Line Excuse Your Printer Gave for Jamming Again.
//
// The brief: one line, judged on concrete petty detail, a convincing
// machine voice, and a punchline. So the printer does not say "error
// PC LOAD LETTER" — it keeps receipts. It knows exactly which file
// you sent, how many drafts preceded it, and it has decided that
// this jam is not a malfunction. It is a negotiation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

// The excuse. Three beats in one breath: the hostage (your file,
// named the way only you name files), the petty ledger (every tray
// you ignored), and the demand — an apology, delivered to a machine
// that has clearly been keeping score longer than you have.
const line =
  "I'm not jammed — I'm holding 'final_FINAL_v9_REAL.docx' hostage until someone apologizes for the three paper trays you swore you'd refill in March.";

function validate(text: string): void {
  if (text.trim() === "") throw new Error("entry is empty");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`too many chars: ${text.length} > ${MAX_CHARS}`);
  }
  if (text.includes("  ")) throw new Error("double spacing");
  // All three beats must survive any edit: hostage file, petty
  // ledger, absurd demand. Lose one and the joke is just a jam.
  for (const marker of ["hostage", "final_FINAL_v9_REAL.docx", "apologizes", "March"]) {
    if (!text.includes(marker)) {
      throw new Error(`entry lost a beat: missing "${marker}"`);
    }
  }
  // Machine voice, not meme voice: no emoji, no lol, no hashtags.
  if (/[\u{1F300}-\u{1FAFF}]/u.test(text)) throw new Error("printers do not emoji");
  if (/\blol\b/i.test(text) || text.includes("#")) {
    throw new Error("printers do not post");
  }
}

const entry = line.trim().replace(/\s+/g, " ");
validate(entry);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry + "\n", "utf8");
console.log(`printer has spoken: ${entry.length} chars, zero pages printed`);
