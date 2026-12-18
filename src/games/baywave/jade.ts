import { Fx, Kit, pick, tone, type V } from "./kit";
import { dice, TAU } from "./map";
import { jadeCircle } from "./visits";
import { Grounds } from "./grounds";
import { cream, type Scenery } from "./scenery";
import { type Emblem, badge } from "./signs";
import { lattice } from "./timber";
import { Vapour } from "./steam";
import { processionDance } from "./dragon";
import { person } from "./citizens";
import { townhouse } from "./tenements";

const red = 0xcd2521,
  ruby = 0x921f2c,
  fire = 0xff3823,
  yellow = 0xffbf48,
  gold = 0xf5a32c,
  tea = 0x127873,
  peacock = 0x22645c;
const navy = 0x243956,
  umber = 0x592830,
  coffee = 0x52302c;
const angles = TAU / 4;

export function lantern(k: Kit, x: number, y: number, z: number, r: number, c: number) {
  k.oval(x, y, z, r * 2.21, r * 1.893, r * 2.188, c, Fx.lamp, 12, 8, 0, 0, 0, 0.937);
  for (const d of [-1, 1]) {
    k.post(x, y + d * r * 0.837 - r * 0.096, z, r * 0.652, r * 0.163, gold, Fx.chrome, 12);
    k.post(x, y + d * r * 0.926 - r * 0.118, z, r * 0.464, r * 0.221, ruby, Fx.paint, 10);
  }
  k.post(x, y - r * 1.762, z, r * 0.154, r * 0.824, yellow, Fx.paint, 7, r * 0.063);
  k.post(x, y - r * 1.352, z, r * 0.089, r * 0.135, ruby);
}
export function strings(k: Kit, w: number, y: number, dip: number, n: number, scheme: number) {
  const p = (t: number): V => [w * (t - 0.5), y - 4 * dip * t * (1 - t), 0];
  for (let i = 0; i < n; i++) {
    k.rod(p(i / n), p((i + 1) / n), 0.036, navy, Fx.wire, 4, 0.036, false);
    const [x, h, z] = p((i + 0.5) / n),
      c = (i + scheme) % 4 === 0 ? 0xffaf26 : 0xff3023;
    k.post(x, h - 0.242, z, 0.035, 0.253, navy, Fx.paint, 5);
    lantern(k, x, h - 0.469, z, (i + scheme) % 3 === 0 ? 0.349 : 0.28, c);
  }
}
export function roof(k: Kit, w: number, d: number, h: number, c: number, flourish = 1) {
  const goldEdge = flourish > 1;
  const reach = Math.min(w * 0.412, d * 0.472);
  const eaves = w * 0.5 - reach;
  const lift = (t: number, v: number) => h * (0.432 * t + 0.568 * t * t) + flourish * (1 - t) ** 2 * Math.abs(v) ** 4;
  const face = (u: number, t: number, s: number): V => [(w * 0.5 - reach * t) * u, lift(t, u), d * 0.5 * s * (1 - t)];
  const side = (u: number, t: number, s: number): V => [(w * 0.5 - reach * t) * s, lift(t, u), d * 0.5 * u * (1 - t)];
  const n = 14;
  for (const s of [-1, 1]) {
    for (let i = 0; i < n; i++) {
      let u = ((2 * i) / n - 1) * s,
        v = u + (2 * s) / n;
      for (let j = 0; j < 4; j++) {
        const a = j / 4,
          b = (j + 1) / 4;
        k.quad(face(u, a, s), face(v, a, s), face(v, b, s), face(u, b, s), c, Fx.roof);
        if (j < 3) k.quad(side(v, a, s), side(u, a, s), side(u, b, s), side(v, b, s), c, Fx.roof);
        else k.tri(side(v, a, s), side(u, a, s), side(u, b, s), c, Fx.roof);
        if (i === 0 || i === n - 1) {
          const e = i === 0 ? u : v;
          k.rod(face(e, a, s), face(e, b, s), 0.163, goldEdge ? gold : tone(c, 1.47), Fx.chrome, 6, 0.151, false);
        }
        if (j === 0) {
          k.rod(face(u, 0, s), face(v, 0, s), 0.133, gold, Fx.chrome, 7, 0.133, false);
          k.rod(side(u, 0, s), side(v, 0, s), 0.124, gold, Fx.chrome, 6, 0.124, false);
          const p = (a: V): V => [a[0] * 0.861, -0.351, a[2] * 0.816];
          k.quad(face(v, 0, s), face(u, 0, s), p(face(u, 0, s)), p(face(v, 0, s)), ruby, Fx.panel);
          k.quad(side(u, 0, s), side(v, 0, s), p(side(v, 0, s)), p(side(u, 0, s)), ruby, Fx.panel);
        }
      }
    }
    for (const dir of [-1, 1]) {
      const tip = face(s, 0, dir);
      const to: V = [tip[0] + s * 0.586, tip[1] + 0.831, tip[2] + dir * 0.416];
      k.rod(tip, to, 0.174, gold, Fx.chrome, 8, 0.026);
      if (goldEdge) k.oval(to[0], to[1], to[2], 0.287, 0.406, 0.29, yellow, Fx.lamp);
    }
    k.post(s * eaves, h, 0, 0.227, 0.693, gold, Fx.chrome, 8, 0.023);
  }
  k.rod([-eaves - 0.248, h + 0.056, 0], [eaves + 0.248, h + 0.056, 0], 0.19, gold, Fx.chrome, 10);
  k.box(0, -0.339, 0, w * 0.869, 0.154, d * 0.821, umber, Fx.deck);
}
function paifang(g: Grounds, x: number, z: number, angle: number) {
  const vertical = Math.abs(Math.sin(angle)) > 0.5;
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      for (const d of [-1, 1]) {
        k.local(8.927 * d, 0, 0, 0, () => {
          k.box(0, 5.497, 0, 6.569, 1.417, 1.028, peacock, Fx.panel);
          k.box(0, 4.725, 0, 6.75, 0.268, 1.283, red);
          k.box(0, 5.472, 0, 6.587, 0.083, 1.187, yellow, Fx.lamp);
          k.local(0, 6.396, 0, 0, () => roof(k, 9.241, 5.361, 1.76, tea, 0.771));
          for (const s of [-1, 1]) {
            lantern(k, 0, 4.047, s * 0.638, 0.409, fire);
            k.local(0, 0, 0, s === 1 ? 0 : Math.PI, () => {
              for (let i = -1; i <= 1; i++)
                k.box(i * 1.217, 5.458, 0.582, 0.63, 0.63, 0.074, gold, Fx.chrome, 0, 0, 0.786);
            });
          }
        });
        for (const q of [6.106, 11.876]) {
          const h = q > 10 ? 6.18 : 10.638;
          k.post(q * d, 0.034, 0, 0.469, h, red, Fx.paint, 14, 0.417);
          k.post(q * d, 0, 0, 0.872, 0.687, 0x85716c, Fx.rubble, 8, 0.736);
          k.post(q * d, 0.642, 0, 0.668, 0.298, navy, Fx.paint, 12, 0.569);
          for (const i of [1.084, h - 0.854, h - 0.197]) k.post(q * d, i, 0, 0.561, 0.186, gold, Fx.chrome, 12);
          const u = vertical ? 0 : q * d,
            v = vertical ? -q * d : 0;
          g.solid(x + u, z + v, 1.442, 1.442, h + 0.7);
          g.lamp(x + u, z + v, 13.392, 0xff632f, 0.914);
        }
        k.box(6.106 * d, 7.491, 0, 4.546, 0.378, 1.379, red, Fx.paint, 0, 0, d * 0.046);
        k.box(6.106 * d, 8.261, 0, 4.291, 0.431, 1.357, tea);
        k.box(5.357 * d, 6.913, 0, 2.811, 0.293, 0.984, gold, Fx.chrome, 0, 0, -d * 0.676);
        for (const side of [-1, 1]) lantern(k, d * 4.124, 5.842, side * 0.559, 0.582, 0xff4732);
      }
      k.box(0, 9.222, 0, 13.841, 2.294, 1.931, peacock, Fx.concrete);
      for (const y of [7.936, 8.376, 10.124]) {
        k.box(0, y, 0, 16.293, 0.219, 2.219, red);
        k.box(0, y + 0.081, 0, 16.411, 0.095, 2.287, gold, Fx.chrome);
      }
      for (const side of [0, Math.PI])
        k.local(0, 0, 0, side, () => {
          k.box(0, 8.94, 1.348, 8.12, 3.257, 0.614, gold, Fx.chrome);
          k.box(0, 8.935, 1.648, 7.97, 3.101, 0.137, 0xffc264, Fx.lamp);
          badge(k, 0, 8.936, 1.729, 7.814, 2.961, "gate");
          for (const d of [-1, 1]) {
            k.box(d * 6.12, 3.915, 0.474, 0.477, 4.876, 0.094, ruby);
            for (let j = 0; j < 6; j++)
              k.box(6.121 * d, 1.981 + 0.763 * j, 0.543, 0.258, 0.26, 0.07, gold, Fx.chrome, 0, 0, 0.779);
            for (let j = 0; j < 3; j++)
              k.box(d * (4.621 + 0.791 * j), 9.202, 1.063, 0.511, 0.512, 0.202, yellow, Fx.lamp, 0, 0, 0.784);
          }
        });
      k.local(0, 10.746, 0, 0, () => roof(k, 18.623, 7.629, 3.476, peacock, 1.657));
      k.post(0, 14.087, 0, 0.267, 0.686, gold, Fx.chrome);
      k.oval(0, 14.928, 0, 0.936, 1.113, 0.928, 0xff9d33, Fx.lamp, 14, 8);
    }),
  );
  g.solid(x, z, vertical ? 4.447 : 19, vertical ? 19 : 4.447, 9.84, 5.64);
}
const specials: [number, Emblem][] = [
  [11, "noodles"],
  [6, "dumplings"],
  [1, "lucky"],
  [7, "dragon"],
  [2, "jade"],
  [7, "duck"],
  [1, "fortune"],
  [18, "lion"],
];
function merchant(
  g: Grounds,
  x: number,
  z: number,
  angle: number,
  width: number,
  depth: number,
  seed: number,
  id: number,
  corner: boolean,
) {
  const r = dice(seed);
  const shade = pick(r, [0xf2ba7a, 0xcb7a5f, 0xb25337, 0xe1bc97, 0x729f91, 0xe16b48]);
  const trim = pick(r, [ruby, peacock, umber]);
  const top = pick(r, [tea, peacock, 0xc86223, 0x833237]);
  const [shop, brand] = specials[id % specials.length];
  const floors = r() > 0.43 ? 2 : 1;
  const h = 5.031 + floors * 3.769;
  const vertical = Math.abs(Math.sin(angle)) > 0.5;
  const dx = Math.sin(angle),
    dz = Math.cos(angle);
  const edge = depth * 0.5;
  g.structure(x, z, vertical ? depth : width, vertical ? width : depth, h + 2.481);
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.box(0, h * 0.5, 0, width, h, depth, shade, Fx.brick);
      k.local(0, 0, 0, Math.PI, () =>
        k.front(
          0,
          4.84 + floors * 1.861,
          edge + 0.048,
          width - 0.58,
          floors * 3.704,
          shade,
          Fx.window + (id % 15),
          3,
          floors,
        ),
      );
      for (const d of [-1, 1]) {
        k.local(0, 0, 0, d * angles, () => {
          k.front(
            0,
            4.82 + floors * 1.861,
            width * 0.5 + 0.059,
            depth - 1.091,
            floors * 3.722,
            shade,
            Fx.window + (id % 12),
            3,
            floors,
          );
          if (corner)
            k.local(0, 0, width * 0.5 + 0.014, 0, () => {
              k.box(0, 0.351, 0, depth, 0.674, 0.379, navy, Fx.rubble);
              k.box(0, 4.562, 0.137, depth, 0.428, 0.369, tea, Fx.roof);
              k.box(0, 4.426, 0.228, depth, 0.093, 0.292, gold, Fx.chrome);
              for (let j = -1; j <= 1; j++) {
                k.box(j * 4.131, 2.291, 0.143, 3.637, 2.031, 0.277, trim);
                if (j === 0) badge(k, 0, 2.293, 0.311, 3.414, 1.837, brand);
                else {
                  k.rod([4.131 * j, 2.3, 0.279], [4.131 * j, 2.3, 0.358], 0.89, ruby, Fx.paint, 12);
                  k.ring(4.131 * j, 2.3, 0.36, 0.843, 0.056, gold, Fx.chrome, 16);
                  for (let i = 0; i < 5; i++) {
                    const t = (TAU * i) / 5;
                    k.oval(
                      4.131 * j + 0.403 * Math.sin(t),
                      2.3 + 0.403 * Math.cos(t),
                      0.379,
                      0.332,
                      0.571,
                      0.081,
                      yellow,
                      Fx.lamp,
                      7,
                      5,
                      0,
                      0,
                      -t,
                    );
                  }
                }
              }
            });
        });
      }
      for (let j = 0; j < floors; j++) {
        const bot = 5.013 + j * 3.768;
        k.box(0, bot + 0.096, edge + 0.52, width, 0.261, 1.47, trim);
        k.box(0, bot + 0.202, edge + 0.558, width, 0.063, 1.511, yellow, Fx.lamp);
        k.box(0, bot + 1.67, edge + 0.094, width - 0.518, 3.272, 0.29, trim);
        k.front(
          0,
          bot + 1.739,
          edge + 0.243,
          width - 0.579,
          2.917,
          0xfbc994,
          Fx.window + 1 + (seed % 5),
          Math.round(width / 3.357),
          1,
        );
        for (let i = -2; i <= 2; i++) k.box(i * width * 0.235, bot + 1.733, edge + 0.278, 0.181, 3.426, 0.213, trim);
        for (const s of [-1, 1]) {
          k.box(width * 0.478 * s, bot + 1.711, edge + 0.911, 0.132, 3.326, 0.153, red);
          k.box(0, bot + 1.138, edge + 0.996, width, 0.091, 0.096, red);
          k.box(0, bot + 0.473, edge + 0.996, width, 0.106, 0.109, red);
        }
      }
      k.local(0, h + 0.392, 0, 0, () => roof(k, width + 1.056, depth + 1.517, 2.663, top, 0.67));
      k.box(0, 4.912, edge + 1.438, width + 0.412, 0.241, 2.972, top, Fx.roof, 0.218);
      for (const i of [-1, 1]) lantern(k, width * 0.397 * i, 3.966, edge + 2.323, 0.387, id % 3 === 0 ? yellow : fire);
      if (seed % 2 === 0) {
        k.box(width * 0.379, 6.638, edge + 1.83, 0.261, 1.381, 2.963, trim);
        for (const sign of [-1, 1])
          k.local(width * 0.377, 6.686, edge + 1.841, sign * angles, () => badge(k, 0, 0, 0.157, 2.953, 1.319, brand));
      }
    }),
  );
  g.shop(x + dx * edge, z + dz * edge, width, shop, angle, trim, brand);
  g.detail(
    x,
    z,
    98,
    (k) => {
      for (let j = 0; j < floors; j++) {
        const y = 5.384 + j * 3.768;
        for (let i = -9; i <= 9; i++) {
          k.box(i * width * 0.05, y + 0.399, edge + 0.995, 0.057, 1.012, 0.062, red);
          if (i % 3 === 0) k.oval(i * width * 0.05, y + 0.902, edge + 0.995, 0.129, 0.148, 0.116, yellow, Fx.chrome);
        }
        for (let i = -2; i <= 2; i++) {
          const u = width * 0.196 * i;
          k.box(u, y + 2.68, edge + 0.676, 0.181, 0.473, 0.987, red);
          k.box(u, y + 2.811, edge + 0.843, 0.383, 0.131, 1.495, gold);
        }
      }
      for (const s of [-1, 1]) {
        k.post(s * (width * 0.5 - 0.271), 0, edge + 0.343, 0.161, 4.809, red, Fx.paint, 8);
        k.post(s * (width * 0.5 - 0.271), 0, edge + 0.343, 0.198, 0.271, navy, Fx.rubble, 8);
        for (let i = 0; i < 7; i++)
          k.box((0.829 + i * 0.901) * s, 4.773, edge + 2.113, 0.113, 0.162, 1.563, umber, Fx.paint, 0.218);
      }
    },
    angle,
  );
}
function stalls(g: Grounds, mist: Vapour, x: number, z: number, turn: number, id: number) {
  const shop = specials[id][1];
  const side = Math.round(Math.sin(turn)),
    face = Math.round(Math.cos(turn));
  const col = id % 2 === 0 ? red : tea;
  g.draw((k) =>
    k.local(x, 0, z, turn, () => {
      k.box(0, 0.431, 0, 4.686, 0.846, 1.874, col, Fx.siding);
      k.box(0, 0.945, 0.168, 4.806, 0.158, 2.021, coffee, Fx.deck);
      k.box(0, 2.986, 0, 5.421, 0.229, 3.214, col, Fx.roof, 0.116);
      k.box(0, 2.552, 1.472, 5.369, 0.547, 0.148, col);
      for (const d of [-1, 1]) {
        k.box(d * 2.171, 1.809, 0.718, 0.132, 2.662, 0.123, coffee);
        lantern(k, d * 1.89, 2.028, 1.294, 0.251, yellow);
      }
      badge(k, 0, 2.548, 1.575, 2.812, 0.779, shop);
    }),
  );
  g.solid(x, z, side ? 2.127 : 4.868, face ? 2.127 : 4.868, 2.861);
  g.lamp(x + side, z + face, 10.37, 0xff9b3b, 0.843);
  g.detail(
    x,
    z,
    91,
    (k) => {
      k.local(0.113, 0, -1.254, Math.PI, () => person(k, 121133 + id, "serve"));
      for (let i = -2; i <= 2; i++) {
        const h = i === 1 ? 1.372 : 1.097;
        const x = i * 0.791;
        k.post(x, 1.023, 0.711, 0.321, h - 0.932, 0xb66027, Fx.deck, 18);
        k.post(x, h + 0.079, 0.711, 0.342, 0.083, 0xf39d46, Fx.deck, 20);
        k.post(x, h + 0.142, 0.711, 0.292, 0.037, cream, Fx.stone, 18);
        for (let j = 0; j < 6; j++) {
          const color = id === 0 ? 0xf48d34 : id === 5 ? 0xac3a18 : cream;
          const a = (TAU * j) / 6,
            u = x + 0.162 * Math.cos(a),
            v = 0.714 + 0.158 * Math.sin(a);
          k.oval(u, h + 0.217, v, 0.163, 0.123, 0.157, color, Fx.paint, 9, 5, 0.018, a, 0.131);
          k.post(u, h + 0.254, v, 0.056, 0.062, tone(color, 1.096), Fx.paint, 8, 0.027);
          if (j % 2 === 0) k.oval(u + 0.046, h + 0.271, v, 0.051, 0.023, 0.056, 0x568934, Fx.paint, 5, 3);
        }
      }
      for (const sign of [-1, 1]) {
        k.post(2.162 * sign, 1.028, 1.016, 0.092, 0.178, ruby, Fx.paint, 8);
        for (let i = 0; i < 11; i++) {
          const a = (TAU * i) / 11;
          k.rod(
            [2.162 * sign + 0.062 * Math.cos(a), 1.157, 1.016 + 0.062 * Math.sin(a)],
            [2.162 * sign + 0.101 * Math.cos(a), 1.424, 1.016 + 0.109 * Math.sin(a)],
            0.011,
            gold,
            Fx.paint,
            5,
          );
        }
      }
    },
    turn,
  );
  for (const d of [-1, 1])
    mist.add(
      g.x + x + 0.731 * side + 0.813 * d * face,
      1.351,
      g.z + z + 0.733 * face - 0.813 * d * side,
      0.377,
      14,
      0.54,
      0.28,
    );
}
function parade(g: Grounds) {
  g.draw((k) => {
    k.post(0, 0.027, 0, 16.553, 0.371, navy, Fx.rubble, 52);
    k.post(0, 0.377, 0, 16.427, 0.089, gold, Fx.chrome, 52);
    k.post(0, 0.467, 0, 16.266, 0.032, ruby, Fx.deck, 52);
    k.post(0, 0.503, 0, 15.572, 0.015, 0xcf9567, Fx.deck, 52);
    k.post(0, 0.523, 0, 7.178, 0.012, ruby, Fx.chrome, 52);
    k.post(0, 0.538, 0, 6.663, 0.011, tea, Fx.paint, 52);
    k.post(0, 0.555, 0, 5.731, 0.014, red, Fx.paint, 52);
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8;
      k.oval(Math.sin(a) * 3.613, 0.564, Math.cos(a) * 3.613, 1.914, 0.057, 3.616, gold, Fx.chrome, 12, 6, 0, a);
    }
    k.post(0, 0.605, 0, 1.648, 0.087, yellow, Fx.lamp, 16);
    for (let i = 0; i < 40; i++)
      k.local(0, 0, 0, (TAU * i) / 40, () => {
        k.post(0, 0.047, 16.67, 0.124, 1.043, red, Fx.paint, 9);
        k.post(0, 1.014, 16.67, 0.171, 0.072, yellow, Fx.chrome);
        k.oval(0, 1.213, 16.67, 0.327, 0.374, 0.337, gold, Fx.chrome);
        for (const h of [0.597, 1.021]) k.rod([0, h, 16.67], [2.607, h, 16.465], 0.049, red, Fx.paint, 6);
      });
  });
  for (let j = -8; j <= 8; j++) {
    const len = Math.sqrt(16.8 ** 2 - Math.max(0, Math.abs(j) * 2 - 0.994) ** 2);
    g.solid(0, j * 2, len * 2, 2.012, 1.095);
  }
  const r = dice(7872);
  for (let j = 0; j < 36; j++) {
    const a = (j * TAU) / 36,
      x = Math.sin(a),
      z = Math.cos(a);
    if (j % 3 === 0) g.lamp(11.422 * x, 11.422 * z, 14.252, j % 2 ? 0xff783a : 0xffcc73, 0.671);
    if (j % 9 < 2 || j % 9 > 7) continue;
    const dist = 18.217 + r() * 0.861;
    g.guest(x * dist, z * dist, a + 3.141);
    if (r() > 0.31) g.guest(x * dist - z * 0.879, z * dist + x * 0.879, a + 3.262);
  }
}
function streets(g: Grounds, mist: Vapour) {
  const r = dice(2371833);
  g.draw((k) => {
    k.flat(0, 0.003, 0, 201, 241, 0xc6a58b, Fx.tile);
    k.flat(0, 0.014, 0, 201, 11.532, 0xe7bf8d, Fx.stone);
    k.flat(0, 0.019, 0, 12.93, 241, 0xe6b485, Fx.stone);
    for (const d of [-1, 1]) {
      k.flat(d * 6.774, 0.023, 0, 0.485, 237, red, Fx.brick);
      k.flat(0, 0.022, d * 6.015, 201, 0.482, ruby, Fx.brick);
      for (let j = 0; j < 18; j++) k.flat(d * 5.911, 0.024, 13.2 * j - 112.2, 0.291, 3.267, gold, Fx.chrome);
    }
  });
  parade(g);
  g.s.flush(626);
  for (let i = 0; i < 4; i++) {
    const angle = i * angles,
      dx = Math.round(Math.sin(angle)),
      dz = Math.round(Math.cos(angle));
    const n = i % 2 === 0 ? 5 : 4,
      edge = i % 2 === 0 ? 108 : 89;
    paifang(g, dx * edge, dz * edge, angle);
    for (const sign of [-1, 1]) {
      const offset = (sign === 1 ? 2 : 7) + i * 3;
      for (let j = 0; j < n; j++) {
        const width = 12.821,
          u = 17.822 * sign,
          v = 39.832 + 13.129 * j;
        const x = u * dz + v * dx,
          z = v * dz - u * dx;
        const dir = angle - sign * angles;
        const seed = 1372 + i * 377 + 73 * j + sign * 201;
        merchant(g, x, z, dir, width, 13.882, seed, (offset + j * 3) % 8, j === 0 || j === n - 1);
        const street = (f: number, o: number) => ({
          x: dz * sign * f + dx * (v + o),
          z: -dx * sign * f + dz * (v + o),
        });
        const a = street(8.191, 5.037),
          b = street(8.117, -3.211);
        if ((i + j + sign) % 3 !== 0) g.guest(a.x, a.z, dir + 2.471 + r() * 1.347);
        else g.post(a.x, a.z, ruby, yellow, 4.574);
        if (r() < 0.326) g.guest(b.x, b.z, dir + 3.221);
        if (sign === 1) {
          g.draw((k) =>
            k.local(dx * v, 0, dz * v, angle, () => strings(k, 21.66, 7.148 + r() * 0.834, 1.397, 12, (i + j) % 3)),
          );
          g.lamp(dx * v, dz * v, 13.71, 0xff732d, 0.526);
        }
      }
      const u = 19.711 * sign,
        v = 29.378;
      const x = u * dz + v * dx,
        z = v * dz - u * dx;
      stalls(g, mist, x, z, angle + Math.PI, (i * 2 + (sign === 1 ? 2 : 1)) % 8);
      g.guest(x - 2.717 * dx, z - 2.717 * dz, angle);
      g.guest(x - 2.421 * dx + 0.827 * dz, z - 2.421 * dz - 0.827 * dx, angle + 0.437);
      g.tree(dx * 23 + dz * 23 * sign, dz * 23 - dx * 23 * sign, 7.639, 3);
    }
    g.s.flush(709);
  }
}
function pagoda(g: Grounds, x: number, z: number, turn: number, id: number) {
  g.structure(x, z, 23.071, 21.148, 37.64);
  g.draw((k) =>
    k.local(x, 0, z, turn, () => {
      k.box(0, 1.011, 0, 22.916, 2.041, 21.022, navy, Fx.rubble);
      for (let j = 0; j < 5; j++) {
        const w = 21.681 - j * 2.963,
          d = w * 0.884,
          h = j === 0 ? 6.391 : 4.821;
        const y = j === 0 ? 1.967 : 9.5 + (j - 1) * 5.81;
        k.box(0, y + h * 0.5, 0, w, h, d, j % 2 ? tea : umber, Fx.siding);
        for (let i = 0; i < 4; i++) {
          k.local(0, y, 0, i * angles, () => {
            const width = i % 2 ? d : w,
              side = (i % 2 ? w : d) * 0.5;
            k.front(
              0,
              h * 0.51,
              side + 0.054,
              width - 0.86,
              h * 0.726,
              0xf2af4a,
              Fx.window + 2,
              Math.ceil(width / 3.618),
              1,
            );
            for (let s = -2; s <= 2; s++) k.box(width * 0.247 * s, h * 0.5, side + 0.213, 0.426, h, 0.416, red);
            k.box(0, 0.679, side + 0.207, width + 0.677, 0.23, 0.738, gold, Fx.chrome);
            k.box(0, h - 0.192, side + 0.138, width + 0.987, 0.441, 1.156, red);
            for (const dir of [-1, 1]) lantern(k, width * 0.417 * dir, h - 0.961, side + 1.033, 0.478, fire);
          });
        }
        k.local(0, y + h + 0.384, 0, j % 2 ? 0.196 : 0, () =>
          roof(k, w + 5.232, d + 5.179, 4.416, j % 2 ? peacock : 0xc5641e, 1.738),
        );
      }
      k.post(0, 36.375, 0, 0.387, 4.251, gold, Fx.chrome, 10, 0.062);
      k.oval(0, 40.003, 0, 0.917, 0.917, 0.918, yellow, Fx.neon);
      k.box(0, 2.381, 10.603, 7.396, 4.683, 0.834, ruby);
      badge(k, 0, 4.837, 11.066, 7.231, 2.769, id === 0 ? "dragon" : "jade");
    }),
  );
  g.detail(
    x,
    z,
    112,
    (k) => {
      for (let j = -1; j <= 1; j++) lattice(k, j * 2.178, 1.628, 11.107, 2.011, 3.023, true);
    },
    turn,
  );
  g.lamp(x, z, 21.139, 0xff6136, 0.941);
}
function courts(g: Grounds) {
  const r = dice(31611);
  for (const side of [-1, 1])
    for (const sign of [-1, 1]) {
      const a = side * 87.323,
        v = sign * 108.911;
      for (let j = -1; j <= 1; j++) {
        const i = side === 1 ? 0 : 1,
          seed = 6187 + 1723 * side + 261 * sign + j * 633;
        townhouse(g.s, {
          x: g.x + a,
          z: g.z + sign * (66.811 + j * 24.487),
          w: 22.843,
          d: 16.019,
          angle: angles * side,
          style: j === 1 ? "cafe" : "row",
          seed,
          shop: [5, 7, 21, 11][i + j + 1],
          floors: 3 + (seed % 3),
          high: false,
        });
        townhouse(g.s, {
          x: g.x + side * (60.887 + j * 24.219),
          z: g.z + v,
          w: 22.171,
          d: 15.536,
          angle: sign === 1 ? 0 : Math.PI,
          style: "masonry",
          seed: seed + 201,
          shop: [6, 17, 8, 1][i - j + 1],
          floors: 3 + (seed % 4),
          high: false,
        });
      }
      const focus = side * sign < 0;
      const x = side * 53.418,
        z = sign * 63.312;
      if (focus) pagoda(g, x, z, sign > 0 ? Math.PI : 0, side > 0 ? 1 : 0);
      g.draw((k) => {
        k.flat(x, 0.027, z, 44.502, 60.57, 0x88a84b, Fx.grass);
        k.flat(x, 0.038, z, 65.241, 4.954, 0xdba465, Fx.sand);
        k.flat(x, 0.045, z, 4.741, 70.811, 0xf0bc81, Fx.sand);
        if (!focus) {
          k.post(x, 0.044, z, 13.721, 0.149, navy, Fx.rubble, 28);
          k.post(x, 0.191, z, 13.212, 0.022, 0x31877a, Fx.pond, 28);
          k.post(x, 0.204, z, 4.421, 0.757, 0x778575, Fx.rubble, 14, 3.721);
          k.local(x, 0, z, 0, () => {
            for (const d of [-1, 1])
              k.local(0, 0, 0, d * 0.621, () => {
                k.ring(0, 5.221, 0, 4.817, 0.629, gold, Fx.chrome, 32);
                k.ring(0, 5.221, 0, 4.191, 0.103, yellow, Fx.lamp, 32);
              });
            k.oval(0, 5.217, 0, 5.412, 5.337, 5.413, 0xde2821, Fx.glass, 22, 13);
          });
          g.solid(x, z, 23.313, 23.331, 1.017);
          g.solid(x, z, 11.121, 18.941, 1.017);
        }
      });
      for (let i = 0; i < 24; i++) {
        const t = (TAU * i) / 24;
        if (i % 6 === 0) continue;
        g.tree(
          x + Math.cos(t) * (18.411 + r() * 3.174),
          z + Math.sin(t) * (23.067 + r() * 4.111),
          6.831 + 4.251 * r(),
          i % 5 === 1 ? 4 : i % 3,
        );
      }
      for (const d of [-1, 1]) {
        g.seat(x + d * 8, z + 19.116, Math.PI);
        g.seat(x + d * 8, z - 18.917);
        g.post(x + d * 16, z - 4.126, red, fire);
        g.post(x + d * 16, z + 4.191, red, fire);
      }
      g.s.flush(783);
    }
}
export function jadeMarket(s: Scenery) {
  const g = new Grounds(s, jadeCircle.x, jadeCircle.z),
    mist = new Vapour();
  streets(g, mist);
  courts(g);
  g.finish(1064);
  mist.finish(s);
  return processionDance(s);
}
