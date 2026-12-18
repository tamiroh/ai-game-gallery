import { medallion } from "./air-lounge";
import { routeChart, terminalSeat, tickets } from "./air-waiting";
import { glazing } from "./glasshouse";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { marineAir } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron, railColor, type Scenery } from "./scenery";
import { badge } from "./signs";
import { suitcase } from "./sunset-terminal";

const { abs, PI, sin } = Math;
const cobalt = 0x1d4e8c,
  red = 0xec5834,
  gold = 0xffb128,
  teal = 0x0b9eab,
  deep = 0x1a354d,
  sun = 0xffdd85;
const feather = (u: number, v: number, dy = 0): V => {
  const t = abs(v);
  const glide = 2.461 * sin(PI * t ** 1.116 * 0.897) + 2.237 * t ** 4;
  return [u * 7.767 * (1 - 0.351 * t ** 3) + 1.873 * t ** 3, 4.438 + glide + 0.446 * u * u + dy, 11.297 * v];
};
function gull(k: Kit) {
  for (const d of [-1, 1]) {
    for (let j = 0; j < 21; j++) {
      const a = (j * d) / 21,
        b = ((j + 1) * d) / 21;
      for (let i = 0; i < 10; i++) {
        const u = i * 0.2 - 1,
          v = u + 0.2;
        const c = j >= 19 ? red : i < 2 ? teal : cream;
        const p = feather(u, a),
          q = feather(u, b),
          r = feather(v, b),
          s = feather(v, a);
        if (d > 0) k.quad(p, q, r, s, c, Fx.lacquer);
        else k.quad(s, r, q, p, c, Fx.lacquer);
        const e = feather(u, a, -0.241),
          f = feather(u, b, -0.241),
          g = feather(v, b, -0.241),
          h = feather(v, a, -0.241);
        if (d > 0) k.quad(h, g, f, e, cream, Fx.paint);
        else k.quad(e, f, g, h, cream, Fx.paint);
        if (j === 20) k.rod(f, g, 0.139, red, Fx.panel, 8);
        if (j % 3 === 0) k.rod(e, h, 0.062, railColor, Fx.chrome, 6, 0.062, false);
      }
      for (const edge of [-1, 1]) {
        const p = feather(edge, a, -0.121),
          q = feather(edge, b, -0.121);
        k.rod(p, q, 0.212, red, Fx.lacquer, 10, 0.212, false);
        k.rod(feather(edge, a, -0.331), feather(edge, b, -0.331), 0.052, sun, Fx.lamp, 6, 0.052, false);
        k.rod(
          feather(edge * 0.733, a, -0.241),
          feather(edge * 0.733, b, -0.241),
          0.129,
          teal,
          Fx.lacquer,
          8,
          0.129,
          false,
        );
      }
    }
    k.local(d * 7.219, 0, 0, (d * PI) / 2, () => {
      k.box(0, 4.129, 0, 9.199, 1.228, 0.4, deep, Fx.panel);
      k.box(0, 3.568, 0.176, 9.259, 0.126, 0.18, gold, Fx.lamp);
      raisedLetters(k, "MARINE AIR", 0, 4.128, 0.283, 0.622, cream, 1.164, Fx.lamp);
      for (const t of [-1, 1]) {
        k.rod([t * 3.747, 4.439, 0.033], [t * 3.747, 6.858, 0.033], 0.056, iron, Fx.chrome);
        k.box(t * 4.113, 4.102, 0.207, 0.467, 0.467, 0.106, red, Fx.lacquer, 0, 0, PI * 0.25);
      }
      k.local(0, 6.542, 0.041, 0, () => medallion(k, 1.323));
      k.post(0, 4.684, 0, 0.112, 1.283, iron, Fx.chrome);
      k.rod([0, 6.229, 0.06], [0, 4.731, -1.433], 0.093, iron, Fx.chrome);
      k.local(0, 4.087, -0.228, PI, () =>
        raisedLetters(k, d > 0 ? "FLIGHTS" : "MARINA", 0, 0, 0.026, 0.529, sun, 1.271, Fx.lamp),
      );
    });
  }
}
function fittings(g: Grounds) {
  const panes = new Kit();
  g.draw((k) => {
    gull(k);
    k.flat(0, 0.069, 0, 13.123, 17.844, teal, Fx.marble);
    k.flat(0, 0.073, 0, 12.682, 17.353, 0xebce9b, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(0, 0.081, d * 1.727, 13.127, 0.214, cobalt);
      k.flat(0, 0.086, d * 1.869, 13.117, 0.123, gold);
      for (const m of [-1, 1]) {
        const x = 6.474 * d,
          z = 5.417 * m;
        k.post(x, 0.036, z, 0.241, 6.342, cobalt, Fx.lacquer, 12, 0.149);
        k.post(x, 0.073, z, 0.415, 0.43, iron, Fx.panel, 10, 0.33);
        k.post(x, 0.481, z, 0.297, 0.12, gold, Fx.chrome, 10);
        k.rod([x, 3.401, z], feather(0.733 * d, 0.223 * m, -0.252), 0.116, teal, Fx.lacquer, 8, 0.166);
        k.rod([x, 5.031, z], feather(0.733 * d, 0.746 * m, -0.247), 0.141, teal, Fx.lacquer, 8, 0.152);
        k.rod([x, 5.718, z], feather(0.733 * d, 0.479 * m, -0.223), 0.137, cobalt, Fx.lacquer, 8, 0.221);
        k.box(4.172 * d, 0.446, 8.137 * m, 4.184, 0.753, 0.327, cobalt, Fx.panel);
        k.box(4.175 * d, 0.856, 8.137 * m, 4.23, 0.102, 0.477, red);
        k.box(4.173 * d, 3.888, 8.137 * m, 4.221, 0.187, 0.311, teal, Fx.panel);
        for (let j = -1; j <= 1; j++) k.post(4.17 * d + j * 1.978, 0.798, 8.137 * m, 0.074, 3.103, iron, Fx.chrome);
        panes.front(d * 4.17, 2.317, 8.137 * m, 4.116, 2.953, 0xffffff, Fx.glass, 2, 1);
        g.solid(d * 4.168, 8.137 * m, 4.151, 0.377, 3.907);
        g.solid(x, z, 0.653, 0.647, 6.593);
        const f = feather(0.474 * d, 0.529 * m, -0.211);
        k.rod(f, [f[0], 4.451, f[2]], 0.028, iron, Fx.chrome, 6);
        k.post(f[0], 4.097, f[2], 0.417, 0.334, red, Fx.lacquer, 12, 0.119);
        k.oval(f[0], 4.032, f[2], 0.677, 0.283, 0.666, sun, Fx.lamp, 10, 7);
      }
    }
  });
  glazing(g, panes);
}
function wait(g: Grounds, x: number, z: number, d: number) {
  const a = (d * PI) / 2;
  g.draw((k) => {
    k.box(x, 0.429, z, 0.18, 0.196, 4.27, iron, Fx.chrome);
    for (const v of [-1, 1]) {
      k.post(x, 0.074, z + v * 1.616, 0.087, 0.378, iron, Fx.chrome);
      k.box(x, 0.134, z + v * 1.616, 1.014, 0.097, 0.171, railColor, Fx.chrome);
    }
  });
  g.solid(x, z, 1.044, 4.693, 1.491);
  for (let i = 0; i < 4; i++) {
    const v = z + (i - 1.5) * 1.171;
    g.detail(x, v, 112, (k) => terminalSeat(k, i + (d > 0 ? 1 : 0)), a);
    if (i % 2 === 0 || (z > 0 && i === 3)) g.sitter(x, v, a, 0.764);
  }
  const u = x + d * 0.934,
    v = z - 0.078;
  g.detail(u, v, 95, (k) => suitcase(k, 0, 0, z > 0 ? red : teal, a - 0.439));
  g.solid(u, v, 0.561, 0.636, 1.077);
}
function visitors(g: Grounds) {
  g.detail(-3.288, -4.826, 108, (k) => tickets(k, "MARINE"), PI / 2);
  g.solid(-3.282, -4.826, 1.061, 4.057, 2.044);
  g.guest(-4.372, -4.956, -PI / 2, 0.075);
  g.guest(-2.238, -4.221, PI / 2, 0.075);
  g.detail(-5.749, -4.853, 119, routeChart, PI / 2);
  g.solid(-5.741, -4.913, 0.46, 4.633, 4.041);
  g.detail(
    -5.929,
    -4.855,
    94,
    (k) => {
      k.box(0, 2.102, 0, 4.581, 2.938, 0.071, cobalt);
      badge(k, 0, 2.116, 0.057, 4.236, 2.202, 121, 0xb4b5bf);
    },
    -PI / 2,
  );
  wait(g, -5.432, 5.028, 1);
  wait(g, 5.175, -5.024, -1);
  wait(g, 5.185, 5.012, -1);
  for (const d of [-1, 1]) g.lamp(0.818, d * 4.559, 11.138, 0xffc169, 0.614);
}
export function marineAirTerminal(s: Scenery) {
  const g = new Grounds(s, marineAir.x, marineAir.z);
  fittings(g);
  visitors(g);
  g.finish(417);
}
