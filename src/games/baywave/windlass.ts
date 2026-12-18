import * as T from "three";
import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { cream, iron } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { groundCrew } from "./ground-crew";
import { cableSpool, stackPallets } from "./yard-tools";

const { PI, sin, cos } = Math;
const coral = 0xd54127,
  blue = 0x195064,
  gold = 0xe19627,
  steel = 0x717f85,
  black = 0x242734,
  ochre = 0xcc9959;
const y = 2.741;
function drum(k: Kit) {
  k.rod([-5.988, y, 0], [5.988, y, 0], 0.426, iron, Fx.chrome, 15);
  k.rod([-2.743, y, 0], [2.743, y, 0], 1.317, blue, Fx.lacquer, 24);
  for (const n of [-1, 1]) {
    const x = n * 2.799;
    k.rod([x - n * 0.103, y, 0], [x + n * 0.107, y, 0], 2.146, coral, Fx.lacquer, 36);
    k.rod([x + n * 0.12, y, 0], [x + n * 0.194, y, 0], 2.19, gold, Fx.chrome, 36);
    k.rod([x + n * 0.184, y, 0], [x + n * 0.218, y, 0], 2.002, blue, Fx.lacquer, 28);
    for (let j = 0; j < 14; j++) {
      const a = (TAU * j) / 14;
      const u = x + n * 0.255;
      k.rod([u, y, 0], [u, y + 1.926 * sin(a), 1.926 * cos(a)], 0.106, coral, Fx.chrome, 5, 0.047);
    }
    const base = n * 3.659;
    k.box(base, 0.738, 0, 0.723, 0.266, 4.69, blue, Fx.panel);
    for (const d of [-1, 1]) {
      k.rod([base, 0.778, 1.696 * d], [base, y, 0], 0.314, blue, Fx.lacquer, 7, 0.436);
      k.box(base, 0.911, 1.891 * d, 0.846, 0.347, 0.583, iron, Fx.panel);
      for (const j of [-1, 1]) k.post(base + 0.289 * j, 1.048, 1.987 * d, 0.074, 0.174, gold, Fx.chrome, 6);
    }
    k.rod([base - n * 0.463, y, 0], [base + n * 0.432, y, 0], 0.737, blue, Fx.chrome, 17);
    k.rod([base + n * 0.385, y, 0], [base + n * 0.483, y, 0], 0.553, steel, Fx.chrome, 16);
    k.rod([base + n * 0.402, y, 0], [base + n * 0.527, y, 0], 0.397, gold, Fx.chrome, 14);
    const end = 5.193 * n;
    for (const d of [-1, 1]) {
      k.rod([end, y, 0], [end + 0.721 * d, y, 0], 0.641, coral, Fx.lacquer, 22, 1.073);
      k.rod([end + 0.571 * d, y, 0], [end + 0.647 * d, y, 0], 1.047, cream, Fx.lacquer, 22);
      k.rod([end + 0.71 * d, y, 0], [end + 0.798 * d, y, 0], 1.121, coral, Fx.lacquer, 22);
    }
    k.rod([end + 0.786 * n, y, 0], [end + 0.957 * n, y, 0], 0.498, gold, Fx.chrome, 14, 0.381);
    k.rod([end + 0.951 * n, y, 0], [end + 1.046 * n, y, 0], 0.221, iron, Fx.chrome, 6);
  }
}
function cable(k: Kit) {
  const span = 23;
  const at = (t: number): V => [2.518 - 5.106 * t, y + 1.427 * sin(t * TAU * span), 1.427 * cos(t * TAU * span)];
  const line = new T.CatmullRomCurve3(
    Array.from({ length: span * 9 + 1 }, (_, i) => new T.Vector3(...at(i / (span * 9)))),
  );
  k.tube(line, () => 0.109, steel, Fx.chrome, span * 28, 8);
  k.rod(at(1), [-2.587, 0.662, 1.426], 0.117, steel, Fx.chrome, 7);
  for (let j = 0; j < 27; j++) {
    const a = (j * TAU) / 27;
    k.box(4.268, y + 1.279 * sin(a), 1.279 * cos(a), 0.323, 0.203, 0.381, black, Fx.chrome, -a);
  }
  k.rod([4.125, y, 0], [4.399, y, 0], 1.274, black, Fx.panel, 23);
  for (let j = 0; j < 10; j++) {
    const a = (j * TAU) / 10;
    k.rod([4.17, y, 0], [4.179, y + 1.141 * sin(a), 1.141 * cos(a)], 0.074, steel, Fx.chrome, 6);
  }
}
function platform(k: Kit) {
  k.box(0, 0.209, 0, 12.87, 0.437, 5.552, 0x84858a, Fx.concrete);
  k.box(0, 0.474, 0, 12.919, 0.151, 5.632, blue, Fx.panel);
  k.box(0, 0.597, 0, 12.366, 0.152, 5.429, iron, Fx.chrome);
  for (const d of [-1, 1]) {
    k.box(0, 0.434, d * 2.758, 12.837, 0.207, 0.197, gold, Fx.lacquer);
    for (let i = -10; i <= 10; i++)
      k.box(i * 0.6, 0.429, d * 2.769, 0.276, 0.207, 0.189, black, Fx.panel, 0, 0, 0.287 * d);
    k.local(0, 0, d * 2.758, d > 0 ? 0 : PI, () => {
      k.box(0, 0.589, 0.043, 3.616, 0.881, 0.132, blue, Fx.lacquer);
      raisedLetters(k, "PORT 5", 0, 0.608, 0.127, 0.366, cream, 1.198, Fx.lamp);
    });
    for (const n of [-1, 1]) k.box(d * 5.413, 0.711, n * 2.394, 0.864, 0.127, 0.207, 0xffbf76, Fx.lamp);
  }
}
function stockless(k: Kit) {
  for (const d of [-1, 1]) {
    k.box(0, 0.166, d * 0.894, 7.743, 0.321, 0.341, ochre, Fx.woodgrain);
    k.box(d * 2.83, 0.433, 0, 0.636, 0.261, 3.476, ochre, Fx.woodgrain);
    k.box(d * 2.837, 1.387, -0.918, 0.414, 2.016, 0.578, blue, Fx.panel);
    k.rod([d * 3.643, 0.482, -1.426], [d * 2.84, 2.114, -0.996], 0.167, steel, Fx.panel, 6);
  }
  k.rod([0, 1.587, 0.21], [0, 7.117, -1.549], 0.537, black, Fx.chrome, 9, 0.374);
  k.box(0, 1.418, 0, 2.451, 1.722, 1.816, iron, Fx.panel);
  k.rod([0, 1.67, 0.678], [0, 1.67, 1.038], 0.713, black, Fx.chrome, 14, 0.597);
  k.rod([0, 1.67, 1.031], [0, 1.67, 1.142], 0.466, coral, Fx.lacquer, 16);
  k.rod([-3.303, 1.778, 0], [3.303, 1.778, 0], 0.691, black, Fx.chrome, 12);
  for (const d of [-1, 1]) {
    k.rod([2.817 * d, 1.183, 0], [2.5 * d, 2.519, 0.117], 0.618, black, Fx.chrome, 9, 0.723);
    k.rod([3.181 * d, 1.789, 0], [3.593 * d, 1.789, 0], 0.519, steel, Fx.chrome, 10, 0.156);
    const edge = (u: number, t: number, sign: number): V => {
      const a = u * 2 - 1,
        width = 1.416 * (1 - t * t) + 0.111;
      return [
        d * (2.517 - 0.383 * t) + width * a,
        2.179 + t * 3.162 + 0.273 * Math.abs(a) * (1 - t),
        0.171 + t * 0.708 + 0.432 * (1 - t * t) * (sign - 0.481 * a * a),
      ];
    };
    for (const n of [-1, 1]) {
      k.sheet(
        6,
        5,
        (u, v) => edge(u, v, n),
        () => (n > 0 ? 0x35474d : black),
        Fx.chrome,
      );
      k.sheet(
        2,
        5,
        (u, v) => edge(n < 0 ? 0 : 1, v, u * 2 - 1),
        () => steel,
        Fx.chrome,
      );
    }
    k.sheet(
      6,
      1,
      (u, v) => edge(u, 0, v * 2 - 1),
      () => black,
      Fx.chrome,
    );
    k.rod(edge(0.5, 0, 1), edge(0.5, 1, 1), 0.139, steel, Fx.chrome, 7, 0.029);
    for (let i = 0; i < 3; i++)
      k.rod(
        [d * (1.638 + i * 0.647), 2.478, 0.447],
        [d * (1.638 + i * 0.647), 2.478, 0.669],
        0.117,
        iron,
        Fx.chrome,
        6,
      );
  }
  k.ring(0, 7.368, -1.553, 0.572, 0.161, black, Fx.chrome, 14);
}
function chain(k: Kit) {
  for (let i = 0; i < 14; i++) {
    const x = 0.658 + 0.377 * i;
    k.local(x, 0.305, 2.197 + 0.06 * cos(0.433 * i), i % 2 ? PI / 2 : 0, () => {
      if (i % 2 === 0) k.ring(0, 0, 0, 0.259, 0.074, iron, Fx.chrome, 10);
      else k.pitch(0, PI * 0.5, () => k.ring(0, 0, 0, 0.267, 0.077, i === 11 ? coral : steel, Fx.chrome, 10));
    });
  }
}
export function windlass(g: Grounds) {
  const x = -314.271,
    z = 1364.29,
    v = 1377.172;
  g.draw((k) => {
    k.local(x, 0, z, 0, () => {
      platform(k);
      drum(k);
    });
    k.local(x, 0, v, 0, () => stockless(k));
    for (const b of [z, v]) {
      k.flat(x, 0.017, b, 17.236, 8.267, 0x7b7271, Fx.concrete);
      for (const d of [-1, 1]) {
        k.flat(x, 0.03, b + d * 4.091, 17.263, 0.178, gold);
        k.flat(x + d * 8.543, 0.03, b, 0.174, 8.052, cream);
      }
    }
  });
  g.detail(x, z, 122, cable);
  g.detail(x, v, 108, chain);
  g.solid(x, z, 12.912, 5.769, 4.921);
  g.solid(x, v, 7.791, 3.676, 8.077);
  g.solid(x + 3.101, v + 2.197, 5.721, 0.761, 0.682);
  g.lamp(x, z + 2.883, 12.867, 0xffdf99, 0.883);
  g.lamp(x, v + 2.1, 13.271, 0xffb159, 0.771);
  groundCrew(g, x + 4.931, z + 3.822, 0.981);
  groundCrew(g, x + 5.863, v - 1.286, 1.793);
  for (const u of [-327.279, -303.278]) {
    for (let i = 0; i < 3; i++) stackPallets(g, u, 1361.604 + 1.43 * i, i + 5);
    cableSpool(g, u, 1367.752, 1.652, u < -321 ? 1 : 3);
    cableSpool(g, u, 1375.327, 1.671, u < -321 ? 0 : 2);
    cableSpool(g, u, 1379.114, 1.338, u < -321 ? 3 : 4);
  }
  g.s.flush(376);
}
