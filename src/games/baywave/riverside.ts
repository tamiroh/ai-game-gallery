import { Fx, tone, type Kit, type V } from "./kit";
import { Grounds } from "./grounds";
import { canals, river, streetLines } from "./eastbank";
import { platforms } from "./transit";
import { marinas } from "./water";
import { dice, TAU } from "./map";
import { type Scenery, cream, iron, lantern } from "./scenery";
import { badge, type Emblem } from "./signs";
import { cafeColors, bollard, kiosk, table, pergola, strings } from "./quayside";
import { pot } from "./architecture";

const spruce = 0x215251,
  brick = 0xb55334,
  lemon = 0xf1b844,
  blue = 0x233857;
const peach = 0xffb357,
  red = 0xb32c25,
  teal = 0x118482;
const labels: Emblem[] = [
  "cafe",
  "tide",
  "tram",
  "noodles",
  "lucky",
  "brass",
  "south",
  "fern",
  "duck",
  "sail",
  "skiff",
  "boxoffice",
];
function pier(z: number, side: number) {
  const north = z < -805;
  const garden = z < -413;
  const middle = z >= -413 && z < 234;
  const jade = z >= 234 && z < 758 && side < 0;
  const c = north ? 0x91845c : garden ? 0x925b46 : middle ? 0x455877 : jade ? 0xb54b33 : 0x417776;
  const tree = north ? (side > 0 ? 5 : 4) : garden ? (side > 0 ? 3 : 0) : jade ? 4 : middle ? 6 : 2;
  const trim = north ? 0x7a5838 : garden ? 0x225962 : jade ? 0xb93723 : middle ? 0x2b4060 : 0x256c69;
  return { c, tree, trim };
}
function lane(k: Kit, x: number, z: number, side: number, width: number, segment: number, tint: number) {
  k.flat(x, 0.014, z, width + 0.737, segment, 0xe1c69c, Fx.concrete);
  k.flat(x, 0.022, z, width, segment, tint, Fx.concrete);
  for (const d of [-1, 1]) {
    k.flat(x + d * (width / 2 - 0.109), 0.032, z, 0.096, segment, cream, Fx.marking);
    k.flat(x + side * 4.847 * d, 0.014, z, 0.183, segment, tone(tint, 0.783));
  }
  const n = Math.max(1, Math.floor(segment / 5.673));
  for (let i = 0; i < n; i++) {
    const center = z + segment * ((i + 0.5) / n - 0.5);
    k.flat(x, 0.033, center, 0.099, 1.936, cream, Fx.marking);
    if (i % 10 !== 2) continue;
    for (const d of [-1, 1]) {
      k.local(x + d * width * 0.231, 0, center, d === 1 ? Math.PI : 0, () => {
        k.flat(0, 0.036, -0.242, 0.164, 1.583, cream, Fx.marking);
        for (const s of [-1, 1]) k.box(0.183 * s, 0.037, 0.291, 0.147, 0.003, 0.78, cream, Fx.marking, 0, -s * 0.591);
      });
    }
  }
}
function restaurant(g: Grounds, side: number, z: number, id: number) {
  const { trim } = pier(z, side);
  const w = 17.416 + (id % 3) * 2.38;
  const x = side * 31.722,
    d = 9.112;
  const high = id % 3 === 1;
  const top = high ? 8.826 : 5.326;
  const roof = high ? blue : id % 2 ? trim : iron;
  const jade = side < 0 && z > 218 && z < 744;
  const label = jade ? (["duck", "fortune", "lucky", "noodles"] as const)[id % 4] : labels[id % labels.length];
  const color = jade ? red : cafeColors[id % 6];
  const angle = (-side * Math.PI) / 2;
  g.structure(x, z, d, w, top + 0.524);
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.box(0, top / 2, 0, w, top, d, high ? 0xad5637 : color, high ? Fx.brick : Fx.siding);
      k.box(0, top - 0.233, 0, w + 0.349, 0.427, d + 0.39, cream, Fx.panel);
      k.box(0, top + 0.138, 0, w + 1.165, 0.394, d + 1.388, roof, Fx.roof);
      k.box(0, top - 0.092, d * 0.5 + 0.462, w + 0.678, 0.091, 0.196, peach, Fx.lamp);
      if (high) {
        for (let i = -2; i <= 2; i++) {
          const x = (i * w) / 5;
          k.front(x, 6.587, d * 0.5 + 0.041, 2.694, 2.263, 0xffe6c4, Fx.window + 18, 1, 1);
          k.box(x, 5.371, d * 0.5 + 0.173, 2.996, 0.186, 0.44, cream, Fx.stone);
          k.box(x, 7.811, d * 0.5 + 0.111, 3.037, 0.172, 0.334, trim);
        }
        k.box(0, 5.045, d * 0.5 + 0.17, w + 0.574, 0.327, 0.713, trim);
        k.box(0, 5.007, -d * 0.5 - 0.146, w + 0.431, 0.253, 0.321, cream);
        k.box(0, top + 1.529, -1.107, w * 0.654, 2.361, 5.423, trim, Fx.siding);
        k.box(0, top + 2.796, -1.107, w * 0.697, 0.278, 5.916, roof);
      }
      for (const t of [-1, 1]) {
        k.local(t * (w / 2 + 0.033), 0, 0, (t * Math.PI) / 2, () => {
          k.box(0, 0.351, 0, d, 0.713, 0.14, trim);
          k.front(0, 2.236, 0.066, 6.221, 2.913, 0xfffee7, Fx.window + (id % 13), 2, 1);
          if (high) k.front(0, 6.567, 0.065, 6.347, 2.327, 0xffeece, Fx.window + ((id + 8) % 15), 2, 1);
          for (let i = -2; i <= 2; i++) k.box(i * 1.548, 2.372, 0.116, 0.09, 3.372, 0.126, trim);
          k.box(0, 3.857, 0.267, 7.041, 0.184, 0.824, cream);
        });
        k.box(t * w * 0.42, top + 1.194, d * 0.479, 0.144, 2.117, 0.163, trim, Fx.chrome);
      }
      k.box(0, top + 1.773, d * 0.417, 8.363, 3.138, 0.316, trim);
      badge(k, 0, top + 1.773, d * 0.417 + 0.191, 8.139, 2.957, label);
    }),
  );
  for (const s of [-1, 1]) {
    const q = z + w * 0.25 * s;
    g.shop(
      x - d * 0.5 * side,
      q,
      w * 0.497,
      jade ? 11 : s > 0 ? [7, 2, 10, 11, 6, 14][id % 6] : [6, 14, 8, 2, 11, 7][id % 6],
      angle,
      trim,
      s === 1 ? label : undefined,
    );
    g.shop(x + d * 0.5 * side, q, w * 0.497, [13, 20, 7, 17, 8][(id + 2 * s) % 5], -angle, roof);
  }
  g.detail(
    x,
    z,
    118,
    (k) => {
      for (let i = -5; i <= 5; i++) {
        if (jade) lantern(k, i * 1.623, 3.02, 6.145, i % 2 === 0 ? 0xed3426 : peach, 0.246);
        else k.box((i * w) / 11, 3.462, 5.457, w / 11, 0.18, 1.743, i % 2 === 0 ? cream : color, Fx.paint, 0.174);
      }
      for (const s of [-1, 1]) {
        pot(k, s * (w * 0.5 - 0.478), 0.032, 5.406, 1.35, id + 104, true);
        k.box(w * 0.489 * s, 2.772, 4.713, 0.247, 5.562, 0.335, trim);
      }
    },
    angle,
  );
  if (id % 2 === 0) g.guest(x - 6.413 * side, z + 3.644, -angle + 0.14);
}
function canopy(g: Grounds, side: number, z: number, seed: number) {
  const x = side * 31.444;
  const angle = (-side * Math.PI) / 2;
  const { trim } = pier(z, side);
  const c = cafeColors[seed % 6];
  const width = 7.392;
  for (const d of [-1, 1]) {
    const id = seed + d;
    kiosk(g, x, z + d * 4.247, angle, id, id % 2 === 0 ? c : teal, id % 3 ? labels[id % labels.length] : 14);
    table(g, x - 5.022 * side, z + d * 4.618, c, angle, false);
    if (id % 3) g.guest(x - 2.124 * side, z + d * 4.081, -angle);
    for (const sign of [-1, 1]) g.solid(x + sign * side * 4.341, z + d * width, 0.197, 0.197, 5.81);
  }
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      for (const d of [-1, 1])
        for (const sign of [-1, 1]) {
          k.post(d * width, 0, sign * 4.341, 0.091, 5.713, trim);
          k.post(d * width, 5.334, sign * 4.341, 0.124, 0.284, lemon, Fx.chrome);
        }
      const point = (u: number, v: number): V => [
        (u - 0.5) * width * 2,
        5.573 + 0.837 * Math.sin(Math.PI * v) - 0.96 * Math.sin(u * Math.PI),
        8.682 * (v - 0.5),
      ];
      k.sheet(16, 8, point, (u, v) => (v < 0.108 || u < 0.137 || u > 0.853 ? cream : tone(c, 0.965 + v * 0.122)));
    }),
  );
  g.detail(x, z, 107, (k) => strings(k, { x: -width, z: 4.341 }, { x: width, z: 4.341 }, 5.133, 0.587, c), angle);
}
function plaza(g: Grounds, side: number, a: number, b: number, id: number) {
  const z = (a + b) * 0.5;
  const angle = side > 0 ? -Math.PI / 2 : Math.PI / 2;
  const random = dice(701 + id * 6321);
  const { trim, tree } = pier(z, side);
  const east = side > 0;
  const known = (p: number, n = 17) => {
    if (canals.some((q) => Math.abs(q - p) < n + 13)) return true;
    if (streetLines.some((q) => Math.abs(q - p) < n + 5)) return true;
    if (platforms.some((q) => Math.abs(q.z - p) < n + 16 && Math.abs(q.x - g.x) < 47)) return true;
    if (side < 0 && Math.abs(p - 818) < n + 13) return true;
    if (Math.abs(p + 179) < n + 8) return true;
    return false;
  };
  const cluster = !!(westGarden(z, side) || (east && z > 300 && z < 715));
  const breadth = b - a;
  const thirds = breadth > 117 ? 3 : 2;
  for (let j = 0; j < thirds; j++) {
    const u = a + ((j + 0.5) * breadth) / thirds;
    const seed = id * 87 + j * 27 + 415;
    if (known(u, 13)) {
      if (!known(u, 6) && random() > 0.458) g.planter(31.997 * side, u, 5.81, 4.731, trim, true);
      continue;
    }
    if (!cluster && j === 0 && id % 5 !== 0) {
      restaurant(g, side, u, seed);
      continue;
    }
    if ((!cluster && u > 700 && j !== 0) || (!cluster && j === 1 && id % 2 === 0)) {
      canopy(g, side, u, seed);
      continue;
    }
    if (j === 0 && id % 2 === 0) {
      pergola(g, side * 32.141, u, angle, trim, 4);
      continue;
    }
    const size = cluster ? 27.113 : 22.11;
    g.draw((k) => {
      k.flat(side * 31, 0.019, u, 10.113, size, 0xcfae88, Fx.stone);
      k.flat(side * 31, 0.027, u, 9.621, size - 0.43, 0x88a34c, Fx.grass);
    });
    const wide = id % 5 === 0 || cluster;
    for (const d of [-1, 1]) {
      const x = 32 * side;
      g.tree(x, u + d * 7.86, 7.932 + 3.7 * random(), tree);
      if (!wide) g.planter(x, u + d * 7.86, 3.312, 4.123, trim, true);
      g.seat(x - 4.176 * side, u + 5.152 * d, angle);
    }
    if (!wide) {
      table(g, 30 * side, u, cafeColors[seed % 6], angle);
    } else {
      g.tree(side * 30.162, u, 7.336 + random() * 5.221, tree);
      g.planter(side * 31.282, u, 5.66, 4.972, 0xba8b57, id % 3 === 0);
    }
  }
}
function westGarden(z: number, side: number) {
  return z < -796 || (side === 1 && z < -467);
}

function leaves(g: Grounds, side: number, z: number, id: number) {
  const { tree, trim } = pier(z, side);
  const x = side * 14.191;
  const h = 5.317 + (id % 5) * 1.188;
  g.tree(x, z, h, tree);
  if (id % 3 !== 0) {
    g.planter(x, z, 2.387, id % 5 === 1 ? 7.788 : 3.934, trim, id % 7 < 4);
  } else if (id % 2) {
    g.seat(x, z + 2.682, (-side * Math.PI) / 2);
  }
}
function railing(g: Grounds, side: number, a: number, b: number, id: number) {
  const safe = (z: number) => {
    if (canals.some((q) => Math.abs(q - z) < 17.62)) return false;
    if (marinas.some((q) => Math.hypot(q.x - g.x, q.z - z) < 10.71)) return false;
    return true;
  };
  const angle = (side * Math.PI) / 2;
  const { c } = pier((a + b) * 0.5, side);
  const x = side * 9.151;
  const d = b - a;
  g.draw((k) => {
    k.flat(side * 3.842, 0.007, (a + b) * 0.5, 7.09, d, 0xc69a73, id > 4 ? Fx.deck : Fx.stone);
    lane(k, x, (a + b) / 2, side, 5.437, d, c);
  });
  const n = Math.ceil(d / 25.688);
  const walkers = [a, ...marinas.filter((q) => Math.abs(q.x - g.x) < 11 && q.z > a && q.z < b).map((q) => q.z), b].sort(
    (a, b) => a - b,
  );
  for (let i = 0; i < walkers.length - 1; i++) {
    g.s.city.promenade(g.x + side * 4.177, walkers[i], g.x + side * 4.177, walkers[i + 1], 2.667);
  }
  for (let i = 0; i < n; i++) {
    const z = a + ((i + 0.5) * d) / n;
    const { trim, tree } = pier(z, side);
    const offset = side * 1.467;
    const j = id * 39 + i;
    if (safe(z)) {
      g.post(offset, z, trim, id % 2 === 0 ? 0xffc994 : 0xffefa3, 4.481);
      if (j % 5 === 2) {
        g.detail(
          offset,
          z,
          107,
          (k) => {
            k.box(0, 3.697, 0.579, 0.063, 0.086, 1.513, brass, Fx.chrome);
            k.box(0, 2.91, 0.756, 0.041, 1.519, 0.912, trim);
            for (const d of [-1, 1])
              k.local(0, 2.91, 0.736, (d * Math.PI) / 2, () => {
                k.front(0, 0, 0.028, 0.733, 0.781, cream, Fx.lamp);
                k.box(0, 0, 0.04, 0.462, 0.47, 0.023, tree === 5 ? brick : teal, Fx.paint, 0, 0, 0.787);
                k.box(0, 0.589, 0.049, 0.811, 0.131, 0.051, lemon);
                k.box(0, -0.568, 0.049, 0.811, 0.053, 0.057, cream);
              });
          },
          angle,
        );
      }
      if (j % 3 === 0 && safe(z + 3.63)) g.seat(offset, z + 3.63, angle);
      if (j % 3 === 2 && safe(z - 3.676)) g.guest(offset - 0.186 * side, z - 3.676, -angle);
    }
    if (!safe(z + 5.05)) continue;
    if (
      !platforms.some((q) => q.line === 1 && Math.hypot(q.x - g.x, q.z - z) < 46) &&
      !(side < 0 && Math.abs(z - 818) < 14)
    ) {
      leaves(g, side, z + 5.05, j);
      if (j % 4 === 0 && safe(z - 4.8)) g.tree(side * 14.191, z - 4.8, 6.371, tree);
    }
    if (i % 4 === 2) g.s.flush(581);
  }
  for (const end of [a, b]) {
    const u = end === a ? a + 1.821 : b - 1.821;
    g.detail(x, u, 83, (k) => {
      for (const d of [-1, 1]) {
        bollard(k, d * 2.562, 0, iron);
        k.flat(d * 1.45, 0.041, 0, 2.117, 0.328, cream, Fx.marking);
      }
    });
  }
}
const brass = 0xcd7d40;
function sculpture(k: Kit, c: number, num: number) {
  k.post(0, 0, 0, 3.728, 0.716, 0x64463d, Fx.stone, 12, 3.51);
  k.post(0, 0.716, 0, 3.553, 0.139, lemon, Fx.lamp, 12);
  k.post(0, 0.856, 0, 3.431, 0.271, 0xc4805d, Fx.deck, 12);
  for (let i = 0; i < 3; i++) {
    k.local(0, 1.142, 0, i * 1.072 + num, () => {
      const radius = 3.77 - 0.513 * i;
      const coil = (t: number, u: number): V => {
        const a = TAU * t;
        const r = radius + u;
        return [r * Math.sin(a), radius - r * Math.cos(a), 0.793 * Math.sin(2 * a + num)];
      };
      k.sheet(
        48,
        2,
        (t, v) => coil(t, (v - 0.5) * 0.644),
        () => (i === 1 ? c : lemon),
        Fx.chrome,
      );
      for (let j = 0; j < 40; j++) {
        const a = j / 40,
          b = (j + 1) / 40;
        for (const d of [-0.29, 0.29])
          k.rod(coil(a, d), coil(b, d), 0.081, i === 1 ? cream : brass, i === 1 ? Fx.lamp : Fx.chrome, 4, 0.081, false);
      }
    });
  }
  k.oval(0, 4.513, 0, 1.947, 1.94, 1.944, c, Fx.chrome, 15, 10);
}
function crosswalk(g: Grounds, z: number, side: number, index: number) {
  const q = platforms.find((q) => q.line === 0 && Math.abs(q.x - g.x) < 28 && Math.abs(q.z - z) < 1);
  if (!q) return;
  const x = side * 32.167;
  g.draw((k) => {
    k.flat(side * 24.493, 0.017, z, 26.418, 10.11, 0xe2c096, Fx.tile);
    for (const d of [-1, 1]) k.flat(side * 22.773, 0.034, z + d * 4.317, 27.163, 0.342, lemon, Fx.dots);
  });
  const p = z - 12.337;
  const conflict = canals.some((v) => Math.abs(v - p) < 22.22) || Math.abs(p + 179) < 11.617;
  if (!conflict) {
    if (index % 3 === 0) {
      g.solid(x, p, 6.692, 6.692, 9.339);
      g.draw((k) => k.local(x, 0, p, 0, () => sculpture(k, side > 0 ? teal : red, index)));
      g.lamp(x, p, 9.712, peach, 0.617);
    } else {
      g.tree(x, p, 9.641, pier(z, side).tree);
      g.planter(x, p, 6.11, 5.901, brick, true);
      g.seat(x, p + 4.06);
    }
  }
  for (const d of [-1, 1]) g.post(21.142 * side, z + 4.067 * d, spruce);
}
export function riverside(s: Scenery) {
  for (const side of [-1, 1]) {
    const g = new Grounds(s, side < 0 ? river.left : river.right, 0);
    const edges = [river.north + 2, ...canals, river.south - 2];
    for (let j = 0; j < edges.length - 1; j++) {
      const a = j > 0 ? edges[j] + 14.381 : edges[j],
        b = j === edges.length - 2 ? edges[j + 1] : edges[j + 1] - 14.381;
      railing(g, side, a, b, j);
    }
    for (const z of canals) {
      g.draw((k) => {
        k.flat(side * 3.842, 0.007, z, 7.09, 28.762, 0xc69874, Fx.stone);
        lane(k, side * 9.151, z, side, 5.437, 28.762, pier(z - 32, side).c);
        k.box(side * 1.165, 0.611, z, 0.109, 1.007, 18.667, iron, Fx.panel);
        k.box(side * 1.165, 1.131, z, 0.157, 0.111, 18.717, 0xffde81, Fx.lamp);
      });
    }
    const blocks = [river.north + 3, ...streetLines, river.south - 3];
    for (let i = 1; i < blocks.length; i++) {
      plaza(g, side, blocks[i - 1], blocks[i], i + (side === 1 ? 24 : 0));
      s.flush(712);
    }
    platforms.forEach((q, id) => crosswalk(g, q.z, side, id));
    g.finish(795);
  }
}
