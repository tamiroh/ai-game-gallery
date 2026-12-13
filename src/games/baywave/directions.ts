const shift = 4,
  block = 1 << shift,
  mask = block - 1;
const costOf = (v: number) => (v <= 10 ? v : Math.min(v, 18));

export class Directions {
  private links: Uint8Array;
  private cols: number;
  private previous = { key: -1, prices: new Float32Array() };
  private steps: number[];
  constructor(
    private width: number,
    cells: Uint8Array,
  ) {
    const cols = (this.cols = width >> shift);
    const rows = (cells.length / width) >> shift;
    const links = (this.links = new Uint8Array(cols * rows * 4));
    this.steps = [-1, 1, -cols, cols];
    for (let v = 0; v < rows; v++)
      for (let u = 0; u < cols; u++) {
        const start = (v * width + u) * block;
        const tile = (v * cols + u) * 4;
        if (u > 0) {
          let west = 255;
          for (let i = 0; i < block; i++) {
            const id = start + i * width;
            if (cells[id] && cells[id - 1]) west = Math.min(west, Math.max(cells[id], cells[id - 1]));
          }
          if (west < 255) links[tile] = links[tile - 3] = costOf(west);
        }
        if (v > 0) {
          let north = 255;
          for (let i = 0; i < block; i++) {
            const id = start + i;
            if (cells[id] && cells[id - width]) north = Math.min(north, Math.max(cells[id], cells[id - width]));
          }
          if (north < 255) links[tile + 2] = links[tile - 4 * cols + 3] = costOf(north);
        }
      }
  }
  private solve(id: number) {
    const { links, steps } = this;
    const count = links.length >> 2;
    const prices = new Float32Array(count);
    prices.fill(Infinity);
    const buckets = Array.from({ length: 32 }, () => [] as number[]);
    let waiting = 1;
    prices[id] = 0;
    buckets[0].push(id);
    for (let d = 0; waiting; d++) {
      const list = buckets[d & 31];
      while (list.length) {
        const tile = list.pop()!;
        waiting--;
        if (prices[tile] < d) continue;
        for (let j = 0; j < 4; j++) {
          const edge = links[tile * 4 + j];
          if (edge === 0) continue;
          const k = tile + steps[j],
            p = d + edge;
          if (prices[k] <= p) continue;
          prices[k] = p;
          buckets[p & 31].push(k);
          waiting++;
        }
      }
    }
    this.previous = { key: id, prices };
    return prices;
  }
  estimate(target: number) {
    const x = target % this.width,
      z = Math.floor(target / this.width);
    const u = x >> shift,
      v = z >> shift;
    const cols = this.cols,
      tile = u + v * cols;
    const prices = this.previous.key === tile ? this.previous.prices : this.solve(tile);
    return (i: number, j: number) => {
      const dx = Math.abs(x - i),
        dz = Math.abs(z - j);
      const direct = 10.6 * Math.max(dx, dz) + 4.26 * Math.min(dx, dz);
      const current = (i >> shift) + (j >> shift) * cols;
      if (current === tile || direct < block * 17) return direct;
      const h = prices[current];
      if (!Number.isFinite(h)) return direct;
      const a = (i & mask) + 0.5 - block * 0.5,
        b = (j & mask) + 0.5 - block * 0.5;
      const east = prices[current + (a < 0 ? -1 : 1)] ?? h;
      const down = prices[current + (b < 0 ? -cols : cols)] ?? h;
      const sideCost = Math.max(-18, Math.min(18, east - h)) * Math.abs(a);
      const verticalCost = Math.max(-18, Math.min(18, down - h)) * Math.abs(b);
      const distance = h * block + sideCost + verticalCost;
      return Math.max(direct, distance * 0.962);
    };
  }
}
