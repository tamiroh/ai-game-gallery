import * as T from "three";
import { Fx, type Kit, type V, tone, pick } from "./kit";
import { type ConcertKit } from "./concert-light";
import { TAU, dice } from "./map";
import { floorSlab } from "./skyscrapers";

const velvet = 0xba1938,
  plum = 0x630e2c,
  oak = 0xa35130,
  burl = 0x6d2c28,
  rose = 0x953238;
const ink = 0x211427,
  brass = 0xd69037,
  gold = 0xf4bf63,
  gilt = 0xffdb92,
  cream = 0xffeed1;
export const tierHeight = (tier: number) => [0, 0.396, 0.836, 1.339, 1.925][tier];
function rail(k: Kit, fn: (t: number) => V, n: number, w: number, c: number, fx = Fx.chrome) {
  let a = fn(0);
  for (let i = 1; i <= n; i++) {
    const b = fn(i / n);
    k.rod(a, b, w, c, fx, 6, w, false);
    a = b;
  }
}
function pipes(k: Kit, x: number, z: number, y: number, w: number, h: number, n: number) {
  const spacing = w / n;
  for (let i = 0; i < n; i++) {
    const a = x + (i - (n - 1) / 2) * spacing,
      u = (Math.abs(i - (n - 1) / 2) * 2) / n;
    const length = h * (1 - 0.328 * u),
      r = spacing * (0.422 + 0.034 * (i % 2));
    const b = z + 0.627 * Math.cos(Math.PI * u * 0.5);
    const c = i % 2 === 0 ? 0xffda94 : 0xd89842;
    k.post(a, y, b, r * 0.19, 0.729, brass, Fx.chrome, 10, r);
    k.post(a, y + 0.724, b, r, length - 0.697, c, Fx.chrome, 12);
    k.post(a, y + length, b, r * 1.117, 0.074, gilt, Fx.chrome, 12);
    k.post(a, y + 0.948, b, r * 1.042, 0.048, brass, Fx.chrome, 12);
    k.box(a, y + 0.824, b + r * 0.97, r * 1.037, 0.169, 0.023, ink);
    k.box(a, y + 0.938, b + r, r * 1.156, 0.03, 0.032, gilt, Fx.chrome);
    if (i % 2 === 0) k.box(a, y + length * 0.514, b + r, r * 0.091, length - 0.192, 0.014, gold, Fx.lamp);
  }
  k.box(x, y - 0.248, z + 0.284, w + 0.261, 0.622, 1.418, burl, Fx.panel);
  k.box(x, y - 0.456, z + 1.031, w + 0.326, 0.119, 0.252, gold, Fx.chrome);
  k.box(x, y + 0.021, z + 1.094, w + 0.461, 0.146, 0.273, brass, Fx.chrome);
  for (const d of [-1, 1]) {
    const q = x + d * (w * 0.5 + 0.171);
    k.post(q, y - 0.462, z + 0.313, 0.152, h * 0.866, burl, Fx.panel, 10);
    k.post(q, y - 0.411, z + 0.436, 0.061, h * 0.855, brass, Fx.chrome, 8);
    for (const m of [0.076, h * 0.765]) {
      k.post(q, y + m, z + 0.313, 0.253, 0.214, gold, Fx.chrome, 10, 0.191);
    }
    k.oval(q, y + h * 0.898 - 0.46, z + 0.313, 0.324, 0.827, 0.324, gold, Fx.chrome, 8, 6);
  }
}
function organ(k: Kit) {
  k.box(0, 8.43, -9.721, 29.6, 21.6, 0.884, burl, Fx.panel);
  k.box(0, 8.92, -9.166, 16.833, 15.8, 0.39, ink);
  pipes(k, 0, -8.434, 3.842, 3.526, 10.387, 11);
  for (const d of [-1, 1]) {
    pipes(k, d * 3.065, -8.416, 3.541, 1.62, 6.541, 7);
    pipes(k, d * 5.673, -8.116, 3.243, 2.719, 8.343, 9);
    k.box(d * 4.761, 2.481, -8.331, 6.629, 1.994, 2.437, oak, Fx.panel);
    for (let j = 1; j <= 14; j++) {
      const x = d * (j * 0.521 + 0.07);
      k.box(x, 2.697, -7.038, 0.429, 1.548, 0.251, burl, Fx.panel);
      k.box(x, 2.697, -6.869, 0.377, 1.456, 0.13, oak, Fx.panel);
      k.box(x, 3.226, -6.732, 0.054, 0.187, 0.085, gilt);
    }
  }
  k.box(0, 2.92, -7.991, 4.153, 2.931, 2.851, oak, Fx.panel);
  for (let i = 0; i < 3; i++) {
    k.box(0, 3.018 + i * 0.26, -6.287 - i * 0.147, 3.536, 0.119, 0.891, gold, Fx.chrome);
  }
  k.box(0, 4.268, -6.633, 4.214, 0.107, 0.432, gold, Fx.chrome);
  k.box(0, 4.377, -6.633, 4.247, 0.09, 0.449, brass, Fx.chrome);
  const x = 0,
    y = 5.883,
    z = -6.641;
  k.rod([x, y, z - 0.66], [x, y, z], 1.518, plum, Fx.paint, 48);
  k.ring(x, y, z + 0.016, 1.459, 0.096, gold, Fx.chrome, 48);
  k.ring(x, y, z + 0.016, 1.287, 0.027, gilt, Fx.lamp, 48);
  k.oval(x, y, z + 0.044, 1.076, 1.076, 0.181, 0xffba46, Fx.chrome, 18, 9);
  k.oval(x, y, z + 0.129, 0.812, 0.812, 0.093, gold, Fx.lamp, 18, 9);
  for (let i = 0; i < 32; i++) {
    const theta = (TAU * i) / 32;
    const beam = (v: number, h: number): V => [x + Math.cos(v) * h, y + Math.sin(v) * h, z + 0.068];
    const a = beam(theta - 0.074, 0.537),
      b = beam(theta, i % 2 ? 0.929 : 1.201),
      c = beam(theta + 0.074, 0.537);
    k.tri(a, b, c, i % 2 === 0 ? gold : gilt, Fx.chrome);
  }
  for (const d of [-1, 1]) {
    rail(k, (u) => [d * (1.417 + u * 6.184), 5.494 - 1.837 * Math.sin(u * 2.642), -6.667 - 0.728 * u], 18, 0.07, brass);
    rail(
      k,
      (u) => [d * (1.417 + u * 6.184), 5.252 - 1.837 * Math.sin(u * 2.642), -6.667 - 0.728 * u],
      18,
      0.033,
      gilt,
      Fx.lamp,
    );
  }
}
function curtain(k: Kit, side: number) {
  const edge = (u: number, v: number): V => {
    const folds = u * TAU * 12;
    const pull = Math.sin(v * Math.PI) * 1.047;
    const sweep = 5.252 * v ** 4;
    const x = side * (7.132 + 5.822 * u + pull - sweep * (1 - u));
    const z = -5.813 + 1.489 * u + 0.453 * Math.sin(folds) * (0.883 + 0.329 * v);
    return [x, 1.731 + 14.52 * v - 0.067 * Math.sin(4 * folds), z];
  };
  k.sheet(112, 15, edge, (u) => tone(velvet, 0.748 + 0.196 * Math.sin(u * TAU * 12)), Fx.paint);
  for (let i = 0; i < 2; i++) {
    rail(k, (u) => edge(u, 0.024 + 0.029 * i), 112, i ? 0.044 : 0.163, gold);
    const y = 0.332 + 0.033 * i;
    rail(
      k,
      (u) => {
        const p = edge(u, y - 0.031 * Math.sin(Math.PI * u));
        p[2] = -5.153 + 1.526 * u + 0.28 * Math.sin(7 * u);
        return p;
      },
      23,
      0.156,
      brass,
    );
  }
  for (let i = 0; i < 3; i++) {
    const z = -5.345 + i * 0.415,
      x = side * (8.358 + i * 0.076);
    rail(k, (u) => [x - side * 0.242 * Math.sin(Math.PI * u), 6.24 - 1.696 * u, z], 8, 0.038, gold);
    k.post(x, 4.13, z, 0.199, 0.557, gold, Fx.chrome, 10, 0.063);
    k.oval(x, 4.68, z, 0.235, 0.262, 0.248, gold, Fx.chrome, 8, 5);
  }
  for (let i = 0; i < 3; i++) {
    const swag = (u: number, v: number): V => {
      const x = side * (i * 3.32 + u * 4.264 - 0.423);
      const y = 14.13 - 0.374 * i - 1.363 * Math.sin(u * Math.PI) + v * 3.412;
      const z = -5.743 + 0.639 * i + 0.179 * Math.sin(v * TAU * 4.177 + 0.671 * u) + 0.316 * Math.sin(u * Math.PI);
      return [x, y, z];
    };
    k.sheet(27, 24, swag, (_, v) => tone(i % 2 === 0 ? velvet : rose, 0.855 + 0.08 * Math.cos(v * TAU * 4)));
    rail(k, (u) => swag(u, 0.012), 23, 0.091, gold);
  }
}
function panels(k: Kit, x: number, z: number, w: number, h: number) {
  k.box(x, h * 0.5, z, w, h, 0.367, oak, Fx.panel);
  k.box(x, h * 0.5, z + 0.211, w - 0.21, h - 0.31, 0.241, burl, Fx.panel);
  k.box(x, h * 0.5, z + 0.347, w - 0.463, h - 0.61, 0.164, rose, Fx.panel);
  for (const side of [-1, 1]) {
    k.box(x + side * (w * 0.5 - 0.061), h * 0.5, z + 0.313, 0.057, h, 0.196, brass, Fx.chrome);
    k.box(x, h * 0.5 + side * (h * 0.5 - 0.227), z + 0.353, w - 0.282, 0.121, 0.177, gold, Fx.chrome);
  }
  for (let i = 0; i < 7; i++) {
    const dx = (i - 3) * w * 0.104;
    k.post(x + dx, 0.503, z + 0.421, 0.064, h - 0.997, i % 2 === 0 ? brass : oak, Fx.chrome, 6);
  }
}
function stage(k: Kit) {
  const shape = { w: 25.62, d: 14.18, y: -1.713, z: -1.646, radius: 3.688 };
  floorSlab(k, shape, 1.688, burl, 13, Fx.panel);
  floorSlab(k, { ...shape, y: -0.272 }, 0.163, gold, 13, Fx.chrome, 0.06);
  floorSlab(k, { ...shape, y: -0.094 }, 0.094, 0xce7951, 13, Fx.deck, 0.077);
  k.flat(0, 0.003, -0.357, 18.412, 11.324, 0xd49160, Fx.deck);
  for (let i = 1; i <= 4; i++) {
    const face = -0.63 - (i - 1) * 1.897;
    const h = tierHeight(i);
    k.box(0, h * 0.5 - 0.031, face - 1.02, 24.764, h - 0.062, 2.04, 0x87422e, Fx.panel);
    k.box(0, h - 0.041, face - 1.036, 24.848, 0.082, 2.123, 0xca8252, Fx.deck);
    k.box(0, h - 0.123, face + 0.006, 24.833, 0.023, 0.057, brass, Fx.chrome);
  }
  const deck = 3.777;
  k.box(0, 0.136, deck, 2.183, 0.264, 1.678, ink, Fx.panel);
  k.box(0, 0.251, deck, 2.195, 0.047, 1.693, brass, Fx.chrome);
  k.box(0, 0.281, deck, 2.079, 0.029, 1.613, velvet);
  for (const d of [-1, 1]) {
    k.post(d * 0.921, 0.228, deck + 0.714, 0.03, 0.781, gold, Fx.chrome);
    k.oval(d * 0.921, 1.044, deck + 0.714, 0.098, 0.098, 0.098, gold, Fx.chrome, 8, 4);
  }
  k.rod([-0.923, 0.988, deck + 0.714], [0.923, 0.988, deck + 0.714], 0.025, gold, Fx.chrome, 8);
  for (let i = -21; i <= 21; i++) {
    const x = i * 0.438;
    k.box(x, 0.044, 5.148, 0.251, 0.127, 0.208, ink);
    k.box(x, 0.122, 5.105, 0.186, 0.044, 0.178, gilt, Fx.lamp, -0.451);
  }
}
function chandelier(k: Kit, x: number, y: number, z: number, s: number) {
  k.post(x, y, z, 0.052 * s, 18.7 - y, brass, Fx.chrome, 6);
  k.post(x, y - 0.326 * s, z, 0.265 * s, 1.435 * s, gold, Fx.chrome, 12, 0.089 * s);
  k.oval(x, y - 0.571 * s, z, 0.438 * s, 0.722 * s, 0.438 * s, gilt, Fx.lamp, 9, 6);
  for (const j of [0, 1, 2]) {
    const r = s * (0.741 + j * 0.46);
    const height = y + s * (j === 0 ? 1.511 : j === 1 ? 0.943 : 0.334);
    const count = 8 + 4 * j;
    for (let i = 0; i < count; i++) {
      const theta = (TAU * i) / count,
        u = Math.sin(theta),
        v = Math.cos(theta);
      const a = x + r * u,
        b = z + r * v;
      k.rod([x, height + 0.273 * s, z], [a, height, b], 0.049 * s, brass, Fx.chrome, 6);
      k.post(a, height - 0.157 * s, b, 0.119 * s, 0.318 * s, gold, Fx.chrome, 8, 0.183 * s);
      k.oval(a, height + 0.32 * s, b, 0.217 * s, 0.478 * s, 0.217 * s, gilt, Fx.neon, 6, 5);
      k.oval(a, height - 0.399 * s, b, 0.143 * s, 0.608 * s, 0.143 * s, cream, Fx.chrome, 6, 4);
      const angle = theta + TAU / count;
      k.rod([a, height, b], [x + r * Math.sin(angle), height, z + r * Math.cos(angle)], 0.059 * s, gold, Fx.chrome, 6);
    }
  }
}
function boxes(k: Kit) {
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 4.42;
    panels(k, x, -0.211, 4.37, 18.21);
    for (const y of [2.231, 8.534, 14.464]) {
      k.local(x, y, 0, 0, () => {
        k.box(0, 0, 1.118, 4.397, 1.581, 2.512, burl, Fx.panel);
        for (const d of [-1, 1]) {
          k.post(d * 2.156, -0.746, 2.263, 0.141, 5.943, brass, Fx.chrome, 9);
          k.post(d * 2.156, 0.912, 2.263, 0.212, 4.199, velvet, Fx.paint, 9);
          k.post(d * 2.156, 4.568, 2.263, 0.332, 0.646, gold, Fx.chrome, 9);
          k.post(d * 1.467, 0.744, 1.416, 0.053, 0.597, gold, Fx.chrome, 6);
          k.oval(d * 1.467, 1.381, 1.416, 0.309, 0.45, 0.306, cream, Fx.lamp, 8, 4);
        }
        k.box(0, 0, 2.436, 4.22, 1.489, 0.173, plum);
        k.box(0, -0.556, 2.528, 4.314, 0.097, 0.113, brass, Fx.chrome);
        k.box(0, 0.664, 2.449, 4.312, 0.163, 0.251, gold, Fx.chrome);
        k.box(0, -0.733, 2.481, 4.364, 0.043, 0.206, bulb, Fx.lamp);
        k.ring(0, 0.061, 2.604, 0.417, 0.053, gold, Fx.chrome, 13);
        k.oval(0, 0.061, 2.598, 0.278, 0.421, 0.188, brass, Fx.chrome, 7, 4);
        k.post(0, 1.658, 0.601, 0.366, 1.143, oak, Fx.panel, 8);
      });
    }
  }
}
const bulb = 0xffbb52;
function envelope(k: Kit) {
  k.box(0, -2.011, 6.55, 31.25, 0.504, 34.012, ink);
  k.box(0, 18.77, 6.55, 31.94, 1, 34.401, burl, Fx.panel);
  k.box(0, 8, 23.611, 31.86, 22, 0.91, burl, Fx.panel);
  k.box(0, 8, -9.811, 31.93, 22, 0.488, ink);
  k.local(0, 0, 22.36, Math.PI, () => boxes(k));
  for (const d of [-1, 1]) {
    k.box(d * 15.441, 8, 6.41, 0.822, 22, 34.118, ink);
    k.local(d * 14.866, 0, 6.373, (-d * Math.PI) / 2, () => boxes(k));
    k.local(d * 10.086, 0, -2.973, -d * 0.759, () => {
      for (let j = -1; j <= 1; j++) panels(k, j * 2.253, 0, 2.244, 15.917);
      for (const y of [3, 9, 14]) {
        for (const n of [-1, 1]) {
          k.oval(n * 1.155, y, 0.631, 0.523, 0.827, 0.471, bulb, Fx.lamp, 10, 7);
          k.post(n * 1.155, y - 0.544, 0.631, 0.26, 0.219, gold, Fx.chrome, 10, 0.232);
        }
      }
    });
    for (let i = 0; i < 3; i++) {
      const x = d * (11.304 + 0.633 * i);
      k.post(x, 0, 0.14, 0.321, 14.13, i === 1 ? gold : oak, Fx.chrome, 12);
      k.post(x, 0.131, 0.14, 0.384, 1.765, brass, Fx.chrome, 12, 0.337);
      k.post(x, 11.751, 0.14, 0.422, 2.633, gold, Fx.chrome, 12, 0.533);
    }
    curtain(k, d);
  }
  for (let i = 0; i < 10; i++) {
    const z = -7.3 + i * 3.219;
    k.box(0, 18.073, z, 29.71, 0.456, 0.471, oak);
    k.box(0, 17.849, z, 29.61, 0.108, 0.393, gold, Fx.chrome);
    if (i === 2 || i === 5 || i === 8) {
      for (let j = -3; j <= 3; j++) {
        const x = j * 3.653;
        const p: V = [x, 13.711, z];
        const q: V = [x * 0.917, 13.112, z - 0.164];
        k.post(x, p[1], z, 0.026, 5, ink);
        k.rod(p, q, 0.34, ink, Fx.paint, 10, 0.255);
        k.post(q[0], q[1] - 0.068, q[2], 0.234, 0.071, cream, Fx.neon, 10);
      }
    }
  }
  chandelier(k, 0, 10.811, 14.18, 1.678);
  for (const d of [-1, 1]) chandelier(k, d * 8.251, 8.711, 7.437, 0.719);
}
function auditoriumFloor(k: Kit) {
  for (let row = 0; row < 15; row++) {
    const z = 7.696 + row * 0.963,
      level = -1.068 + row * 0.145;
    k.box(0, level - 0.758, z, 24.081, 1.501, 1.016, rose, Fx.panel);
    for (const side of [-1, 1]) k.flat(side * 4.281, level, 0.186 + z, 1.231, 0.638, velvet);
    if (row % 2 === 0) {
      for (const d of [-1, 1]) k.box(d * 4.911, level + 0.072, z, 0.06, 0.066, 0.178, bulb, Fx.lamp);
    }
  }
}
function audience(root: T.Group, parts: ConcertKit) {
  const r = dice(68809);
  const n = 19;
  const seats = Array.from({ length: 15 }, () => Array.from({ length: 33 }, () => Math.floor(n * r())));
  for (let variant = 0; variant < n; variant++) {
    const k = parts.kit;
    const coat = pick(r, [0x634239, 0x293150, 0x1e2935, 0x6e4151, 0x153d48, 0x582842]);
    const hair = pick(r, [0x211725, 0x602821, 0x421d1b, 0xab7253, 0x2b2326, 0xb5a290]);
    const skin = pick(r, [0xfeba80, 0xc38962, 0xc66f41, 0xffd2a4]);
    k.box(0, 0.324, 0, 0.601, 0.614, 0.542, burl);
    k.oval(0, 0.732, -0.076, 0.554, 0.568, 0.389, coat, Fx.paint, 7, 5, 0, 0, 0, 0.615);
    k.oval(0, 0.567, 0.211, 0.586, 0.866, 0.213, plum, Fx.paint, 7, 5, 0, 0, 0, 0.376);
    k.box(0, 0.574, 0.318, 0.481, 0.477, 0.044, velvet);
    const y = 1.112 + 0.126 * r();
    const long = r() > 0.61;
    k.local(0, y, -0.084, (r() - 0.5) * 0.293, () => {
      k.oval(0, 0, 0, 0.344, 0.397, 0.331, skin, Fx.paint, 9, 5, 0.027, 0, 0, 0.742);
      k.oval(0, 0.12, 0.041, 0.408, 0.326, 0.391, hair, Fx.paint, 9, 6, 0.377, 0, 0, 0.744);
      if (long) k.oval(0, 0.004, 0.146, 0.422, 0.461, 0.232, hair, Fx.paint, 7, 5, -0.108);
      for (const d of [-1, 1]) {
        k.oval(0.166 * d, long ? -0.01 : 0.045, 0.014, 0.097, long ? 0.368 : 0.171, 0.172, hair, Fx.paint, 6, 4);
        k.oval(0.067 * d, 0.007, -0.159, 0.029, 0.045, 0.022, ink, Fx.paint, 6, 4);
        k.oval(0.023 * d, -0.069, -0.163, 0.054, 0.014, 0.017, 0x833f3b, Fx.paint, 5, 3, 0, 0, d * 0.267);
        k.oval(0.097 * d, 0.139, -0.092, 0.231, 0.127, 0.173, hair, Fx.paint, 6, 4, 0.41, 0.138 * d, -0.27);
      }
      if (variant % 4 === 0) k.oval(0.081, 0.238, 0.097, 0.204, 0.18, 0.196, hair, Fx.paint, 6, 5);
    });
    const coords: T.Matrix4[] = [];
    for (let row = 0; row < 15; row++) {
      for (let j = -16; j <= 16; j++) {
        if (Math.abs(j) === 6 || Math.abs(j) === 7 || seats[row][j + 16] !== variant) continue;
        const x = j * 0.65;
        const m = new T.Matrix4().makeRotationY(x * 0.047).scale(new T.Vector3(1, 0.939 + r() * 0.132, 1));
        m.setPosition(x, -1.065 + row * 0.145, 7.66 + row * 0.963);
        coords.push(m);
      }
    }
    const mesh = new T.InstancedMesh(k.build(), parts.material, coords.length);
    coords.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.layers.set(2);
    root.add(mesh);
  }
}
export function hall(root: T.Group, parts: ConcertKit) {
  parts.part(root, stage);
  parts.part(root, organ, false);
  parts.part(root, envelope, false);
  parts.part(root, auditoriumFloor, false);
  audience(root, parts);
}
