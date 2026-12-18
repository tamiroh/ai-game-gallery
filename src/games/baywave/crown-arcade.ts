import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { flyer, pot } from "./architecture";
import { fanlight } from "./arcades";
import { badge } from "./signs";
import { showroom } from "./showroom";
import type { Scenery } from "./scenery";

const { PI } = Math;
const night = 0x18263d,
  gilt = 0xce9f62,
  ivory = 0xffdeb1;
const side = 14.327,
  end = 35.44;
const inside = [17, 3, 16, 1, 6, 4, 13, 20];
const street = [7, 22, 9, 10, 14, 23, 2, 13, 21, 12, 6, 4, 9, 10, 16, 0];

function entry(k: Kit, east: boolean, north: boolean) {
  const color = east ? 0x125265 : 0x77314a;
  const accent = east ? 0x79e6e5 : 0xffaaa3;
  k.box(0, 1.862, 0.182, 8.87, 3.726, 0.33, color, Fx.panel);
  k.front(0, 1.658, 0.356, 4.728, 3.312, 0x315570, Fx.glass);
  k.box(0, 3.773, 1.301, 10.735, 0.523, 2.854, color, Fx.panel);
  k.box(0, 4.054, 1.312, 10.883, 0.145, 2.916, gilt, Fx.bronze);
  k.box(0, 3.532, 1.312, 10.841, 0.143, 2.953, gilt, Fx.chrome);
  k.box(0, 3.422, 1.264, 9.412, 0.074, 2.189, ivory, Fx.lamp);
  k.flat(0, 0.039, 1.567, 5.73, 2.56, color, Fx.rubber);
  for (let j = -2; j <= 2; j++) k.box(j * 1.169, 1.621, 0.417, 0.089, 3.263, 0.112, gilt, Fx.chrome);
  for (const d of [-1, 1]) {
    k.box(2.35 * d, 1.74, 0.397, 0.286, 3.472, 0.236, night);
    k.box(4.302 * d, 2.164, 0.387, 0.634, 4.388, 0.641, night, Fx.marble);
    k.box(4.302 * d, 2.196, 0.742, 0.146, 3.613, 0.092, accent, Fx.lamp);
    k.box(0.169 * d, 1.133, 0.531, 0.053, 0.79, 0.078, gilt, Fx.chrome);
    k.box(3.216 * d, 1.928, 0.37, 1.118, 1.624, 0.149, gilt, Fx.bronze);
    flyer(k, 3.216 * d, 1.928, 0.453, 1.013, 1.512, (east ? 12 : 4) + (north ? 0 : 5) + d);
    for (let j = 0; j < 4; j++) k.box(d * (2.791 + j * 0.51), 3.771, 2.747, 0.331, 0.09, 0.062, ivory, Fx.lamp);
  }
  for (let j = 0; j < 2; j++) k.box(0, 0.281 + j * 2.488, 0.469, 4.561, 0.113, 0.08, gilt, Fx.chrome);
  raisedLetters(k, east ? "EAST WING" : "WEST WING", 0, 3.774, 2.766, 0.32, ivory, 1.196, Fx.lamp);
}
function archways(g: Grounds, north: boolean, east: boolean, rear: boolean) {
  const z = north ? -end : end,
    angle = north ? PI : 0;
  g.draw((k) =>
    k.local(0, 0, z, angle, () => {
      for (const d of [-1, 1]) {
        const x = d * 9.272;
        const shop = ((north ? 5 : 6) + (east ? 10 : 0) + (rear ? 3 : 0) + d * 2) % 24;
        k.front(x, 1.701, 0.059, 9.522, 3.354, 0xffffff, Fx.shop + (shop % 8), 2, 1, 0, shop + 1);
        k.box(x, 3.834, 0.269, 9.781, 1.17, 0.545, night, Fx.panel);
        k.box(x, 0.153, 0.129, 9.671, 0.323, 0.318, night, Fx.marble);
        for (let j = 0; j < 5; j++) {
          const u = x + (j - 2) * 2.376;
          k.box(u, 2.161, 0.118, 0.137, 4.371, 0.288, gilt, Fx.bronze);
          if (j % 2 === 0) k.box(u, 1.733, 0.286, 0.039, 2.723, 0.038, ivory, Fx.lamp);
        }
        k.box(x, 3.292, 0.864, 9.483, 0.24, 1.796, east ? 0x235167 : 0x833b59, Fx.silk, -0.126);
        k.box(x, 3.183, 1.727, 9.483, 0.141, 0.179, gilt, Fx.chrome);
        badge(k, x, 3.883, 0.583, 4.031, 0.858, shop);
        k.box(d * 14.123, 2.172, 0.173, 0.621, 4.424, 0.511, night, Fx.marble);
      }
      entry(k, east, north);
    }),
  );
  for (const d of [-1, 1]) {
    const x = 5.712 * d,
      q = z + (north ? -1 : 1) * 0.99;
    g.solid(x, q, 0.904, 0.865, 1.221);
    g.detail(x, q, 86, (k) => pot(k, 0, 0.016, 0, 1.643, north ? 8912 : 6522, true));
  }
  g.lamp(0, z + (north ? -1 : 1) * 2.28, 11, ivory, 0.8);
}
function poster(k: Kit, east: boolean, id: number) {
  k.box(0, 2.197, 0.179, 3.916, 4.426, 0.392, night, Fx.marble);
  fanlight(k, 0, 0, 0.4, 2.908, 3.957, night, gilt, east ? 0x165961 : 0x7a4156, false);
  k.box(0, 1.679, 0.533, 1.474, 2.211, 0.283, night);
  k.box(0, 1.701, 0.678, 1.428, 2.117, 0.044, gilt, Fx.bronze);
  flyer(k, 0, 1.701, 0.705, 1.334, 2.011, id);
  k.box(0, 2.84, 0.722, 1.612, 0.049, 0.252, ivory, Fx.lamp);
}
export function crownArcade(s: Scenery, x: number, z: number, d: number, rear: boolean) {
  const east = d > 0,
    g = new Grounds(s, x, z);
  const length = rear ? 70.88 : 44.341,
    center = -end + length / 2;
  s.city.footprints.push({ x, z, w: 29, d: 71 });
  g.solid(0, center, 29, length + 0.051, 23.731);
  s.sight.add(x, z + center, 28.46, length - 0.213, 23.7);
  g.draw((k) => k.box(0, 2.482, center, side * 2, 5.017, length, night, Fx.panel));
  for (let j = 0; j < (rear ? 5 : 3); j++) {
    const u = (j - 2) * 14.14;
    const n = j + (rear ? 0 : 5);
    g.shop(-d * 14.417, u, 14.1, inside[n], (-d * PI) / 2, night);
    g.shop(d * 14.417, u, 14.1, street[n + (east ? 8 : 0)], (d * PI) / 2, east ? 0x225568 : 0x633246);
  }
  archways(g, true, east, rear);
  if (rear) {
    archways(g, false, east, rear);
    return;
  }
  g.draw((k) => {
    for (const e of [-1, 1]) k.local(e * side, 0, 8.817, (e * PI) / 2, () => poster(k, east, (east ? 10 : 4) + e));
  });
  g.solid(0, 22.17, 28.983, 26.54, 19.429, 4.302);
  for (const e of [-1, 1]) {
    g.solid(side * e, 9.809, 0.594, 1.849, 4.38);
    g.draw((k) => k.box(side * e, 2.117, 9.809, 0.341, 4.409, 1.849, night, Fx.panel));
  }
  s.sight.add(x, z + 23.045, 28.49, 24.669, 23.68, 4.386);
  return showroom(new Grounds(s, x, z + end), east);
}
