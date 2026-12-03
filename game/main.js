// Anagram Avalanche — bootstrap and demo modes.
// Normal play runs the live loop (tiles spawn and fall). Adding ?shot=start,
// ?shot=play, ?shot=combo or ?shot=over to the URL renders one fixed,
// deterministic state for screenshots — no timers, no randomness.
import { Avalanche, SPAWN_MS, TICK_MS } from './avalanche.js';
import { Renderer } from './render.js';
import { attachInput } from './input.js';
import { mulberry32 } from './rng.js';

const doc = document;
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

// Fixed wells for screenshots (10 rows, top first, '.' = empty).
const START_WELL = [
  '.......',
  '.......',
  '.......',
  '.......',
  '.......',
  '.......',
  '...E...',
  '.R.A.H.',
  'AGRAMCE',
  'NAAANHV',
];

const PLAY_WELL = [
  '.......',
  '.......',
  '.......',
  '.......',
  '.......',
  '.......',
  '....A..',
  'T.N.R.A',
  'STONERR',
  'ARLMPIE',
];

const COMBO_WELL = [
  '.......',
  '.......',
  '.......',
  '.......',
  '......O',
  '......R',
  '......D',
  '.....OA',
  'LIGHTRE',
  'STARENM',
];

const OVER_WELL = [
  '.H.....',
  'AG.E..L',
  'RIEN.RE',
  'ELTO.EN',
  'NSRT.NO',
  'OEAA.OT',
  'TNPR.NS',
  'SOMT.TA',
  'ATONIER',
  'ERLMPIE',
];

function runDemo(renderer) {
  const game = new Avalanche(mulberry32(42));
  if (shot === 'start') {
    game.loadMatrix(START_WELL);
    renderer.renderAll(game);
    renderer.showStart();
    return;
  }
  if (shot === 'play') {
    game.loadMatrix(PLAY_WELL);
    game.selectCells([
      [8, 0],
      [8, 1],
      [8, 2],
      [8, 3],
      [8, 4],
    ]);
    game.score = 120;
    game.combo = 1;
    game.wordsFound = [
      { word: 'rain', points: 48 },
      { word: 'tone', points: 72 },
    ];
    game.wordsThisLevel = 3;
    renderer.renderAll(game);
    return;
  }
  if (shot === 'combo') {
    game.loadMatrix(COMBO_WELL);
    game.selectCells([
      [8, 0],
      [8, 1],
      [8, 2],
      [8, 3],
      [8, 4],
    ]);
    game.score = 520;
    game.combo = 3;
    game.level = 2;
    game.lastGain = 320;
    game.lastWord = 'gale';
    game.wordsFound = [
      { word: 'tone', points: 90 },
      { word: 'rain', points: 110 },
      { word: 'gale', points: 320 },
    ];
    game.wordsThisLevel = 5;
    game.maxCombo = 3;
    renderer.renderAll(game);
    // Keep the +320 badge frozen on screen for the screenshot.
    const gain = doc.getElementById('gainPop');
    gain.textContent = '+320';
    gain.classList.add('static');
    return;
  }
  // shot=over (or anything else): game-over screen with a full well.
  game.loadMatrix(OVER_WELL);
  game.over = true;
  game.score = 1240;
  game.level = 3;
  game.combo = 1;
  game.maxCombo = 4;
  game.bestWord = 'mountain';
  game.bestWordScore = 410;
  game.clearedColumns = 2;
  game.wordsFound = [
    { word: 'stone', points: 120 },
    { word: 'river', points: 180 },
    { word: 'light', points: 320 },
    { word: 'gale', points: 210 },
    { word: 'mountain', points: 410 },
  ];
  renderer.renderAll(game);
  renderer.showEnd(game);
}

function runGame(renderer) {
  const game = new Avalanche(mulberry32((Date.now() % 2147483647) || 7));
  let timer = null;
  let lastSpawn = 0;

  function stop() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }

  function afterChange() {
    renderer.renderAll(game);
    if (game.over || game.won) {
      stop();
      renderer.showEnd(game);
    }
  }

  attachInput(doc, game, afterChange);

  doc.getElementById('overlay').addEventListener('click', (event) => {
    if (event.target.id === 'playBtn') {
      renderer.hideOverlay();
      // Seed the well so the first seconds are already playable.
      for (let i = 0; i < 5; i++) game.spawnTile();
      lastSpawn = Date.now();
      timer = setInterval(() => {
        const now = Date.now();
        game.tick();
        if (now - lastSpawn >= SPAWN_MS[game.level - 1]) {
          game.spawnTile();
          lastSpawn = now;
        }
        afterChange();
      }, TICK_MS);
      afterChange();
    } else if (event.target.id === 'againBtn') {
      location.reload();
    }
  });

  renderer.showStart();
  renderer.renderAll(game);
}

function boot() {
  const renderer = new Renderer(doc);
  if (shot) {
    runDemo(renderer);
  } else {
    runGame(renderer);
  }
}

boot();
