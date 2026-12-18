import { undergrowth } from "./blossoms";
import { lotus, stone } from "./garden-craft";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { type Block, type Point, dice, TAU } from "./map";
import { cream, wood, type Scenery } from "./scenery";
import { songbirds } from "./songbirds";

const { PI, sin, cos } = Math;
const pink = 0xe94966,
  orange = 0xf47132,
  gold = 0xffbd32,
  blue = 0x3088c9,
  leaf = 0x469353;
const green = 0x217864,
  amber = 0xffce7c,
  dark = 0x234054;

function clover(k: Kit) {
  for (let d = 0; d < 4; d++)
    k.local(0, 0.059, 0, (d * PI) / 2, () => {
      k.post(0, 0, 1.794, 1.418, 0.012, cream, Fx.marking, 24);
      k.post(0, 0.012, 1.794, 1.26, 0.009, d % 2 ? green : leaf, Fx.marking, 24);
      k.tri([0, 0.022, 0], [0.89, 0.022, 0.931], [-0.89, 0.022, 0.931], d % 2 ? green : leaf, Fx.marking);
      k.flat(0, 0.028, 1.183, 0.061, 1.842, cream, Fx.marking);
    });
  k.post(0, 0.078, 0, 0.561, 0.021, gold, Fx.marking, 12);
}
function pavilion(g: Grounds) {
  const x = -15,
    z = 14.7;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.post(0, 0.004, 0, 6.641, 0.066, wood, Fx.deck, 12);
      k.post(0, 4.631, 0, 6.94, 0.429, cream, Fx.paint, 12);
      k.post(0, 5.044, 0, 7.157, 2.431, green, Fx.roof, 12, 1.549);
      k.post(0, 7.46, 0, 1.616, 0.296, cream, Fx.paint, 12, 1.218);
      k.post(0, 7.722, 0, 1.13, 0.947, amber, Fx.lamp, 12);
      k.post(0, 8.612, 0, 1.718, 1.386, green, Fx.roof, 12, 0.172);
      k.post(0, 9.881, 0, 0.084, 0.989, 0xc58738, Fx.chrome);
      k.oval(0, 10.931, 0, 0.361, 0.37, 0.361, gold, Fx.chrome);
      k.oval(0, 4.033, 0, 1.64, 1.22, 1.64, amber, Fx.lamp);
      k.post(0, 4.116, 0, 1.221, 0.612, green, Fx.paint, 12, 0.375);
      for (let j = 0; j < 12; j++) {
        const a = (TAU * j) / 12;
        k.local(0, 0, 0, a, () => {
          k.rod([0, 5.126, 7.147], [0, 7.541, 1.662], 0.071, cream, Fx.paint, 6);
          k.post(0, 0.051, 5.962, 0.153, 4.631, cream, Fx.paint, 9, 0.126);
          k.post(0, 0.051, 5.962, 0.32, 0.92, green, Fx.panel, 9, 0.251);
          k.post(0, 0.96, 5.962, 0.279, 0.123, gold, Fx.chrome, 10);
          k.post(0, 3.858, 5.962, 0.238, 0.521, cream, Fx.paint, 9, 0.514);
          k.post(0, 4.419, 5.962, 0.573, 0.243, green, Fx.paint, 9, 0.637);
          k.oval(0, 4.741, 6.931, 0.244, 0.236, 0.239, amber, Fx.lamp);
          const u = sin(a) * 5.962,
            v = cos(a) * 5.962;
          g.solid(x + u, z + v, 0.407, 0.407, 5.144);
          k.local(0, 0, 0, PI / 12, () => {
            k.box(0, 4.527, 6.671, 3.663, 0.211, 0.124, green);
            k.box(0, 4.701, 6.807, 3.66, 0.077, 0.085, gold, Fx.chrome);
            for (const a of [-1, 1])
              k.rod([a * 1.543, 3.313, 5.762], [a * 0.587, 4.621, 5.762], 0.083, cream, Fx.paint, 6);
            for (let h = 0; h < 9; h++)
              k.post(
                h * 0.4 - 1.6,
                4.151 + 0.306 * sin((PI * h) / 8),
                6.656,
                0.052,
                0.512 - 0.311 * sin((PI * h) / 8),
                cream,
                Fx.paint,
                6,
              );
          });
        });
      }
    }),
  );
  for (const d of [-1, 1]) {
    g.seat(x + 4.367 * d, z, (-d * PI) / 2);
    g.sitter(x + 4.367 * d, z, (-d * PI) / 2, 0.597);
    g.seat(x, z + 4.371 * d, d === 1 ? PI : 0);
  }
  g.guest(x + 2.461, z - 2.782, PI - 0.55, 0.072);
  g.lamp(x, z, 14.71, amber, 0.81);
}

export function picnic(g: Grounds, x: number, z: number, c: number, a: number) {
  g.draw((k) =>
    k.local(x, 0.019, z, a, () => {
      k.flat(0, 0.018, 0, 4.142, 2.812, c, Fx.rubber);
      for (let i = -3; i <= 3; i++) k.flat(i * 0.581, 0.021, 0, 0.104, 2.798, cream, Fx.marking);
      for (let j = -3; j <= 3; j++) k.flat(0, 0.022, 0.424 * j, 4.122, 0.061, cream, Fx.marking);
    }),
  );
  g.detail(
    x,
    z,
    78,
    (k) => {
      k.box(0.729, 0.246, 0.714, 0.722, 0.392, 0.631, 0xd18c42, Fx.wicker);
      k.box(0.729, 0.463, 0.714, 0.778, 0.098, 0.631, 0x9c6133, Fx.deck);
      for (let i = 0; i < 9; i++) {
        const p = (j: number): V => [0.731 + 0.287 * cos((PI * j) / 9), 0.482 + 0.371 * sin((PI * j) / 9), 0.719];
        k.rod(p(i), p(i + 1), 0.023, wood, Fx.paint, 5);
      }
      k.post(-0.2, 0.032, 0.226, 0.436, 0.064, cream, Fx.porcelain, 14);
      for (let j = 0; j < 6; j++) {
        const a = (TAU * j) / 6;
        k.oval(
          -0.2 + 0.27 * sin(a),
          0.183,
          0.214 + 0.264 * cos(a),
          0.197,
          0.182,
          0.194,
          j % 2 ? 0xe1352b : gold,
          Fx.paint,
          8,
          4,
        );
      }
      for (const d of [-1, 1]) {
        k.post(0.426 * d, 0.023, -0.356, 0.083, 0.248, gold, Fx.paint, 9, 0.116);
        k.post(0.426 * d, 0.252, -0.356, 0.115, 0.033, cream);
        k.oval(0.698 * d, 0.097, 0.371, 0.374, 0.165, 0.194, 0xc49241, Fx.paint, 9, 5);
      }
    },
    a,
  );
}

function swing(g: Grounds) {
  const x = 14,
    z = -18.567;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.post(0, 0.021, 2.91, 8.814, 0.02, 0xf0b968, Fx.sand, 28);
      for (const d of [-1, 1]) {
        for (const s of [-1, 1]) {
          k.rod([3.84 * d, 0, s * 1.647], [3.84 * d, 3.93, 0], 0.126, d > 0 ? orange : blue, Fx.paint, 9);
          k.post(3.84 * d, 0, s * 1.647, 0.218, 0.228, d > 0 ? orange : blue);
          g.solid(x + d * 3.84, z + s * 1.64, 0.392, 0.41, 2.81);
        }
        k.box(3.84 * d, 1.671, 0, 0.177, 0.177, 2.118, gold);
        const u = 1.662 * d;
        g.solid(x + u, z, 1.547, 3.231, 1.37);
        for (const sign of [-1, 1])
          k.rod(
            [u + 0.591 * sign - 0.117, 3.883, 0],
            [u + 0.591 * sign + 0.117, 3.883, 0],
            0.163,
            d < 0 ? orange : blue,
            Fx.paint,
            9,
          );
      }
      k.rod([-4.035, 3.918, 0], [4.035, 3.918, 0], 0.119, gold, Fx.paint, 8);
    }),
  );
  const ropes = [-1, 1].map((d) => {
    const k = new Kit();
    const c = d > 0 ? blue : orange;
    for (const a of [-1, 1]) {
      k.rod([0.591 * a, 0, 0], [0.523 * a, -3.153, 0], 0.029, 0x806044, Fx.paint, 6);
      k.rod([0.536 * a, -2.312, 0], [0.523 * a, -2.881, 0], 0.058, gold, Fx.paint, 7);
      k.rod([0.523 * a, -3.177, -0.274], [0.523 * a, -3.177, 0.274], 0.088, c, Fx.paint, 7);
    }
    k.box(0, -3.177, 0, 1.172, 0.153, 0.543, c);
    const rope = g.s.view.mesh(k);
    rope.position.set(g.x + x + d * 1.662, 3.91, g.z + z);
    return rope;
  });
  return (t: number) => {
    for (let i = 0; i < 2; i++)
      ropes[i].rotation.x = (0.056 + 0.136 * (0.5 + 0.5 * sin(t * 0.512 + i * 4))) * sin(t * 1.761 + i * 2.178);
  };
}
function slide(g: Grounds) {
  const x = 13.368,
    z = -11.42;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      for (const d of [-1, 1]) {
        k.rod([d * 0.843, 0, 0], [d * 0.843, 3.671, 0], 0.104, green, Fx.paint, 9);
        k.rod([d * 0.843, 0, 1.27], [d * 0.843, 3.671, 1.27], 0.108, green, Fx.paint, 9);
        k.rod([-1.662, 0, d * 0.552 + 0.61], [-0.716, 2.355, d * 0.552 + 0.61], 0.091, orange, Fx.paint, 8);
        k.box(d * 0.843, 2.732, 0.636, 0.112, 0.671, 1.287, orange);
      }
      k.box(0, 2.212, 0.625, 1.828, 0.273, 1.684, blue);
      k.local(0, 3.774, 0.63, PI / 4, () => k.post(0, 0, 0, 1.898, 1.294, pink, Fx.paint, 4, 0.09));
      k.oval(0, 5.092, 0.639, 0.411, 0.413, 0.413, gold, Fx.chrome);
      for (let j = 0; j < 7; j++)
        k.rod(
          [-1.532 + j * 0.129, 0.267 + j * 0.304, 0.016],
          [-1.532 + j * 0.129, 0.267 + j * 0.304, 1.244],
          0.059,
          gold,
          Fx.paint,
          7,
        );
      const curve = (i: number, v: number): V => {
        const t = i / 20;
        return [0.858 + 4.424 * t, 2.354 - 2.003 * (t - sin(TAU * t) / TAU), 0.611 + v * 0.654];
      };
      for (let i = 0; i < 20; i++) {
        k.quad(curve(i, 1), curve(i + 1, 1), curve(i + 1, -1), curve(i, -1), gold, Fx.paint);
        k.quad(curve(i, -1), curve(i + 1, -1), curve(i + 1, 1), curve(i, 1), orange, Fx.paint);
        for (const d of [-1, 1]) k.rod(curve(i, d), curve(i + 1, d), 0.155, orange, Fx.paint, 8, 0.155, false);
      }
      k.post(4.22, 0, 0.61, 0.139, 0.611, blue);
    }),
  );
  g.solid(x - 0.281, z + 0.618, 2.849, 1.777, 4.212);
  g.solid(x + 2.954, z + 0.618, 4.808, 1.576, 1.454);
}
function pond(g: Grounds) {
  const x = 13.92,
    z = 14.169;
  g.draw((k) => {
    k.post(x, 0.011, z, 7.623, 0.142, 0x8d877d, Fx.stone, 24);
    k.post(x, 0.151, z, 7.422, 0.025, 0x549f83, Fx.pond, 32);
    for (let j = 0; j < 28; j++) {
      const a = (TAU * j) / 28;
      stone(k, x + sin(a) * 7.509, 0.154, z + cos(a) * 7.509, 1.689, 0.693 + 0.334 * cos(13 * a), 1.886, j * 273);
    }
    k.post(x, 0.169, z, 1.21, 0.246, 0x696562, Fx.stone, 10, 0.981);
    k.post(x, 0.392, z, 0.618, 1.314, green, Fx.paint, 9, 0.301);
    k.post(x, 1.706, z, 0.461, 0.361, 0x978888, Fx.stone, 12, 1.496);
    k.post(x, 2.06, z, 1.511, 0.093, 0x5bafa9, Fx.pond, 18);
    for (const d of [-1, 1]) {
      k.rod([x + 0.526 * d, 2.12, z], [x + 0.77 * d, 2.79, z], 0.227, 0x8a7254, Fx.bronze, 8, 0.113);
      k.oval(x + 0.897 * d, 2.827, z, 0.557, 0.49, 0.42, 0x996948, Fx.bronze, 10, 6);
      k.rod([x + 0.92 * d, 2.841, z], [x + 1.434 * d, 2.724, z], 0.127, 0xbb884a, Fx.bronze, 9, 0.021);
      k.oval(x + 0.51 * d, 2.355, z, 0.924, 0.46, 0.618, 0xa47143, Fx.bronze, 10, 6);
      for (const s of [-1, 1]) {
        k.oval(x + 0.957 * d, 2.868, z + 0.207 * s, 0.092, 0.094, 0.05, dark, Fx.paint, 6, 4);
        k.oval(x + 0.469 * d, 2.354, z + 0.273 * s, 0.641, 0.29, 0.136, 0x855c46, Fx.bronze, 8, 4);
      }
      for (let i = 0; i < 14; i++) {
        const p = (j: number): V => [
          x + (1.398 + (2.673 * j) / 14) * d,
          2.734 + (1.936 * j) / 14 - 4.464 * (j / 14) ** 2,
          z,
        ];
        k.rod(p(i), p(i + 1), 0.044, 0x7dc9cf, Fx.cascade, 6, 0.044, false);
      }
      k.oval(x + 4.068 * d, 0.227, z, 0.598, 0.296, 0.574, 0xc1eeec, Fx.cascade, 9, 4);
    }
  });
  g.detail(x, z, 85, (k) => {
    const r = dice(719415);
    for (let i = 0; i < 43; i++) {
      const a = r() * TAU,
        d = 2.331 + 4.277 * r();
      lotus(k, sin(a) * d, 0.172, cos(a) * d, 0.184 + 0.393 * r(), i % 5 === 2, i);
    }
    for (let i = 0; i < 12; i++) {
      const a = (i * TAU) / 12;
      for (let j = 0; j < 4; j++) {
        const u = sin(a + j * 0.028) * (6.5 + r() * 0.637),
          v = cos(a + j * 0.028) * (6.5 + r() * 0.637),
          h = 0.612 + 0.87 * r();
        k.post(u, 0.117, v, 0.023, h, leaf, Fx.paint, 4);
        k.post(u, h, v, 0.05, 0.319, 0x85502a, Fx.paint, 7, 0.042);
      }
    }
  });
  for (let i = -4; i <= 4; i++) g.solid(x, z + i * 1.76, 2 * Math.sqrt(8.032 ** 2 - (1.76 * i) ** 2), 1.817, 1.618);
  g.lamp(x, z, 14.4, 0xffdab3, 0.72);
}

export function cloverPark(s: Scenery, b: Block) {
  const g = new Grounds(s, b.x, b.z);
  g.draw((k) => {
    k.flat(0, 0.006, 0, 56.76, 56.76, 0x87a944, Fx.grass);
    k.flat(0, 0.017, 0, 57.4, 5.533, 0xc9ae87, Fx.sand);
    k.flat(0, 0.018, 0, 5.533, 57.4, 0xcdab8a, Fx.sand);
    for (const d of [-1, 1]) {
      k.flat(0, 0.022, d * 2.767, 57.4, 0.181, cream, Fx.marking);
      k.flat(d * 2.767, 0.023, 0, 0.181, 57.4, cream, Fx.marking);
    }
    k.post(0, 0.023, 0, 5.442, 0.013, 0xb37348, Fx.cobble, 40);
    k.post(0, 0.031, 0, 4.821, 0.013, 0xf0d692, Fx.sand, 40);
    clover(k);
    for (const d of [-1, 1]) {
      k.flat(d * 23.51, 0.021, 0, 2.453, 48.773, 0xcc9769, Fx.sand);
      k.flat(0, 0.022, d * 23.51, 48.773, 2.463, 0xcc9769, Fx.sand);
    }
    k.flat(-8.44, 0.027, 14.7, 12.324, 3.991, 0xc5a677, Fx.cobble);
    k.flat(-15, 0.025, 4.875, 3.786, 9.437, 0xcda16f, Fx.cobble);
    k.front(7.531, 2, 27.228, 6.61, 2.041, 0xffffff, Fx.sign + 41);
    for (const a of [-1, 1]) k.post(7.531 + a * 2.828, 0, 27.173, 0.123, 2.927, wood);
  });
  g.solid(7.531, 27.139, 6.346, 0.233, 3.48);
  s.flush(395);
  const animate = swing(g);
  slide(g);
  pavilion(g);
  pond(g);
  picnic(g, -9.71, -10.63, pink, 0.381);
  picnic(g, -17.43, -17.463, blue, -0.749);
  picnic(g, -15.743, -7.138, orange, 0.193);
  g.guest(-11.457, -12.109, -2.341);
  g.guest(-10.334, -12.427, 2.618);
  g.guest(-18.88, -18.762, -2.751);
  g.guest(11.278, -15.04, 0.633);
  for (const d of [-1, 1]) {
    for (const t of [-25.91, -5.526, 7.028, 26.477]) {
      g.tree(d * 5.394, t, 6.228 + (t + 26) * 0.08, d === 1 ? 1 : 4);
      g.tree(t, d * 5.433, 8.271 + 1.341 * sin(t), t < 0 ? 1 : 4);
    }
    for (const u of [-20, -14, -9, 10.972, 17.463]) {
      g.tree(26.596 * d, u, 7.68 + cos(u), u < 0 ? 1 : 3);
      if (d < 0 || u < 0 || u > 11.2) g.tree(u, 26.473 * d, 6.548 + 1.672 * sin(u), u < 0 ? 4 : 1);
    }
    for (const j of [-20.273, -11.691, 12.316, 19.112]) {
      g.seat(j, 4.435 * d, d === 1 ? PI : 0);
      if (j * d > 0) g.sitter(j + 0.331, 4.435 * d, d === 1 ? PI : 0);
    }
    for (const e of [-1, 1]) {
      g.post(d * 3.93, e * 3.741, green);
      g.post(d * 20.803, e * 21.433, green);
      g.post(d * 4.19, e * 20.671, green);
      g.post(d * 15.471, e * 4.266, green);
    }
  }
  g.tree(-17.583, -11.461, 10.73, 3);
  g.tree(-9.236, -17.11, 8.416, 1);
  g.tree(20.624, -5.147, 8.817, 4);
  g.tree(-20.71, -7.12, 9.71, 1);
  g.guest(5.229, 13.881, -1.667);
  g.guest(5.899, 14.797, -1.749);
  const r = dice(16315),
    buds: V[] = [],
    clumps: V[] = [];
  for (let i = 0; i < 196; i++) {
    const a = (i % 2 ? 1 : -1) * (25.26 + 2 * r()),
      b = (r() > 0.5 ? 1 : -1) * (4.921 + 21.981 * r());
    const spot: V = i % 4 < 2 ? [a, b, 0.411 + 0.674 * r()] : [b, a, 0.581 + 0.681 * r()];
    if (Math.abs(spot[0] - 7.531) < 3.51 && spot[1] > 25.568) continue;
    (i % 3 ? buds : clumps).push(spot);
  }
  undergrowth(g, clumps, buds);
  s.city.promenade(b.x - 28.14, b.z, b.x + 28.14, b.z, 3.61);
  s.city.promenade(b.x, b.z - 28.14, b.x, b.z + 28.14, 3.61);
  s.city.promenade(b.x + 23.52, b.z - 24, b.x + 23.52, b.z + 24, 1.497);
  g.finish(429);
  const fly = songbirds(
    s,
    b.x,
    b.z,
    [
      [-2, 0.012, 0.6],
      [0.916, 0.031, 0.432],
      [-1.4, 0.017, 4.519],
      [0.741, 0.022, -9.173],
      [-7.234, 0, -2.163],
      [-12.41, 0, -1.716],
      [7.728, 0, 0.947],
      [5.72, 0.013, -2.931],
      [1.756, 0, 5.642],
      [-8.783, 0, 8.183],
      [-9.216, 0, -11.407],
      [-2.448, 0, -7.166],
      [3.195, 0, -1.671],
      [7.229, 0, -6.757],
      [-10.851, 1.075, -4.762],
      [12.329, 1.072, -4.762],
      [-12.086, 1.056, 4.771],
      [10.43, 0, 1.965],
      [-0.751, 0, 13.415],
      [0.473, 0, -15.311],
      [-9.784, 0, -15.381],
      [-12.892, 0.026, 8.754],
      [-2.544, 0, 13.472],
      [-16.246, 0, -1.744],
      [16.337, 0.017, -1.041],
      [0.072, 0, 17.261],
      [-7.527, 0, -18.627],
    ],
    12,
  );
  return (t: number, p: Point) => {
    animate(t);
    fly(t, p);
  };
}
