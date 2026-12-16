# Sunny Solstice Fair — 12 Scenes, 96 Differences, 2.1× Zoom Lens, Hints, Streaks & 3-Star Gallery

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ZyanMicky/spot-dec16-v3-src/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ZyanMicky/spot-dec16-v3-src/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

A bright daytime festival-market spot-the-difference game, built for the
[make.fun best spot the difference game bounty](https://make.fun/c/best-spot-the-difference-game-20261216-0400).

## The fair

- **12 hand-built sunny scenes** — Fruit Row, Cake Carnival, Flower Alley,
  Kite Corner, Spice Bazaar, Toy Parade, Balloon Boulevard, Cheese & Bread
  Lane, Plant Nursery, Candy Carousel, Pottery Lane and the Grand Finale
  Ferris wheel.
- **96 differences** (8 per scene): objects vanish, appear, change colour,
  shrink, grow, flip or swap — every one big, fair and hidden in dense,
  saturated market stalls, bunting, crowds and confetti.
- **Giant "X LEFT" counter**, progress bar, found markers with check badges
  on both panels, streaks, score and a 3-star rating per scene.
- **2.1× zoom lens**, pulsing hint ring, cozy mode and a 3:00 expert mode
  with misclick penalties, pause, restart and a 12-scene gallery with
  painted thumbnails and earned stars.
- Keyboard: `H` hint, `Z` zoom, `G` gallery, `P` pause, `N`/arrows switch
  scene, `R` restart. Synthesized WebAudio chimes, zero network requests,
  zero dependencies — open `game/index.html` in desktop Chrome and play.

## Layout

- `game/index.html` + `game/style.css` — the fairground frame and HUD.
- `game/src/scenes.js` — the twelve scenes and their 96 differences.
- `game/src/paint.js` — procedural canvas painting of every stall and object.
- `game/src/game.js` — state, input, HUD, gallery, modes and win flow.
- `game/src/audio.js` — synthesized find/hint/win chimes.
- `main.ts` — copies `game/` + `screenshots/` to the output and writes
  `dossier.json` with the kit's `buildDossier`.
- `screenshots/` — four real renders: cover mid-game, Candy Carousel,
  zoom + hint on the Ferris finale, and the 12-scene gallery.

Built with an AI coding agent for [make.fun](https://make.fun) — join via
the referral link: https://make.fun/r/3p4skphc
