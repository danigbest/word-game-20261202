// Anagram Avalanche — game logic (pure state, no DOM).
// A vertical well where letter tiles fall. The player selects tiles to spell
// a valid English word; valid words clear tiles and score. Consecutive
// words that share a letter build a combo multiplier. If any column fills
// to the top, the round ends. Three levels, rising speed.
import { WORDS, LETTER_SCORES } from './words.js';
import { randomLetter } from './rng.js';

export const COLS = 7;
export const ROWS = 10;
export const DANGER_HEIGHT = 8; // column height that lights the danger meter
export const LEVEL_WORDS = [8, 10, 12]; // words to clear to finish each level
export const SPAWN_MS = [1500, 1100, 800]; // spawn interval per level
export const TICK_MS = 150; // falling step interval
export const MIN_WORD = 3;

let nextTileId = 1;

export class Avalanche {
  constructor(rand) {
    this.rand = rand;
    this.grid = [];
    for (let r = 0; r < ROWS; r++) this.grid.push(new Array(COLS).fill(null));
    this.selected = []; // tile ids, in click order
    this.score = 0;
    this.combo = 0;
    this.lastWord = '';
    this.bestWord = '';
    this.bestWordScore = 0;
    this.maxCombo = 0;
    this.wordsFound = []; // { word, points } in order found
    this.level = 1;
    this.wordsThisLevel = 0;
    this.shuffleLeft = 3;
    this.over = false;
    this.won = false;
    this.message = '';
    this.lastGain = 0;
    this.clearedColumns = 0;
  }

  colHeight(col) {
    let h = 0;
    for (let r = 0; r < ROWS; r++) if (this.grid[r][col]) h++;
    return h;
  }

  maxHeight() {
    let m = 0;
    for (let c = 0; c < COLS; c++) m = Math.max(m, this.colHeight(c));
    return m;
  }

  dangerRatio() {
    return this.maxHeight() / ROWS;
  }

  tileAt(row, col) {
    if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return null;
    return this.grid[row][col];
  }

  findTile(id) {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const t = this.grid[r][c];
        if (t && t.id === id) return t;
      }
    }
    return null;
  }

  // Drop one new tile at the top of a random column that has room.
  spawnTile() {
    if (this.over || this.won) return false;
    const open = [];
    for (let c = 0; c < COLS; c++) {
      if (!this.grid[0][c]) open.push(c);
    }
    if (open.length === 0) {
      this.over = true;
      this.message = 'The well is full!';
      return false;
    }
    const col = open[Math.floor(this.rand() * open.length)];
    const tile = {
      id: nextTileId++,
      letter: randomLetter(this.rand),
      row: 0,
      col,
      falling: true,
    };
    this.grid[0][col] = tile;
    return true;
  }

  // One gravity step: every falling tile drops one row when the cell below
  // is free, bottom-up so tiles never collide mid-step.
  tick() {
    if (this.over || this.won) return;
    for (let r = ROWS - 2; r >= 0; r--) {
      for (let c = 0; c < COLS; c++) {
        const t = this.grid[r][c];
        if (t && t.falling && !this.grid[r + 1][c]) {
          this.grid[r + 1][c] = t;
          this.grid[r][c] = null;
          t.row = r + 1;
        }
      }
    }
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const t = this.grid[r][c];
        if (t && t.falling && (r === ROWS - 1 || this.grid[r + 1][c])) {
          t.falling = false;
        }
      }
    }
    // A column filled to the very top ends the round.
    for (let c = 0; c < COLS; c++) {
      if (this.colHeight(c) >= ROWS) {
        this.over = true;
        this.message = 'A column reached the top!';
        return;
      }
    }
  }

  isSelected(id) {
    return this.selected.includes(id);
  }

  selectTile(id) {
    if (this.over || this.won) return;
    const t = this.findTile(id);
    if (!t) return;
    const i = this.selected.indexOf(id);
    if (i >= 0) {
      this.selected.splice(i, 1);
    } else if (this.selected.length < 12) {
      this.selected.push(id);
    }
    this.message = '';
  }

  // Keyboard: pick the lowest unselected tile carrying this letter.
  selectLetter(letter) {
    if (this.over || this.won) return false;
    const want = letter.toUpperCase();
    for (let r = ROWS - 1; r >= 0; r--) {
      for (let c = 0; c < COLS; c++) {
        const t = this.grid[r][c];
        if (t && t.letter === want && !this.isSelected(t.id)) {
          this.selectTile(t.id);
          return true;
        }
      }
    }
    return false;
  }

  deselectLast() {
    this.selected.pop();
  }

  clearSelection() {
    this.selected = [];
  }

  currentWord() {
    return this.selected
      .map((id) => {
        const t = this.findTile(id);
        return t ? t.letter : '';
      })
      .join('');
  }

  lengthBonus(len) {
    if (len >= 8) return 50;
    if (len === 7) return 35;
    if (len === 6) return 20;
    if (len === 5) return 10;
    return 0;
  }

  submit() {
    if (this.over || this.won) return false;
    const word = this.currentWord();
    if (word.length < MIN_WORD) {
      this.message = 'Too short — spell at least 3 letters.';
      return false;
    }
    if (!WORDS.has(word.toLowerCase())) {
      this.message = '"' + word + '" is not in the word list.';
      this.clearSelection();
      return false;
    }
    const lower = word.toLowerCase();
    let base = 0;
    for (const ch of word) base += LETTER_SCORES[ch] || 1;
    const shares = this.lastWord !== '' && [...lower].some((ch) => this.lastWord.includes(ch));
    this.combo = shares ? Math.min(this.combo + 1, 9) : 1;
    this.maxCombo = Math.max(this.maxCombo, this.combo);
    let points = (base + this.lengthBonus(word.length)) * this.combo;

    // Columns touched by this word.
    const touched = new Set();
    for (const id of this.selected) {
      const t = this.findTile(id);
      if (t) touched.add(t.col);
    }
    // Remove the spelled tiles, then let everything above settle down.
    for (const id of this.selected) {
      const t = this.findTile(id);
      if (t) this.grid[t.row][t.col] = null;
    }
    this.clearSelection();
    this.compact();
    let cleared = 0;
    for (const col of touched) {
      if (this.colHeight(col) === 0) cleared++;
    }
    points += cleared * 100;
    this.clearedColumns += cleared;

    this.score += points;
    this.lastGain = points;
    this.lastWord = lower;
    this.wordsFound.push({ word: lower, points });
    if (points > this.bestWordScore) {
      this.bestWordScore = points;
      this.bestWord = lower;
    }
    this.wordsThisLevel++;
    this.message = cleared > 0 ? 'Column cleared! +' + cleared * 100 + ' bonus' : '';

    // Level up, or win after the third level.
    if (this.level < 3 && this.wordsThisLevel >= LEVEL_WORDS[this.level - 1]) {
      this.level++;
      this.wordsThisLevel = 0;
      this.shuffleLeft = Math.min(3, this.shuffleLeft + 1);
      this.message = 'Level ' + this.level + ' — the tiles fall faster!';
    } else if (this.level === 3 && this.wordsThisLevel >= LEVEL_WORDS[2]) {
      this.won = true;
      this.message = 'You cleared all three levels!';
    }
    return true;
  }

  // Pull every column's tiles down to fill gaps, keeping their order.
  compact() {
    for (let c = 0; c < COLS; c++) {
      const stack = [];
      for (let r = ROWS - 1; r >= 0; r--) {
        const t = this.grid[r][c];
        if (t) stack.push(t);
      }
      for (let r = 0; r < ROWS; r++) this.grid[r][c] = null;
      stack.forEach((t, i) => {
        const r = ROWS - 1 - i;
        t.row = r;
        t.col = c;
        t.falling = false;
        this.grid[r][c] = t;
      });
    }
  }

  // Redistribute all resting letters among the occupied cells.
  shuffle() {
    if (this.over || this.won) return false;
    if (this.shuffleLeft <= 0) {
      this.message = 'No shuffles left — earn one by levelling up.';
      return false;
    }
    const cells = [];
    const letters = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const t = this.grid[r][c];
        if (t) {
          cells.push(t);
          letters.push(t.letter);
        }
      }
    }
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(this.rand() * (i + 1));
      const tmp = letters[i];
      letters[i] = letters[j];
      letters[j] = tmp;
    }
    cells.forEach((t, i) => {
      t.letter = letters[i];
    });
    this.shuffleLeft--;
    this.clearSelection();
    this.message = 'Tiles shuffled!';
    return true;
  }

  // Load a fixed well from rows of letters ('.' = empty), top row first.
  // Used for deterministic demo screenshots.
  loadMatrix(rows) {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const ch = (rows[r] || '')[c] || '.';
        if (ch !== '.') {
          this.grid[r][c] = {
            id: nextTileId++,
            letter: ch,
            row: r,
            col: c,
            falling: false,
          };
        }
      }
    }
  }

  // Select tiles by [row, col] pairs, in order (demo helper).
  selectCells(pairs) {
    this.selected = [];
    for (const [r, c] of pairs) {
      const t = this.tileAt(r, c);
      if (t) this.selected.push(t.id);
    }
  }
}
