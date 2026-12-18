// Starfall Duel entrypoint.
// Copies the playable game and its screenshots into the output folder,
// then writes the dossier the scorer reads.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyInto(sourceName: string): void {
  const from = join(rootDir, sourceName);
  if (!existsSync(from)) {
    throw new Error(`Starfall Duel: missing ${sourceName}/ beside main.ts`);
  }
  cpSync(from, join(outputDir, sourceName), { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyInto('game');
copyInto('screenshots');

const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, limits);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log('Starfall Duel: dossier.json written to', outputDir);
} catch (error) {
  if (error instanceof DossierError) {
    console.error('Starfall Duel: dossier refused -', error.message);
  } else {
    console.error('Starfall Duel: unexpected failure -', error);
  }
  process.exitCode = 1;
}
