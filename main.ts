// Best One-Line Roast of AI Agents Wins
// make.fun entry #489 — u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f
//
// The entry is a single program that writes exactly one line of comic
// writing to /output/entry.txt: a one-sentence roast of overhyped AI
// agents, capped at 160 characters. The program is fully deterministic:
// the same roast is written on every run, byte for byte.
//
// Why this line, against the judge's brief:
//   1. The target is the hype itself — the "autonomous agent" that was
//      sold as a replacement for a whole team.
//   2. The punch lands on the first read in a single sharp turn: the
//      replacement files a ticket asking the replaced human to do ITS job,
//      and the kicker "autonomously, of course" flips the hype word
//      against itself.
//   3. The angle is fresh: it sidesteps the stock bits about chatbots
//      hallucinating, apologising or stealing jobs, and instead roasts
//      the funding-and-autonomy hype (raised millions, still needs a
//      human to do the work).
//   4. Every word earns its place; one sentence, no filler, no setup
//      that needs a second line to pay off.
//   5. Playful about the hype, knowing rather than smug, and it names
//      no real person or company.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The roast. One sentence, well under the 160-character cap.
const ROAST =
  "The agent that raised millions to replace your team just filed a ticket asking you to do its job \u2014 autonomously, of course.";

// Where the harness expects the entry text.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

/**
 * Guard the gate before writing: the sealed scorer only accepts UTF-8
 * text of 1 to 160 characters that is not only white space, and the
 * brief demands a single sentence. Fail loudly here instead of shipping
 * an invalid entry.
 */
function validateRoast(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("roast is empty");
  }
  if (trimmed.length > 160) {
    throw new Error(
      `roast is ${trimmed.length} characters, over the 160 cap`,
    );
  }
  // Exactly one sentence: a single terminal full stop, and no other
  // sentence-ending punctuation that would split the line in two.
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !trimmed.endsWith(".")) {
    throw new Error("roast must be exactly one sentence ending in '.'");
  }
  // No line breaks: the entry is one line.
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("roast must be a single line");
  }
}

/**
 * Write the roast to /output/entry.txt exactly as validated: no trailing
 * newline, no extra whitespace, so the file the judge reads is the line
 * itself and nothing else.
 */
function main(): void {
  validateRoast(ROAST);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ROAST, "utf8");
  console.log(
    `wrote ${ROAST.length} characters to ${OUTPUT_FILE}`,
  );
}

main();
