# Neon Kart Grand Prix

[![make.fun competition](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![make.fun rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/captainhez666/neon-kart-grand-prix/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![make.fun reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/captainhez666/neon-kart-grand-prix/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

A top-down kart racer on one hand-drawn circuit: three laps against
five AI rivals (Vex, Momo, Bruno, Pip and Zed), red-and-white kerbs
that scrub your speed, grass that really scrubs it, and a trophy
that is only smug if you earn it.

## How to play

- **Drive** with WASD or the arrow keys: accelerate, brake/reverse
  and steer. **Space** is the handbrake for the hairpin, **R**
  restarts, **Enter** starts from the title or results screen.
- The race is **3 laps**. The HUD shows your position out of 6, the
  current lap, total time, current-lap time, best lap and speed,
  plus a progress strip with one dot per racer.
- Stay on the asphalt: kerbs cap your top speed and add drag, grass
  caps it much harder. Rivals slow for corners, wander across the
  racing line and rubber-band gently so the pack stays honest.
- Finishing shows the full classification with total times (rivals
  still running get an estimated time, marked `est`), your three lap
  times and your best lap.

## Running it

The game is one static file, `game/index.html`, with no build step, no
library and no network requests: open it in a desktop browser (or
serve `game/` with any static HTTP server) and play offline. All art
is drawn on canvas at runtime; there are no image, font or audio
files. Screenshot scenes live behind `?shot=title|race|corner|win`.

`node main.ts` hands the entry in: it copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes a
`dossier.json` summary. Note: the vendored make.fun library
(`vendor/makefun-game.ts`) is not included — the official kit was
stopped by a local security check in the build environment, so no kit
file was copied or run, and `main.ts` is an original dependency-free
stand-in rather than the kit's dossier builder.

Competition: [https://make.fun/bounty/best-kart-racer-game-20261222-1600](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

Built for the free kart-racer bounty; no entry fee was paid.
