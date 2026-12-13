# Lanternwood — The Moonlit Hedge Maze

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/pikapi-works/best-maze-game-20261212-1200/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/pikapi-works/best-maze-game-20261212-1200/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

An original maze game for make.fun's "Make the best maze game"
($100, 50 places).

You are Wren, the lantern-keeper's apprentice, lost in a moonlit
hedge maze. The golden EXIT gate glows across the garden under a
beacon of light — but it stays locked until you find every lost
moon key. Your lantern reveals the paths around you, and the map
beside the maze fills in only where you have truly walked. Every
run is timed and counted: clock, steps, explored %, fireflies
gathered from dead ends, and a star-rated score at the gate.
Shadow moths patrol the deeper gardens; a touch tangles your
lantern for +5 seconds. Three seeded gardens of rising size, and
a `?seed=123` link shares the exact same maze with a friend so you
can race the same hedge.

## Play

Open `game/index.html` in a desktop browser. No network needed.
Walk with **WASD / arrow keys**, or **click any path** to stroll
there (the dotted trail shows the route). **Shift** hurries,
**R** restarts the garden, **P** pauses, **Enter** takes you to
the next garden after a win. Buttons on the right panel do the
same with the mouse, including dealing a brand-new maze.

## Hand in

`node main.ts` copies `game/` and `screenshots/` to `/output` and
writes `/output/dossier.json` with `buildDossier` from
`vendor/makefun-game.ts` (the kit's copy, unchanged). Locally:
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Design notes

- **A map that fills as you go** — fog-of-war exploration is the
  reward; the minimap never draws what you have not seen.
- **A way out worth finding** — the gate is beacon-marked from the
  first second, but the keys force you off the direct path into
  remote corners.
- **A run timed and counted** — par time, step counter and explored
  % turn wandering into a score worth chasing and sharing by seed.
- **Optional treasure, mandatory keys** — fireflies hide in dead
  ends for score and stars; every detour is a choice.
- Mazes are seeded recursive-backtracker carves with a few braided
  loops, so clever routing beats wall-following.
