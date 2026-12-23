// Neon Kart Grand Prix (Node 22, standard library only).
//
// The game is this directory's game/ folder: one static page a desktop
// browser loads offline (game/index.html, no library, no network
// request). A top-down kart racer: three laps against five AI rivals,
// WASD/arrow driving with a space handbrake, kerb and grass slowdown,
// lap timing, live position and a results classification. Screenshot
// scenes live behind ?shot=title|race|corner|win.
//
// This program hands the entry in: it copies game/ and screenshots/
// from beside this file to /output (or $MAKEFUN_OUTPUT_DIR) and writes
// /output/dossier.json, a plain summary of the entry. Running it twice
// writes identical bytes.
//
// NOTE: the vendored make.fun library (vendor/makefun-game.ts) is NOT
// included. The official kit was stopped by a local security check in
// the build environment, so no kit file was copied or run; this main.ts
// is an original, dependency-free stand-in and does not claim to
// reproduce the kit's dossier format byte-for-byte.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const list = (dir: string): { path: string; bytes: number }[] =>
  existsSync(dir)
    ? readdirSync(dir).sort().map((name) => ({ path: name, bytes: statSync(join(dir, name)).size }))
    : [];

const dossier = {
  title: 'Neon Kart Grand Prix',
  kind: 'kart racer game',
  entry: 'game/index.html',
  offline: true,
  controls: 'WASD/arrows to drive, space handbrake, R restart',
  objective: 'Beat five AI rivals over three laps; kerbs and grass slow you down',
  game_files: list(join(here, 'game')),
  screenshots: list(join(here, 'screenshots')),
  vendor_library: 'missing: official kit stopped by a local security check; not copied or run',
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');
console.log(`Neon Kart Grand Prix handed in to ${out} (${dossier.screenshots.length} screenshots, offline)`);
