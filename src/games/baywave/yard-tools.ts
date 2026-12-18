import { type Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { TAU } from "./map";
import { cream, iron } from "./scenery";
import { pallet } from "./loading-yard";
import { groundCrew } from "./ground-crew";
import { raisedLetters } from "./raised-letters";

const { cos, sin, PI } = Math;
const navy = 0x143958,
  brass = 0xf4a832,
  oak = 0xbe7c3e,
  teal = 0x187075,
  red = 0xd34d26,
  silver = 0x849396;
function reel(k: Kit, r: number, c: number) {
  const y = r + 0.13,
    w = 0.724 * r;
  k.rod([0, y, -w], [0, y, w], 0.67 * r, c, Fx.wicker, 18);
  for (let j = -5; j <= 5; j++) k.ring(0, y, w * 0.168 * j, r * 0.631, 0.068 * r, c, Fx.wicker, 14);
  for (const d of [-1, 1]) {
    k.rod([0, y, d * (w - 0.111)], [0, y, w * d], r, oak, Fx.woodgrain, 21);
    k.rod([0, y, d * (w - 0.014)], [0, y, d * (w + 0.064)], 0.371 * r, teal, Fx.panel, 16);
    k.rod([0, y, d * (w + 0.071)], [0, y, d * (w + 0.075)], 0.156 * r, iron, Fx.rubber, 12);
    for (let n = 0; n < 6; n++) {
      const a = (n * TAU) / 6,
        x = r * 0.52 * cos(a),
        b = y + r * 0.52 * sin(a);
      k.rod([x, b, w * d], [x, b, d * (w + 0.043)], 0.041 * r, iron, Fx.chrome, 6);
    }
    k.box(r * 0.639 * d, 0.172, 0, 0.276 * r, 0.313, 1.731 * r, 0x925433, Fx.woodgrain, 0, 0, -0.45 * d);
  }
  k.box(0, 0.081, 0, r * 1.976, 0.147, r * 1.777, 0x9c6543, Fx.deck);
}
export function cableSpool(g: Grounds, x: number, z: number, r: number, id: number) {
  const side = id % 2;
  g.solid(x, z, r * (side ? 1.793 : 2.031), r * (side ? 2.031 : 1.793), 2 * r + 0.147);
  g.detail(x, z, 135 + r * 31, (k) => reel(k, r, [0x8b431e, navy, red, 0x296466, 0x373747][id % 5]), (side * PI) / 2);
}
export function stackPallets(g: Grounds, x: number, z: number, id: number) {
  g.solid(x, z, 1.849, 1.167, id % 2 ? 1.777 : 1.012);
  g.detail(x, z, 138, (k) => k.local(0, 0.041, 0, 0, () => pallet(k, id)));
}
export function oxygen(g: Grounds, x: number, z: number, d = 1) {
  g.solid(x, z, 1.875, 0.991, 1.943);
  g.detail(
    x,
    z,
    145,
    (k) => {
      k.box(0, 0.11, 0, 1.84, 0.163, 0.973, iron, Fx.panel);
      for (const n of [-1, 1]) {
        k.box(n * 0.85, 0.863, 0, 0.079, 1.478, 0.913, teal, Fx.panel);
        for (const h of [0.324, 1.217]) k.box(0, h, n * 0.459, 1.799, 0.123, 0.071, brass, Fx.lacquer);
        for (let j = 0; j < 4; j++) {
          const u = 0.404 * (j - 1.5),
            v = n * 0.214;
          const c = j % 3 ? 0x277485 : 0xb53825;
          k.post(u, 0.18, v, 0.187, 1.279, c, Fx.lacquer, 10);
          k.post(u, 1.443, v, 0.188, 0.124, cream, Fx.lacquer, 10, 0.131);
          k.post(u, 1.561, v, 0.13, 0.069, c, Fx.chrome, 9, 0.053);
          k.post(u, 1.623, v, 0.053, 0.116, iron, Fx.chrome, 7);
          k.post(u, 1.699, v, 0.102, 0.046, brass, Fx.chrome, 8);
        }
      }
    },
    d < 0 ? PI : 0,
  );
}
export function dockLight(g: Grounds, x: number, z: number, d: number) {
  const h = 8.714;
  g.draw((k) => {
    k.box(x, 0.632, z, 0.833, 1.279, 0.816, 0x9b948f, Fx.concrete);
    k.post(x, 1.217, z, 0.201, h - 1.175, navy, Fx.panel, 8, 0.111);
    k.box(x, h, z, 0.366, 0.252, 3.073, teal);
    for (const n of [-1, 1]) {
      k.rod([x, h - 1.091, z], [x, h, z + n * 1.233], 0.062, silver, Fx.chrome, 6);
      k.box(x + 0.227 * d, h + 0.083, z + n * 1.128, 0.647, 0.899, 1.063, iron, Fx.panel, 0, 0, -0.612 * d);
      k.box(x + 0.506 * d, h - 0.128, z + n * 1.128, 0.169, 0.741, 0.923, 0xffddaa, Fx.lamp, 0, 0, -0.612 * d);
      k.box(x, 0.931, z + 0.415 * n, 0.834, 0.293, 0.042, brass);
    }
  });
  g.solid(x, z, 0.857, 0.864, h);
  g.lamp(x + 2.812 * d, z, 17.652, 0xffd586, 0.662);
}
export function liftingStore(g: Grounds, x: number, z: number) {
  for (const d of [-1, 1]) {
    for (const n of [-1, 1]) g.solid(x + 4.896 * d, z + 3.38 * n, 0.41, 0.416, 5.255);
    cableSpool(g, x + 2.537 * d, z - 1.223, 1.352, d + 3);
    stackPallets(g, x + 3.122 * d, z + 1.714, d + 4);
    dockLight(g, x + d * 6.097, z, 1);
  }
  cableSpool(g, x, z + 0.071, 0.923, 1);
  oxygen(g, x - 1.99, z + 4.984);
  groundCrew(g, x + 1.147, z + 3.849, -0.42);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.flat(0, 0.032, 0, 11.722, 7.908, 0x777685, Fx.concrete);
      for (const n of [-1, 1]) {
        for (const d of [-1, 1]) {
          k.box(n * 4.896, 2.617, d * 3.38, 0.359, 5.236, 0.359, teal);
          k.box(n * 4.896, 0.622, d * 3.38, 0.407, 1.254, 0.387, brass);
          k.rod([n * 4.896, 3.581, d * 3.38], [n * 3.421, 5.131, d * 3.38], 0.119, teal, Fx.paint, 5);
        }
        k.box(0, 5.16, 3.382 * n, 10.023, 0.359, 0.328, teal, Fx.panel);
        k.box(0, 5.161, 3.888 * n, 11.149, 0.248, 0.283, red, Fx.panel);
        k.box(0, 4.981, 2.978 * n, 6.487, 0.109, 0.167, 0xffd787, Fx.lamp);
        k.box(0, 5.795, 1.936 * n, 11.118, 0.226, 4.198, 0x266188, Fx.roof, n * 0.214);
        k.local(0, 5.493, n * 4.069, n > 0 ? 0 : PI, () => {
          k.box(0, 0, 0, 6.433, 1.029, 0.161, navy, Fx.panel);
          raisedLetters(k, "RIGGING", 0, 0, 0.091, 0.586, cream, 1.191);
        });
      }
    }),
  );
  g.lamp(x, z, 9.563, 0xffcf98, 0.695);
}
