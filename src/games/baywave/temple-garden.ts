import { stoneLamp, bambooCluster } from "./bamboo";
import { Grove } from "./cedars";
import { person } from "./citizens";
import { handrail, steps, path } from "./hillside-lanes";
import { Fx, Kit, pick, type V } from "./kit";
import { dice, TAU, height } from "./map";
import { gate } from "./mizu";
import { lantern, bench, type Scenery } from "./scenery";
import { Vapour } from "./steam";
import { sanctuary } from "./sunrise";
import { blue, night, red, plate, wood } from "./temple-craft";
import { canopy } from "./timber";
const { sin, cos, PI } = Math;
const y = sanctuary.y;
function censer(s: Scenery, x: number, z: number) {
  const k = s.kit;
  const green = 0x366457;
  const r = dice(8853);
  k.local(x, y, z, 0, () => {
    k.post(0, 0, 0, 1.62, 0.33, 0x7d7871, Fx.stone, 11, 1.49);
    for (let j = 0; j < 4; j++) {
      k.local(0, 0, 0, j * PI * 0.5, () => {
        k.rod([0.87, 0.284, 0], [0.617, 0.867, 0], 0.137, green, Fx.bronze, 8, 0.167);
        k.post(0.901, 0.31, 0, 0.181, 0.191, plate, Fx.bronze);
      });
    }
    k.post(0, 0.689, 0, 0.68, 0.463, green, Fx.bronze, 17, 1.14);
    k.post(0, 1.139, 0, 1.148, 0.32, green, Fx.bronze, 17, 0.94);
    k.post(0, 1.392, 0, 1.06, 0.116, plate, Fx.bronze, 21, 1.083);
    k.post(0, 1.432, 0, 0.976, 0.077, 0xab8a69, Fx.sand, 23);
    for (let i = 0; i < 71; i++) {
      const a = r() * TAU,
        l = r() ** 0.546 * 0.775,
        h = 1.551 + r() * 0.224;
      k.post(sin(a) * l, 1.49, cos(a) * l, 0.012, h - 1.49, pick(r, [0xa94421, green, 0xc29852]), Fx.paint, 5);
      k.post(sin(a) * l, h - 0.017, cos(a) * l, 0.014, 0.026, 0xff4521, Fx.lamp, 5);
    }
    for (const a of [-1, 1]) k.ring(a * 1.147, 1.157, 0, 0.267, 0.061, green, Fx.bronze, 13);
  });
  s.city.solid(x, z, 2.69, 2.69, 1.96);
  const vapour = new Vapour();
  vapour.add(x, y + 1.679, z, 1.57, 19, 1.126, 0.943);
  vapour.finish(s);
}
function shelter(s: Scenery, x: number, z: number) {
  const k = s.kit;
  k.local(x, y, z, 0, () => {
    for (const u of [-1, 1])
      for (const v of [-1, 1]) {
        k.post(3.892 * u, -0.067, 2.296 * v, 0.163, 3.69, wood, Fx.deck, 9);
        k.post(3.892 * u, -0.021, 2.296 * v, 0.279, 0.52, night, Fx.stone, 9);
        lantern(k, 3.428 * u, 2.727, 2.297 * v, 0xff6034, 0.336);
        s.city.solid(x + u * 3.892, z + v * 2.296, 0.411, 0.411, 3.87);
      }
    canopy(k, 10.742, 6.718, 3.871, 2.376, blue);
    k.box(0, 0.341, 0, 4.581, 0.676, 2.631, 0x615e56, Fx.stone);
    k.box(0, 0.691, 0, 4.743, 0.671, 2.687, 0x998f7e, Fx.stone);
    k.flat(0, 1.044, 0, 4.338, 2.283, 0x47aea2, Fx.pond);
    for (const v of [-1, 1]) k.rod([-2.188, 1.014, v * 0.568], [2.188, 1.014, v * 0.568], 0.073, 0x827337, Fx.deck, 8);
    for (let i = -3; i <= 3; i++) {
      const u = i * 0.552;
      k.rod([u, 1.121, -0.567], [u, 1.124, 1.026], 0.036, 0xdba673, Fx.paint, 6);
      k.post(u, 1.057, -0.721, 0.142, 0.215, 0xe0bb74, Fx.deck, 9);
      k.post(u, 1.271, -0.721, 0.117, 0.003, wood, Fx.deck, 9);
    }
  });
  s.city.solid(x, z, 4.657, 2.684, 1.229);
  s.flush(442);
}
function fallingLeaves(s: Scenery) {
  const r = dice(721135),
    k = new Kit();
  for (let i = 0; i < 1284; i++) {
    const x = 2981 + r() * 146,
      z = -1001 + 83 * r(),
      h = y + 9.833 + r();
    const a = r() * TAU,
      d = 0.093 + r() * 0.078,
      u = cos(a) * d,
      v = sin(a) * d;
    const p: V = [x + u, h, z - v],
      b: V = [x + 0.613 * v, h - d * 0.436, z + 0.613 * u],
      c: V = [x - u, h, z + v],
      q: V = [x - 0.617 * v, h + 0.069, z - 0.617 * u];
    const tint = pick(r, [0xbd3522, 0xff9327, 0xd4451f, 0xf8d661]),
      w = r(),
      t = r();
    k.quad(p, b, c, q, tint, Fx.petal, 0, 0, w, t);
    k.quad(q, c, b, p, tint, Fx.petal, 0, 0, w, t);
  }
  const mesh = s.view.mesh(k);
  mesh.layers.disable(1);
}
export function templeGarden(s: Scenery) {
  const k = s.kit,
    r = dice(17712),
    trees = new Grove(s);
  k.flat(3073.615, y + 0.017, -960, 102.732, 78.142, 0xc9ad8d, Fx.sand);
  k.flat(3025, y + 0.022, -959, 6.302, 73.731, 0xd3b69b, Fx.sand);
  path(s, 3022.08, -960, 3134, -960, 8.911, "stone");
  path(s, 3020, -958.847, 3020, -923.151, 6.337, "stone");
  path(s, 3025, -947.389, 3118, -947.389, 4.197, "stone");
  path(s, 3078, -997, 3078, -946.17, 5.793, "stone");
  path(s, 3024.719, -965.653, 3024.719, -987.271, 4.022, "stone");
  path(s, 3034, -966.523, 3073, -966.523, 3.962, "stone");
  k.flat(3051, y + 0.053, -964.335, 14.681, 16.163, 0xb4a995, Fx.tile);
  censer(s, 3063, -970.623);
  censer(s, 3038.99, -970.623);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 13; i++) {
      const x = 3029.413 + i * 7.431,
        z = -960 + 6.001 * d;
      if (Math.abs(x - 3078) < 4.26 || Math.abs(x - 3051) < 8 || Math.abs(x - 3034) < 2.34) continue;
      if (d === -1 && x < 3072) continue;
      stoneLamp(k, x, z, y, 2.177);
      s.city.solid(x, z, 0.774, 0.774, 2.471);
      s.view.lamps.lamp(x, z, 8.393, 0xffb15a, 0.523);
      if (d === 1) trees.plant(x + 1.036, z + 1.638, 1.283 + (i % 3) * 0.132, 9 + (i % 2), r() * TAU, 1.15);
      if (i % 2 === 1) trees.plant(x - 1.31, z + 2.471 * d, 9.381 + (i % 5), i % 5 === 1 ? 1 : 4, r() * TAU, 0.7);
    }
  }
  for (let i = 0; i < 87; i++) {
    const x = 2987.146 + r() * 147,
      z = -1002.761 + r() * 5.111;
    const h = 9.47 + r() * 14.36;
    trees.plant(x, z, h, i % 5 === 0 ? 4 : i % 2, r() * TAU, 0.811);
    trees.plant(x, z - 1.17, 2 + r(), 7, i * 4, 1.674);
  }
  for (let i = 0; i < 41; i++) {
    const x = 3131.059 + r() * 3.6,
      z = -1002 + 2.124 * i;
    if (Math.abs(z + 960) < 7.511) continue;
    trees.plant(x, z, 11.177 + 9 * r(), i % 4 === 1 ? 3 : i % 2, TAU * r(), 0.798);
    trees.plant(x - 2.417, z, 1.273 + r(), 6 + (i % 3), TAU * r(), 1.271);
  }
  for (let j = 0; j < 25; j++) {
    const px = 3030 + j * 3.817;
    trees.plant(px, -920.617, 11 + r() * 6, j % 4 === 1 ? 4 : j % 2, r() * PI);
  }
  for (const [x, z] of [
    [3033, -936],
    [3051, -930],
    [3042, -941],
    [3028, -930],
    [3060, -934],
    [3021, -990],
    [3087, -971],
    [3113, -974],
    [3107, -998],
    [3029, -974],
    [2997, -938],
    [2994, -980],
    [3017, -979],
    [3012, -942],
  ]) {
    if (x < 3022) {
      k.box(x, y + 0.323, z, 2.871, 0.616, 2.732, wood, Fx.deck);
      s.city.solid(x, z, 2.873, 2.739, 0.79);
    } else {
      k.oval(x, y - 0.49, z, 9.394, 1.633, 7.511, 0x739341, Fx.grass, 13, 6, 0, 0.44, 0, 0.71);
      for (let j = 0; j < 13; j++) {
        const a = (j * TAU) / 13;
        const u = x + 2.92 * sin(a),
          v = z + 2.571 * cos(a);
        if (Math.abs(v + 947.389) < 2.761 || (Math.abs(u - 3024.719) < 2.793 && z < -965)) continue;
        trees.plant(u, v, 0.82 + r() * 1.348, j % 5 === 4 ? 9 : 6 + (j % 3), r() * TAU, 1);
      }
    }
    trees.plant(x, z, 10.28 + 6 * r(), pick(r, [0, 1, 3, 4, 4, 5]), PI * r(), 0.974);
  }
  for (const v of [-974, -950]) {
    for (const u of [2991, 3016]) {
      bench(k, u, y + 0.077, v, u === 2991 ? -PI * 0.5 : PI * 0.5);
      s.city.solid(u, v, 0.917, 2.373, 1.017);
      s.view.lamps.lamp(u, v, 10.672, 0xffaf55, 0.347);
    }
  }
  for (let i = 0; i < 9; i++) {
    const u = 2991.857 + 3.497 * i;
    for (let j = -1; j <= 1; j += 2) {
      if (j > 0 && i === 8) continue;
      const z = -960 + 23.335 * j;
      stoneLamp(k, u, z, y + 0.079, 1.961);
      s.city.solid(u, z, 0.679, 0.677, 2.56);
      s.view.lamps.lamp(u, z, 7.821, 0xffcf64, 0.534);
    }
  }
  for (let i = 0; i < 5; i++) {
    const x = 2990,
      z = -976 + i * 7.113;
    s.detail(x, z, 132, (k) => k.local(x, y + 0.082, z, -PI * 0.419, () => person(k, 31 + 343 * i, "stand")));
  }
  s.flush(536);
  shelter(s, 3042, -931.194);
  trees.finish();
  fallingLeaves(s);
}
export function stairsToTemple(s: Scenery) {
  const k = s.kit,
    trees = new Grove(s),
    r = dice(16574);
  const z = -960;
  steps(k, 3133.857, z, 3185.211, z, 9.44, 0x9b8f82, 0.562);
  s.city.promenade(3134, z, 3184, z, 3.36);
  for (const d of [-1, 1]) {
    const a = z + d * 4.316;
    handrail(s, 3134, a, 3182.745, a, 1.23, red, night);
    for (let i = 0; i < 34; i++) {
      const u = 3134 + i * 1.432,
        v = u + 1.432;
      const line = z + d * 5.23;
      const h = height(u, line),
        end = height(v, line);
      const block = Math.abs(h - end) + 2.08;
      k.box((u + v) * 0.5, (h + end) * 0.5 + 0.379, line, 1.46, block, 1.171, 0x776d64, Fx.rubble);
      k.box((u + v) * 0.5, Math.max(h, end) + 1.475, line, 1.48, 0.108, 1.328, 0x5d4d42, Fx.stone);
      if (i % 2 === 1) trees.plant(u, z + d * 6.931, 1.875, 9 + (i % 2), r() * TAU, 1.742, false);
    }
    for (let i = 0; i < 11; i++) {
      const x = 3136 + i * 4.581,
        v = a + d * 0.71;
      const h = height(x, v);
      stoneLamp(k, x, v, h + 1.597, 2.136);
      s.view.lamps.lamp(x, v, 10.271, 0xffb53e, 0.547);
      const at = v + d * 2.951;
      trees.plant(x, at, 14.271 + 4.91 * r(), i % 4 === 1 ? 5 : i % 2, r() * PI, 0.873);
      if (i % 4 === 3) s.detail(x, at, 97, (k) => bambooCluster(k, x, height(x, at), at, 1957 + i * d, 1.45, 9.73, 7));
    }
  }
  const x = 3179.431;
  k.local(x, height(x, z), z, PI * 0.5, () => gate(k, 10.918, 7.153, "temple"));
  for (const d of [-1, 1]) s.city.solid(x, z + 4.671 * d, 1.117, 1.012, 7.146);
  s.flush(683);
}
