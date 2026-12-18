import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { whaleHall, TAU } from "./map";
import { rorqual } from "./rorqual";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";

const { cos, sin, PI } = Math;
const stone = 0xecd0a5,
  ink = 0x123457,
  teal = 0x197782,
  gold = 0xecaf55,
  ice = 0xbefff9;
const bays = [-17.31, -10.386, -3.462, 3.462, 10.386, 17.31];
const crown = (z: number) => 11.418 - 0.04 * z * z;
const halfDepth = 9.347;
function vault(k: Kit) {
  const surface = (u: number, v: number): V => {
    const z = halfDepth * (1 - 2 * v);
    return [(u - 0.5) * 36.573, crown(z), z];
  };
  k.sheet(6, 26, surface, (_u, v) => (v < 0.071 || v > 0.929 ? ink : teal), Fx.panel, 1);
  k.sheet(
    6,
    26,
    (u, v) => {
      const [x, y, z] = surface(1 - u, v);
      return [x, y - 0.073, z];
    },
    () => 0x163557,
    Fx.tideTile,
    1,
  );
  for (const d of [-1, 1]) {
    const v = 8.437 * d;
    k.box(0, 7.911, v, 36.499, 0.751, 1.741, teal, Fx.panel);
    k.box(0, 7.483, v, 36.47, 0.177, 1.826, stone, Fx.limestone);
    k.box(0, 7.397, v, 36.573, 0.073, 1.887, gold, Fx.bronze);
    k.box(0, 7.956, d * halfDepth, 36.74, 0.225, 0.211, ink, Fx.panel);
    k.box(0, 8.102, d * halfDepth, 36.832, 0.069, 0.134, ice, Fx.lamp);
    for (const offset of [1.562, 4.264, 6.425]) {
      const z = offset * d;
      k.box(0, crown(z) - 0.081, z, 36.54, 0.224, 0.148, ink, Fx.panel);
      k.box(0, crown(z) - 0.201, z, 36.54, 0.048, 0.07, offset === 4.264 ? ice : gold, Fx.lamp);
    }
  }
  k.box(0, 11.54, 0, 36.804, 0.357, 0.554, teal, Fx.panel);
  k.box(0, 11.752, 0, 36.926, 0.112, 0.366, gold, Fx.bronze);
}
function pillar(k: Kit, x: number, z: number) {
  k.box(x, 0.827, z, 0.991, 1.662, 0.99, ink, Fx.azulejo);
  k.box(x, 0.199, z, 1.281, 0.399, 1.276, stone, Fx.limestone);
  k.box(x, 1.648, z, 1.143, 0.173, 1.149, gold, Fx.bronze);
  k.post(x, 1.703, z, 0.504, 5.117, stone, Fx.limestone, 12, 0.387);
  k.post(x, 1.752, z, 0.53, 0.227, teal, Fx.panel, 12);
  k.post(x, 6.341, z, 0.529, 0.331, teal, Fx.panel, 12);
  k.post(x, 6.636, z, 0.591, 0.204, gold, Fx.bronze, 12, 0.723);
  k.post(x, 6.828, z, 0.732, 0.306, ice, Fx.lamp, 12);
  k.post(x, 7.114, z, 0.832, 0.273, teal, Fx.panel, 12);
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    k.rod(
      [x + 0.492 * sin(a), 2, z + 0.492 * cos(a)],
      [x + 0.399 * sin(a), 6.391, z + 0.399 * cos(a)],
      0.038,
      gold,
      Fx.bronze,
      5,
    );
  }
}
function arch(k: Kit, x: number, edge: boolean) {
  for (let i = -10; i < 10; i++) {
    const z = (i * halfDepth) / 10,
      w = ((i + 1) * halfDepth) / 10;
    const p = (t: number, h: number): V => [x, crown(t) + h, t];
    k.rod(p(z, -0.128), p(w, -0.128), edge ? 0.273 : 0.137, teal, Fx.panel, 7, edge ? 0.273 : 0.137, false);
    k.rod(p(z, -0.275), p(w, -0.275), edge ? 0.119 : 0.061, edge ? gold : ice, Fx.lamp, 6, edge ? 0.119 : 0.061, false);
    if (!edge) continue;
    k.rod(p(z, 0.161), p(w, 0.161), 0.084, gold, Fx.bronze, 7, 0.084, false);
    k.rod(p(z, -0.935), p(w, -0.935), 0.078, ink, Fx.chrome, 7, 0.078, false);
    k.rod(p(z, -0.878), p(w, -0.176), 0.044, gold, Fx.bronze, 6);
    k.rod(p(w, -0.931), p(w, -0.211), 0.044, teal, Fx.chrome, 6);
  }
}
function truss(k: Kit) {
  const p = (x: number): V => [x, 6.968 - 1.891 * (x / 10.386) ** 6, 0];
  const span = 10.386 / 13;
  for (let j = -13; j < 13; j++) {
    const u = span * j,
      v = u + span;
    const q: V = [u + span * 0.5, 7.511, 0];
    k.rod(p(u), p(v), 0.119, teal, Fx.panel, 8);
    k.rod(p(u), q, 0.051, gold, Fx.bronze, 6);
    k.rod(q, p(v), 0.051, gold, Fx.bronze, 6);
    const [x, y] = p(u);
    if (!(j % 2)) k.oval(x, y, 0, 0.216, 0.298, 0.319, 0xffdb83, Fx.lamp, 8, 5);
  }
}
function portico(k: Kit) {
  k.box(0, 7.842, 0, 7.452, 1.357, 0.243, ink, Fx.chrome);
  k.box(0, 7.119, 0, 7.81, 0.123, 0.334, gold, Fx.bronze);
  k.box(0, 8.581, 0, 7.81, 0.137, 0.384, gold, Fx.bronze);
  for (const d of [-1, 1]) {
    k.box(3.74 * d, 7.838, 0, 0.151, 1.552, 0.321, teal, Fx.panel);
    for (let j = 0; j < 3; j++)
      k.box(d * (4.021 + (2 - j) * 0.211), 7.543 + 0.267 * j, 0, 1.055, 0.083, 0.152, ice, Fx.lamp);
  }
  raisedLetters(k, "WHALE HALL", 0, 7.847, 0.179, 0.723, stone, 0.97, Fx.lamp);
}
function terrazzo(k: Kit) {
  k.flat(0, 0.017, 0, 39.196, 21.847, 0xd7b58c, Fx.tile);
  k.flat(0, 0.032, 0, 36.279, 18.389, ink, Fx.azulejo);
  k.flat(0, 0.045, 0, 32.192, 15.24, 0x116c87, Fx.tideTile);
  for (let i = 0; i < 4; i++) {
    k.local(0, 0, 0, (i * PI) / 2, () => {
      const r = i % 2 ? 16.096 : 7.62,
        w = i % 2 ? 15.24 : 32.192;
      k.flat(0, 0.052, r, w + 0.082, 0.084, gold, Fx.bronze);
      k.flat(0, 0.046, r + 0.468, w + 0.949, 0.154, stone, Fx.marble);
      for (let j = -7; j <= 7; j++) {
        const x = (w * j) / 16;
        k.quad(
          [x - 0.144, 0.053, r + 0.241],
          [x, 0.053, r + 0.334],
          [x + 0.144, 0.053, r + 0.241],
          [x, 0.053, r + 0.109],
          ice,
          Fx.lamp,
        );
      }
    });
  }
}
function lamp(k: Kit) {
  k.post(0, 5.334, 0, 0.037, 2.748, gold, Fx.bronze, 7);
  k.post(0, 5.238, 0, 0.31, 0.13, teal, Fx.panel, 9, 0.097);
  k.oval(0, 5.027, 0, 0.632, 0.661, 0.632, 0xffe8b7, Fx.lamp, 11, 8);
  k.post(0, 4.637, 0, 0.081, 0.147, gold, Fx.bronze, 8, 0.222);
}
export function baleenGallery(s: Scenery) {
  const g = new Grounds(s, whaleHall.x, whaleHall.z);
  g.draw((k) => {
    terrazzo(k);
    vault(k);
    for (const x of bays) {
      arch(k, x, false);
      if (Math.abs(x) < 5) continue;
      for (const d of [-1, 1]) {
        pillar(k, x, d * 8.439);
        g.solid(x, d * 8.439, 1.192, 1.192, 7.446);
      }
    }
    for (const d of [-1, 1]) {
      arch(k, 18.149 * d, true);
      k.local(0, 0, 8.43 * d, 0, () => truss(k));
      k.local(18.496 * d, 0, 0, (PI * d) / 2, () => portico(k));
      k.local(0, 0, 9.655 * d, d === 1 ? 0 : PI, () => portico(k));
    }
    for (const x of [-13.848, -6.924, 0, 6.924, 13.848]) {
      for (const d of [-1, 1]) {
        const z = d * 8.431;
        if (x) k.local(x, 0.911, z, 0, () => lamp(k));
        g.lamp(x, z, 9.371, x === 0 ? 0xffcf84 : 0x91c5fa, 0.449);
      }
    }
  });
  for (const x of [-13.848, -6.924, 0, 6.924, 13.848]) {
    const aisle = g.x + x;
    s.city.promenade(aisle, 1065.614, aisle, 1092.61, 3.036);
  }
  s.city.promenade(231.283, g.z, 275.632, g.z, 4.96);
  for (const d of [-1, 1]) {
    g.lamp(7.109 * d, 0, 13.861, 0x83d0ff, 0.283);
    for (const q of [-1, 1]) {
      const z = 9.721 * d,
        x = q * 10.386;
      g.seat(x, z, d === 1 ? 0 : PI);
    }
    g.sitter(10.386 * d, 9.721 * d, d === 1 ? 0 : PI);
    g.guest(-9.636 * d, 5.738 * d, d === 1 ? -0.183 : 2.984, 0.043, d === 1 ? "camera" : "admire");
    g.guest(4.163 * d, 6.176 * d, d === 1 ? 0.54 : 3.569, 0.043, d === 1 ? "admire" : "camera");
  }
  g.detail(0, 0, 174, rorqual);
  g.finish(462);
}
