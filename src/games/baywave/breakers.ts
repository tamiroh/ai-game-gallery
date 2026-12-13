import * as T from "three";
import { Kit, Fx, pick, tone, type V } from "./kit";
import { cream, palm, iron, type Scenery } from "./scenery";
import { Grounds } from "./grounds";
import { strand, breakers } from "./eastbank";
import { dice, height, TAU } from "./map";
import { arch, fanlight } from "./arcades";
import { pot, drainPipe } from "./architecture";
import { badge } from "./signs";
import { chairs, parasol, pennant } from "./beach";
import { table, cafeColors, strings } from "./quayside";
import { person } from "./citizens";

const paint = 0xffe7bb,
  lemon = 0xffba39,
  sienna = 0xc4502a,
  clay = 0xac3a27,
  sky = 0x50bbd6;
const azur = 0x225680,
  turquoise = 0x1ea7a8,
  mint = 0x96dfb4,
  rose = 0xf28569;
const blue = 0x29578c,
  foam = 0xfff5d9,
  pine = 0x186054,
  marine = 0x183451,
  wood = 0xb6703f;
const { sin, cos, PI } = Math;
const hotel = { x: 2688, z: 1298.61 };
export function hip(k: Kit, w: number, d: number, y: number, h: number, tile = sienna) {
  const a = w / 2,
    b = d / 2;
  const rim: V[] = [
    [-a, y, b],
    [a, y, b],
    [a, y, -b],
    [-a, y, -b],
  ];
  const len = (a - b) * 0.93;
  const peak = (j: number): V => [
    len > 0 ? len * (j === 0 || j === 3 ? -1 : 1) : 0,
    y + h,
    len < 0 ? len * (j < 2 ? -1 : 1) : 0,
  ];
  k.box(0, y - 0.073, 0, w, 0.146, d, tone(tile, 0.793), Fx.panel);
  for (let j = 0; j < 4; j++) {
    const next = (j + 1) % 4;
    const p = peak(j),
      q = peak(next);
    if (p[0] === q[0] && p[2] === q[2]) k.tri(rim[j], rim[next], p, tile, Fx.roof);
    else k.quad(rim[j], rim[next], q, p, tile, Fx.roof);
    k.rod(rim[j], p, 0.125, tone(tile, 1.143), Fx.roof, 7, 0.145, false);
    k.rod(rim[j], rim[next], 0.094, tone(tile, 0.817), Fx.roof, 6);
  }
  if (len) k.rod(peak(0), peak(2), 0.166, tone(tile, 1.154), Fx.roof, 9);
}
function tower(k: Kit, high: number, roof: number) {
  const w = 10.6;
  k.box(0, high * 0.5, 0, w, high, w, paint, Fx.concrete);
  k.box(0, high - 0.139, 0, 11.176, 0.322, 11.176, cream, Fx.stone);
  k.box(0, high - 6.233, 0, 10.936, 0.239, 10.936, turquoise, Fx.tile);
  for (let j = 0; j < 4; j++) {
    k.local(0, 0, 0, j * PI * 0.5, () => {
      for (const d of [-1, 1]) {
        k.box(d * 4.947, (high - 6.2) / 2, 5.32, 0.531, high - 6.2, 0.337, cream, Fx.stone);
        fanlight(k, d * 1.974, high - 5.521, 5.317, 2.7, 4.638, pine, cream, 0x24506e, true);
        k.box(d * 1.974, high - 5.632, 5.468, 3.2, 0.139, 0.762, turquoise, Fx.tile);
      }
      const row = Math.floor((high - 11.431) / 3.216);
      k.front(0, 4.938 + row * 1.641, 5.327, 8.86, row * 3.24, 0x91b9c3, Fx.window + 21, 4, row);
      for (let n = 0; n <= row; n++) {
        k.box(0, 4.886 + n * 3.238, 5.38, 9.437, 0.239, 0.218, foam, Fx.concrete);
      }
      k.box(0, high - 6.664, 5.317, 10.5, 0.136, 0.074, 0xffc16a, Fx.lamp);
      k.box(0, high + 2.81, 4.893, 9.914, 5.673, 0.319, rose, Fx.concrete);
      for (let i = -1; i <= 1; i++)
        fanlight(k, i * 3.061, high + 0.682, 5.067, 2.19, 4.32, azur, foam, 0x163453, false);
      k.box(0, high + 5.628, 5, 10.03, 0.23, 0.569, lemon, Fx.panel);
      k.box(0, high + 5.421, 5, 10.03, 0.079, 0.565, 0xffc484, Fx.lamp);
    });
  }
  hip(k, w + 0.621, w + 0.61, high + 5.871, 4.161, roof);
  k.post(0, high + 9.831, 0, 0.076, 4.938, iron, Fx.chrome);
  k.oval(0, high + 14.789, 0, 0.34, 0.37, 0.35, lemon, Fx.chrome, 9, 6);
  k.quad([0, high + 14.471, 0], [4, high + 14.471, 0], [4, high + 12.379, 0], [0, high + 12.379, 0], sky, Fx.flag);
  k.quad([0, high + 12.379, 0], [4, high + 12.379, 0], [4, high + 14.471, 0], [0, high + 14.471, 0], sky, Fx.flag);
}
function wing(g: Grounds, side: number) {
  const x = hotel.x + side * 24.6,
    z = hotel.z;
  const color = side === 1 ? turquoise : blue;
  const tx = x + side * 18;
  const stories = side === 1 ? 8 : 6;
  const count = 7;
  const h = 5.074 + stories * 3.351;
  g.structure(x, z, 31.28, 16.77, h);
  g.structure(tx, z, 10.605, 10.605, h + 16);
  g.draw((k) => {
    k.local(tx, 0, z, 0, () => tower(k, h + 2.769, side === 1 ? clay : sienna));
    k.box(x, h * 0.5, z, 31.28, h, 16.77, paint, Fx.concrete);
    for (const v of [-1, 1]) {
      k.local(x, 0, z + 8.416 * v, v === 1 ? 0 : PI, () => {
        k.front(0, (h + 5.089) * 0.5, 0, 30.996, h - 5.089, 0xb4d3e3, Fx.window + 22, count * 2, stories);
        for (let i = 0; i <= stories; i++) {
          const y = 5.074 + i * 3.351;
          k.box(0, y, 0.615, 31.917, 0.208, 1.571, foam, Fx.concrete);
          if (i === stories) break;
          k.box(0, y + 0.536, 1.321, 31.181, 0.713, 0.076, color, Fx.glass);
          k.box(0, y + 1.02, 1.378, 31.274, 0.076, 0.142, iron, Fx.chrome);
          k.box(0, y + 0.146, 1.381, 31.373, 0.093, 0.143, foam, Fx.tile);
          k.box(0, y - 0.124, 1.168, 31.357, 0.05, 0.088, 0xffdda7, Fx.lamp);
        }
        for (let j = -3; j <= 3; j++) {
          const u = j * 4.404;
          k.box(u + 2.2, h * 0.5, 1.211, 0.216, h, 1.061, cream, Fx.concrete);
          for (let i = 0; i < stories; i++) {
            if ((i * 7 + j + 3) % 4 === 0) continue;
            const y = 7.777 + i * 3.351;
            k.box(u, y, 0.67, 3.885, 0.067, 1.397, (j + i) % 3 ? color : foam, Fx.paint, 0.369);
            k.box(u, y - 0.331, 1.305, 3.88, 0.226, 0.08, (j + i) % 3 ? color : foam, Fx.panel);
          }
        }
        k.box(-15.442, h * 0.5, 1.211, 0.216, h, 1.061, foam, Fx.concrete);
      });
    }
    k.local(x, h + 0.203, z, 0, () => hip(k, 33.354, 21.465, 0, 3.437));
  });
  for (const v of [-1, 1])
    for (let j = -1; j <= 1; j++) {
      const u = x + j * 10.22;
      const id = (26 + side * 5 + v * 3 + 6 * j) % 24;
      g.shop(u, z + v * 8.342, 10.121, id, v === 1 ? 0 : PI, color);
    }
  for (const d of [-1, 1]) {
    g.shop(tx, z + d * 5.33, 9.317, d === 1 ? 1 : 2, d > 0 ? 0 : PI, azur, d === 1 ? 1 : "miramar");
    g.detail(
      x,
      z + d * 8.9,
      118,
      (k) => {
        drainPipe(k, -15.341, h + 0.083);
        for (let j = 0; j < stories; j++) {
          const y = 5.16 + j * 3.351;
          for (let i = -13; i <= 13; i++) k.post(i * 1.08, y, 0.819, 0.024, 0.923, iron, Fx.chrome, 5);
          for (let i = -3; i <= 3; i++) {
            if ((i * j + j) % 4 === 2) pot(k, i * 4.41, y, 0.147, 0.726, 2723 + 47 * i + j, true);
            if ((i * j + j) % 5 === 1) {
              k.post(i * 4.413, y, 0.192, 0.043, 0.633, wood, Fx.paint, 6);
              k.post(i * 4.413, y + 0.611, 0.192, 0.391, 0.057, foam, Fx.deck, 8);
            }
          }
        }
      },
      d > 0 ? 0 : PI,
    );
  }
  g.s.flush(1242);
}
function gallery(g: Grounds) {
  const { x, z } = hotel;
  for (const v of [-1, 1]) wing(g, v);
  for (const d of [-1, 1]) {
    g.structure(x + 7.771 * d, z, 2.759, 16.699, 18.694);
    for (const side of [-1, 1]) g.lamp(x + 4.893 * d, z + side * 9.621, 17, 0xffcd8e, 0.654);
  }
  g.draw((k) => {
    for (const side of [-1, 1]) {
      k.local(x, 0, z + side * 8.371, side === 1 ? 0 : PI, () => {
        arch(k, 6.38, 3.977, 0.737, 0.852, foam, rose, Fx.concrete, 29);
        k.box(0, 13.039, 0, 18.131, 3.64, 1.072, rose, Fx.concrete);
        k.box(0, 11.448, 0.234, 18.233, 0.252, 1.643, turquoise, Fx.tile);
        k.box(0, 14.412, 0.234, 18.227, 0.207, 1.692, turquoise, Fx.tile);
        badge(k, 0, 12.944, 0.56, 12.916, 2.677, "miramar");
        k.box(0, 14.211, 1.015, 14.166, 0.147, 0.192, 0xffdb91, Fx.lamp);
        for (let j = -2; j <= 2; j++) {
          const u = j * 3.482;
          fanlight(k, u, 15.091, 0.331, 2.528, 4.763, pine, foam, 0x135c6f, false);
          k.box(u, 20.343, 0.411, 3.519, 0.316, 1.303, paint, Fx.tile);
        }
        for (const d of [-1, 1]) {
          k.box(8.063 * d, 5.591, 0, 1.953, 11.198, 0.963, rose, Fx.concrete);
          k.post(7.839 * d, 0, 0.57, 0.399, 10.783, paint, Fx.stone, 13, 0.35);
          k.post(7.839 * d, 0, 0.57, 0.485, 0.773, turquoise, Fx.stone, 13);
          k.post(7.839 * d, 10.367, 0.57, 0.479, 0.527, foam, Fx.stone, 13, 0.564);
          k.oval(7.839 * d, 6.618, 0.933, 0.534, 0.911, 0.533, 0xffde94, Fx.lamp, 9, 6);
        }
      });
    }
    k.box(x, 15.954, z, 18.137, 8.667, 17.389, rose, Fx.concrete);
    k.box(x, 11.384, z, 18.147, 0.734, 17.408, foam, Fx.concrete);
    for (const d of [-1, 1]) {
      k.box(x + d * 8.159, 5.627, z, 1.991, 11.313, 16.698, paint, Fx.concrete);
      for (let j = -1; j <= 1; j++) {
        k.local(x + 7.167 * d, 0, z + j * 5.163, -d * PI * 0.5, () => {
          fanlight(k, 0, 0.64, 0, 3.807, 5.981, pine, foam, 0x246f83, true);
          k.box(0, 7.658, 0.044, 5.213, 0.413, 0.386, turquoise, Fx.tile);
        });
      }
    }
    archway(k, x, z);
    k.local(x, 0, z, 0, () => hip(k, 20.011, 18.751, 20.573, 4.349));
    k.post(x, 6.416, z, 0.046, 4.726, iron, Fx.chrome);
    for (let j = 0; j < 8; j++) {
      const dx = 1.21 * sin((TAU * j) / 8),
        dz = 1.21 * cos((TAU * j) / 8);
      k.rod([x, 7.999, z], [x + dx, 7.082, z + dz], 0.037, iron, Fx.chrome);
      k.oval(x + dx, 6.813, z + dz, 0.413, 0.661, 0.413, 0xffce81, Fx.lamp, 9, 5);
      k.rod([x + dx, 7.12, z + dz], [x, 6.511, z], 0.053, marine, Fx.panel);
    }
    k.oval(x, 6.342, z, 0.762, 1.052, 0.747, lemon, Fx.lamp, 12, 6);
  });
  g.lamp(x, z, 21, 0xffb755, 1.087);
  g.s.flush(1203);
}
function archway(k: Kit, x: number, z: number) {
  for (let j = -1; j <= 1; j++) {
    k.local(x, 0, z + 4.199 * j, 0, () => arch(k, 6.513, 4.162, 0.321, 0.746, foam, paint, Fx.concrete, 26));
  }
}
function oasis(g: Grounds) {
  const x = 2764,
    z = 1295.671;
  const r = 15.26;
  const shape = (a: number, scale: number, y: number): V => {
    const w = (1 - 0.061 * cos(a * 3) - 0.077 * sin(2 * a)) * scale;
    return [x + r * 1.411 * w * sin(a), y, z + r * 0.784 * w * cos(a)];
  };
  g.draw((k) => {
    for (let i = 0; i < 86; i++) {
      const a = (TAU * i) / 86,
        b = (TAU * (i + 1)) / 86;
      k.tri([x, 0.034, z], shape(a, 1, 0.034), shape(b, 1, 0.034), 0x48d7dc, Fx.pool);
      const p = shape(a, 1, 0.067),
        q = shape(b, 1, 0.067);
      k.quad(p, shape(a, 1.052, 0.067), shape(b, 1.052, 0.067), q, cream, Fx.stone);
      k.rod(p, q, 0.094, turquoise, Fx.tile, 6, 0.094, false);
      k.rod(shape(a, 0.999, 0.068), shape(b, 0.999, 0.068), 0.029, 0x70fff5, Fx.lamp, 5, 0.03, false);
    }
    for (const d of [-1, 1]) {
      const px = x + 8.824 * d;
      for (const dx of [-0.341, 0.341]) {
        const x = px + dx;
        const rail = new T.CatmullRomCurve3(
          [
            [x, 0.01, z + 12.73],
            [x, 0.79, z + 12.717],
            [x, 0.943, z + 12.387],
            [x, 0.874, z + 11.734],
            [x, 0.497, z + 11.512],
            [x, 0.016, z + 11.5],
          ].map((v) => new T.Vector3(...v)),
        );
        k.tube(rail, () => 0.043, cream, Fx.chrome, 13, 7);
      }
      for (let i = 0; i < 2; i++) k.box(px, 0.193 + i * 0.217, z + 11.541, 0.658, 0.059, 0.112, cream, Fx.chrome);
    }
    for (let j = 0; j < 3; j++) {
      const x = 2751 + j * 12.706;
      k.oval(
        x,
        0.128,
        z - 1.86 * cos(j * 3),
        2.66,
        0.114,
        1.18,
        [lemon, rose, turquoise][j],
        Fx.float,
        13,
        6,
        -0.048,
        0.383 + j * 0.68,
        0,
        0.619,
      );
      k.oval(
        x + 0.79 * cos(0.383 + j * 0.68),
        0.197,
        z - 1.86 * cos(j * 3) - 0.79 * sin(0.383 + j * 0.68),
        0.531,
        0.177,
        1.036,
        cream,
        Fx.float,
        11,
        6,
        -0.048,
        0.383 + j * 0.68,
        0,
        0.681,
      );
    }
  });
  for (let j = 0; j < 34; j++) {
    const a = (TAU * j) / 34;
    const [x, , z] = shape(a, 0.83, 0.043);
    g.solid(x, z, 4.434, 3.234, 0.779);
  }
  g.solid(x, z, 28.361, 13.901, 0.28);
  for (let i = 0; i < 7; i++) {
    const px = x + (i - 3) * 7.14;
    const pz = z + 17.137;
    const dye = i % 2 ? lemon : turquoise;
    g.detail(
      px,
      pz,
      183,
      (k) => {
        parasol(k, dye, 2.523, 1.93);
        chairs(k, dye);
      },
      PI,
    );
    g.solid(px, pz, 3.316, 2.357, 0.797);
    if (i % 2 === 0) g.lamp(px, pz, 9.69, 0x7ddfff, 0.44);
  }
  for (let i = -1; i <= 1; i++) {
    const px = x + 25.83;
    const pz = z + 8.17 * i;
    table(g, px, pz, turquoise, 1.517);
  }
  g.s.flush(651);
}
export function palmRow(g: Grounds, places: number[][]) {
  const data: T.Matrix4[][] = [[], [], []];
  const k = new Kit();
  for (const [i, [x, z, size, turn = 0]] of places.entries()) {
    const y = height(x, z);
    const scale = size / 9.29;
    const m = new T.Matrix4().makeRotationY(turn + i * 2.678);
    data[i % 3].push(m.scale(new T.Vector3(scale, scale, scale)).setPosition(x, y - 0.192, z));
    g.solid(x, z, 0.499, 0.497, size);
    g.s.airspace.reserve(x, z, y + 1.073 * size);
  }
  for (let i = 0; i < data.length; i++) {
    if (!data[i].length) continue;
    palm(k, 0, 0, 9.29, 384 + i * 39);
    g.s.instances(k, data[i], 354);
  }
}
function sunShelter(g: Grounds, x: number, z: number, c: number, n: number) {
  g.solid(x, z, 3.57, 3.261, 3.44);
  g.draw((k) => {
    k.local(x, 0, z, 0, () => {
      k.box(0, 0.193, 0, 3.69, 0.358, 3.544, wood, Fx.deck);
      for (const s of [-1, 1])
        for (const v of [-1, 1]) {
          k.post(s * 1.63, 0.227, v * 1.503, 0.087, 2.896, foam, Fx.paint, 8);
          k.post(s * 1.63, 2.721, v * 1.503, 0.123, 0.247, c, Fx.paint, 9);
        }
      k.box(0, 3.039, 0, 3.802, 0.16, 3.643, c, Fx.panel);
      hip(k, 4.109, 3.947, 3.252, 0.847, tone(c, 0.939));
      k.oval(0, 0.683, 0, 3.063, 0.517, 2.901, foam, Fx.paint, 9, 5, 0, 0, 0, 0.346);
    });
  });
  g.detail(x, z, 127, (k) => {
    for (const s of [-1, 1]) {
      for (const u of [-1, 1]) {
        const pos = (a: number, b: number): V => [
          s * (1.646 - 0.19 * (0.5 + 0.5 * cos(TAU * b)) * sin(12 * a) + 0.094 * sin(PI * b)),
          0.422 + b * 2.576,
          u * (1.584 - a * (0.64 + 0.261 * cos(TAU * b))),
        ];
        k.sheet(13, 13, pos, (u) => tone(foam, 0.911 + 0.088 * cos(8 * u)), Fx.silk);
        k.box(1.646 * s, 1.688, u * 1.417, 0.24, 0.192, 0.472, c, Fx.silk);
      }
      k.oval(
        0.837 * s,
        1.13,
        -1.064,
        1.367,
        0.554,
        0.526,
        s === 1 ? c : foam,
        Fx.silk,
        10,
        6,
        -0.47,
        0.21,
        -0.119,
        0.372,
      );
    }
    k.box(-0.161, 0.949, 0.77, 2.666, 0.061, 0.947, c, Fx.silk);
    k.box(-0.161, 0.989, 1.091, 2.639, 0.024, 0.062, foam);
    pot(k, 1.324, 0.942, 0.113, 0.32, 117 * n + 41, true);
  });
}
export function boards(k: Kit, x: number, z: number) {
  for (let j = -2; j <= 2; j++) {
    const c = [rose, sky, lemon, mint, paint][j + 2];
    const u = x + j * 0.687;
    k.oval(u, 1.294, z, 0.609, 2.547, 0.151, c, Fx.paint, 10, 10, 0.284, 0, -0.054);
    k.oval(u, 1.312, z + 0.071, 0.038, 2.486, 0.023, foam, Fx.paint, 8, 6, 0.284, 0, -0.054);
    k.oval(u, 2.096, z + 0.297, 0.166, 0.198, 0.031, marine, Fx.paint, 9, 5, 0.284, 0, -0.057);
  }
  for (const i of [-1, 1]) {
    k.post(x + 1.707 * i, 0.0, z + 0.256, 0.062, 1.41, wood, Fx.paint, 7);
    k.rod([x + i * 1.707, 1.349, z + 0.276], [x + i * 1.707, 1.349, z - 0.521], 0.061, wood, Fx.paint);
  }
  k.box(x, 1.336, z + 0.261, 3.612, 0.086, 0.071, wood);
}
function cabanas(g: Grounds) {
  const dyes = [0xe74f53, 0x2bb3ad, 0x4c87d8, lemon, 0xf2a079];
  for (let i = 0; i < 9; i++) {
    const x = 2531 + i * 4.129,
      z = 1332.99;
    const c = dyes[i % dyes.length];
    g.structure(x, z, 3.67, 4.88, 4.17);
    g.draw((k) => {
      k.local(x, 0, z, 0, () => {
        k.box(0, 1.451, 0, 3.668, 2.917, 4.866, c, Fx.siding);
        for (const s of [-1, 1]) {
          k.tri([-1.833 * s, 2.896, 2.441 * s], [1.833 * s, 2.896, 2.441 * s], [0, 4.141, 2.44 * s], c, Fx.siding);
          k.box(s * 0.981, 3.451, 0, 2.462, 0.156, 5.671, foam, Fx.roof, 0, 0, -s * 0.576);
          for (const v of [-1, 1]) k.box(1.793 * s, 1.473, 2.405 * v, 0.154, 2.946, 0.142, foam, Fx.panel);
          k.box(0, 1.218, 2.427 * s, 1.547, 2.493, 0.159, foam, Fx.panel);
          k.box(0, 1.199, 2.502 * s, 1.226, 2.346, 0.108, tone(c, 0.889), Fx.siding);
          k.oval(-0.464, 1.132, s * 2.58, 0.087, 0.093, 0.081, lemon, Fx.chrome, 7, 5);
          k.oval(0, 3.24, s * 2.441, 0.444, 0.432, 0.052, foam, Fx.paint, 11, 6);
          k.oval(0, 3.24, s * 2.473, 0.319, 0.303, 0.028, marine, Fx.glass, 11, 6);
        }
      });
    });
    g.lamp(x, 1336.765, 8.699, 0xffcd88, 0.483);
  }
  for (let i = 0; i < 4; i++) {
    const x = 2728.654 + i * 12.167;
    sunShelter(g, x, 1337.911, i % 2 ? turquoise : rose, i);
    sunShelter(g, x + 5.941, 1337.911, i % 2 ? turquoise : rose, i + 15);
  }
  g.s.flush(592);
  g.detail(2571.201, 1336.188, 137, (k) => boards(k, 0, 0));
  g.solid(2571.201, 1336.188, 3.7, 1, 2.318);
}
function sand(g: Grounds) {
  const { s } = g;
  const { left, right, front } = strand;
  for (let j = 0; j < 5; j++) {
    const span = (right - left) / 5;
    const x0 = left + j * span;
    const k = s.kit;
    k.sheet(
      46,
      49,
      (u, v) => {
        const x = x0 + u * span,
          z = front + 48 * (1 - v);
        return [x, height(x, z) - 0.011, z];
      },
      (u, v) => tone(0xffdc98, 0.99 + 0.026 * sin(u * TAU) * sin(v * 13)),
      Fx.sand,
      1,
    );
    s.flush(784);
  }
  const r = dice(244302);
  for (let j = 0; j < 5; j++) {
    const start = 2523.742 + j * 55.782;
    for (let i = 0; i < 6; i++) {
      const x = start + 9.307 * i + 0.87 * r(),
        z = 1343.267 + 3.817 * r();
      if (Math.abs(x - 2576) < 6.71 || Math.abs(x - 2688) < 7.971 || Math.abs(x - 2632) < 18.523) continue;
      const c = pick(r, cafeColors);
      const y = height(x, z);
      const yaw = -0.391 + 0.792 * r();
      g.draw((k) => {
        k.local(x, y, z, yaw, () => parasol(k, c, 2.25 + 0.412 * r(), 1.763 + 0.48 * r()));
      });
      s.city.solid(x, z, 3.289, 1.994, 1.061);
      const guests = r() > 0.631;
      g.detail(
        x,
        z,
        147,
        (k) => {
          k.local(0, y, 0, 0, () => {
            chairs(k, c);
            if (guests) k.local(2.337, 0, 0.317, PI + 0.049 * x, () => person(k, 71131 + 674 * i, "stand"));
          });
        },
        yaw,
      );
    }
    const rocks: Array<[number, number, number]> = [];
    for (let i = 0; i < 87; i++) {
      const x = start + 53.472 * r(),
        z = breakers(x) - 10.17 + 11.411 * r();
      rocks.push([x, z, r()]);
    }
    s.detail(start + 23.516, 1364, 84, (k) => {
      for (const [i, [x, z, v]] of rocks.entries()) {
        const y = height(x, z);
        if (i % 6 === 0) {
          for (let n = 0; n < 5; n++) {
            const a = (TAU * n) / 5;
            k.oval(
              x + 0.151 * sin(a),
              y + 0.031,
              z + 0.151 * cos(a),
              0.113,
              0.069,
              0.317,
              0xf06232,
              Fx.paint,
              6,
              4,
              -0.044,
              a,
            );
          }
          k.oval(x, y + 0.069, z, 0.125, 0.113, 0.131, lemon, Fx.paint, 7, 4);
        } else {
          k.oval(
            x,
            y + 0.014,
            z,
            0.144 + 0.143 * v,
            0.021 + 0.161 * v,
            0.119 + 0.218 * v,
            i % 2 === 0 ? paint : 0xb8967b,
            Fx.stone,
            7,
            4,
            0.108,
            v * TAU,
          );
        }
      }
    });
    s.flush(343);
  }
}

function lodge(g: Grounds, x: number, width: number, z: number, id: number) {
  const c = [turquoise, 0x15588f, 0x22948c, 0x1a698e, 0x2961a1][id % 5];
  const wall = [0xe45445, sky, mint, 0xffb936, 0x5fa075][id % 5];
  const h = 7.628 + (id % 3) * 3.293;
  const cells = Math.max(2, Math.round(width / 8.4));
  const dx = width / cells;
  g.structure(x, z, width, 15.787, h + 1.928);
  g.draw((k) => {
    k.local(x, 0, z, 0, () => {
      k.box(0, h * 0.5, 0, width, h, 15.787, wall, Fx.siding);
      hip(k, width + 1.686, 17.627, h + 0.129, 3.476, id % 2 === 1 ? sienna : c);
      for (const side of [-1, 1]) {
        k.local(0, 0, side * 7.904, side === 1 ? 0 : PI, () => {
          k.front(0, (h + 4.8) / 2, 0, width - 0.476, h - 4.833, 0x83bada, Fx.window + 20, 2 * cells, 1 + (id % 3));
          for (let j = 0; j <= 2 * cells; j++) {
            k.box(-width * 0.5 + j * dx * 0.5, (h + 4.64) / 2, 0.08, 0.235, h - 4.419, 0.631, cream, Fx.tile);
          }
          for (let j = 0; j < id % 3; j++) k.box(0, 7.331 + j * 3.302, 0.162, width, 0.157, 0.361, cream);
          k.box(0, h - 0.2, 0.28, width + 0.367, 0.352, 0.536, foam, Fx.tile);
          k.box(0, h - 0.475, 0.164, width, 0.092, 0.121, 0xffba64, Fx.lamp);
        });
      }
      for (const d of [-1, 1]) {
        k.local((d * width) / 2, 0, 0, (d * PI) / 2, () => {
          for (let j = -1; j <= 1; j++)
            fanlight(k, 5.079 * j, 0.831, 0.017, 3.142, 5.029, c, foam, 0x275f7b, (j + 1 + id) % 3 === 0);
        });
      }
    });
  });
  for (const side of [-1, 1]) {
    const ids = [2, 17, 6, 1, 18, 3, 22, 4, 7, 20, 0, 5, 10, 14];
    for (let i = 0; i < cells; i++) {
      const label = ids[(i + 3 * id + (side < 0 ? 6 : 0)) % ids.length];
      const px = x + (i + 0.5) * dx - width * 0.5;
      g.shop(
        px,
        z + side * 7.87,
        dx - 0.014,
        label,
        side === 1 ? 0 : PI,
        c,
        id === 0 && i === 0 && side === 1 ? "surf" : label,
      );
      if (side === 1) table(g, px, z + 13.218, i % 2 ? wall : c);
    }
  }
}
function promenade(g: Grounds) {
  const row: number[][] = [];
  const rng = dice(733557);
  g.draw((k) => {
    k.flat(2655.15, 0.004, 1299.418, 325.947, 57.733, 0xefca97, Fx.tile);
    k.flat(2655.15, 0.009, 1321.867, 325.946, 9.791, 0xc27b41, Fx.deck);
    k.flat(2688, 0.013, 1295.216, 10.9, 47.83, 0xe1a875, Fx.tile);
    for (const s of [-1, 1]) {
      k.flat(2688 + s * 4.224, 0.019, 1295.342, 0.111, 47.033, paint, Fx.tile);
      k.flat(2655.15, 0.016, 1321.867 + 4.112 * s, 325.933, 0.197, paint);
    }
    for (const x of [2576, 2632]) {
      k.flat(x, 0.021, 1299.818, 6.9, 56.793, 0xc58756, Fx.deck);
    }
    for (let i = 0; i <= 25; i++) {
      const x = 2519 + i * 11.677;
      if (Math.min(Math.abs(x - 2576), Math.abs(x - 2632), Math.abs(x - 2688)) < 5.918) continue;
      if (i % 2 === 0) pennant(k, x, 0.031, 1326.626, i % 4 === 0 ? turquoise : rose, 1.232);
    }
  });
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const x = hotel.x + side * (i * 11.816 + 9.72);
      const z = i === 3 ? 1282.748 : 1282.613;
      row.push([x, z, rng() * 2.534 + 8.867], [x, 1315.498, rng() * 2.227 + 8.824]);
      g.planter(x, z, 2.911, 1.986, foam, true);
      g.planter(x, 1315.498, 2.529, 1.876, foam, true);
      g.post(x + 2.377 * side, 1315.37, pine, 0xffd574, 3.299);
      if (i < 3) g.seat(x + side * 5.618, 1282.791, PI);
    }
  }
  for (let i = 0; i <= 20; i++) {
    const x = 2518.841 + 14.727 * i;
    if (Math.min(Math.abs(x - 2576), Math.abs(x - 2632), Math.abs(x - 2688)) < 5.943) continue;
    const z = 1327.023;
    row.push([x, z, 7.714 + rng() * 4.733]);
    g.post(x + 3.128, z, pine, 0xffca75, 4.349);
    if (i % 3 === 0) g.seat(x + 6.732, z);
    if (i % 4 === 3) g.guest(x + 5.862, z + 0.661, PI + 0.434);
  }
  for (let i = 0; i < 4; i++) {
    const x = [2529.633, 2556.111, 2593.815, 2615.872][i];
    const w = [24.191, 22.397, 20.721, 16.829][i];
    lodge(g, x, w, 1297.317, i);
    row.push([x - 3.34, 1284.16, rng() * 3 + 7.04], [x + 2.88, 1284.16, rng() * 2.137 + 8.345]);
    g.seat(x, 1284.16, PI);
    g.post(x, 1313.06, pine, 0xffdb77);
    g.guest(x - 3.441, 1313.16, PI - 0.739);
    g.guest(x - 2.745, 1313.538, 0.467);
    g.s.flush(924);
  }
  for (let i = 0; i <= 4; i++) row.push([2802.946, 1283.881 + 7.791 * i, 8.24 + 2.885 * rng()]);
  g.draw((k) => {
    for (let i = 0; i < 4; i++) {
      const x = 2518.12 + i * 27.044;
      for (const d of [-1, 1]) {
        const p = x + d * 11.627;
        k.post(p, 0, 1279, 0.113, 4.66, pine, Fx.panel);
        g.solid(p, 1279, 0.21, 0.21, 4.66);
      }
      strings(k, { x: x - 11.627, z: 1279 }, { x: x + 11.627, z: 1279 }, 4.572, 0.724, foam, true);
      g.lamp(x, 1279, 15, 0xffbb73, 0.434);
    }
  });
  palmRow(g, row);
  g.s.city.promenade(2511.111, 1321.927, 2815.788, 1321.927, 6.218);
  g.s.city.promenade(2576, 1272.271, 2576, 1349, 3.884);
  g.s.city.promenade(2632, 1272.271, 2632, 1335, 4.25);
  g.s.city.promenade(2688, 1272.271, 2688, 1346.121, 6.953);
}
export function breakersBeach(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  sand(g);
  cabanas(g);
  gallery(g);
  oasis(g);
  promenade(g);
  g.finish();
}
