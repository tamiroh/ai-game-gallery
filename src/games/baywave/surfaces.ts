import type { BufferGeometry } from "three";
import { Fx } from "./kit";
import { grid, height, clamp, type Point } from "./map";

export type Surface = "stone" | "wood" | "sand" | "grass" | "road";
const { width, depth, north, west } = grid;
const turf = 128;
const shift = 6;
const blockSize = 1 << shift;
const index = (x: number, z: number) => (Math.floor(z) - north) * width + Math.floor(x) - west;
const material: Record<number, Surface> = {
  [Fx.rubber]: "stone",
  [Fx.cobble]: "stone",
  [Fx.fairway]: "grass",
  [Fx.track]: "road",
  [Fx.acrylic]: "stone",
  [Fx.road]: "road",
  [Fx.deck]: "wood",
  [Fx.rink]: "wood",
  [Fx.grass]: "grass",
  [Fx.sand]: "sand",
  [Fx.tile]: "stone",
  [Fx.marble]: "stone",
  [Fx.stone]: "stone",
  [Fx.concrete]: "stone",
  [Fx.pond]: "stone",
  [Fx.pool]: "stone",
};
const walkable = new Uint8Array(Fx.rink + 1);
for (const key of Object.keys(material)) walkable[Number(key)] = 1;
export class Ground {
  private cells = new Uint8Array(width * depth);
  private blocks?: Uint32Array;
  compact() {
    if (this.blocks) return;
    const cells = this.cells;
    const blocks = new Uint32Array(cells.length / blockSize);
    let size = 0;
    for (let i = 0; i < cells.length; i += blockSize) {
      const value = cells[i];
      let j = i + 1;
      while (j < i + blockSize && cells[j] === value) j++;
      if (j === i + blockSize) blocks[i >> shift] = value;
      else {
        blocks[i >> shift] = 256 + size;
        cells.copyWithin(size, i, i + blockSize);
        size += blockSize;
      }
    }
    this.blocks = blocks;
    this.cells = cells.slice(0, size);
  }
  private sample(i: number) {
    if (!this.blocks) return this.cells[i];
    const block = this.blocks[i >> shift];
    return block < 256 ? block : this.cells[block - 256 + (i & (blockSize - 1))];
  }
  at(p: Point): Surface {
    const id = this.sample(index(p.x, p.z));
    return id >= turf ? "grass" : (material[id] ?? "stone");
  }
  grassLevel(x: number, z: number) {
    const id = this.sample(index(x, z));
    return id >= turf ? height(x, z) + (id - turf - 64) / 160 : null;
  }
  add(geometry: BufferGeometry) {
    const triangles = geometry.index!.array;
    const p = geometry.attributes.position.array;
    const n = geometry.attributes.normal.array;
    const colors = geometry.attributes.tint.array;
    for (let i = 0; i < triangles.length; i += 3) {
      const j = triangles[i],
        id = colors[j * 4 + 3];
      if (n[3 * j + 1] < 71 || !walkable[id]) continue;
      const a = j * 3,
        b = triangles[i + 1] * 3,
        c = triangles[i + 2] * 3;
      const za = p[a + 2] - north - 0.5,
        zb = p[b + 2] - north - 0.5,
        zc = p[c + 2] - north - 0.5;
      const bottom = Math.max(0, Math.ceil(Math.min(za, zb, zc)));
      const top = Math.min(depth, Math.ceil(Math.max(za, zb, zc)));
      if (bottom >= top) continue;
      const rise = p[a + 1] - height(p[a], p[a + 2]);
      if (Math.abs(rise) > 0.394) continue;
      const type =
        id === Fx.fairway
          ? Fx.grass
          : id === Fx.grass && colors[j * 4] > 92
            ? turf + 64 + clamp(Math.round(160 * rise), -64, 63)
            : id === Fx.rink
              ? Fx.deck
              : id === Fx.track
                ? Fx.road
                : id >= turf
                  ? Fx.tile
                  : id;
      const xa = p[a] - west - 0.5,
        xb = p[b] - west - 0.5,
        xc = p[c] - west - 0.5;
      for (let z = bottom; z < top; z++) {
        let v = Infinity,
          w = Infinity;
        if (za > z !== zb > z) v = xa + ((xb - xa) * (z - za)) / (zb - za);
        if (zb > z !== zc > z) w = xb + ((xc - xb) * (z - zb)) / (zc - zb);
        if (zc > z !== za > z) {
          const u = xc + ((xa - xc) * (z - zc)) / (za - zc);
          if (v === Infinity) v = u;
          else w = u;
        }
        if (!Number.isFinite(v + w)) continue;
        const l = Math.max(0, Math.ceil(Math.min(v, w)));
        const r = Math.min(width, Math.ceil(Math.max(v, w)));
        const row = z * width;
        if (r - l > 12) this.cells.fill(type, row + l, row + r);
        else for (let x = l; x < r; x++) this.cells[row + x] = type;
      }
    }
  }
}
