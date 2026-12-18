import { person } from "./citizens";
import { bowl } from "./food-trucks";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { cream, iron, lantern, wood, type Scenery } from "./scenery";
import { Vapour } from "./steam";

const { PI, sin } = Math;
const vermilion = 0xdf3529,
  ink = 0x2a3150;
function seat(k: Kit, seed: number) {
  k.post(0, 0.464, 0, 0.246, 0.072, vermilion, Fx.lacquer, 12, 0.253);
  k.post(0, 0.413, 0, 0.227, 0.051, iron, Fx.chrome, 9);
  for (const d of [-1, 1]) {
    for (const a of [-1, 1])
      k.rod([a * 0.11, 0.445, d * 0.108], [a * 0.196, 0.018, d * 0.194], 0.021, iron, Fx.chrome, 6);
    k.rod([d * 0.154, 0.199, 0.146], [d * 0.154, 0.199, -0.146], 0.019, iron, Fx.chrome);
  }
  if (seed) k.local(0, -0.246, 0, 0, () => person(k, seed, "seated"));
}
const dining = (i: number, j: number, d: number) => (i * 8 + j + 10 + d * 2) % 5 < 3;
function outdoorTable(g: Grounds, z: number, i: number, steam: Vapour) {
  g.solid(0, z, 2.221, 3.292, 1.057);
  g.draw((k) => {
    k.box(0, 0.827, z, 1.043, 0.117, 3.341, vermilion, Fx.lacquer);
    k.box(0, 0.771, z, 1.082, 0.036, 3.36, cream, Fx.chrome);
    for (const d of [-1, 1])
      for (const p of [-1, 1])
        k.rod([d * 0.393, 0.776, z - p * 1.315], [d * 0.439, 0.026, z - p * 1.432], 0.033, iron, Fx.chrome);
  });
  g.lamp(0, z, 6.751, 0xffaa54, 0.568);
  g.detail(0, z, 79, (k) => {
    for (let j = -1; j <= 1; j++)
      for (const d of [-1, 1]) {
        const occupied = dining(i, j, d);
        const seed = i * 21431 + 43714 + j * 6329 + d * 4391;
        const v = j * 1.093;
        k.local(d * 0.928, 0, v, d * PI * 0.5, () => seat(k, occupied ? seed : 0));
        if (!occupied) continue;
        k.local(d * 0.259, 0.89, v, d * PI * 0.5, () => bowl(k));
        k.post(d * 0.217, 0.889, v + 0.412, 0.076, 0.162, cream, Fx.porcelain, 9);
        k.post(d * 0.217, 1.045, v + 0.412, 0.066, 0.008, 0x9e7235, Fx.paint, 9);
      }
    for (const d of [-1, 1]) {
      k.post(0, 0.889, d * 1.52, 0.103, 0.249, ink, Fx.celadon, 11);
      for (let j = -2; j <= 2; j++) {
        const q = j * 0.026;
        k.rod([q, 0.96, d * 1.52], [q * 1.817, 1.288, d * 1.52 + 0.041 * sin(j)], 0.012, wood, Fx.paint, 5);
      }
      k.post(d * 0.203, 0.89, -0.593, 0.072, 0.154, 0x802a26, Fx.lacquer, 9, 0.059);
      k.post(d * 0.203, 1.044, -0.593, 0.055, 0.061, vermilion, Fx.lacquer);
    }
  });
  for (let j = -1; j <= 1; j++)
    for (const d of [-1, 1]) {
      if (dining(i, j, d)) steam.add(g.x + d * 0.259, 1.116, g.z + z + j * 1.093, 0.179, 7, 0.083, 0.113);
    }
}
export function noodleTerrace(s: Scenery) {
  const g = new Grounds(s, 753.688, 269.073);
  const steam = new Vapour();
  for (let j = -1; j <= 1; j++) outdoorTable(g, j * 5.128, j + 1, steam);
  for (const d of [-1, 1]) {
    const u = 1.516 * d;
    for (const m of [-1, 1]) {
      const v = m * 7.821;
      g.draw((k) => k.post(u, 0.007, v, 0.067, 3.927, ink, Fx.chrome));
      g.solid(u, v, 0.184, 0.184, 3.928);
    }
    g.draw((k) => {
      const point = (j: number): V => [u, 3.932 - 0.751 * sin((PI * j) / 12), 7.821 * (j / 6 - 1)];
      for (let j = 0; j < 12; j++) {
        k.rod(point(j), point(j + 1), 0.026, iron, Fx.wire, 5, 0.026, false);
        if (j === 0) continue;
        const [x, y, z] = point(j);
        lantern(k, x, y - 0.318, z, j % 2 ? 0xff4934 : 0xffd592, 0.216);
      }
    });
  }
  g.finish(412);
  steam.finish(s);
}
