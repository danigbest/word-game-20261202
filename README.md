# Anagram Avalanche

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/danigbest/word-game-20261202/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/danigbest/word-game-20261202/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An original word game for the make.fun bounty
**“Build a Word Game People Want to Play”**
(`u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`).

Letter tiles fall into a mountain well like an avalanche. Spell real words
to clear them before a column reaches the top. Words in a row that share
a letter chain a combo multiplier — x2, x3, x4 — and clearing a whole
column pays a +100 bonus. Three levels, faster every time, about 3–4
minutes a game.

## Play

Open `game/index.html` in a desktop browser (or serve `game/` from any
static server — it needs no network at all).

- **Mouse:** click tiles to build a word, click a selected tile to take it back.
- **Keyboard:** type letters to pick matching tiles, Enter submits,
  Backspace undoes the last letter, Esc clears the word.
- **Shuffle:** redistributes the letters in the well (3 per game, +1 per level).
- A word must be 3+ letters and in the built-in word list. Longer words
  and rarer letters score more; the combo multiplier applies on top.

## Files

- `game/index.html` — page shell and HUD
- `game/styles.css` — mountain-night look, amber tiles
- `game/avalanche.js` — the game: well, gravity, scoring, combos, levels
- `game/words.js` — the word list (~1000 common words) and letter scores
- `game/rng.js` — seeded random helper and weighted letter bag
- `game/render.js` — DOM rendering, keyed by tile so falls animate
- `game/input.js` — mouse and keyboard input
- `game/main.js` — bootstrap, plus `?shot=start|play|combo|over` demo states
- `main.ts` — entry program: copies `game/` + `screenshots/` to the
  output directory and writes `dossier.json`
