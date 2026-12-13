import type { Region } from "./map";

export class SpatialIndex<T> {
  private cells = new Map<number, T[]>();
  private empty: T[] = [];
  constructor(private readonly size: number) {}
  private coord(n: number) {
    return Math.floor(n / this.size);
  }
  add(item: T, x: number, z: number, rx: number, rz = rx) {
    const x0 = this.coord(x - rx),
      x1 = this.coord(x + rx);
    const z0 = this.coord(z - rz),
      z1 = this.coord(z + rz);
    for (let row = z0; row <= z1; row++) {
      for (let col = x0; col <= x1; col++) {
        const key = row * 1024 + col;
        const cell = this.cells.get(key);
        if (cell) cell.push(item);
        else this.cells.set(key, [item]);
      }
    }
  }
  near(x: number, z: number) {
    return this.cells.get(this.coord(z) * 1024 + this.coord(x)) ?? this.empty;
  }
}
export function regions(areas: Region[], padding: number) {
  const result = new SpatialIndex<Region>(32);
  for (const a of areas) result.add(a, a.x, a.z, a.w * 0.5 + padding, a.d * 0.5 + padding);
  return result;
}
