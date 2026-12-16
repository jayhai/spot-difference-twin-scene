// Twinlight Atelier — hand-in program for the make.fun spot-the-difference
// bounty. Copies game/ and screenshots/ from this repository into the
// output directory and writes dossier.json with the kit's own library,
// byte for byte as the gate rebuilds it. Deterministic: two runs over
// the same repository produce identical output trees.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The kit's caps for this bounty: dossier text 160 KiB, at most four
// screenshots of 256 KiB each (kit.json: dossier_max_bytes 1.5 MiB,
// screenshots max 4 / max_bytes 262144, long side 1280, short side 480).
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
};

function copyTree(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

function main(): void {
  // Fail loudly rather than hand in an empty frame: the game entry and
  // at least the cover screenshot must exist before anything is copied.
  for (const required of ['game/index.html', 'screenshots/1-harbor-hunt.jpg']) {
    if (!existsSync(join(repoRoot, required))) {
      throw new Error(`twinlight: missing ${required} in the repository`);
    }
  }
  mkdirSync(outputDir, { recursive: true });
  copyTree('game');
  copyTree('screenshots');
  const dossier = buildDossier(outputDir, CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`twinlight: wrote game/, screenshots/ and dossier.json (${dossier.length} bytes) to ${outputDir}`);
}

main();
