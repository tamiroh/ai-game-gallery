import { tuft } from "./leaves";
import * as T from "three";
import { Fx, Kit, pick, tone, type V } from "./kit";
import { helipads } from "./airspace";
import { dice, dist, height, inside, lakeRadius, leafHouse, mix, smooth, starHill, TAU } from "./map";
import type { Scenery } from "./scenery";

function peaks(x: number, z: number) {
  const sin = Math.sin,
    cos = Math.cos;
  const swell =
    sin(x * 0.011 + cos(z * 0.016)) * 0.189 +
    sin(0.019 * x - 0.023 * z) * 0.107 +
    cos(x * 0.043 + z * 0.042) * 0.039 +
    sin(z * 0.079) * 0.019;
  const tallest = Math.exp(-((x - 118) ** 2 + (z + 2080) ** 2) / 38813);
  const rift = Math.exp(-((x + 505) ** 2 + (z + 1974) ** 2) / 42566);
  const snow = 118 + 22 * cos(z * 0.011 + x * 0.013) + 169 * tallest + 131 * rift;
  const spur = x * 0.007 + z * 0.014 + sin(x * 0.016) * 0.57;
  const strata = 58 * Math.sqrt(0.016 + sin(spur) ** 2) + 18 * Math.abs(cos(x * 0.021 - z * 0.017));
  return (snow + strata) * (1 + swell);
}

function mountainWall(s: Scenery) {
  const k = s.kit,
    r = dice(81189);
  const pine = 0x446543,
    alpine = 0x48705a;
  const strip = (x0: number, z0: number, x1: number, z1: number, mx: number, mz: number, nx: number, nz: number) => {
    const length = Math.hypot(x1 - x0, z1 - z0);
    const count = Math.ceil(length / 8.4);
    let previous: V[] = [];
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const next: V[] = [];
      const x = mix(x0, x1, t),
        z = mix(z0, z1, t);
      const h = height(x, z),
        dx = mix(mx, nx, t),
        dz = mix(mz, nz, t);
      const strength = smooth(-944, -1489, z);
      const shore = smooth(-786, -896, z);
      const layers = [
        0, 3, 7, 13, 19, 27, 36, 47, 60, 77, 91, 106, 122, 139, 157, 175, 193, 213, 235, 257, 279, 301, 325, 349, 377,
        408, 446, 484, 526, 584, 651, 748, 875,
      ];
      for (let j = 0; j < layers.length; j++) {
        const d = layers[j];
        const noise = i > 0 && i < count && j > 0;
        const offset = noise ? (r() - 0.5) * Math.min(4.87, d * 0.083) : 0;
        const q = d + (noise ? (r() - 0.5) * Math.min(6.35, d * 0.083) : 0);
        const u = x + dx * q + dz * offset,
          v = z + dz * q - dx * offset;
        const boost = smooth(0, 219, d);
        const high = peaks(u, v) * (0.64 + 0.36 * strength) * shore;
        const foot =
          h + smooth(2, 87, d) * (16 + 19 * Math.sin(0.0225 * x + 0.032 * z) + 13 * Math.cos(d * 0.123 + z * 0.027));
        const relief = (noise ? r() - 0.511 : 0) * smooth(0, 135, d) * 6.78;
        const outer = 1 - smooth(519, 857, d);
        const drop = x0 === 700 ? smooth(-813, -963, v) * smooth(1164, 819, u) : 1;
        const y = mix(-10, mix(foot - 0.21, high, boost) + relief, outer * (1 - (1 - shore) * smooth(0, 47, d)) * drop);
        next.push([u, y, v]);
      }
      if (i > 0)
        for (let j = 0; j < layers.length - 1; j++) {
          const a = previous[j],
            b = next[j],
            c = next[j + 1],
            d = previous[j + 1];
          const color = j < 5 ? 0x679049 : j < 8 ? pine : j < 15 ? alpine : 0x656984;
          const mat = j < 4 ? Fx.grass : Fx.mountain;
          k.tri(a, b, c, tone(color, 0.898 + r() * 0.215), mat);
          k.tri(c, d, a, tone(color, 0.921 + r() * 0.184), mat);
          if (j >= 1 && j < 11 && r() < 0.961 && a[1] > 3) {
            for (let n = 0; n < 3; n++) {
              const t = r(),
                side = r();
              const mixSurface = (i: number) => mix(mix(a[i], b[i], t), mix(d[i], c[i], t), side);
              const x = mixSurface(0),
                z = mixSurface(2),
                y = mixSurface(1) - 1.34;
              const hue = pick(r, [0x26503b, 0x395c48, 0x4e7247, 0x365f3d]);
              const size = (5.7 + 9 * r()) * (1 + 0.32 * Math.sin(x * 0.133));
              k.rod([x, y - 0.461, z], [x + 0.32, y + size * 0.857, z], size * 0.242, hue, Fx.leaf, 5, 0, false);
              k.rod(
                [x + 0.08, y + size * 0.356, z],
                [x + 0.457, y + size, z],
                size * 0.186,
                tone(hue, 1.152),
                Fx.leaf,
                5,
                0,
                false,
              );
            }
          }
        }
      previous = next;
      if (i % 19 === 18) s.flush();
    }
    s.flush();
  };
  strip(-892, -708, -892, -1696, -1, 0, -1, -1);
  strip(-892, -1696, 700, -1696, -1, -1, 1, -1);
  strip(700, -1696, 700, -776, 1, -1, 1, 0);
}

type Cluster = { locations: T.Matrix4[]; kind: number };
function evergreen(k: Kit, seed: number) {
  const r = dice(seed);
  const col = seed % 2 ? 0x2b6647 : 0x466f39;
  k.rod([0, -0.093, 0], [0.026, 0.756, 0.04], 0.024, 0x734e39, Fx.bark, 6, 0.008);
  for (let j = 0; j < 5; j++) {
    const rad = 0.221 - j * 0.031;
    const y = 0.243 + 0.134 * j;
    const tip: V = [0.014 * j, y + 0.284, 0];
    const rim: V[] = [];
    for (let i = 0; i < 10; i++) {
      const a = j * 0.849 + (i * TAU) / 10;
      const scale = rad * (0.787 + 0.343 * r()) * (i % 2 ? 0.76 : 1);
      rim.push([0.012 * j + Math.sin(a) * scale, y + r() * 0.063 + (i % 2 ? 0.027 : 0), Math.cos(a) * scale]);
    }
    for (let i = 0; i < 10; i++) {
      const p = rim[i],
        q = rim[(i + 1) % 10];
      k.tri(p, q, tip, tone(col, 0.796 + 0.277 * r() + 0.077 * j), Fx.leaf);
      k.tri(q, p, [0.012 * j, y + 0.091, 0], tone(col, 0.733), Fx.leaf);
    }
  }
}
function maple(k: Kit, kind: number) {
  const r = dice(13672 + kind * 531);
  const tint = [0, 0, 0x7d9f30, 0xe97b28, 0xb9362d, 0xe2af22][kind];
  k.rod([0, -0.09, 0], [0.041, 0.737, 0], 0.032, 0x643b2c, Fx.bark, 6, 0.012);
  for (let i = 0; i < 6; i++) {
    const a = i * 2.4,
      d = 0.194 + r() * 0.115;
    const x = d * Math.sin(a),
      z = d * Math.cos(a),
      y = 0.582 + 0.138 * r();
    k.rod([0, 0.32, 0], [x, y, z], 0.015, 0x54352d, Fx.paint, 4, 0.007, false);
    k.oval(x, y, z, 0.432, 0.304, 0.318, tone(tint, 0.764 + 0.295 * r()), Fx.leaf, 7, 4, 0, a, 0.243);
  }
  k.oval(0.039, 0.799, 0, 0.576, 0.387, 0.527, tone(tint, 1.154), Fx.leaf, 8, 4);
}
function canopy(k: Kit, kind: number) {
  const r = dice(647 + 310 * kind);
  const tint = [0x39774b, 0x428139, 0x95b338, 0xfb7f29, 0xe5482f, 0xe6b921][kind];
  if (kind < 2) {
    for (let j = 0; j < 7; j++) {
      const n = 8 - Math.floor(0.67 * j);
      for (let i = 0; i < n; i++) {
        const theta = 0.714 * j + (TAU * (i + r() * 0.271)) / n;
        const d = (0.161 - 0.0181 * j) * (0.911 + 0.31 * r());
        const x = 0.011 * j + Math.sin(theta) * d,
          z = Math.cos(theta) * d;
        const h = 0.293 + j * 0.097 + 0.047 * r();
        const radius = 0.222 - j * 0.022;
        const c = tone(tint, 0.929 + 0.291 * r() + j * 0.044);
        tuft(k, x, h, z, theta, 2.176 + 0.61 * r(), radius, 1.65 * radius, c, (i + j) % 2);
        if (i % 2 === j % 2) tuft(k, x, h + 0.029, z, theta + 1.54, 0.37, radius * 1.14, 1.382 * radius, c, i % 2);
      }
    }
  } else {
    for (let j = 0; j < 5; j++) {
      const n = j === 4 ? 6 : 12;
      for (let i = 0; i < n; i++) {
        const theta = j * 1.761 + (TAU * i) / n;
        const d = [0.247, 0.376, 0.337, 0.253, 0.124][j] + (r() - 0.5) * 0.065;
        const x = Math.sin(theta) * d,
          z = Math.cos(theta) * d;
        const h = 0.481 + j * 0.112 + 0.089 * r(),
          w = 0.325 + 0.176 * r();
        tuft(
          k,
          x,
          h,
          z,
          theta,
          (1.77 - j) * 0.77,
          w,
          w * (0.763 + 0.239 * r()),
          tone(tint, 0.894 + 0.308 * r() + 0.087 * j),
          i % 2,
        );
      }
    }
  }
}
function woods(s: Scenery) {
  const r = dice(8723),
    clusters = new Map<number, Cluster>();
  const add = (x: number, z: number, h: number, kind: number) => {
    const cell = Math.floor((x + 940) / 192) + Math.floor((z + 1700) / 224) * 20;
    const id = cell * 10 + kind;
    const transform = new T.Matrix4().makeRotationY(TAU * r());
    const width = h * (0.911 + r() * 0.264);
    transform.scale(new T.Vector3(width, h, width));
    transform.setPosition(x, height(x, z) - 0.051, z);
    if (!clusters.has(id)) clusters.set(id, { locations: [], kind });
    clusters.get(id)!.locations.push(transform);
    s.city.solid(x, z, 0.047 * h, 0.047 * h, h);
  };
  const open = (x: number, z: number, d: number) => {
    if (s.city.nearby(x, z).some((q) => inside({ x, z }, q, 1.59))) return false;
    if (s.ground.at({ x, z }) !== "grass") return false;
    return [-1, 1].every(
      (i) => s.ground.at({ x: x + i * d, z }) === "grass" && s.ground.at({ x, z: z + i * d }) === "grass",
    );
  };
  for (let i = 0; i < 17943; i++) {
    const x = -889 + r() * 1586,
      z = -1693 + r() * 827;
    const p = { x, z };
    if (z > -1265 && x > -581 && x < -384 && z < -1175) continue;
    if ((z > -1185 && Math.abs(z + 1042) < 16) || (z > -1173 && x > -0.5 && x < 72)) continue;
    if (z < -1246 && Math.abs(x - 521) < 167 && Math.abs(z + 1448) < 176 && dist(p, leafHouse) < 181) continue;
    if (dist(p, starHill) < 47 || dist(p, leafHouse) < 42 || helipads.slice(8).some((q) => dist(q, p) < 24)) continue;
    if (z < -1156 && x > -277 && x < 323) {
      if (lakeRadius(x, z) < 1.055 || (z > -1242 && x > -101 && x < 141)) continue;
    }
    const patch =
      Math.sin(x * 0.039 + Math.sin(z * 0.064)) +
      Math.cos(z * 0.046 - x * 0.018) +
      0.517 * Math.sin(z * 0.192 + x * 0.182);
    const village = z > -1268 && x > -705 && x < 674;
    if ((village && r() > 0.591) || (patch < -0.43 && r() > 0.41)) continue;
    const autumn = Math.sin(z * 0.013 + x * 0.021) + 0.73 * Math.cos(z * 0.053) + 0.46 * patch;
    const hardwood = autumn > 1.04 || r() < 0.135 || (village && r() < 0.323);
    const kind = hardwood
      ? autumn > 1.391
        ? r() < 0.6
          ? 4
          : 3
        : autumn > 0.88 && r() < 0.733
          ? 5
          : 2
      : r() < 0.39
        ? 1
        : 0;
    const h = hardwood ? 5.73 + r() * 5.29 : 8.15 + r() * 9.813 + 0.937 * patch;
    if (!open(x, z, hardwood ? 4.1 : 3.21)) continue;
    add(x, z, h * (village ? 0.807 : 1), kind);
  }
  const templates = Array.from({ length: 6 }, (_, kind) => {
    const k = new Kit();
    if (kind < 2) evergreen(k, 7004 + kind);
    else maple(k, kind);
    const trunk = k.build();
    canopy(k, kind);
    return [trunk, k.build()];
  });
  for (const { locations, kind } of clusters.values()) {
    s.instances(templates[kind][0], locations, kind < 2 ? 701 : 535);
    s.instances(templates[kind][1], locations, 143);
  }
}
export function highlandForest(s: Scenery) {
  mountainWall(s);
  woods(s);
}
