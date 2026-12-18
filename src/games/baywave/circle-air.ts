import { type Scenery, cream } from "./scenery";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { raisedLetters } from "./raised-letters";
import { routeChart, terminalSeat, tickets } from "./air-waiting";
import { valise } from "./apron";
import { person } from "./citizens";
import { circleAir } from "./coast-walk";
import { walkway } from "./landscape";

const { sin, PI } = Math;
const red = 0xe04221,
  blue = 0x174982,
  navy = 0x1b344f,
  sky = 0x149ea3,
  gold = 0xffae37;
const { half, reach } = circleAir;
function cap(k: Kit) {
  const point = (u: number, v: number, y: number): V => {
    const s = sin(0.5 * PI * u);
    return [half * u, 4.476 + 0.768 * (1 - s * s) + 0.279 * v * v + 0.466 * v + y, reach * v];
  };
  for (let i = -12; i < 12; i++) {
    const u = i / 12,
      b = (i + 1) / 12;
    for (let j = -3; j < 3; j++) {
      const v = j / 3,
        w = (j + 1) / 3;
      const c = Math.abs(i + 0.5) > 10 ? (Math.abs(i + 0.5) > 11 ? red : gold) : j === 2 ? sky : cream;
      k.quad(point(u, v, 0), point(u, w, 0), point(b, w, 0), point(b, v, 0), c, Fx.lacquer);
      k.quad(point(u, v, -0.227), point(b, v, -0.227), point(b, w, -0.227), point(u, w, -0.227), cream, Fx.porcelain);
      if (i === -12 || i === 11) {
        const h = i < 0 ? -1 : 1;
        k.quad(point(h, v, 0), point(h, w, 0), point(h, w, -0.273), point(h, v, -0.273), blue, Fx.lacquer);
      }
    }
    for (const d of [-1, 1]) {
      k.quad(point(u, d, 0), point(b, d, 0), point(b, d, -0.227), point(u, d, -0.227), blue, Fx.lacquer);
      k.rod(point(u, d, -0.239), point(b, d, -0.239), 0.068, cream, Fx.lamp, 7, 0.068, false);
    }
  }
  for (const d of [-1, 1]) {
    const x = d * 7.318;
    for (const v of [-2.831, 1.11]) {
      k.post(x, 0, v, 0.309, 0.288, navy, Fx.chrome, 9);
      k.post(x, 0.227, v, 0.187, 4.236 + 0.12 * v, blue, Fx.lacquer, 9, 0.132);
      k.post(x, 1.327, v, 0.19, 0.079, gold, Fx.chrome, 9);
      k.rod([x, 3.014, v], [d * 6.243, 4.689 + 0.1 * v, v + 0.518], 0.122, sky, Fx.lacquer, 7);
      k.rod([x, 3.068, v], [d * 7.993, 4.46 + v * 0.119, v - 0.51], 0.12, blue, Fx.lacquer, 7);
    }
    k.box(d * 2.813, 4.364, -0.421, 3.332, 0.092, 0.432, blue, Fx.panel);
    k.box(d * 2.813, 4.287, -0.421, 3.193, 0.063, 0.391, cream, Fx.lamp);
    for (const x of [1.377, 4.25]) k.post(d * x, 4.371, -0.421, 0.035, 0.696, blue, Fx.chrome, 6);
  }
}
function marquee(k: Kit) {
  k.box(0, 4.919, 3.851, 10.46, 1.561, 0.394, navy, Fx.lacquer);
  k.box(0, 4.246, 3.914, 10.826, 0.206, 0.494, red, Fx.lacquer);
  raisedLetters(k, "CIRCLE", -0.756, 4.971, 4.072, 0.731, cream, 1.043, Fx.lamp);
  raisedLetters(k, "AIR", 3.521, 4.971, 4.072, 0.73, gold, 1.104, Fx.lamp);
  k.rod([-4.149, 4.916, 4.029], [-4.149, 4.916, 4.107], 0.552, sky, Fx.lacquer, 18);
  k.ring(-4.149, 4.916, 4.122, 0.509, 0.031, cream, Fx.lamp, 19);
  raisedLetters(k, "H", -4.153, 4.916, 4.137, 0.611, cream, 1, Fx.lamp);
  for (const d of [-1, 1])
    for (let j = 0; j < 3; j++) {
      k.box(
        d * (5.818 - j * 0.134),
        5.343 - j * 0.297,
        3.934,
        1.426 - 0.274 * j,
        0.165,
        0.248,
        j === 1 ? gold : sky,
        Fx.lacquer,
      );
    }
  k.box(0, 3.602, -3.487, 13.732, 1.313, 0.217, blue, Fx.lacquer);
  k.local(0, 3.611, -3.62, PI, () => raisedLetters(k, "SEABIRD  HELIPORT", 0, 0, 0, 0.553, cream, 1.171, Fx.lamp));
}
function lounge(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.027, 1.808, 18.718, 13.487, 0xdfc399, Fx.tile);
    k.box(0, 1.531, -3.458, 13.74, 3.03, 0.147, sky, Fx.panel);
    for (const d of [-1, 1]) {
      k.box(d * 6.901, 2.01, -3.446, 0.164, 3.953, 0.269, navy, Fx.panel);
      k.box(0, 1.677 + 0.781 * d, -3.558, 13.792, 0.171, 0.118, cream, Fx.lacquer);
    }
    k.local(-3.782, 0.03, -0.903, 0, () => tickets(k, "CIRCLE"));
    k.local(3.143, 0.032, -3.252, 0, () => routeChart(k));
    k.front(-3.916, 2.147, -3.37, 4.639, 1.861, cream, Fx.directory + 12);
  });
  g.solid(0, -3.367, 13.811, 0.623, 4.231);
  g.solid(-3.782, -0.903, 4.187, 1.19, 1.391);
  g.detail(-3.717, -2.132, 78, (k) => k.local(0, 0.038, 0, PI, () => person(k, 7724, "stand", false, "agent")));
  g.solid(-3.717, -2.132, 0.545, 0.553, 1.798);
  g.guest(-4.661, 0.576, -0.261, 0.035);
  g.detail(-3.948, 0.574, 87, (k) => valise(k, 0, 0.047, 0, 4));
  g.solid(-3.948, 0.574, 0.634, 0.446, 0.562);
  for (let j = 0; j < 4; j++) {
    const x = 2.411 + j * 1.181;
    g.detail(x, -1.281, 91, (k) => k.local(0, 0.047, 0, 0, () => terminalSeat(k, j)));
    g.draw((k) => k.post(x, 0.037, -1.281, 0.197, 0.313, navy, Fx.chrome, 8));
    g.solid(x, -1.281, 1.116, 1.071, 1.447);
    if (j === 0 || j === 2) g.sitter(x, -1.254, 0, 0.781);
  }
  g.detail(3.497, -0.486, 87, (k) => valise(k, 0, 0.041, 0, 3));
  g.solid(3.497, -0.486, 0.576, 0.447, 0.434);
  for (const d of [-1, 1]) {
    for (const z of [-2.831, 1.11]) g.solid(7.318 * d, z, 0.534, 0.524, 4.534);
    g.lamp(4.577 * d, 1.274, 9.774, 0xffd87b, 0.691);
    g.planter(8.553 * d, -1.024, 1.475, 4.018, navy, true);
  }
}
export function circleShelter(s: Scenery) {
  const { x, z } = circleAir,
    g = new Grounds(s, x, z);
  g.draw((k) => {
    cap(k);
    marquee(k);
  });
  g.solid(0, 0, 2 * half, 2 * reach, 1.69, 4.066);
  lounge(g);
  walkway(
    s,
    [
      [x, 163.491],
      [x, 170.182],
      [x, 174.217],
    ],
    3.013,
    Fx.stone,
    0x72b0b6,
    0.047,
  );
  g.finish(584);
}
