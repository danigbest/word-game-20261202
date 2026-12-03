// Anagram Avalanche — DOM rendering (keyed by tile id so falling tiles
// animate smoothly instead of being rebuilt on every frame).
import { COLS, ROWS } from './avalanche.js';

export const TILE = 56;
export const GAP = 6;
export const STEP = TILE + GAP;

export function tileLeft(col) {
  return col * STEP;
}
export function tileTop(row) {
  return row * STEP;
}

export class Renderer {
  constructor(doc) {
    this.doc = doc;
    this.well = doc.getElementById('well');
    this.scoreEl = doc.getElementById('score');
    this.comboEl = doc.getElementById('combo');
    this.levelEl = doc.getElementById('level');
    this.dangerFill = doc.getElementById('dangerFill');
    this.dangerLabel = doc.getElementById('dangerLabel');
    this.wordEl = doc.getElementById('currentWord');
    this.wordCountEl = doc.getElementById('wordCount');
    this.foundEl = doc.getElementById('foundList');
    this.shuffleEl = doc.getElementById('shuffleBtn');
    this.toastEl = doc.getElementById('toast');
    this.gainEl = doc.getElementById('gainPop');
    this.overlayEl = doc.getElementById('overlay');
    this.tileEls = new Map();
    this.lastGainShown = 0;
  }

  renderWell(game) {
    const seen = new Set();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const t = game.grid[r][c];
        if (!t) continue;
        seen.add(t.id);
        let el = this.tileEls.get(t.id);
        if (!el) {
          el = this.doc.createElement('div');
          el.className = 'tile';
          el.dataset.id = String(t.id);
          el.textContent = t.letter;
          this.well.appendChild(el);
          this.tileEls.set(t.id, el);
        }
        el.style.left = tileLeft(t.col) + 'px';
        el.style.top = tileTop(t.row) + 'px';
        el.classList.toggle('selected', game.isSelected(t.id));
        el.classList.toggle('falling', !!t.falling);
      }
    }
    for (const [id, el] of this.tileEls) {
      if (!seen.has(id)) {
        el.remove();
        this.tileEls.delete(id);
      }
    }
  }

  renderHud(game) {
    this.scoreEl.textContent = String(game.score);
    this.comboEl.textContent = 'x' + Math.max(1, game.combo);
    this.comboEl.parentElement.classList.toggle('hot', game.combo >= 2);
    this.levelEl.textContent = game.level + ' / 3';
    const ratio = game.dangerRatio();
    this.dangerFill.style.width = Math.round(ratio * 100) + '%';
    this.dangerFill.classList.toggle('danger', ratio >= 0.8);
    this.dangerLabel.textContent =
      ratio >= 0.8 ? 'DANGER!' : ratio >= 0.5 ? 'Rising...' : 'Safe';
    this.shuffleEl.textContent = 'SHUFFLE x' + game.shuffleLeft;
    this.shuffleEl.disabled = game.shuffleLeft <= 0 || game.over || game.won;
  }

  renderWord(game) {
    const word = game.currentWord();
    this.wordEl.textContent = word || '—';
    this.wordEl.classList.toggle('empty', word === '');
    this.wordCountEl.textContent = word.length > 0 ? word.length + ' letters' : 'click tiles or type';
  }

  renderFound(game) {
    const items = game.wordsFound.slice(-8).reverse();
    this.foundEl.innerHTML = items
      .map((w) => '<li><span>' + w.word.toUpperCase() + '</span><b>+' + w.points + '</b></li>')
      .join('');
    if (items.length === 0) {
      this.foundEl.innerHTML = '<li class="dim">No words yet — spell your first!</li>';
    }
  }

  renderToast(game) {
    this.toastEl.textContent = game.message || '';
    this.toastEl.classList.toggle('show', !!game.message);
  }

  renderGain(game) {
    if (game.lastGain > 0 && game.lastGain !== this.lastGainShown) {
      this.lastGainShown = game.lastGain;
      this.gainEl.textContent = '+' + game.lastGain;
      this.gainEl.classList.remove('pop');
      void this.gainEl.offsetWidth;
      this.gainEl.classList.add('pop');
    }
  }

  renderAll(game) {
    this.renderWell(game);
    this.renderHud(game);
    this.renderWord(game);
    this.renderFound(game);
    this.renderToast(game);
    this.renderGain(game);
  }

  showStart() {
    this.overlayEl.innerHTML =
      '<div class="panel start-panel">' +
      '<div class="kicker">A WORD GAME</div>' +
      '<h1>ANAGRAM<br>AVALANCHE</h1>' +
      '<p class="tagline">Letter tiles are falling like snow. Spell real words to clear them before a column buries you.</p>' +
      '<div class="how">' +
      '<div><b>1. SPELL</b><span>Click tiles or type letters to build a word (3+ letters), then press Enter.</span></div>' +
      '<div><b>2. CHAIN</b><span>Words in a row that share a letter multiply your score: x2, x3, x4...</span></div>' +
      '<div><b>3. SURVIVE</b><span>Clear a whole column for +100. If any column reaches the top, the round ends.</span></div>' +
      '</div>' +
      '<button id="playBtn" class="big-btn">PLAY</button>' +
      '<p class="fine">3 levels, faster every time. About 3–4 minutes a game.</p>' +
      '</div>';
    this.overlayEl.classList.add('show');
  }

  showEnd(game) {
    const rows = game.wordsFound
      .map((w) => '<li><span>' + w.word.toUpperCase() + '</span><b>+' + w.points + '</b></li>')
      .join('');
    const title = game.won ? 'YOU WIN!' : 'BURIED!';
    const sub = game.won
      ? 'You cleared all three levels of the avalanche.'
      : game.message || 'A column reached the top of the well.';
    this.overlayEl.innerHTML =
      '<div class="panel end-panel">' +
      '<div class="kicker">' + (game.won ? 'ALL LEVELS CLEAR' : 'GAME OVER') + '</div>' +
      '<h1>' + title + '</h1>' +
      '<p class="tagline">' + sub + '</p>' +
      '<div class="score-big">' + game.score + ' <span>POINTS</span></div>' +
      '<ul class="breakdown">' + rows + '</ul>' +
      '<div class="stats">' +
      '<div><b>' + (game.bestWord ? game.bestWord.toUpperCase() : '—') + '</b><span>best word</span></div>' +
      '<div><b>x' + Math.max(1, game.maxCombo) + '</b><span>top combo</span></div>' +
      '<div><b>' + game.wordsFound.length + '</b><span>words found</span></div>' +
      '<div><b>' + game.clearedColumns + '</b><span>columns cleared</span></div>' +
      '</div>' +
      '<button id="againBtn" class="big-btn">PLAY AGAIN</button>' +
      '</div>';
    this.overlayEl.classList.add('show');
  }

  hideOverlay() {
    this.overlayEl.classList.remove('show');
    this.overlayEl.innerHTML = '';
  }
}
