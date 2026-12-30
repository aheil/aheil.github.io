import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, LEVELS } from '../src/game.js';

const cells = (g) => [...Array(g.size).keys()];

// Build a started game from a picture: '*' is a mine.
function fromPicture(rows) {
  const g = new Game({ width: rows[0].length, height: rows.length, mines: [...rows.join('')].filter((c) => c === '*').length });
  g.mine = [...rows.join('')].map((c) => c === '*');
  g.count = cells(g).map((i) => g.neighbours(i).filter((n) => g.mine[n]).length);
  g.status = 'playing';
  return g;
}

test('every level: right mine count, right numbers, first click is an opening', () => {
  for (const level of Object.values(LEVELS)) {
    for (let run = 0; run < 200; run++) {
      const g = new Game(level);
      const first = Math.floor(Math.random() * g.size);
      g.reveal(first);
      assert.equal(g.mine.filter(Boolean).length, level.mines);
      assert.equal(g.mine[first], false);
      assert.equal(g.count[first], 0);
      for (const i of cells(g)) {
        assert.equal(g.count[i], g.neighbours(i).filter((n) => g.mine[n]).length);
      }
    }
  }
});

test('crowded board still protects the first cell', () => {
  const g = new Game({ width: 3, height: 3, mines: 8 });
  g.reveal(4);
  assert.equal(g.status, 'won');
});

test('neighbours do not wrap around edges', () => {
  const g = new Game(LEVELS.beginner);
  assert.deepEqual(g.neighbours(0), [1, 9, 10]);
  assert.equal(g.neighbours(17).length, 5);
  assert.equal(g.neighbours(40).length, 8);
});

test('flood fill stops at numbers', () => {
  const g = fromPicture(['...*.']);
  g.reveal(0);
  assert.deepEqual(g.open, [true, true, true, false, false]);
  assert.equal(g.status, 'playing');
  g.reveal(4);
  assert.equal(g.status, 'won');
});

test('flags block reveal and survive flood fill', () => {
  const g = fromPicture(['...*.']);
  g.toggleFlag(1);
  assert.equal(g.reveal(1), false);
  g.reveal(0);
  assert.equal(g.open[1], false);
});

test('revealing a mine loses and locks the board', () => {
  const g = fromPicture(['...*.']);
  g.reveal(3);
  assert.equal(g.status, 'lost');
  assert.deepEqual(g.exploded, [3]);
  assert.equal(g.reveal(0), false);
  assert.equal(g.toggleFlag(0), false);
});

test('chord needs enough flags, wins when right, loses when wrong', () => {
  const right = fromPicture(['.*.']);
  right.reveal(0);
  assert.equal(right.chord(0), false);
  const g = fromPicture(['*..', '...']);
  g.reveal(1);
  assert.equal(g.chord(1), false);
  g.toggleFlag(0);
  assert.equal(g.chord(1), true);
  assert.equal(g.status, 'won');
  const bad = fromPicture(['*..', '...']);
  bad.reveal(1);
  bad.toggleFlag(2);
  bad.chord(1);
  assert.equal(bad.status, 'lost');
});

test('3BV counts openings plus isolated numbers', () => {
  assert.equal(fromPicture(['...*.']).threeBV(), 2);
  assert.equal(fromPicture(['.*.']).threeBV(), 2);
});
