// Toppleworks Yard — hand-in program.
//
// Run with Node 22 (`node main.ts`). It assembles the entry in the output
// directory: a fresh copy of the playable game (game/) and of the
// screenshot set (screenshots/), then a dossier.json describing both,
// written by the vendored make.fun library so the bytes match what the
// scorer builds from the same files. The output directory is
// MAKEFUN_OUTPUT_DIR when set, else /output, where the grader mounts it.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The bounty's gate limits, passed whole to buildDossier: only the text
// cap shapes the dossier, the rest make this program refuse exactly where
// the scorer would refuse.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** Replace a folder in the output with a clean copy from this repo. */
function stage(name: string, required: boolean): void {
  const from = join(here, name);
  const to = join(outDir, name);
  rmSync(to, { recursive: true, force: true });
  if (!existsSync(from)) {
    if (required) throw new Error(`missing required folder: ${name}`);
    return;
  }
  cpSync(from, to, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
stage('game', true);
stage('screenshots', false);

// The dossier is built from the staged copies, not the repo originals, so
// what is described is exactly what was handed in.
const dossier = buildDossier(outDir, CAPS);
writeFileSync(join(outDir, 'dossier.json'), dossier);
