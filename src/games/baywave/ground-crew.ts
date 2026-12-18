import { Fx } from "./kit";
import { iron, railColor, cream, vending } from "./scenery";
import { cone, tug } from "./apron";
import { person } from "./citizens";
import { freight } from "./dock-nine";
import type { Grounds } from "./grounds";
import { pallet } from "./loading-yard";
import { forklift } from "./port";

const { PI } = Math;
const honey = 0xffa633,
  ink = 0x25314c,
  warning = 0xe34d2d,
  pearl = 0xf2e8d5,
  steel = 0x517681;
export function groundCrew(g: Grounds, x: number, z: number, a: number) {
  g.solid(x, z, 0.546, 0.547, 1.853);
  g.detail(
    x,
    z,
    86,
    (k) =>
      k.local(0, 0.046, 0, 0, () =>
        person(k, Math.round(1009 * (g.x + x) + 4896 * (g.z + z)) >>> 0, "stand", false, "crew"),
      ),
    a,
  );
}
function crates(g: Grounds, x: number, z: number, n: number, a = 0) {
  g.solid(x, z, 1.831, 1.571, n * 1.669);
  g.detail(
    x,
    z,
    166,
    (k) => {
      for (let i = 0; i < n; i++) k.local(0, i * 1.656 + 0.048, 0, i * 0.046, () => freight(k));
    },
    a,
  );
}
function trolley(g: Grounds, x: number, z: number, i: number, d: number) {
  const a = d > 0 ? 0 : PI;
  g.solid(x, z + d * 3.219, 1.819, 9.887, 2.26);
  g.draw((k) => k.local(x, 0.041, z, a, () => tug(k, i, false)));
  g.detail(x, z, 136, (k) => k.local(0, 0.041, 0, 0, () => tug(k, i, true)), a);
  cone(g, x, z - 2.268 * d);
}
function loader(g: Grounds, x: number, z: number, a: number) {
  const across = Math.abs(Math.sin(a)) > 0.5;
  g.solid(x + Math.sin(a) * 1.021, z + Math.cos(a) * 1.021, across ? 4.931 : 1.938, across ? 1.942 : 4.924, 3.344);
  g.detail(
    x,
    z,
    157,
    (k) => {
      k.local(0, 0.071, 0, 0, () => forklift(k));
      k.local(0, 0.429, 2.569, 0, () => freight(k));
    },
    a,
  );
}
function drums(g: Grounds, x: number, z: number, c: number) {
  g.solid(x, z, 1.622, 1.612, 1.311);
  g.detail(x, z, 109, (k) => {
    k.box(0, 0.131, 0, 1.657, 0.17, 1.661, 0xae7046, Fx.deck);
    for (const u of [-0.391, 0.391])
      for (const v of [-0.391, 0.391]) {
        k.post(u, 0.213, v, 0.361, 1.06, c, Fx.panel, 12);
        for (const h of [0.216, 0.694, 1.209]) k.post(u, h, v, 0.373, 0.057, iron, Fx.panel, 12);
        k.post(u, 0.81, v, 0.367, 0.157, cream, Fx.panel, 12);
        k.post(u + 0.227, 1.266, v, 0.071, 0.032, iron, Fx.chrome, 7);
      }
  });
}
export function receiving(g: Grounds, j: number) {
  const d = j % 2 ? 1 : -1;
  if (j === 9 || j === 7) {
    g.draw((k) => {
      for (let i = -5; i <= 5; i++) k.flat(21.763, 0.078, i * 1.116, 5.949, 0.572, pearl);
    });
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const z = side * (14.71 + 2.291 * i);
        g.draw((k) => {
          k.post(17.19, 0.045, z, 0.103, 1.092, warning, Fx.panel, 8);
          k.post(17.19, 0.793, z, 0.121, 0.177, pearl, Fx.lamp, 8);
          k.post(17.19, 0.039, z, 0.164, 0.228, iron, Fx.panel, 8);
        });
        g.solid(17.19, z, 0.294, 0.298, 1.171);
      }
      g.seat(19.731, 18.115 * side, PI * 0.5);
      if (side > 0) g.sitter(19.731, 18.217, PI * 0.5);
    }
    g.guest(21.235, -16.265, 0.815);
    return;
  }
  if (j === 0 || j === 5 || j === 2) trolley(g, 20.549, d * 7.822, j % 3, d);
  else if (j !== 4) loader(g, 20.43, d * 15.243, d === 1 ? 0 : PI);
  if (j === 4) {
    trolley(g, 20.581, 21.312, 0, -1);
    g.detail(17.418, -17.719, 93, (k) => vending(k, 0, 0.034, 0, 0, true), PI / 2);
    g.solid(17.418, -17.719, 0.833, 1.419, 2.113);
  }
  if (j === 2 || j === 6 || j === 10) {
    drums(g, 17.726, -d * 16.115, j === 6 ? honey : warning);
    drums(g, 17.725, -d * 18.077, steel);
    crates(g, 17.699, -d * 13.628, 2);
    groundCrew(g, 19.667, -d * 16.234, 1.637);
  } else {
    if (j !== 4) {
      crates(g, 18.792, -d * 20.872, j % 2 ? 2 : 1);
      crates(g, 18.792, -d * 18.721, 1);
      crates(g, 20.848, -d * 20.862, 1);
      groundCrew(g, 18.429, d * 10.889, d < 0 ? 0 : PI);
    }
  }
  if (j !== 1 && j !== 4) {
    g.draw((k) => {
      for (const sign of [-1, 1]) {
        k.flat(20.172, 0.067, sign * 9.11, 4.425, 0.169, honey);
        for (let n = -1; n <= 1; n++) k.flat(20.317, 0.063, sign * (17.839 + n * 2.571), 4.981, 0.136, cream);
      }
    });
  }
}
function rack(g: Grounds, x: number, z: number, i: number) {
  g.solid(x, z, 7.239, 2.625, 6.514);
  g.draw((k) => {
    for (const u of [-3.453, 0, 3.453]) {
      for (const v of [-1.223, 1.223]) {
        k.box(x + u, 3.198, z + v, 0.168, 6.413, 0.182, ink, Fx.panel);
        k.box(x + u, 0.526, z + v, 0.218, 1.031, 0.211, honey);
      }
      for (let n = 0; n < 3; n++) {
        const h = n * 2.049 + 0.268;
        k.rod([x + u, h, z - 1.199], [x + u, h + 1.995, z + 1.199], 0.066, steel, Fx.chrome, 5);
        k.rod([x + u, h, z + 1.199], [x + u, h + 1.995, z - 1.199], 0.066, steel, Fx.chrome, 5);
      }
    }
    for (let n = 0; n < 4; n++) {
      const y = n * 2.053 + 0.238;
      k.box(x, y, z, 7.166, 0.18, 2.455, railColor, Fx.panel);
      for (const d of [-1, 1]) k.box(x, y, z + 1.286 * d, 7.139, 0.217, 0.098, warning);
    }
  });
  g.detail(x, z, 136, (k) => {
    for (let n = 0; n < 3; n++) {
      for (const dir of [-1, 1]) {
        const seed = n * 7 + i * 11 + (dir === 1 ? 1 : 5);
        if (seed % 9 === 0) continue;
        const y = n * 2.053 + 0.347,
          x = dir * 1.699;
        const c = seed % 2 ? 0xbf8659 : 0xb4ab8e;
        k.box(x, y + 0.133, 0, 2.965, 0.221, 2.277, 0x68452e, Fx.deck);
        for (let j = 0; j < 2; j++) {
          const dx = x + (j - 0.5) * 1.401;
          if ((seed + j) % 13 === 0) continue;
          const h = 0.726 + ((seed * j + 2 * n) % 4) * 0.245;
          k.box(dx, y + 0.236 + h / 2, 0, 1.354, h, 2.236, c, Fx.siding);
          for (const d of [-1, 1]) {
            k.box(dx + d * 0.486, y + 0.264 + h / 2, 0, 0.07, h + 0.027, 2.251, seed % 7 ? steel : honey);
            k.local(dx, y + 0.34 + h / 2, d * 1.128, d > 0 ? 0 : PI, () =>
              k.front(0, 0, 0, 0.722, 0.367, 0xffffff, Fx.decal, 1, 1, 0, seed % 3 === 0 ? 5 : 16),
            );
          }
        }
      }
    }
  });
}
export function freightBay(g: Grounds) {
  for (const d of [-1, 1]) {
    for (const x of [-8.093, 1.104, 10.115]) {
      rack(g, x, d * 21.141, Math.floor(x + 15) + d);
      if (x !== 1.104) rack(g, x, d * 15.216, Math.floor(x + 12) + d);
    }
    rack(g, -6.613 * d, d * 8.621, 7 + d);
    g.draw((k) => {
      k.flat(0, 0.072, 5.839 * d, 31.954, 0.231, cream);
      for (let i = -5; i <= 5; i++) {
        k.local(i * 2.767, 0.066, d * 5.319, -PI * 0.256, () => k.flat(0, 0, 0, 1.222, 0.201, honey));
      }
    });
    loader(g, -11.022 * d, 3.771 * d, -PI * 0.5 * d);
    groundCrew(g, -8.293 * d, 3.758 * d, PI * 0.5 * d);
    drums(g, 7.126 * d, 7.174 * d, d > 0 ? steel : warning);
    crates(g, 9.262 * d, 8.371 * d, 2);
    crates(g, 11.216 * d, 8.362 * d, 1);
    crates(g, 9.251 * d, 10.172 * d, 3);
    crates(g, 11.211 * d, 10.176 * d, 2);
    g.solid(1.923 * d, 9.981 * d, 1.842, 1.139, 2);
    g.detail(1.923 * d, 9.981 * d, 96, (k) => pallet(k, 5), d === 1 ? PI : 0);
    for (const z of [14.767, 19.681]) g.lamp(0, z * d, 12.991, 0xb6d6e9, 0.773);
  }
}
