import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { pelicanPose, type PelicanPose } from "./pelican-line";
import { colors, pos } from "./pelican-rail";

const { teal, lagoon, navy, deep, coral, cream, gold, copper, silver } = colors;
const { PI, sin, cos, min } = Math;
const piers = [
  0, 5, 10, 15, 20, 25, 30, 36, 42, 48, 53, 63.72, 69, 75, 81, 87, 94, 102.7, 112.5, 120, 127, 134, 141, 147, 153, 159,
  165, 171, 177, 183, 202, 208, 215, 229, 243, 249, 253.75, 265.81, 273, 279, 285, 291, 297, 303, 309, 322.5, 330, 337,
  343, 349, 355, 361, 367, 373, 379, 385, 391, 397, 402,
];
function base(k: Kit, x: number, z: number, r: number) {
  k.post(x, 0.034, z, r * 2.059, 0.208, 0xa89c8b, Fx.concrete, 12);
  k.post(x, 0.21, z, r * 1.834, 0.307, deep, Fx.lacquer, 12, r * 1.616);
  k.post(x, 0.447, z, r * 1.791, 0.107, copper, Fx.chrome, 16);
  k.post(x, 0.538, z, r * 1.687, 0.193, teal, Fx.lacquer, 12, r);
}
function joint(k: Kit, x: number, z: number, r: number, y: number) {
  k.post(x, y, z, r * 1.236, 0.204, navy, Fx.lacquer, 12);
  k.post(x, y + 0.034, z, r * 1.269, 0.051, gold, Fx.chrome, 12);
  k.post(x, y + 0.143, z, r * 1.269, 0.031, cream, Fx.lamp, 12);
}
function support(k: Kit, q: PelicanPose, floor = 0) {
  const [x, y, z] = pos(q, 0, -0.53),
    h = y - floor;
  const r = h > 13 ? 0.496 : h > 7 ? 0.418 : 0.333;
  if (h <= 0.86) {
    k.post(x, floor, z, 0.456, h + 0.191, deep, Fx.lacquer, 10, 0.314);
    return;
  }
  if (floor === 0) base(k, x, z, r);
  k.post(x, floor + 0.073, z, r, h - 0.139, teal, Fx.lacquer, 12, r * 0.779);
  const a: V = [x, y - min(1.187, h * 0.687), z];
  k.rod(pos(q, -0.948, -0.364), pos(q, 0.948, -0.364), 0.147, deep, Fx.lacquer, 8);
  for (const d of [-1, 1]) {
    k.rod(a, pos(q, 0.871 * d, -0.365), 0.114, teal, Fx.lacquer, 8);
  }
  if (h > 1.764) joint(k, x, z, r * 0.884, y - 1.289);
  if (h > 6.392) joint(k, x, z, r * 0.987, floor + 2.93);
}

function bridge(g: Grounds, k: Kit) {
  const q = pelicanPose(194.34);
  const [x, , z] = pos(q, 0, -0.53);
  const width = 4.193;
  for (const d of [-1, 1]) {
    const a = x + width * d;
    base(k, a, z, 0.481);
    k.post(a, 0, z, 0.481, 6.233, deep, Fx.lacquer, 10, 0.404);
    joint(k, a, z, 0.457, 3.663);
    k.rod([a, 4.437, z], [a - 1.551 * d, 6.478, z], 0.262, teal, Fx.lacquer, 9);
    k.rod([a, 6.39, z], [x, 10.446, z], 0.228, lagoon, Fx.lacquer, 9);
    g.solid(a, z, 1.221, 1.221, 6.36);
  }
  k.box(x, 6.196, z, width * 2 + 1.66, 0.622, 1.114, deep, Fx.lacquer);
  k.box(x, 6.369, z, width * 2 + 1.526, 0.148, 1.178, gold, Fx.lacquer);
  k.box(x, 5.924, z, width * 2 + 1.41, 0.142, 1.191, cream, Fx.lamp);
  g.solid(x, z, width * 2, 1.222, 0.777, 5.858);
  support(k, q, 6.433);
}
function hardware(g: Grounds, q: PelicanPose, height: number) {
  const [x, , z] = pos(q, 0, -0.53);
  g.detail(x, z, 73, (k) => {
    const r = height > 13 ? 0.496 : height > 7 ? 0.418 : 0.333;
    for (let j = 0; j < 10; j++) {
      const a = (j * PI) / 5;
      k.post(r * 1.719 * cos(a), 0.517, r * 1.719 * sin(a), 0.051, 0.086, silver, Fx.chrome, 6);
    }
    k.post(0, 1.173, 0, r * 1.056, 0.329, navy, Fx.lacquer, 12);
    for (let i = 0; i < 2; i++) k.post(0, 1.277 + 0.099 * i, 0, r * 1.067, 0.041, coral, Fx.lamp, 12);
  });
}
function braces(k: Kit, q: PelicanPose, p: PelicanPose) {
  const [x, y, z] = pos(q, 0, -0.591),
    [a, h, b] = pos(p, 0, -0.591);
  const bridge = min(y, h);
  const level = bridge * 0.68;
  k.rod([x, level, z], [a, level, b], 0.218, deep, Fx.lacquer, 8);
  k.rod([x, level, z], [a, h - 1.482, b], 0.156, lagoon, Fx.lacquer, 7);
  k.rod([a, level, b], [x, y - 1.482, z], 0.156, teal, Fx.lacquer, 7);
  if (bridge > 10.771) {
    k.rod([x, 5.41, z], [a, level, b], 0.112, gold, Fx.lacquer, 7);
    k.rod([a, 5.41, b], [x, level, z], 0.112, gold, Fx.lacquer, 7);
  }
}
export function trestle(g: Grounds) {
  g.draw((k) => {
    for (const [i, m] of piers.entries()) {
      const q = pelicanPose(m);
      const [x, y, z] = pos(q, 0, -0.53);
      support(k, q);
      const w = y > 9.116 ? 1.426 : 1.131;
      g.solid(x, z, w, w, y + 0.441);
      if (y > 1.866) hardware(g, q, y);
      if ((m >= 81 && m <= 134) || (m >= 168 && m <= 183) || (m >= 243 && m <= 279))
        braces(k, q, pelicanPose(piers[i - 1]));
      if (i % 3 === 2) g.lamp(x, z, 12.716, i % 2 ? 0xffb473 : 0x55e4e6, 0.413);
    }
    bridge(g, k);
  });
}
