import { flyer } from "./architecture";
import { person } from "./citizens";
import { daisy } from "./fountain-borders";
import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";

const { PI, sin, cos } = Math;
const gild = 0xeaae52,
  mint = 0x267b69,
  chalk = 0xffe9c3,
  rose = 0xcd355d;
const sea = 0x194f58,
  white = 0xffeddd,
  lemon = 0xffc422;
const shades = [0xdf3148, 0xffc827, 0xff6284, 0xff8732, 0xaf6ad1, 0x44b4db, 0xfff2d3];
function bouquet(k: Kit, n: number, paper: boolean) {
  const c = shades[n % shades.length],
    a = paper ? chalk : n % 2 ? 0x985658 : 0x257776;
  if (paper) {
    k.post(0, 0, 0, 0.07, 0.143, 0x328241, Fx.paint, 7);
    const cone = (u: number, v: number): V => {
      const ang = u * (TAU + 0.16);
      const r = 0.048 + v * (0.198 + 0.021 * sin(7 * ang)) + 0.034 * u;
      return [r * cos(ang), 0.042 + v * (0.359 + 0.064 * cos(ang * 3)), r * sin(ang)];
    };
    k.sheet(22, 4, cone, (_, v) => (v < 0.971 ? a : white), Fx.washi);
    k.post(0, 0.145, 0, 0.131, 0.054, rose, Fx.silk, 12, 0.153);
    for (const d of [-1, 1]) {
      k.oval(d * 0.057, 0.177, 0.139, 0.151, 0.082, 0.063, rose, Fx.silk, 8, 5, 0, 0, 0.281 * d);
      k.box(d * 0.048, 0.091, 0.135, 0.05, 0.183, 0.022, rose, Fx.silk, 0, 0, 0.443 * d);
    }
    k.oval(0, 0.163, 0.166, 0.073, 0.064, 0.076, gild, Fx.chrome, 7, 4);
  } else {
    k.post(0, 0, 0, 0.148, 0.303, a, Fx.wicker, 11, 0.232);
    k.post(0, 0.285, 0, 0.239, 0.043, gild, Fx.lacquer, 11);
    k.post(0, 0.315, 0, 0.216, 0.017, 0x54662d, Fx.grass, 11);
  }
  for (let i = 0; i < 7; i++) {
    const f = (TAU * i) / 6 + 0.416 * n,
      r = i === 6 ? 0 : 0.186;
    k.local(r * sin(f), 0.224, r * cos(f), f, () => {
      const h = i === 6 ? 0.463 : 0.332 + 0.066 * sin(f * 3.542);
      k.oval(0.044, h - 0.112, 0, 0.083, 0.041, 0.253, i % 2 ? 0x459548 : 0x75ad3e, Fx.paint, 6, 4, -0.724);
      k.pitch(0, i === 6 ? 0 : 0.258, () => {
        if (n % 3 === 0) {
          k.rod([0, 0.081, 0], [0, h, 0], 0.021, 0x4a9542, Fx.daisy, 5, 0.013);
          k.oval(0, h + 0.073, 0, 0.164, 0.193, 0.168, c, Fx.paint, 7, 5);
          for (let j = 0; j < 5; j++)
            k.local(0, h, 0, (TAU * j) / 5, () => {
              k.oval(0, 0.082, 0.073, 0.124, 0.196, 0.066, j % 2 ? c : 0xff898d, Fx.paint, 7, 4, 0.262);
            });
        } else {
          const tilt = i === 6 ? 0.917 : 0.442;
          k.rod([0, 0.081, 0], [0.052, h, 0], 0.021, 0x44934b, Fx.daisy, 5, 0.013, false);
          k.local(0, h - 0.093, 0, 0, () =>
            k.pitch(0.093, tilt, () =>
              daisy(
                k,
                i === 5 && n % 2 ? white : c,
                0.093,
                0.136 + 0.024 * sin(n * 7.88 + f),
                n % 7 === 1 ? 0x673521 : lemon,
                false,
              ),
            ),
          );
        }
      });
    });
  }
}
function shelf(k: Kit, shop: boolean, color: number) {
  k.box(0, 1.408, -1.382, 4.784, 2.761, 0.233, sea, Fx.panel);
  k.box(0, 1.564, -1.217, 4.633, 2.431, 0.109, color, Fx.woodgrain);
  k.box(0, 0.482, 1.021, 4.796, 0.895, 0.813, sea, Fx.panel);
  k.box(0, 0.476, 1.428, 4.533, 0.571, 0.074, color, Fx.panel);
  k.box(0, 0.952, 1.021, 4.951, 0.097, 0.941, chalk, Fx.marble);
  for (const y of [0.097, 0.86]) k.box(0, y, 1.427, 4.812, 0.079, 0.114, gild, Fx.chrome);
  for (const y of shop ? [0.677, 1.322, 1.967] : [0.677, 1.692]) {
    k.box(0, y, -0.979, 4.691, 0.088, 0.628, chalk, Fx.woodgrain);
    k.box(0, y - 0.071, -0.707, 4.535, 0.064, 0.066, gild, Fx.lamp);
  }
  for (let i = -2; i <= 2; i++) {
    k.box(i * 1.08, 1.643, -1.071, 0.073, 2.042, 0.219, gild, Fx.chrome);
    k.box(i * 1.08, 0.477, 1.47, 0.244, 0.244, 0.066, i % 2 ? gild : chalk, Fx.chrome, 0, 0, PI / 4);
  }
  for (const d of [-1, 1]) {
    for (const z of [1.372, -1.318]) {
      k.post(d * 2.369, 0.021, z, 0.082, 2.724, sea, Fx.chrome);
      k.post(d * 2.369, 2.153, z, 0.137, 0.113, gild, Fx.chrome);
    }
    k.box(d * 2.326, 2.576, 0.081, 0.137, 0.156, 2.953, mint, Fx.panel);
    k.box(0, 1.521 + d * 1.019, -1.477, 4.874, 0.086, 0.199, gild, Fx.chrome);
  }
  for (let j = 0; j < 15; j++) {
    const x = (j - 7) * 0.364;
    const cloth = j % 2 ? chalk : color;
    k.box(x, 2.893, -0.278, 0.365, 0.139, 2.884, cloth, Fx.silk);
    k.box(x, 2.672, 1.621, 0.365, 0.123, 1.231, cloth, Fx.silk, 0.404);
    k.box(x, 2.351, 2.159, 0.365, 0.254, 0.086, cloth, Fx.silk);
    k.oval(x, 2.202, 2.16, 0.366, 0.176, 0.093, cloth, Fx.silk, 9, 4);
  }
  for (const u of [-1, 1]) {
    k.local(0, 0, 0, u > 0 ? 0 : PI, () => {
      const z = u > 0 ? 1.756 : 1.832;
      k.box(0, 2.907, z, 3.922, 0.663, 0.137, sea, Fx.lacquer);
      for (const d of [-1, 1]) {
        k.box(0, 2.908 + d * 0.331, z, 3.953, 0.06, 0.167, gild, Fx.chrome);
        k.oval(d * 1.819, 2.91, z + 0.091, 0.149, 0.149, 0.079, chalk, Fx.lamp);
      }
      raisedLetters(k, shop ? "ESSENCE" : "FLOWERS", 0, 2.916, z + 0.093, 0.373, chalk, 1.121, Fx.lamp);
    });
  }
  k.box(0, 2.622, 1.229, 4.283, 0.052, 0.077, chalk, Fx.lamp);
}
function perfume(k: Kit, n: number, big = false) {
  const c = shades[n % 7];
  const r = big ? 0.139 : 0.083;
  const h = r * (n % 3 ? 1.479 : 1.738);
  k.post(0, 0, 0, r * 0.74, 0.029, 0xe6b26a, Fx.chrome, 8);
  k.oval(0, h * 0.734, 0, r * 2.36, h * 1.51, r * 1.628, c, Fx.lacquer, 12, 8, 0, 0, 0, n % 3 ? 0.61 : 1);
  k.oval(0, h * 0.797, r * 0.743, r * 1.13, h * 0.654, r * 0.17, chalk, Fx.paint, 10, 7);
  k.oval(0, h * 0.799, r * 0.829, r * 0.482, h * 0.269, r * 0.09, gild, Fx.chrome, 7, 4);
  k.post(0, h * 1.296, 0, r * 0.561, h * 0.418, gild, Fx.chrome, 10);
  k.oval(0, h * 1.825, 0, r * 1.453, h * 0.462, r * 0.857, n % 2 ? 0xf8e4d3 : c, Fx.facet, 8, 5);
  if (!big) return;
  k.rod([r * 0.34, h * 1.564, 0], [r * 1.283, h * 1.73, 0], 0.017, gild, Fx.chrome, 5);
  k.oval(r * 1.575, h * 1.669, 0, 0.127, 0.097, 0.114, rose, Fx.satin, 8, 5);
}
function apothecary(k: Kit) {
  for (let i = 0; i < 3; i++) {
    for (let u = -5; u <= 5; u++) {
      const n = 11 + i * 7 + u;
      k.local(u * 0.371, 0.726 + i * 0.645, -0.829, 0, () => {
        if (n % 4) {
          perfume(k, n);
        } else {
          k.box(0, 0.187, 0, 0.25, 0.366, 0.203, shades[(n + 3) % 7], Fx.satin);
          k.box(0, 0.2, 0.103, 0.136, 0.143, 0.029, chalk, Fx.paint);
          k.box(0, 0.213, 0.121, 0.072, 0.076, 0.022, gild, Fx.chrome, 0, 0, PI / 4);
        }
      });
    }
  }
  for (const d of [-1, 1]) {
    const x = 1.406 * d;
    k.post(x, 1.003, 1.023, 0.454, 0.098, sea, Fx.porcelain, 16);
    k.post(x, 1.084, 1.023, 0.466, 0.038, gild, Fx.chrome, 16);
    k.local(x, 1.122, 1.023, 0, () => perfume(k, d + 5, true));
    k.local(0.696 * d, 1.008, 1.147, 0, () => perfume(k, 3 - d, true));
    k.local(1.999 * d, 1.008, 1.177, 0, () => perfume(k, 1 + d));
  }
}
function florist(k: Kit) {
  for (let i = 0; i < 2; i++) {
    for (let u = -3; u <= 3; u++) {
      k.local(u * 0.618, 0.726 + i * 1.015, -0.821, 0, () => bouquet(k, 4 + u + 3 * i, i === 0));
    }
  }
  for (const d of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      k.local(d * (0.723 + j * 0.597), 1.007, 1.216 - 0.136 * (j % 2), 0, () => bouquet(k, 4 + d * (3 - j), j < 2));
    }
  }
}
function products(k: Kit, shop: boolean) {
  k.local(0, 0.038, 0.202, PI, () => {
    person(k, shop ? 9884 : 17117, "stand");
    const suit = shop ? sea : mint;
    k.box(0, 1.073, -0.181, 0.366, 0.552, 0.033, suit);
    k.box(0, 1.189, -0.203, 0.233, 0.066, 0.021, gild, Fx.chrome);
    for (const s of [-1, 1]) {
      k.rod([s * 0.112, 1.386, 0.044], [s * 0.111, 1.332, -0.178], 0.027, suit, Fx.paint, 5);
      if (shop) k.oval(0.067 * s, 1.361, -0.159, 0.158, 0.083, 0.058, rose, Fx.lacquer, 7, 5, 0, 0, s * 0.242);
    }
    if (!shop)
      k.local(-0.136, 1.738, -0.091, 0.739, () =>
        k.pitch(0.119, 1.228, () => daisy(k, rose, 0.112, 0.114, lemon, false)),
      );
  });
  if (shop) apothecary(k);
  else florist(k);
  for (const d of [-1, 1]) {
    k.rod([2.35 * d, 2.586, 0.807], [2.35 * d, 2.243, 2.126], 0.044, gild, Fx.chrome, 6);
    k.post(2.177 * d, 1.833, 1.067, 0.019, 0.931, gild, Fx.chrome, 6);
    k.oval(2.177 * d, 1.852, 1.067, 0.266, 0.39, 0.273, chalk, Fx.lamp, 8, 6);
  }
}
function rear(k: Kit, shop: boolean) {
  k.local(0, 0, 0, PI, () => {
    for (const d of [-1, 1]) {
      k.box(1.687 * d, 1.497, 1.546, 0.98, 1.416, 0.128, gild, Fx.chrome);
      flyer(k, 1.687 * d, 1.496, 1.624, 0.856, 1.283, (shop ? 18 : 10) + d);
    }
    k.box(0, 1.511, 1.553, 2.189, 1.561, 0.129, shop ? 0x643858 : 0x345f54, Fx.woodgrain);
    k.box(0, 0.724, 1.791, 2.321, 0.106, 0.641, gild, Fx.woodgrain);
    for (let i = 0; i < 3; i++) {
      k.local((i - 1) * 0.704, 0.777, 1.893, 0.073 * (i - 1), () => bouquet(k, i + (shop ? 5 : 2), false));
    }
    raisedLetters(k, shop ? "IRIS" : "BLOOM", 0, 1.871, 1.65, 0.296, chalk, 1.034);
  });
}
export function flowerStalls(g: Grounds) {
  for (const d of [-1, 1]) {
    const x = d * 9.458,
      z = 5.514,
      angle = -PI * d * 0.5,
      shop = d > 0;
    g.draw((k) => k.local(x, 0, z, angle, () => shelf(k, shop, shop ? 0x97588d : rose)));
    g.detail(
      x,
      z,
      79,
      (k) => {
        products(k, shop);
        rear(k, shop);
      },
      angle,
    );
    g.solid(x - d * 1.027, z, 0.891, 4.857, 2.347);
    g.solid(x + d * 1.132, z, 0.791, 4.843, 2.795);
    g.solid(x + d * 1.824, z, 0.55, 2.274, 1.166);
    g.solid(x - d * 0.175, z, 0.556, 0.641, 1.816);
    g.lamp(x - d * 2.136, z, 7.889, shop ? 0xfedbfb : 0xffdfb1, 0.323);
    g.lamp(x + d * 2.452, z, 6.129, 0xffdb95, 0.219);
  }
}
