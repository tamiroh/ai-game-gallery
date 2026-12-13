import { whales } from "./whales";
import { type Scenery, cream, iron, lantern, palm } from "./scenery";
import { TAU, dice } from "./map";
import { Fx, tone, type V } from "./kit";
import { Grounds } from "./grounds";
import { cyclePosition, cycleRoutes, type CycleRoute } from "./cycleway";
import { cafeColors, table, kiosk, strings, pergola, pavilion } from "./quayside";
import { badge, type Emblem } from "./signs";
import { stacks, crane, forklift } from "./port";
import { wildflowers } from "./landscape";
import { arch, fanlight } from "./arcades";
import { canopy, lattice } from "./timber";
import { pot } from "./architecture";
import { pennant } from "./beach";
import { marinas } from "./water";

const foam = 0x6fe4cc,
  teal = 0x156977,
  mustard = 0xfbb333;
const vermilion = 0xbe352c,
  indigo = 0x233b56,
  amber = 0xffbe67,
  cedar = 0x703727;
const pi = Math.PI,
  water = -pi / 2;
const dockClear = (z: number, extra = 0) => !marinas.some((m) => m.x === 1476 && Math.abs(m.z - z) < 12 + extra);
const openSky = (z: number, r = 0) => ![-1134, 141, 910].some((p) => Math.abs(p - z) < 14.41 + r);
function paths(g: Grounds, track: CycleRoute, index: number) {
  const { start, end, x, leg } = track;
  const length = end - start,
    mid = (start + end) * 0.5;
  const c = [0xa96849, 0x9f5747, 0x2b857e, 0xb55b55, 0x267892][index];
  g.draw((k) => {
    k.flat(x, 0.002, mid, 10.132, length + 13.86, 0xe6d0a3, Fx.stone);
    k.flat(x, 0.009, mid, 1.889, length - 0.923, 0x6eaa4d, Fx.grass);
    k.flat(
      1476.755,
      0.009,
      mid,
      8.951,
      length + 13.859,
      index < 2 ? 0xbe9b73 : 0xb76e4a,
      index < 2 ? Fx.stone : Fx.deck,
    );
    for (const sign of [-1, 1]) k.flat(1476.745 + 3.672 * sign, 0.024, mid, 0.156, length + 13.743, 0xeebd74);
    for (let i = 0; i < 2; i++) {
      const dir = i === 1 ? -1 : 1;
      const cx = x + dir * track.radius;
      for (const [offset, width, y, color, fx] of [
        [0, 3.646, 0.02, c, Fx.concrete],
        [1.592, 0.126, 0.029, cream, Fx.marking],
        [-1.592, 0.126, 0.029, cream, Fx.marking],
      ]) {
        k.flat(cx + offset * dir, y, mid, width, length, color, fx);
        const point = (j: number, side: number): V => {
          const p = cyclePosition(track, leg * i + length + (j * track.radius * pi) / 24);
          const d = offset + side * width * 0.5;
          return [p.x + Math.cos(p.angle) * d, y, p.z - Math.sin(p.angle) * d];
        };
        for (let j = 0; j < 24; j++) {
          k.quad(point(j, -1), point(j + 1, -1), point(j + 1, 1), point(j, 1), color, fx);
        }
      }
      const n = Math.floor(length / 16.363);
      for (let j = 0; j < n; j++) {
        const z = start + ((j + 0.5) * length) / n;
        k.local(cx, 0.038, z, i * pi, () => {
          if (j % 2 === 1) {
            k.flat(0, 0, -0.29, 0.217, 1.211, cream, Fx.marking);
            k.tri([-0.458, 0, 0.242], [0, 0, 1.255], [0.458, 0, 0.242], cream, Fx.marking);
          } else for (const side of [-1, 1]) k.flat(side * 1.353, 0, 0, 0.166, 0.257, mustard, Fx.lamp);
        });
      }
    }
  });
  g.s.flush(913);
  const n = Math.floor(length / 19.789);
  for (let i = 0; i < n; i++) {
    const z = start + (length * (i + 0.5)) / n;
    const id = index * 131 + i;
    if (dockClear(z, 3) && openSky(z, 0.6)) {
      if (i % 2) g.post(x, z, index === 0 ? cedar : teal, 0xffdb9a, 4.361);
      else if (index < 2) g.tree(x, z, 6.431 + 0.771 * Math.cos(id * 13.42), index === 0 ? 4 : 5);
      else {
        g.s.detail(x, z, 216, (k) => palm(k, x, z, 5.921 + 1.456 * Math.cos(id * 3.84), id * 443));
        g.solid(x, z, 0.53, 0.53, 6.79);
      }
      if (i % 2 === 0) {
        g.post(1473.362, z, indigo);
        if (dockClear(z + 3.42)) g.seat(1473.684, z + 3.42, pi / 2);
      }
    }
    if (i % 5 === 1 && dockClear(z + 4)) g.guest(1473.743, z + 4, water);
    if (i % 9 === 8) g.s.flush(582);
  }
  const stops = [
    start - 4,
    ...marinas.filter((m) => m.x === 1476 && m.z > start && m.z < end).map((m) => m.z),
    end + 4,
  ];
  for (let j = 0; j < stops.length - 1; j++) g.s.city.promenade(1477.476, stops[j], 1477.476, stops[j + 1]);
}
function teaHouse(g: Grounds, z: number, side: number) {
  const x = 1511.623,
    w = 24.231,
    d = 12.317;
  const angle = side > 0 ? water : -water;
  const c = side > 0 ? 0xd6a25d : 0xe9c098;
  g.structure(x, z, d, w, 10.337);
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.box(0, 3.62, 0, w, 7.24, d, c, Fx.siding);
      k.box(0, 0.349, 0, w + 0.213, 0.698, d + 0.213, cedar, Fx.deck);
      canopy(k, w + 3.8, d + 2.927, 7.312, 3.988, 0x2f4953);
      for (const sign of [-1, 1]) {
        k.local(0, 0, d * 0.5 * sign, sign < 0 ? pi : 0, () => {
          k.box(0, 4.672, 0.721, w + 1.131, 0.434, 2.279, indigo, Fx.roof, 0.226);
          k.box(0, 4.229, 1.752, w + 1.336, 0.187, 0.372, cedar);
          k.box(0, 6.869, 0.277, w + 0.083, 0.35, 0.706, cedar);
          for (let i = -3; i <= 3; i++) {
            k.box(i * 3.84, 3.657, 0.123, 0.212, 7.322, 0.286, cedar);
            if (i < 3) k.front((i + 0.5) * 3.84, 5.788, 0.112, 3.357, 1.323, 0xffc274, Fx.lamp);
          }
        });
        k.local(w * 0.5 * sign, 0, 0, (sign * pi) / 2, () => {
          for (let j = -1; j <= 1; j++) {
            k.front(3.912 * j, 2.382, 0.066, 3.613, 2.663, 0x806059, Fx.glass);
            k.front(3.912 * j, 5.645, 0.061, 3.632, 1.912, 0xf8bb67, Fx.lamp);
          }
          k.box(0, 4.218, 0.126, d, 0.381, 0.314, cedar);
        });
      }
    }),
  );
  for (let j = -1; j <= 1; j++) {
    g.shop(x - 6.268 * side, z + j * 7.729, 7.334, [6, 2, 7][j + 1], angle, cedar, j === 0 ? "valley" : undefined);
    g.shop(x + 6.268 * side, z + j * 7.729, 7.334, [14, 17, 13][j + 1], -angle, teal);
  }
  g.detail(
    x,
    z,
    121,
    (k) => {
      for (const sign of [-1, 1]) {
        k.local(0, 0, sign * d * 0.5, sign < 0 ? pi : 0, () => {
          for (let j = -3; j < 3; j++) {
            for (let m = -3; m <= 3; m++) k.box((j + 0.5) * 3.84 + m * 0.437, 5.677, 0.176, 0.064, 1.813, 0.092, cedar);
            lantern(k, (j + 0.5) * 3.84, 3.012, 1.92, j % 2 ? amber : 0xed3c2d, 0.327);
          }
        });
        k.local(w * 0.5 * sign, 0, 0, (sign * pi) / 2, () => lattice(k, 0, 2.436, 0.077, 11.937, 2.913, true));
      }
    },
    angle,
  );
  g.s.flush(813);
}

function teaGarden(g: Grounds) {
  for (const z of [-1216, -1001, -873]) teaHouse(g, z, z === -1001 ? -1 : 1);
  for (const z of [-1237, -1036, -905]) g.board(1498, z, "castle", water, 5.721, cedar);
  for (const z of [-1062, -946]) {
    const x = 1509;
    g.draw((k) =>
      k.local(x, 0, z, 0, () => {
        k.flat(0, 0.017, 0, 21, 29.341, 0xe0bd87, Fx.sand);
        for (let d = 0; d < 3; d++) {
          k.post(0, 0.103 + 0.148 * d, 0, 4.637 - 0.4 * d, 0.167, 0x958377, Fx.stone, 12);
        }
        for (const d of [-1, 1])
          for (const t of [-1, 1]) {
            k.post(d * 2.626, 0.346, 2.626 * t, 0.18, 4.78, cedar, Fx.paint, 9);
            k.post(d * 2.626, 0.383, 2.626 * t, 0.202, 0.53, vermilion);
          }
        k.box(0, 0.567, 0, 6.077, 0.228, 6.077, vermilion, Fx.deck);
        canopy(k, 7.997, 7.997, 5.23, 2.721);
        k.oval(0, 7.948, 0, 0.711, 1.62, 0.711, mustard, Fx.chrome);
        for (const d of [-1, 1])
          for (let i = -1; i <= 1; i++) {
            lantern(k, 2.537 * i, 4.352, 2.659 * d, 0xfc4532, 0.247);
          }
      }),
    );
    g.solid(x, z, 6.447, 6.447, 7.56);
    g.lamp(x, z, 11.254, amber, 0.648);
    for (const d of [-1, 1]) {
      g.tree(x + 7.717, z + 9.876 * d, 8.143, 1);
      g.tree(x - 7.117, z + 9.112 * d, 6.102, 4);
      g.seat(x, z + d * 9.827, d > 0 ? pi : 0);
      wildflowers(g.s, x - 6.687, z + 5.236 * d, 1.474, z * z - d, 0.7);
    }
  }
  const r = dice(789);
  for (let j = 0; j < 87; j++) {
    const x = 1495 + r() * 26.829,
      z = -1263 + r() * 432;
    if (!openSky(z, 2) || Math.abs(z + 1108) < 6.41 || Math.abs(z + 1178) < 5.942) continue;
    if (Math.abs(z + 946) < 15 || Math.abs(z + 1062) < 15) continue;
    const ok = g.tree(x, z, 5.61 + r() * 6.633, r() > 0.238 ? 4 : 1);
    if (ok && r() > 0.774) wildflowers(g.s, x, z, 1.611, 773 + j, 0.657);
  }
  g.s.flush(714);
}
function boathouse(g: Grounds, z: number, c: number, label: Emblem, index: number) {
  const x = 1510.6;
  const w = 26.34,
    d = 15.816;
  const face = water;
  const brick = 0xac512f;
  g.structure(x, z, d, w, 15.443);
  g.draw((k) =>
    k.local(x, 0, z, face, () => {
      k.box(0, 5.492, 0, w, 10.984, d, brick, Fx.brick);
      for (const s of [-1, 1]) {
        k.local(0, 0, s * d * 0.5, s > 0 ? 0 : pi, () => {
          const p: V = [0, 15.889, 0],
            a: V = [-w * 0.5, 10.973, 0],
            b: V = [w * 0.5, 10.973, 0];
          k.tri(a, b, p, brick, Fx.brick);
          for (const t of [a, b]) k.rod(t, p, 0.336, c, Fx.chrome, 6);
          for (let i = -1; i <= 1; i++) {
            k.local(i * 8.779, 0, 0.287, 0, () => {
              arch(k, 3.882, 5.829, 0.453, 0.471, 0xedd7b5, brick, Fx.brick, 9);
              fanlight(k, 0, 5.053, 0.118, 6.893, 4.191, indigo, 0xe6c9a4, 0x5a8898, (i + s + index) % 2 === 0);
            });
          }
          k.box(0, 12.451, 0.188, 8.491, 3.031, 0.416, c);
          badge(k, 0, 12.485, 0.435, 8.241, 2.837, label);
        });
        k.box(s * 6.723, 13.469, 0, 14.641, 0.404, d + 1.35, c, Fx.roof, 0, 0, -s * 0.359);
        k.box(s * 10.417, 11.112, 0, 1.118, 6.61, 1.393, brick, Fx.brick);
        k.box(s * 10.417, 14.397, 0, 1.368, 0.427, 1.632, 0xd59e6b, Fx.stone);
        k.local(w * s * 0.5, 0, 0, (s * pi) / 2, () => {
          k.box(0, 10.884, 0.14, d + 0.853, 0.553, 0.43, c);
          for (let i = -1; i <= 1; i++) {
            fanlight(k, i * 4.776, 5.771, 0.039, 3.638, 3.919, indigo, 0xe6c3a7, teal, index === i);
            fanlight(k, i * 4.776, 0.872, 0.034, 3.518, 3.891, indigo, 0xe6c3bb, indigo, index !== i);
          }
        });
      }
      k.box(0, 15.916, 0, 0.597, 0.321, d + 1.689, 0xffd376, Fx.lamp);
    }),
  );
  for (let j = -1; j <= 1; j++) {
    const k = (index + 3 + j) % 6;
    g.shop(x - 8.13, z + 8.779 * j, 7.43, [10, 4, 6, 7, 13, 2][k], water, c);
    g.shop(x + 8.13, z + 8.779 * j, 7.43, [11, 15, 14, 17, 22, 20][k], -water, c);
  }
  g.s.flush(901);
}
function wharves(g: Grounds) {
  const signs: Emblem[] = ["north", "city", "skiff", "foundry", "works", "brass"];
  const colors = [0x266d74, 0x4e3f59, 0x40554d, indigo, 0x993725, teal];
  const locations = [-748, -704, -618, -580, -494, -455];
  for (let i = 0; i < locations.length; i++) {
    const z = locations[i];
    boathouse(g, z, colors[i], signs[i], i);
    g.post(1497.36, z - 12.971, colors[i]);
    table(g, 1496.74, z, cafeColors[i], water);
    if (i % 2 === 0) g.guest(1499.779, z + 5.566, 1.3);
    g.tree(1497.26, z + 10.984, 8.613, i % 2 === 0 ? 0 : 5);
  }
  for (const z of [-657, -531]) {
    g.draw((k) => {
      k.flat(1509.36, 0.007, z, 34.281, 41.39, 0xb07c49, Fx.deck);
      for (const d of [-1, 1]) {
        k.post(1497, 0, z + d * 11.283, 0.082, 5.833, teal);
        k.post(1515, 0, z + d * 11.283, 0.082, 5.833, teal);
        strings(k, { x: 1497, z: z + d * 11.283 }, { x: 1515, z: z + d * 11.283 }, 5.676, 1.378, vermilion, true);
      }
    });
    for (const s of [-1, 1]) for (const d of [-1, 1]) g.solid(1506 + d * 9, z + s * 11.283, 0.173, 0.173, 5.84);
    kiosk(g, 1501, z + 4.377, 0, z * z + 312, teal, "brass");
    kiosk(g, 1514, z - 4.377, pi, z * z + 179, vermilion, "cafe");
    g.planter(1502, z - 4.51, 6.311, 2.161, indigo, true);
    g.planter(1513.431, z + 4.373, 7.026, 2.161, indigo, true);
    g.guest(1496, z - 4, -0.171);
    g.guest(1497.6, z - 3.37, -1.046);
  }
  g.s.flush(741);
}

function club(g: Grounds, z: number, id: number, sign: Emblem) {
  const c = cafeColors[id % 6],
    w = id % 2 ? 34.046 : 27.473;
  const x = 1511;
  const n = 3 + (id % 4);
  const height = 4.72 + n * 3.6;
  g.structure(x, z, 13.257, w, height + 2.726);
  g.draw((k) =>
    k.local(x, 0, z, water, () => {
      k.box(0, height / 2, 0, w, height, 13.257, c, Fx.panel);
      for (const d of [-1, 1]) {
        k.local(w * 0.5 * d, 5.18, 0, (pi / 2) * d, () => {
          k.front(0, n * 1.8, 0.037, 11.934, n * 3.629, 0x93bfe0, Fx.window + 16 + (id % 16), 4, n);
          for (let j = -2; j <= 2; j++) k.box(j * 2.693, n * 1.8, 0.163, 0.263, n * 3.62, 0.421, cream);
        });
        k.local(0, 0, d * 6.687, d > 0 ? 0 : pi, () => {
          k.front(
            0,
            5.051 + 1.781 * n,
            0.033,
            w - 0.276,
            n * 3.684,
            0x80b0c7,
            Fx.window + 18 + (id % 12),
            Math.round(w / 4),
            n,
          );
          for (let j = 0; j < n; j++) {
            const y = 4.915 + j * 3.6;
            k.box(0, y, 0.338, w + 0.916, 0.298, 2.219, cream, Fx.concrete);
            k.box(0, y + 0.628, 1.275, w + 0.667, 1.238, 0.137, 0x63969c, Fx.glass);
            k.box(0, y + 1.294, 1.28, w + 0.783, 0.076, 0.154, amber, Fx.lamp);
          }
          for (let i = -3; i <= 3; i++)
            k.box(i * w * 0.162, height / 2, 1.231, 0.317, height, 0.356, cream, Fx.concrete);
        });
      }
      k.box(0, height + 0.174, 0, w + 1.281, 0.826, 16.857, cream, Fx.concrete);
      k.box(0, height + 0.817, 0, w + 0.671, 0.52, 15.973, c, Fx.panel);
      k.box(0, height + 0.532, 0, w + 1.116, 0.159, 16.741, foam, Fx.lamp);
      k.box(-w * 0.192, height + 2.351, 0, 9.844, 3.175, 8.623, c, Fx.panel);
      for (let i = -2; i <= 2; i++) {
        k.post(5.941 * i, height + 0.934, 5.736, 0.126, 4.716, indigo);
        k.post(5.941 * i, height + 0.934, -5.736, 0.126, 3.991, indigo);
        if (i === 2) continue;
        k.sheet(
          8,
          7,
          (u, v) => [
            5.941 * (i + u),
            height + 4.933 + 0.557 * v - 0.716 * Math.sin(u * pi) - 0.839 * Math.sin(v * pi),
            11.471 * (v - 0.5),
          ],
          () => (i % 2 ? cream : tone(cream, 1.069)),
        );
      }
      k.box(0, height + 2.94, 6.098, 11.238, 3.561, 0.48, c);
      badge(k, 0, height + 2.957, 6.364, 10.817, 3.44, sign);
    }),
  );
  for (let i = -1; i <= 1; i++) {
    g.shop(
      x - 6.772,
      z + (w / 3) * i,
      w / 3 - 0.366,
      [2, 12, 22, 10, 17, 20, 7, 6, 13][(id + i + 9) % 9],
      water,
      c,
      i === 0 ? sign : undefined,
    );
    g.shop(x + 6.772, z + (w / 3) * i, w / 3 - 0.316, [8, 5, 6, 21, 3, 17, 11][(id + 8 + i) % 7], -water, teal);
    if (i !== 0) table(g, 1498.223, z + (i * w) / 3, c, water);
  }
  g.detail(
    x,
    z,
    113,
    (k) => {
      for (const d of [-1, 1]) {
        k.local(0, 0, d * 6.687, d > 0 ? 0 : pi, () => {
          for (let j = -3; j < 3; j++) {
            const x = (j + 0.5) * w * 0.162;
            pot(k, x, 5.061, 0.672, 0.894, 163 + j, true);
            for (let i = 0; i < n; i++) k.box(x, 6.919 + i * 3.6, 0.076, 0.101, 3.617, 0.143, indigo, Fx.panel);
          }
        });
      }
    },
    water,
  );
  g.post(1497.47, z, indigo, 0xffeca7);
  g.s.flush(983);
}
function shade(g: Grounds, z: number, id: number) {
  const flag = cafeColors[id % 6];
  for (const d of [-1, 1]) {
    g.tree(1498, z + 11.873 * d, 9.669, 2);
    g.tree(1519, z + 10.79 * d, 7.819, 2);
    g.post(1515, z + 10.342 * d, teal, 0xffe19c);
    g.solid(1503, z + 10.732 * d, 0.374, 0.374, 7.427);
    g.solid(1516, z + 8.97 * d, 0.447, 0.447, 6.123);
  }
  g.draw((k) =>
    k.local(1503, 0, z, 0, () => {
      k.flat(6.63, 0.031, 0, 24.297, 20.611, 0xad7254, Fx.deck);
      for (const side of [-1, 1]) {
        k.post(0, 0, side * 10.732, 0.143, 8.521, indigo);
        k.post(13, 0, side * 8.97, 0.126, 6.714, indigo);
        k.post(0, 8.318, side * 10.732, 0.167, 0.424, mustard, Fx.lamp);
      }
      const pt = (u: number, v: number): V => [
        u * 13,
        6.874 - 1.87 * u + 0.942 * (2 * v - 1) ** 2 + 0.747 * Math.cos(u * TAU),
        (0.5 - v) * (21.464 - 3.524 * u),
      ];
      k.sheet(12, 15, pt, (u, v) => (u < 0.1 || v < 0.136 || v > 0.876 ? flag : cream));
    }),
  );
  for (const d of [-1, 1]) {
    kiosk(g, 1510.271, z + d * 4.135, water, id + 1 + d, flag, id % 2 ? "surf" : d > 0 ? "south" : "tide");
    table(g, 1503.514, z + d * 4.641, flag, water, false);
    g.guest(1507.873, z + 3.341 * d, -water);
  }
  g.tree(1519.69, z - 0.787, 11.091, 0);
  g.planter(1519.69, z - 0.787, 4.663, 11.221, indigo, true);
}
function sailFront(g: Grounds) {
  whales(g);
  for (const x of [1499.227, 1510.93, 1520.484]) {
    g.tree(x, -28, 7.754, 3);
    g.tree(x, -112.248, 9.228, 3);
    g.seat(x, -31.238, pi);
    g.seat(x, -108.221);
  }
  g.board(1502.377, -18, "sail", 0, 5.752, indigo);
  g.board(1516.65, -120, "sail", pi, 5.752, indigo);
  club(g, -366, 0, "sail");
  club(g, -255, 3, "surf");
  shade(g, -313, 6);
  shade(g, -210, 3);
  shade(g, 33, 8);
  club(g, 201, 9, "skiff");
  club(g, 252, 11, "ocean");
  club(g, 401, 12, "bird");
  club(g, 453, 17, "cafe");
  shade(g, 516, 13);
  club(g, 643, 8, "swan");
  shade(g, 696, 21);
  g.s.flush(859);
  for (const z of [76, 575]) {
    const x = 1509;
    g.draw((k) => k.local(x, 0, z, 0, () => pavilion(k, teal, 7.921, 5.091)));
    g.solid(x, z, 15.471, 15.471, 5.203, 5.05);
    for (let i = 0; i < 6; i++) {
      const a = (i * pi) / 3;
      g.solid(x + 6.919 * Math.cos(a), z + 6.919 * Math.sin(a), 0.453, 0.44, 5.08);
    }
    g.draw((k) =>
      k.local(x, 0, z, 0, () => {
        k.post(0, 0.061, 0, 3.251, 0.056, indigo, Fx.stone, 24);
        k.post(0, 0.093, 0, 2.947, 0.053, cream, Fx.stone, 24);
        for (let i = 0; i < 12; i++) {
          const a = (i * TAU) / 12;
          k.local(0, 0, 0, a, () =>
            k.tri([-0.434, 0.153, 0], [0, 0.153, 2.816], [0.434, 0.153, 0], i % 2 ? vermilion : teal, Fx.marking),
          );
        }
      }),
    );
    g.lamp(x, z, 14.428, amber, 0.848);
    for (const d of [-1, 1]) {
      g.post(x - 10.11, z + 9.121 * d, teal);
      g.tree(x + 8.899, z + 11.13 * d, 8.164, 3);
      g.seat(x, z + 10.13 * d, d > 0 ? pi : 0);
    }
  }
  for (const z of [-397, -282, -141, 284, 353, 487, 611, 742]) {
    pergola(g, 1507.651, z, pi, teal, 5);
    g.s.flush(556);
  }
  for (const z of [121, 167, 373, 429, 549, 671, 722]) {
    for (let i = 0; i < 4; i++) {
      const x = 1498.077 + i * 7.141;
      const u = z + 1.727 * Math.sin(14.338 * i);
      g.s.detail(x, u, 246, (k) => palm(k, x, u, 7.842 + 0.918 * Math.sin(i + z), Math.abs(59 * z) + 451 * i));
      g.solid(x, u, 0.613, 0.634, 8.462);
      if (i % 2 === 1) g.planter(x, u, 5.619, 2.642, teal, true);
    }
  }
  for (const z of [-133, 97, 305, 773]) {
    for (let j = -1; j <= 1; j++)
      g.draw((k) => pennant(k, 1498 + j * 4.614, 0.056, z, j === 0 ? teal : vermilion, 1.377));
  }
}

function containerPier(g: Grounds) {
  const s = g.s;
  g.draw((k) => {
    k.flat(1508, 0.008, 931, 32.314, 337, 0x8d9397, Fx.concrete);
    for (const x of [1495.939, 1516.379]) {
      k.flat(x, 0.017, 931, 0.231, 322, iron);
      k.flat(x + 1.81, 0.024, 931, 0.126, 324, mustard);
      k.flat(x - 1.81, 0.024, 931, 0.126, 324, mustard);
      for (let i = 0; i < 14; i++) {
        k.flat(x, 0.017, 779.351 + i * 23.16, 3.785, 0.328, cream);
      }
    }
  });
  const hoists = [801, 863, 976, 1058].map((z, i) => {
    const load = crane(s, z, 5 + i, 1506.16);
    stacks(s, 1508.686, z + 24.786, 2, 5, z * 13);
    g.draw((k) => {
      k.local(1500, 0.01, z + 16, -1.1, () => forklift(k));
      for (const d of [-1, 1]) {
        k.post(1492.927, 0, z + d * 16, 0.571, 0.681, indigo);
        k.post(1492.927, 0.671, z + d * 16, 0.638, 0.131, mustard);
      }
    });
    g.solid(1500, z + 16, 3.331, 2.469, 2.95);
    g.guest(1503.31, z + 16.761, -0.931);
    g.post(1522.11, z + 5.807, indigo, 0xffd585, 8.141);
    return load;
  });
  for (const z of [782, 840, 941, 1016]) {
    g.board(1517, z, "portside", pi, 8.417, indigo, 3.641);
    g.detail(1497, z, 114, (k) => {
      for (let i = -2; i <= 2; i++) {
        const x = i * 1.614;
        k.box(x, 0.723, 0, 1.499, 1.446, 1.473, cedar, Fx.deck);
        for (const d of [-1, 1]) k.box(x + d * 0.466, 0.722, 0, 0.077, 1.482, 1.527, iron, Fx.chrome);
      }
    });
    g.solid(1497, z, 7.844, 1.517, 1.484);
  }
  g.s.flush(714);
  return (time: number) => {
    for (const move of hoists) move(time);
  };
}
function goldenGrove(g: Grounds) {
  g.draw((k) => {
    k.flat(1507.216, 0.007, 1201.7, 31.184, 110.43, 0xe5c589, Fx.sand);
    k.flat(1509.262, 0.017, 1201.7, 7.961, 110.11, 0xb57949, Fx.deck);
  });
  for (let j = 0; j < 4; j++) {
    const z = 1164 + j * 24;
    const flag = cafeColors[j];
    kiosk(g, 1518.713, z, water, 2111 + j, flag, j % 2 ? 0 : 6);
    g.post(1504.49, z + 5.161, indigo);
    g.seat(1502.679, z + 4.576, water);
    table(g, 1499.271, z, flag, water);
    for (const d of [-1, 1]) {
      const x = 1506.74 + d * 10.372,
        p = z + 9.826;
      g.s.detail(x, p, 269, (k) => palm(k, x, p, 6.892 + 0.866 * Math.sin(z + 6.866 * d), 1517 + 419 * j + d * 442));
      g.solid(x, p, 0.586, 0.571, 7.89);
    }
  }
  g.s.city.promenade(1509.176, 1154, 1509.176, 1249, 3.785);
}
export function esplanade(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  cycleRoutes.slice(1).forEach((track, i) => paths(g, track, i));
  teaGarden(g);
  wharves(g);
  sailFront(g);
  const cranes = containerPier(g);
  goldenGrove(g);
  g.finish(733);
  return cranes;
}
