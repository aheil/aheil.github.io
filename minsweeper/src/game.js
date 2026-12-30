// Minesweeper rules. No DOM access, so this runs in the browser and in Node.

export const LEVELS = {
  beginner: { width: 9, height: 9, mines: 10 },
  intermediate: { width: 16, height: 16, mines: 40 },
  expert: { width: 30, height: 16, mines: 99 },
};

export class Game {
  /** status: 'ready' (no mines placed yet) | 'playing' | 'won' | 'lost' */
  constructor({ width, height, mines }, random = Math.random) {
    if (mines < 1 || mines >= width * height) throw new RangeError('Invalid mine count');
    this.width = width;
    this.height = height;
    this.mines = mines;
    this.random = random;
    this.size = width * height;
    this.mine = new Array(this.size).fill(false);
    this.count = new Array(this.size).fill(0);
    this.open = new Array(this.size).fill(false);
    this.flag = new Array(this.size).fill(false);
    this.status = 'ready';
    this.exploded = [];
    this.clicks = 0;
  }

  get over() { return this.status === 'won' || this.status === 'lost'; }
  get minesLeft() { return this.mines - this.flag.filter(Boolean).length; }

  neighbours(i) {
    const x = i % this.width;
    const y = Math.floor(i / this.width);
    const result = [];
    for (let ny = Math.max(0, y - 1); ny <= Math.min(this.height - 1, y + 1); ny++) {
      for (let nx = Math.max(0, x - 1); nx <= Math.min(this.width - 1, x + 1); nx++) {
        const n = ny * this.width + nx;
        if (n !== i) result.push(n);
      }
    }
    return result;
  }

  reveal(i) {
    if (this.over || this.open[i] || this.flag[i]) return false;
    if (this.status === 'ready') {
      this.#placeMines(i);
      this.status = 'playing';
    }
    this.clicks++;
    this.#openCells([i]);
    return true;
  }

  toggleFlag(i) {
    if (this.over || this.open[i]) return false;
    this.flag[i] = !this.flag[i];
    this.clicks++;
    return true;
  }

  /** Open all unflagged neighbours of a number that has enough flags. */
  chord(i) {
    if (this.over || !this.open[i] || this.count[i] === 0) return false;
    const around = this.neighbours(i);
    if (around.filter((n) => this.flag[n]).length !== this.count[i]) return false;
    const targets = around.filter((n) => !this.flag[n] && !this.open[n]);
    if (targets.length === 0) return false;
    this.clicks++;
    this.#openCells(targets);
    return true;
  }

  /** Minimum left clicks without flags: openings + safe cells outside them. */
  threeBV() {
    const seen = new Array(this.size).fill(false);
    let total = 0;
    for (let i = 0; i < this.size; i++) {
      if (this.mine[i] || this.count[i] !== 0 || seen[i]) continue;
      total++;
      seen[i] = true;
      const queue = [i];
      while (queue.length) {
        const c = queue.pop();
        if (this.count[c] !== 0) continue;
        for (const n of this.neighbours(c)) {
          if (!seen[n]) { seen[n] = true; queue.push(n); }
        }
      }
    }
    for (let i = 0; i < this.size; i++) if (!this.mine[i] && !seen[i]) total++;
    return total;
  }

  #placeMines(first) {
    // Keep the neighbours clear too, unless the board is too crowded for it.
    let excluded = new Set([first, ...this.neighbours(first)]);
    if (this.size - excluded.size < this.mines) excluded = new Set([first]);
    const pool = [];
    for (let i = 0; i < this.size; i++) if (!excluded.has(i)) pool.push(i);
    // Partial Fisher-Yates shuffle: every layout is equally likely.
    for (let k = 0; k < this.mines; k++) {
      const j = k + Math.floor(this.random() * (pool.length - k));
      [pool[k], pool[j]] = [pool[j], pool[k]];
      this.mine[pool[k]] = true;
      for (const n of this.neighbours(pool[k])) this.count[n]++;
    }
  }

  #openCells(cells) {
    const hit = cells.filter((c) => this.mine[c]);
    const queue = cells.filter((c) => !this.mine[c]);
    while (queue.length) {
      const c = queue.pop();
      if (this.open[c] || this.flag[c]) continue;
      this.open[c] = true;
      if (this.count[c] === 0) queue.push(...this.neighbours(c));
    }
    if (hit.length) {
      this.exploded = hit;
      this.status = 'lost';
    } else if (this.open.filter(Boolean).length === this.size - this.mines) {
      this.status = 'won';
      this.flag = [...this.mine];
    }
  }
}
