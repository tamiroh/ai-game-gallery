import { Fx, tone, type Kit, type V } from "./kit";
import { TAU, dice } from "./map";
import { Grounds } from "./grounds";
import { cream, lantern, type Scenery } from "./scenery";
import { badge } from "./signs";
import { arch, fanlight } from "./arcades";
import { person } from "./citizens";
import { ship } from "./harbor";
import { clipper } from "./clipper";
import { mariner, waterline } from "./fishing";

const brick = 0xb55139,
  lemon = 0xffbd41,
  wood = 0x86412a,
  blue = 0x1e435a;
const brass = 0xcb7d35,
  teal = 0x136166,
  patina = 0x38877e,
  glow = 0xffc27d;
const red = 0xd93232,
  stone = 0xd59a61,
  glass = 0x65a4b7,
  indigo = 0x283753;

function catchSign(k: Kit, size: number, c: number) {
  const l = size;
  const p = (x: number, y: number, z = 0): V => [l * x, l * y, l * z];
  k.oval(0, 0, 0, l, 0.391 * l, 0.24 * l, c, Fx.chrome, 18, 9);
  k.oval(l * 0.24, -l * 0.013, 0, l * 0.51, 0.328 * l, 0.249 * l, tone(c, 1.26), Fx.chrome, 14, 7);
  for (const d of [-1, 1]) {
    k.oval(l * 0.349, l * 0.031, d * l * 0.106, 0.063 * l, 0.063 * l, 0.031 * l, indigo);
    k.oval(l * 0.357, l * 0.041, d * l * 0.119, 0.021 * l, 0.021 * l, 0.013 * l, cream);
    const a = p(-0.329, 0.063 * d),
      b = p(-0.664, 0.214 * d),
      e = p(-0.556, 0);
    k.tri(a, b, e, c);
    k.tri(e, b, a, c);
    k.oval(-0.491 * l, 0, 0, 0.231 * l, 0.127 * l, 0.076 * l, c);
    const f = p(0.134, 0.115 * d),
      g = p(-0.137, 0.292 * d),
      h = p(-0.28, 0.078 * d);
    k.tri(f, g, h, c);
    k.tri(h, g, f, c);
    for (let j = -2; j <= 1; j++) {
      k.oval(
        l * (0.031 + 0.113 * j),
        0,
        l * d * (0.124 - 0.005 * j * j),
        0.024 * l,
        0.199 * l,
        0.013 * l,
        stone,
        Fx.chrome,
        7,
        5,
        0,
        0,
        -0.126,
      );
    }
  }
}
function trusses(g: Grounds) {
  const y = 10.617;
  g.draw((k) => {
    const roof = (u: number, v: number, r = 1): V => {
      const a = Math.PI * (u - 0.5);
      return [19.226 * r * Math.sin(a), y + r * 14.12 * Math.cos(a), -81.5 + (v - 0.5) * 68];
    };
    k.sheet(32, 2, roof, (u) => tone(patina, 0.921 + 0.124 * Math.cos(16 * u * Math.PI)), Fx.roof);
    k.sheet(
      32,
      2,
      (u, v) => roof(u, v, 0.987),
      () => teal,
      Fx.panel,
    );
    for (let i = 0; i <= 12; i++) {
      const v = i / 12;
      const outside = i === 0 || i === 12;
      for (let j = 0; j < 24; j++) {
        const u = j / 24;
        const a = roof(u, v),
          b = roof(u + 1 / 24, v);
        k.rod(a, b, outside ? 0.583 : 0.207, outside ? brass : teal, Fx.panel, 6);
        const c = roof(u, v, 0.914),
          d = roof(u + 1 / 24, v, 0.914);
        k.rod(c, d, outside ? 0.272 : 0.116, outside ? cream : patina, Fx.panel, 5);
        if (outside || i % 2 === 0) k.rod(j % 2 ? c : a, j % 2 ? b : d, 0.117, lemon, Fx.chrome, 4);
        if (outside) {
          k.tri([0, y, a[2]], b, a, glass, Fx.glass);
          k.tri([0, y, a[2]], a, b, glass, Fx.glass);
          if (j % 2 === 0) k.rod([0, y, a[2]], c, 0.156, cream, Fx.panel, 6);
        }
      }
      const z = roof(0.5, v)[2];
      k.box(0, y + 0.333, z, 38, 0.657, 0.476, teal);
      k.box(0, y - 0.087, z, 38, 0.119, 0.373, brass);
      for (let j = -1; j <= 1; j++) {
        const x = j * 9.79;
        k.rod([x, y + 0.344, z], [x, 21.982, z], 0.087, teal);
        if (i % 2 === 0) {
          k.post(x, 6.46, z, 0.044, 4.863, indigo, Fx.paint, 5);
          k.post(x, 6.12, z, 0.793, 0.616, patina, Fx.chrome, 14, 0.19);
          k.oval(x, 6.112, z, 1.254, 0.525, 1.254, glow, Fx.lamp);
        }
      }
    }
    for (let i = 0; i < 11; i++) {
      const u = (i + 1) / 12;
      k.rod(roof(u, 0), roof(u, 1), 0.101, patina, Fx.chrome, 6);
    }
    k.box(0, 24.646, -81.5, 5.546, 1.951, 64, glass, Fx.glass);
    k.box(0, 25.71, -81.5, 6.539, 0.473, 64.773, teal, Fx.roof);
    for (let i = 0; i < 15; i++) k.box(0, 24.697, -113 + 4.5 * i, 5.631, 2.022, 0.19, brass);
    for (const d of [-1, 1]) {
      k.local(0, y, -81.5 + d * 34, d === 1 ? 0 : Math.PI, () => {
        k.box(0, 1.391, 0.434, 24.131, 6.138, 0.806, lemon, Fx.chrome);
        k.box(0, 1.391, 0.754, 23.941, 5.912, 0.739, teal);
        badge(k, 0, 1.424, 1.352, 23.641, 5.872, "market");
        for (let j = -22; j <= 22; j++)
          for (const s of [-1, 1]) {
            k.oval(j * 0.53, 1.398 + s * 3.091, 0.931, 0.131, 0.131, 0.161, glow, Fx.lamp, 5, 3);
          }
        k.local(0.516, 8.261, 1.21, 0, () => catchSign(k, 10.896, lemon));
        k.box(0, -1.716, 0.429, 39.271, 0.519, 1.341, teal);
        k.box(0, -2.041, 0.436, 38.331, 0.104, 1.114, glow, Fx.lamp);
      });
    }
  });
  g.solid(0, -81.5, 38.421, 68.154, 11, 15);
  g.solid(0, -81.5, 38.421, 68.154, 5, 8.4);
}
function arcade(g: Grounds, side: number) {
  const x = side * 44.5;
  g.structure(x, -81.5, 51, 65, 14.469);
  g.draw((k) => {
    k.box(x, 6.363, -81.5, 51, 12.726, 65, brick, Fx.brick);
    k.box(x, 12.376, -81.5, 52, 0.674, 65.773, cream, Fx.stone);
    k.box(x, 12.854, -81.5, 52.381, 0.267, 66.297, teal);
    for (const d of [-1, 1]) {
      const u = x + d * 12.75;
      k.sheet(
        2,
        1,
        (w, v) => [u + (w - 0.5) * 25.49, 12.99 + Math.sin(w * Math.PI) * 5.337, -81.5 + (v - 0.5) * 65.093],
        () => patina,
        Fx.roof,
      );
      for (const s of [-1, 1]) {
        k.local(u, 0, -81.5 + 32.558 * s, s < 0 ? Math.PI : 0, () => {
          const a: V = [-12.758, 12.877, 0],
            b: V = [12.758, 12.877, 0],
            c: V = [0, 18.371, 0];
          k.tri(a, b, c, brick, Fx.brick);
          for (const point of [a, b]) k.rod(point, c, 0.383, patina, Fx.panel, 6);
          k.rod([0, 15.192, -0.136], [0, 15.192, 0.194], 1.776, brass, Fx.paint, 12);
          k.rod([0, 15.192, 0.21], [0, 15.192, 0.247], 1.47, indigo, Fx.glass, 12);
          for (let j = 0; j < 3; j++) {
            const t = (j * TAU) / 6;
            k.box(0, 15.192, 0.28, 3.31, 0.081, 0.092, cream, Fx.paint, 0, 0, t);
          }
          for (let i = -1; i <= 1; i++) {
            k.local(i * 8.5, 0, 0.423, 0, () => {
              arch(k, 3.723, 6.832, 0.743, 0.506, stone, brick, Fx.brick, 9);
              fanlight(k, 0, 4.996, 0, 6.327, 5.266, teal, cream, glass, (i + d + s + side) % 3 === 0);
            });
          }
        });
      }
    }
    for (const d of [-1, 1]) {
      k.local(x + 25.526 * d, 0, -81.5, (d * Math.PI) / 2, () => {
        for (let j = -3; j <= 3; j++) {
          k.local(j * 9.242, 0, 0.334, 0, () => {
            arch(k, 4.017, 6.281, 0.582, 0.563, stone, brick, Fx.brick, 8);
            fanlight(k, 0, 4.833, 0, 6.221, 4.997, teal, cream, glass, j % 3 === 1);
          });
        }
        k.box(0, 0.385, 0.163, 65, 0.778, 0.643, stone, Fx.stone);
      });
    }
  });
  for (let j = 0; j < 6; j++) {
    const dx = x + (j - 2.5) * 8.5;
    const id = [2, 7, 11, 8, 14, 6][(j + (side > 0 ? 1 : 0)) % 6];
    g.shop(dx, -48.543, 7.134, id, 0, side > 0 ? teal : blue, j % 3 === 1 ? "tide" : id);
    g.shop(dx, -114.47, 7.116, 21 - id, Math.PI, teal);
  }
  for (let j = -3; j <= 3; j++) {
    const z = -81.5 + j * 9.242;
    g.shop(side * 70.42, z, 7.781, [10, 6, 11, 13, 14, 6, 7][j + 3], (side * Math.PI) / 2, blue);
    g.shop(side * 18.523, z, 7.763, [14, 11, 7, 6, 2, 14, 7][3 - j], (-side * Math.PI) / 2, teal);
  }
}

function counter(k: Kit, seed: number, awning: number) {
  const r = dice(seed + 36);
  k.box(0, 0.437, 0.718, 5.49, 0.821, 1.166, blue, Fx.siding);
  k.box(0, 0.843, 0.731, 5.673, 0.145, 1.36, stone, Fx.deck);
  k.box(0, 0.693, 1.349, 5.417, 0.074, 0.072, lemon);
  for (let i = -2; i <= 2; i++) {
    const c = i % 2 === 0 ? cream : awning;
    k.box(i * 1.217, 3.127, 0.357, 1.219, 0.102, 3.17, c, Fx.siding, 0.246);
    k.box(i * 1.217, 2.576, 1.899, 1.219, 0.374, 0.087, c);
    k.box(i * 1.217, 2.423, 1.951, 1.217, 0.066, 0.054, blue);
    k.local(i * 1.1, 0.923, 0.789, 0, () => {
      k.box(0, 0.059, 0, 1.069, 0.114, 1.101, wood, Fx.deck);
      k.box(0, 0.113, 0, 0.993, 0.062, 1.002, 0xe1e6ed, Fx.chrome);
      for (const side of [-1, 1]) {
        k.box(0, 0.12, 0.525 * side, 1.047, 0.134, 0.063, stone);
        k.box(0.497 * side, 0.12, 0, 0.067, 0.138, 1.064, stone);
      }
      const kind = Math.floor(4 * r());
      for (let j = -2; j <= 2; j++) {
        const z = j * 0.179;
        k.oval(0.322 * r() - 0.22, 0.133, z, 0.362, 0.118, 0.211, 0xd9f5ec, Fx.glass, 6, 3);
        if (kind === 2) {
          for (const x of [-0.283, 0, 0.283]) {
            k.oval(x + 0.094 * r(), 0.201, z, 0.194, 0.191, 0.19, i % 2 ? 0xff9331 : 0x8fb43a, Fx.leaf, 7, 4);
          }
          continue;
        }
        const c = kind === 0 ? 0xbc3440 : kind === 3 ? 0x329db6 : 0x7694aa;
        k.local(0.056, 0.251, z, r() * 0.163 - 0.091, () => {
          k.oval(0, 0, 0, 0.683, 0.203, 0.147, c, Fx.chrome, 9, 5);
          k.oval(0.039, 0.063, 0, 0.534, 0.094, 0.133, tone(c, 1.309), Fx.chrome, 8, 4);
          k.oval(0.225, 0.073, 0.016, 0.041, 0.036, 0.041, indigo, Fx.chrome, 6, 3);
          for (const d of [-1, 1])
            k.oval(-0.33, 0.048 * d, 0, 0.174, 0.054, 0.076, c, Fx.paint, 6, 3, 0, 0, -0.557 * d);
        });
      }
    });
  }
  for (const d of [-1, 1]) {
    k.post(2.718 * d, 0, 0.273, 0.059, 3.184, teal, Fx.paint, 6);
    lantern(k, d * 2.608, 2.017, 1.773, glow, 0.209);
    k.box(0, 2.751, 1.352 + d * 0.312, 4.853, 0.052, 0.131, 0xffebba, Fx.neon);
    k.box(d * 2.353, 0.813, -0.833, 0.528, 1.567, 0.41, 0xb71b2d, Fx.panel);
  }
  k.box(0, 0.861, -1.023, 5.385, 1.647, 0.326, wood, Fx.siding);
  k.box(0, 1.718, -1.018, 5.423, 0.167, 0.434, blue);
  k.local(-0.742 * r(), 0.049, -0.391, r() - 0.5, () => person(k, seed, "stand"));
}
function stalls(g: Grounds) {
  const color = [teal, red, 0xed7828, 0x26479b];
  for (const side of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const x = 9.111 * side,
        z = -104.34 + j * 9.246;
      g.solid(x - side * 0.33, z, 2.75, 5.83, 3.42);
      g.detail(
        x,
        z,
        121,
        (k) => counter(k, 559 + j * 107 + side * 33, color[(j + side + 1) % 4]),
        (-side * Math.PI) / 2,
      );
      g.lamp(x, z, 7.674, glow, 0.607);
      if (j !== 3) g.guest(x - 3.291 * side, z + 1.398, side * 1.325);
      if (j % 2 === 0) g.guest(x - 2.733 * side, z - 0.843, side * 1.822);
    }
    for (let j = 0; j < 3; j++) {
      const x = (24 + j * 17) * side;
      g.post(x, -25.431);
      g.seat(x, -28.073, Math.PI);
      g.tree(x + 5.831, -26.61, 6.207, 2);
      g.planter(x + 5.831, -26.61, 5.3, 1.649, wood, true);
    }
  }
}
function warehouse(g: Grounds, side: number) {
  const x = 90 * side;
  const colors = [0xf2b45d, 0x9f4536, 0x44897d, 0xefe2c5];
  for (let j = 0; j < 4; j++) {
    const z = -9 + j * 24.55;
    const c = colors[(j + (side > 0 ? 2 : 0)) % 4];
    g.structure(x, z, 12.813, 22.167, 12.66);
    g.draw((k) =>
      k.local(x, 0, z, (-side * Math.PI) / 2, () => {
        k.box(0, 4.823, 0, 22.189, 9.659, 12.813, c, Fx.siding);
        k.box(0, 9.752, 0, 22.565, 0.416, 13.597, blue);
        for (const d of [-1, 1]) {
          k.local(0, 0, 6.421 * d, d > 0 ? 0 : Math.PI, () => {
            const a: V = [-11.012, 9.79, 0],
              b: V = [11.012, 9.79, 0],
              e: V = [0, 13.217, 0];
            k.tri(a, b, e, c, Fx.siding);
            for (let i = -2; i <= 2; i++) {
              fanlight(k, i * 4.221, 5.475, 0, 2.384, 3.457, blue, cream, glass, (j + i) % 3 === 0);
            }
            k.box(0, 0.35, 0.067, 22.219, 0.728, 0.181, blue);
            k.box(0, 4.971, 0.123, 22.36, 0.231, 0.292, cream);
            for (const m of [-1, 1]) k.box(m * 10.906, 5, 0.068, 0.341, 9.613, 0.393, cream);
          });
          k.box(d * 5.675, 11.653, 0, 12.289, 0.358, 13.563, teal, Fx.roof, 0, 0, -d * 0.297);
          k.box(d * 7.51, 11.992, -2.697, 1.335, 3.484, 1.187, brick, Fx.brick);
          k.box(d * 7.51, 13.743, -2.697, 1.683, 0.282, 1.548, stone);
        }
        const brand =
          side === 1
            ? (["tide", "skiff", "sail", "portside"] as const)
            : (["south", "market", "bird", "surf"] as const);
        badge(k, 0, 11.029, 6.477, 5.122, 2.067, brand[j]);
      }),
    );
    for (const m of [-1, 1]) {
      g.shop(
        x - 6.473 * side,
        z + m * 5.3,
        10.416,
        [7, 14, 6, 11, 10, 17, 20, 13][(j + 1) * 2 + (m - 1) / 2 - 1],
        (-side * Math.PI) / 2,
        teal,
      );
      g.shop(x + 6.473 * side, z + m * 5.3, 10.416, 11 + j + m, (side * Math.PI) / 2, blue);
    }
  }
}
function bunting(k: Kit, a: number, b: number, h: number, sag: number, z: number) {
  const n = Math.ceil((b - a) / 1.81);
  const point = (t: number): V => [a + (b - a) * t, h - sag * Math.sin(t * Math.PI), z];
  for (let i = 0; i < n; i++) {
    const u = point(i / n),
      v = point((i + 1) / n);
    const c = [teal, 0xfdc040, red, cream, 0x418cbf][i % 5];
    k.rod(u, v, 0.027, blue, Fx.paint, 4, 0.027, false);
    const p = point((i + 0.5) / n);
    p[1] -= 1.151;
    p[2] -= 0.191 + 0.223 * Math.sin(i);
    k.tri(u, p, v, c);
    k.tri(v, p, u, c);
    k.oval(u[0], u[1], u[2], 0.156, 0.187, 0.156, glow, Fx.lamp, 6, 4);
  }
}

function beacon(g: Grounds, x: number, z: number) {
  const color = x > 0 ? red : teal;
  g.solid(x, z, 4.393, 4.393, 19.447);
  g.draw((k) => {
    k.post(x, 0, z, 2.531, 0.716, blue, Fx.stone, 12);
    for (let j = 0; j < 5; j++) {
      k.post(
        x,
        0.716 + 2.5 * j,
        z,
        2.236 - j * 0.168,
        2.5,
        j % 2 === 0 ? cream : color,
        Fx.siding,
        14,
        2.236 - (j + 1) * 0.168,
      );
    }
    k.post(x, 13.184, z, 1.429, 1.212, blue, Fx.panel, 14, 2.234);
    k.post(x, 14.38, z, 2.363, 0.33, lemon, Fx.chrome, 14);
    k.post(x, 14.704, z, 1.38, 2.268, glow, Fx.lamp, 12);
    k.post(x, 16.961, z, 1.882, 1.646, color, Fx.roof, 12, 0.279);
    k.post(x, 18.591, z, 0.116, 1.221, blue);
    k.oval(x, 19.736, z, 0.466, 0.466, 0.466, lemon, Fx.chrome);
    k.local(x, 0, z, 0, () => {
      for (let j = 0; j < 14; j++) {
        const p = (a: number): V => [2.154 * Math.sin(a), 15.531, 2.154 * Math.cos(a)];
        const a = (TAU * j) / 14,
          b = (TAU * (j + 1)) / 14;
        k.rod(p(a), p(b), 0.058, blue);
        k.post(p(a)[0], 14.674, p(a)[2], 0.054, 0.88, blue);
        k.post(Math.sin(a) * 1.37, 14.613, Math.cos(a) * 1.37, 0.079, 2.417, blue);
      }
      for (let j = 0; j < 4; j++) {
        k.local(0, 0, 0, (j * Math.PI) / 2, () => {
          for (let i = 0; i < 3; i++) {
            k.box(0, 4.34 + 2.5 * i, 2.123 - i * 0.157, 0.549, 1.107, 0.108, blue);
            k.front(0, 4.34 + 2.5 * i, 2.195 - i * 0.157, 0.442, 0.927, glow, Fx.lamp);
          }
        });
      }
    });
  });
  g.lamp(x, z, 11, glow, 0.517);
}
function dock(g: Grounds) {
  g.solid(0, 27, 148, 96, 0.718);
  g.draw((k) => {
    k.flat(0, waterline, 27, 148, 96, 0x1a7b83, Fx.pond);
    for (const d of [-1, 1]) {
      k.box(74.04 * d, 0.107, 27, 0.433, 0.387, 96.39, stone, Fx.stone);
      k.box(39.482 * d, 0.106, 75.019, 69.253, 0.388, 0.433, stone, Fx.stone);
      k.box(36.932 * d, 0.106, -21.017, 73.967, 0.388, 0.433, stone, Fx.stone);
      k.box(4.364 * d, 0.184, 71, 0.27, 0.543, 15.353, wood, Fx.deck);
      for (let j = 0; j < 4; j++) {
        const z = 63.664 + j * 4.648;
        k.post(4.319 * d, 0, z, 0.236, 1.194, wood, Fx.deck);
        k.post(4.319 * d, 1.053, z, 0.249, 0.2, brass, Fx.chrome);
      }
      for (let j = 0; j < 5; j++) {
        k.local((12 + j * 12.652) * d, 0, 74.351, 0, () => {
          k.post(0, 0, 0, 0.297, 0.926, blue, Fx.chrome, 8);
          k.post(0, 0.884, 0, 0.377, 0.197, lemon, Fx.chrome);
          k.rod([-0.51, 0.713, 0], [0.51, 0.713, 0], 0.137, blue);
        });
      }
      for (let j = 0; j < 7; j++) {
        k.local(73.47 * d, 0, -17 + j * 14.047, (d * Math.PI) / 2, () => {
          k.post(0, 0, 0, 0.263, 0.872, blue);
          k.post(0, 0.828, 0, 0.324, 0.123, lemon);
          k.oval(0, 0.281, -0.593, 1.438, 0.947, 0.511, indigo, Fx.rubber);
        });
      }
      k.post(5.113 * d, 0, 73, 0.16, 5.463, teal, Fx.siding, 8);
      k.post(5.113 * d, 5.357, 73, 0.186, 0.311, brass, Fx.chrome);
      k.oval(5.113 * d, 5.66, 73, 0.827, 0.976, 0.827, cream, Fx.lamp);
      k.post(5.113 * d, 6.028, 73, 0.617, 0.298, blue, Fx.paint, 11, 0.061);
      k.ring(5.113 * d, 1.661, 73.182, 0.487, 0.129, red, Fx.paint);
      for (let i = 0; i < 4; i++) {
        const t = (i * Math.PI) / 2;
        k.box(
          5.113 * d + 0.485 * Math.cos(t),
          1.661 + 0.485 * Math.sin(t),
          73.182,
          0.262,
          0.261,
          0.271,
          cream,
          Fx.paint,
          0,
          0,
          t,
        );
      }
    }
    k.box(0, 0.132, 71.389, 8.673, 0.44, 16.038, 0xad6948, Fx.deck);
    for (let i = -2; i <= 2; i++)
      k.box(0, 0.066 - i * 0.049, 79.984 + 0.293 * i, 8.8, 0.346 - i * 0.083, 0.31, wood, Fx.deck);
    for (let i = 0; i < 9; i++) {
      const x = 11 + 2.743 * i,
        z = 17 + Math.sin(i * 0.496) * 2.141;
      const c = i % 2 === 0 ? lemon : red;
      k.oval(x, 0.223, z, 0.737, 0.693, 0.737, c);
      k.post(x, 0.241, z, 0.376, 0.116, cream);
    }
    for (let j = 0; j < 2; j++) {
      const z = 17.121 + j * 36.285;
      k.local(50 + j * 3, 0.024, z, -0.541 + j * 0.877, () => {
        const len = j ? 23 : 30;
        ship(k, len, j ? red : teal);
        k.box(3.237, 2.598, 0, 4.256, 2.485, 3.864, 0xede5ce, Fx.siding);
        k.post(3.947, 3.6, 0, 0.179, 8.553, blue);
        k.post(3.947, 11.117, 0, 0.182, 1, lemon);
        k.rod([3.954, 10.826, -3.953], [3.954, 10.826, 3.953], 0.117, teal);
        k.rod([3.954, 9.441, 0], [-6.82, 7.327, 0], 0.046, blue);
        for (const s of [-1, 1]) {
          k.rod([4.321, 3.248, 4.087 * s], [4.002, 10.886, 3.851 * s], 0.036, blue);
          for (let i = 0; i < 6; i++) {
            const x = 1.254 * i - 0.42;
            k.oval(x, 0.92, 3.571 * s, 0.961, 1.308, 0.796, 0x142839, Fx.rubber);
            k.rod([x, 0.954, 3.662 * s], [x, 3.76, 2.63 * s], 0.041, wood);
          }
        }
      });
    }
    k.local(-43, 0.041, 20, 0.436, () => clipper(k));
    k.rod([-29.61, 7.644, 46.721], [-24.65, 0.971, 74.361], 0.057, wood);
    k.rod([-58.83, 6.784, 0.11], [-73.37, 0.717, -2.893], 0.057, wood);
  });
  g.solid(-43, 20, 27, 38, 44.899, 1);
  g.solid(-28.7, 44, 10, 19, 12.677, 1);
  g.solid(51, 35, 21, 54, 12.121, 1);
  for (const d of [-1, 1]) {
    g.solid(d * 4.371, 76.6, 0.417, 3.41, 1.262);
    g.solid(d * 5.113, 73, 0.443, 0.462, 6.281);
    g.lamp(5.113 * d, 73, 11.41, 0xffc779, 0.595);
    for (let j = 0; j < 3; j++) g.post(77.387 * d, -9 + 35.22 * j, teal);
    for (let j = 0; j < 3; j++) {
      const x = d * (20 + 18.83 * j);
      g.post(x, 78.11, teal);
      g.seat(x + 2.114, 79.31, Math.PI);
      g.guest(x - 2.118, 76.11, 3.06);
    }
    beacon(g, 65 * d, -28.621);
    beacon(g, 69 * d, 81.996);
  }
}

function landing(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.015, 101.22, 17.1, 49.281, 0xb76943, Fx.deck);
    for (const d of [-1, 1]) {
      k.flat(8.471 * d, 0.021, 100.621, 0.266, 48.081, lemon);
      k.post(d * 10.847, 0, 97, 0.18, 9.312, blue);
      k.post(d * 10.847, 0, 97, 0.412, 0.945, blue, Fx.paint, 10, 0.219);
      k.post(d * 10.847, 8.631, 97, 0.208, 0.566, lemon, Fx.chrome);
      k.local(10.851 * d, 5.881, 97, 0, () => {
        k.box(0, 0, 0, 1.977, 4.212, 0.154, teal);
        k.box(0, -1.786, 0, 2.023, 0.296, 0.167, cream);
        k.box(0, 1.816, 0, 2.023, 0.213, 0.167, cream);
        k.local(0.076, 0.194, 0.232, 0, () => catchSign(k, 1.524, lemon));
      });
    }
    bunting(k, -10.848, 10.848, 9.12, 2.041, 97);
    bunting(k, -65, -18.67, 9.035, 3.784, -28.63);
    bunting(k, 18.67, 65, 9.035, 3.784, -28.63);
    bunting(k, -18.67, 18.67, 8.786, 2.714, -28.63);
    for (const d of [-1, 1]) {
      k.post(18.67 * d, 0, -28.63, 0.176, 9.44, teal);
      k.oval(18.67 * d, 9.416, -28.63, 0.78, 0.782, 0.78, lemon, Fx.chrome);
    }
  });
  for (const d of [-1, 1]) g.solid(18.67 * d, -28.63, 0.367, 0.367, 9.682);
  for (const side of [-1, 1]) {
    g.solid(10.847 * side, 97, 0.832, 0.832, 9.31);
    g.board(7.691 * side, 78.728, side > 0 ? "market" : "tide", -0.328 * side, 4.357, teal, 1.752);
    g.board(77 * side, -64, "market", (side * Math.PI) / 2, 7.117, teal, 2.776);
    for (const z of [-103, -82, -44]) {
      g.tree(side * 88, z, 10.337, 0);
      g.planter(side * 88, z, 6.567, 9.35, stone, true);
      g.post(side * 83, z);
      g.seat(side * 82, z + 4, (Math.PI / 2) * side);
    }
    for (let j = 0; j < 6; j++) {
      const x = (j * 13.443 + 17.44) * side;
      g.tree(x, 106.94, 9 + (j % 3) * 2.363, j % 2 === 0 ? 0 : 2);
      g.tree(x, -121, 7.54, j % 2 ? 2 : 0);
      g.planter(x, 106.94, 7.126, 3.711, brick, j % 2 === 0);
      g.seat(x, 103.261, Math.PI);
      if (j % 2 === 1) g.post(x + 5, 108, teal);
      else {
        g.detail(x, 93, 92, (k) => counter(k, 774 + 63 * j + 352 * side, side > 0 ? blue : teal));
        g.solid(x, 93.276, 5.831, 2.728, 3.551);
        g.guest(x + 0.372, 95.224, Math.PI);
      }
    }
    for (let j = 0; j < 4; j++) {
      const x = (j * 19.31 + 19.374) * side;
      g.seat(x, 117.419);
      g.post(x + 3, 116.281, teal);
      g.planter(x - 5, 116.146, 5.338, 3.004, blue, true);
    }
  }
  g.guest(-9.013, 82.118, -2.84);
  g.guest(-9.926, 81.674, 2.126);
  g.guest(14.53, 87.869, -1.31);
}
export function fishMarket(s: Scenery) {
  const g = new Grounds(s, mariner.x, mariner.z);
  g.draw((k) => {
    k.flat(0, 0.001, 0, 203.123, 252.463, 0xc59e7f, Fx.stone);
    k.flat(0, 0.004, 27, 161, 108, 0x935636, Fx.deck);
    k.flat(0, 0.011, -81.5, 42, 68.833, 0xe4c09c, Fx.tile);
    k.flat(0, 0.006, -39.52, 156.683, 12.311, 0xc18054, Fx.brick);
    for (const d of [-1, 1]) {
      k.flat(90 * d, 0.007, 21, 12.6, 135.389, 0xd5b793, Fx.tile);
      k.flat(5.462 * d, 0.016, -81.5, 0.629, 68.831, teal);
      k.flat(5.987 * d, 0.015, -81.5, 0.283, 68.831, brass);
    }
  });
  trusses(g);
  arcade(g, -1);
  arcade(g, 1);
  stalls(g);
  warehouse(g, -1);
  warehouse(g, 1);
  g.s.flush(750);
  dock(g);
  landing(g);
  g.finish();
}
