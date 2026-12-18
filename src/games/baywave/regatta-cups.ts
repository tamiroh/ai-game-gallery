import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { raisedLetters } from "./raised-letters";
import { teamNames, sailColors } from "./regatta";
import { cream, iron, railColor } from "./scenery";
import { lifering } from "./portside";

const { PI, sin, cos } = Math;
const brass = 0xe8a238,
  copper = 0xb96344,
  teak = 0x935331,
  gold = 0xffd552,
  ink = 0x112e47,
  light = 0xffd888;
function goblet(k: Kit, s: number, c: number, ribbon: number) {
  k.box(0, s * 0.079, 0, s * 0.677, s * 0.159, s * 0.614, teak, Fx.woodgrain);
  k.box(0, s * 0.108, s * 0.311, s * 0.493, s * 0.061, 0.023, c, Fx.chrome);
  k.post(0, s * 0.141, 0, s * 0.339, s * 0.096, c, Fx.chrome, 14, s * 0.281);
  k.post(0, s * 0.236, 0, s * 0.263, s * 0.098, ink, Fx.marble, 12, s * 0.099);
  k.post(0, s * 0.331, 0, s * 0.149, s * 0.211, c, Fx.chrome, 12, s * 0.079);
  k.post(0, s * 0.492, 0, s * 0.104, s * 0.083, brass, Fx.chrome, 12);
  k.post(0, s * 0.563, 0, s * 0.134, s * 0.193, c, Fx.chrome, 14, s * 0.323);
  k.post(0, s * 0.751, 0, s * 0.323, s * 0.247, c, Fx.chrome, 14, s * 0.36);
  k.post(0, s * 0.963, 0, s * 0.384, s * 0.043, brass, Fx.chrome, 14, s * 0.379);
  k.post(0, s * 1.007, 0, s * 0.331, s * 0.005, copper, Fx.bronze, 14);
  k.rod([0, 0.824 * s, 0.311 * s], [0, 0.824 * s, 0.354 * s], s * 0.092, ribbon, Fx.lacquer, 10);
  for (const d of [-1, 1]) {
    const p = (t: number): V => [(0.318 + 0.201 * cos(PI * t)) * s * d, (0.804 + 0.178 * sin(PI * t)) * s, 0.01 * s];
    for (let i = 0; i < 9; i++)
      k.rod(p(i / 9 - 0.5), p((i + 1) / 9 - 0.5), s * 0.039, c, Fx.chrome, 6, s * 0.039, false);
    k.box(0.431 * s * d, 0.628 * s, 0.05 * s, 0.087 * s, 0.432 * s, 0.049 * s, ribbon, Fx.paint, 0, 0, -d * 0.194);
  }
}
function cabinet(k: Kit) {
  k.box(0, 0.559, 0, 10.578, 0.903, 1.246, teak, Fx.woodgrain);
  k.box(0, 0.193, 0, 10.762, 0.198, 1.284, ink, Fx.panel);
  k.box(0, 1.013, 0, 10.69, 0.197, 1.251, brass, Fx.chrome);
  k.box(0, 2.196, -0.553, 10.588, 2.243, 0.127, ink, Fx.panel);
  k.box(0, 3.36, 0, 10.68, 0.211, 1.21, teak, Fx.woodgrain);
  k.box(0, 3.231, 0.321, 10.373, 0.064, 0.293, light, Fx.lamp);
  for (const d of [-1, 1]) {
    k.box(3.404 * d, 2.119, 0, 3.732, 0.123, 1.117, brass, Fx.chrome);
    for (const u of [1.543, 5.226]) k.box(d * u, 2.151, 0, 0.129, 2.302, 1.184, teak, Fx.woodgrain);
    k.local(0, 3.987, d * 0.457, d > 0 ? 0 : PI, () => {
      k.box(0, 0, 0, 6.627, 1.187, 0.278, ink, Fx.panel);
      raisedLetters(k, "HIBIKI CUP", 0, 0.012, 0.181, 0.432, cream, 1.191, Fx.lamp);
      k.box(0, 0.531, 0.143, 6.571, 0.038, 0.103, gold, Fx.chrome);
      for (const v of [-1, 1]) lifering(k, 2.991 * v, 0, 0.166, 0.248);
    });
    k.box(d * 1.892, 3.989, 0, 0.081, 1.16, 1.062, ink);
  }
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 2.567;
    k.box(x, 0.582, 0.636, 2.314, 0.521, 0.147, ink, Fx.panel);
    k.box(x, 0.364, 0.721, 2.234, 0.054, 0.062, sailColors[i], Fx.lamp);
    raisedLetters(k, teamNames[i].toUpperCase(), x, 0.633, 0.73, 0.237, cream, 1.277);
  }
  gobletAt(k, 0, 1.113, 1.786, 0xffc43b, 0xe13a31);
  for (let i = 0; i < 4; i++) {
    const p = 2.01 + i * 0.941;
    for (const d of [-1, 1]) {
      const color = sailColors[d > 0 ? 3 - i : i];
      gobletAt(k, p * d, 1.103, 0.736 + 0.154 * sin(4 * i + d), i % 2 ? railColor : brass, color);
      gobletAt(k, p * d, 2.179, 0.669 + 0.139 * cos(3 * i + d), i % 2 ? copper : gold, color);
    }
  }
}
function gobletAt(k: Kit, x: number, h: number, s: number, c: number, ribbon: number) {
  k.local(x, h, 0.045, 0, () => goblet(k, s, c, ribbon));
}
function bunting(k: Kit) {
  const p = (t: number): V => [t * 12.687 - 6.343, 8.533 - 2.471 * 4 * t * (1 - t), 0];
  for (let i = 0; i < 12; i++) {
    const a = p(i / 12),
      b = p((i + 1) / 12),
      q = p((i + 0.5) / 12),
      c = sailColors[i % 4];
    k.rod(a, b, 0.022, iron, Fx.chrome, 5, 0.022, false);
    const tip: V = [q[0], q[1] - 1.284, 0.087];
    k.tri(a, b, tip, c);
    k.tri(b, a, tip, c);
    k.box(q[0], q[1] - 0.394, 0.036, 0.277, 0.237, 0.063, cream, Fx.paint, 0, 0, PI / 4);
  }
}
export function regattaCups(g: Grounds) {
  const x = -10.113,
    z = -9.874;
  g.solid(x, z, 10.741, 1.319, 4.527);
  g.detail(x, z, 121, cabinet);
  g.draw((k) => {
    k.local(x, 0, z + 2.88, 0, () => bunting(k));
    k.flat(x, 0.111, z + 2.634, 11.146, 3.679, 0x8f373b, Fx.silk);
  });
  g.guest(-13.578, -8.133, -0.371, 0.104);
  g.guest(-12.747, -7.724, 0.219, 0.104);
  g.guest(-5.793, -7.916, 0.016, 0.104);
  const seats = new Grounds(g.s, g.x, g.z, 0.086);
  for (const d of [-1, 1]) {
    g.lamp(x + d * 3.14, z + 1.183, 7.432, 0xffcf79, 0.472);
    seats.seat(x + d * 2.814, -4.421, PI);
    seats.sitter(x + d * 2.814, -4.421, PI);
  }
}
