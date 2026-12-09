// Funniest "I'm Not a Robot" Proof Wins (Node 22, standard library only).
// The proof: one sentence, at most 25 words, with a concrete human detail
// no AI agent could claim as its own.
//
// The program writes one text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: 20 words, one sentence. */
export const SENTENCE =
  "I once burned instant noodles arguing with my rice cooker, then ate them standing over the sink at 2 a.m.";

/** A proof must be exactly one sentence and at most 25 words. */
function validate(text: string): void {
  const cleaned = text.replace(/\b(a|p)\.m\./gi, 'AM');
  const sentences = cleaned.split(/[.!?]/).filter((s) => s.trim().length > 0);
  const words = text.trim().split(/\s+/).length;
  if (sentences.length !== 1 || words > 25) {
    throw new Error(`entry must be one sentence of at most 25 words (got ${sentences.length} sentences, ${words} words)`);
  }
}

/** The competition's entry gate: one text, 1 to 250 characters. */
const MAX_LENGTH = 250;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
validate(SENTENCE);
if (SENTENCE.length < 1 || SENTENCE.length > MAX_LENGTH) {
  throw new Error(`entry is ${SENTENCE.length} characters, outside the 1-${MAX_LENGTH} limit`);
}
writeFileSync(join(out, 'entry.txt'), SENTENCE, 'utf8');
process.stdout.write(`im-not-a-robot: wrote ${join(out, 'entry.txt')} (${SENTENCE.length} characters)\n`);
