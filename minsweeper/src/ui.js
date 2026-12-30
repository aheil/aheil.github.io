import { Game, LEVELS } from './game.js';

const $ = (id) => document.getElementById(`ms-${id}`);
const board = $('board');
const LONG_PRESS_MS = 350;

let game;
let level = 'beginner';
let cells = [];
let focused = 0;
let startedAt = 0;
let ticker = null;

// Storage can be unavailable (private mode); the game works without it.
function load(key) { try { return localStorage.getItem(`minesweeper-${key}`); } catch { return null; } }
function save(key, value) { try { localStorage.setItem(`minesweeper-${key}`, value); } catch { /* ignore */ } }

const picture = (...ids) => `<svg aria-hidden="true">${ids.map((id) => `<use href="#ms-${id}"/>`).join('')}</svg>`;
const seconds1 = (value) => Number(value).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// Seven-segment display: top, top right, bottom right, bottom, bottom left, top left, middle
const SEGMENTS = [
  '1,1 12,1 9,4 4,4', '12,2 12,11 9,9 9,5', '12,12 12,21 9,18 9,14', '1,22 12,22 9,19 4,19',
  '1,12 1,21 4,18 4,14', '1,2 1,11 4,9 4,5', '2,11.5 4,10 9,10 11,11.5 9,13 4,13',
];
const DIGITS = {
  0: '012345', 1: '12', 2: '01346', 3: '01236', 4: '1256', 5: '02356', 6: '023456', 7: '012', 8: '0123456', 9: '012356', '-': '6',
};

function showNumber(id, value, label) {
  const shown = Math.max(-99, Math.min(999, value));
  const text = shown < 0 ? `-${String(-shown).padStart(2, '0')}` : String(shown).padStart(3, '0');
  $(id).innerHTML = [...text].map((digit) => `<svg viewBox="0 0 13 23" aria-hidden="true">${
    SEGMENTS.map((points, s) => `<polygon points="${points}"${DIGITS[digit].includes(s) ? ' class="on"' : ''}/>`).join('')
  }</svg>`).join('');
  $(id).setAttribute('aria-label', label);
}

let shownTime = null;
function showTime(value) {
  if (value === shownTime) return;
  shownTime = value;
  showNumber('time', value, `Zeit: ${value} Sekunden`);
}

let shownFace = null;
function showFace(pressed = false) {
  const face = game.over ? game.status : pressed ? 'wow' : 'smile';
  if (face === shownFace) return;
  shownFace = face;
  $('new').innerHTML = picture(`face-${face}`);
}

function newGame() {
  clearInterval(ticker);
  ticker = null;
  game = new Game(LEVELS[level]);
  focused = 0;
  board.style.setProperty('--ms-cols', game.width);
  cells = Array.from({ length: game.size }, (_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.i = i;
    b.tabIndex = i === 0 ? 0 : -1;
    return b;
  });
  board.replaceChildren(...cells);
  showTime(0);
  const best = load(`best-${level}`);
  $('message').textContent = best ? `Bestzeit: ${seconds1(best)} s` : '';
  render();
}

function describe(i) {
  if (game.open[i]) return [game.count[i] || '', `open n${game.count[i]}`, game.count[i] ? `${game.count[i]} ${game.count[i] === 1 ? 'Mine' : 'Minen'} in der Nähe` : 'leer'];
  if (game.status === 'lost') {
    if (game.exploded.includes(i)) return [picture('mine'), 'open exploded', 'explodierte Mine'];
    if (game.flag[i] && !game.mine[i]) return [picture('mine', 'cross'), 'open', 'falsche Flagge'];
    if (game.mine[i] && !game.flag[i]) return [picture('mine'), 'open', 'Mine'];
  }
  return game.flag[i] ? [picture('flag'), 'flagged', 'Flagge'] : ['', '', 'verdeckt'];
}

function render() {
  cells.forEach((b, i) => {
    const [content, cls, label] = describe(i);
    b.innerHTML = content;
    b.className = `ms-cell ${cls}`;
    b.setAttribute('aria-label', `Zeile ${Math.floor(i / game.width) + 1}, Spalte ${(i % game.width) + 1}: ${label}`);
  });
  board.classList.toggle('over', game.over);
  showNumber('mines', game.minesLeft, `Verbleibende Minen: ${game.minesLeft}`);
  showFace();
}

function act(action, i) {
  const before = game.status;
  if (!game[action](i)) return;
  if (before === 'ready' && game.status !== 'ready') {
    startedAt = performance.now();
    ticker = setInterval(() => {
      showTime(Math.floor((performance.now() - startedAt) / 1000));
    }, 200);
  }
  render();
  if (game.over) finish();
}

function finish() {
  clearInterval(ticker);
  const seconds = (performance.now() - startedAt) / 1000;
  showTime(Math.floor(seconds));
  if (game.status === 'lost') {
    $('message').textContent = 'Mine getroffen. Der Smiley oder N startet ein neues Spiel.';
    return;
  }
  const best = Number(load(`best-${level}`)) || Infinity;
  const record = seconds < best;
  if (record) save(`best-${level}`, seconds.toFixed(1));
  const bv = game.threeBV();
  $('message').textContent =
    `Gewonnen in ${seconds1(seconds)} s${record ? ', neue Bestzeit' : ''}. 3BV ${bv}, Effizienz ${Math.round((bv / game.clicks) * 100)} %.`;
}

const open = (i) => act(game.open[i] ? 'chord' : 'reveal', i);

function focusCell(i) {
  cells[focused].tabIndex = -1;
  focused = i;
  cells[i].tabIndex = 0;
  cells[i].focus();
}

const indexOf = (event) => {
  const cell = event.target.closest('.ms-cell');
  return cell ? Number(cell.dataset.i) : null;
};

// Touch: press and hold flags. The click that follows must then be ignored.
let pressTimer = null;
let ignoreClick = false;
let pointerType = 'mouse';

board.addEventListener('pointerdown', (e) => {
  pointerType = e.pointerType;
  ignoreClick = false;
  clearTimeout(pressTimer);
  const i = indexOf(e);
  if (i !== null && e.button === 0) showFace(true);
  if (pointerType !== 'touch' || i === null) return;
  pressTimer = setTimeout(() => {
    ignoreClick = true;
    act('toggleFlag', i);
  }, LONG_PRESS_MS);
});
for (const type of ['pointerup', 'pointercancel', 'pointerleave']) {
  board.addEventListener(type, () => clearTimeout(pressTimer));
}

for (const type of ['pointerup', 'pointercancel']) document.addEventListener(type, () => showFace());

board.addEventListener('click', (e) => {
  const i = indexOf(e);
  if (i === null) return;
  if (ignoreClick) { ignoreClick = false; return; }
  focusCell(i);
  open(i);
});

board.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  const i = indexOf(e);
  if (i !== null && pointerType !== 'touch') act('toggleFlag', i);
});

board.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const x = focused % game.width;
  const y = Math.floor(focused / game.width);
  if (e.key === 'ArrowLeft' && x > 0) focusCell(focused - 1);
  else if (e.key === 'ArrowRight' && x < game.width - 1) focusCell(focused + 1);
  else if (e.key === 'ArrowUp' && y > 0) focusCell(focused - game.width);
  else if (e.key === 'ArrowDown' && y < game.height - 1) focusCell(focused + game.width);
  else if (e.key.toLowerCase() === 'f') { pointerType = 'keyboard'; act('toggleFlag', focused); }
  else if (!e.key.startsWith('Arrow')) return;
  e.preventDefault();
});

document.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() !== 'n' || e.ctrlKey || e.metaKey || e.altKey || e.target.matches('select')) return;
  newGame();
  cells[0].focus();
});

$('new').addEventListener('click', newGame);
$('level').addEventListener('change', (e) => {
  level = e.target.value;
  save('level', level);
  newGame();
});

const savedLevel = load('level');
if (savedLevel && Object.hasOwn(LEVELS, savedLevel)) level = savedLevel;
$('level').value = level;
newGame();
