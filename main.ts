// Entry point that packages the submission (Node 22, no dependencies beyond the vendored library).
//
// Skyblock is a single static page — game/index.html — and everything it needs is WebGL2 that the
// browser already has. So handing it in means three things: put the page and its folder of renders
// where the grader looks, then write the dossier.json that the judge reads, built with make.fun's
// own library (left untouched in vendor/) so our summary can't drift from theirs.
//
//   node main.ts                                         # defaults to /output
//   MAKEFUN_OUTPUT_DIR=out node main.ts                  # or anywhere else
//
// The numbers passed to buildDossier are the scorer's limits from gate.json, not guesses. Only
// text_max_bytes changes the output (it decides how much source fits in the dossier's text); the
// others exist so this script fails on an entry the scorer would reject anyway: no more than four
// screenshots of 256 KiB each, no more than 993 entries and 48 MiB under game/ (game/ is counted
// alongside screenshots/ and dossier.json inside /output's 1000-entry budget), and no path under
// game/ longer than 1000 bytes.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// One file per entry: copy it first so the dossier below describes exactly what ships.
const root = fileURLToPath(new URL('.', import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(destination, { recursive: true });
cpSync(join(root, 'game'), join(destination, 'game'), { recursive: true });

// The screenshots sit beside the game; the first one by name becomes the cover image.
const shotTarget = join(destination, 'screenshots');
mkdirSync(shotTarget, { recursive: true });
const shotSource = join(root, 'screenshots');
if (existsSync(shotSource)) cpSync(shotSource, shotTarget, { recursive: true });

// Read the copied tree back, never the working copy, so the dossier matches the deliverable.
const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(destination, 'dossier.json'), dossier);
