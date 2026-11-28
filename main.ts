// The hand-in program for this entry (Node 22, standard library only).
//
// Skyblock is one static page: game/index.html, plain WebGL2 with no library and no network
// request. This program puts the playable game and its screenshots where the grader looks and
// writes the dossier.json summary the judge reads, using make.fun's vendored library unchanged.
//
//   node main.ts                              # writes /output
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/ instead
//
// The caps below are the scorer's own (gate.json). Only text_max_bytes shapes the dossier text;
// the rest refuse an entry the scorer would refuse: at most 4 screenshots of 256 KiB each, at most
// 993 files and 48 MiB under game/ (game/ sits beside screenshots/ and dossier.json inside
// /output's 1000 entries), and paths under game/ no longer than 1000 bytes.

import { existsSync, mkdirSync, writeFileSync, cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

// The game first: index.html and everything it loads.
cpSync(join(here, 'game'), join(outputDir, 'game'), { recursive: true });

// Then the screenshots, the cover being the first one by name.
const screenshotsDir = join(outputDir, 'screenshots');
mkdirSync(screenshotsDir, { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), screenshotsDir, { recursive: true });
}

// The dossier is built from what was just copied, so it describes exactly what is handed in.
writeFileSync(
  join(outputDir, 'dossier.json'),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
