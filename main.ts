// Entry program for the make.fun video-on-X bounty "The agent builds a game from
// one prompt" (Node 22, standard library only). The entry is the post itself: a
// short video about an AI agent building a tiny browser game from one prompt,
// posted natively on X with make.fun / @makefunai and the play code in its text.
// This program only hands the post's address to the gate: it copies POST.json
// from the repository root to /output/POST.json, where the gate reads it.
// POST.json holds a placeholder until Diki posts the video; the real post URL
// goes in before submit. Nothing this program writes about the post is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
