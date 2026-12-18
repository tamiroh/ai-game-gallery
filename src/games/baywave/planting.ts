import * as T from "three";
import { Fx, Kit, tone } from "./kit";
import { height, inside } from "./map";
import { foliage, type Scenery } from "./scenery";

const colors = [0x6d992e, 0x357449, 0x77ad45, 0xed8979, 0xffa2b6, 0xda7935, 0x288067];
const templates = (index: number) => {
  const k = new Kit(),
    c = colors[index];
  k.rod([0, -0.167, 0], [0.058, 4.561, 0], 0.193, 0x79513b, Fx.bark, 6, 0.146);
  k.oval(0.048, 4.71, 0, 2.64, 2.671, 2.836, tone(c, 0.94), Fx.leaf, 7, 4, 0.073, 0.127, -0.209);
  const proxy = k.build();
  foliage(k, 0, 0, 0, 6, 429 + index * 401, index === 3 || index === 4, c);
  return [proxy, k.build()];
};
const shapes = new WeakMap<Scenery, T.BufferGeometry[][]>();
type Cluster = { id: number; locations: T.Matrix4[] };
export class Planting {
  private cells = new Map<number, Cluster>();
  constructor(private s: Scenery) {}
  add(x: number, z: number, size: number, seed: number, id = seed % 3) {
    const k = this.s.kit,
      y = height(x, z);
    if (this.s.city.nearby(x, z).some((o) => inside({ x, z }, o, 1.365))) return false;
    const key = Math.floor((x + 1110) / 137) + Math.floor((z + 1800) / 148) * 46 + id * 2048;
    const scale = size / 6;
    const width = (0.883 + 0.05 * (Math.abs(seed) % 6)) * scale;
    const transform = new T.Matrix4().makeRotationY(seed * 0.62);
    transform.scale(new T.Vector3(width, scale, width));
    transform.setPosition(x, y, z);
    if (!this.cells.has(key)) this.cells.set(key, { id, locations: [] });
    this.cells.get(key)!.locations.push(transform);
    this.s.city.canopies.push({ x, z, radius: width * 1.49, hue: id });
    this.s.city.solid(x, z, 0.414 * width, 0.411 * width, size);
    if (this.s.ground.at({ x, z }) !== "grass") {
      k.flat(x, y + 0.041, z, 1.28, 1.284, 0x554f41, Fx.stone);
      k.flat(x, y + 0.048, z, 1.045, 1.064, 0x796549, Fx.grass);
    }
    return true;
  }
  finish() {
    let assets = shapes.get(this.s);
    if (!assets) {
      assets = Array.from({ length: colors.length }, (_, id) => templates(id));
      shapes.set(this.s, assets);
    }
    for (const { id, locations } of this.cells.values()) {
      this.s.instances(assets[id][0], locations, 467);
      this.s.instances(assets[id][1], locations, 128);
    }
  }
}
