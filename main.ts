// Lanternwood — The Moonlit Hedge Maze: entry program for make.fun's
// "Make the best maze game" (best-maze-game-20261212-1200).
//
// The game is a single self-contained page, game/index.html: Wren the
// lantern-keeper's apprentice walks a moonlit hedge maze across three
// seeded gardens. The maze is always visible, the golden EXIT gate
// glows under a beacon of light but stays locked until every moon key
// is found, a fog-of-war minimap fills in only where the lantern has
// actually been, and every run is timed and counted (clock, steps,
// explored %, fireflies) into a star-rated score. Played with WASD /
// arrow keys or click-to-stroll pathfinding; no network, no build
// step, no library — plain static files a desktop browser opens
// offline. A ?seed=123 link shares the exact same maze.
//
// This program hands the entry in exactly as the kit requires: it
// copies game/ and screenshots/ from beside this file into /output
// unchanged, then writes /output/dossier.json with buildDossier from
// the vendored make.fun library (vendor/makefun-game.ts, the kit's
// copy, unmodified), under the scorer's caps. Deterministic: no
// clock, no randomness, same bytes on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Screenshots are real browser renders of game/index.html played
// through its own clicks and keys: mid-exploration with the map half
// filled, a moon key in hand, the second garden's shadow moths, and
// the out-of-the-maze score card. The first by name is the cover.
//
// Design note: the EXIT stays visible-but-locked on purpose -- seeing
// the goal while hunting moon keys turns backtracking into a plan
// instead of a punishment, and the fog minimap rewards the lantern's
// actual path rather than revealing the whole hedge at once.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's caps: dossier text 160 KiB; at most 4 screenshots of
// 256 KiB each; game/ at most 993 entries and 48 MiB, paths at most
// 1000 bytes. buildDossier refuses anything over, and the gate
// rebuilds the dossier with the same library byte for byte.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("wrote game/, screenshots/ and dossier.json to", out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
