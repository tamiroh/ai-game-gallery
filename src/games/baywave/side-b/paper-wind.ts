import { Vector3 } from "three";
import type { Kit, V } from "../kit";
import { TAU, dice } from "../map";
import { Stage, Ink, fade, pose } from "./stage";
import { Ensemble } from "./ensemble";
import { ivory, butter } from "./relics";
const { PI, sin, cos, hypot } = Math;
const red = 0xff2419,
  maroon = 0x8f1333,
  linen = 0xff8866,
  iron = 0x211434;
function fold(k: Kit, large: boolean) {
  for (let j = 0; j < 4; j++) {
    const a = (j * PI) / 2;
    const at = (x: number, y: number, z: number): V => [cos(a) * x - sin(a) * y, sin(a) * x + cos(a) * y, z];
    k.sheet(
      large ? 12 : 3,
      large ? 4 : 1,
      (u, v) => {
        const ankle = sin(u * PI * 0.5);
        const x = (0.514 + 0.432 * v) * ankle;
        const y = -(1 - v) * 0.397 * sin(PI * u) + 0.36 * u * v + 0.061;
        const z = (1 - u) * 0.051 + sin(PI * u) * 0.207 + 0.231 * u * v;
        return at(x, y, z);
      },
      (u, v) => (u > 0.91 ? linen : v > 0.98 ? red : maroon),
      Ink.luminous,
    );
    if (large) {
      k.tri(at(0.016, 0.034, 0.031), at(0.519, 0.032, 0), at(0.94, 0.418, 0.233), red, Ink.lacquer);
      k.rod(at(0.029, 0.037, 0.057), at(0.936, 0.423, 0.227), 0.016, linen, Ink.neon, 5, 0.009);
      k.oval(...at(0.939, 0.417, 0.234), 0.042, 0.048, 0.037, ivory, Ink.neon, 6, 4);
    }
  }
  k.rod([0, 0, -0.084], [0, 0, 0.129], 0.104, butter, Ink.neon, large ? 12 : 6);
  if (large) k.oval(0, 0, 0.116, 0.132, 0.147, 0.113, iron, Ink.lacquer, 10, 6);
}
export function paperWind(s: Stage) {
  const rnd = dice(73125);
  const field = Array.from({ length: 486 }, (_, i) => {
    const a = i * 0.743;
    const r = 26 + 44 * rnd() ** 0.764;
    const x = -141 + 1.081 * r * cos(a),
      z = -77 + 1.479 * r * sin(a);
    const height = 0.547 + 1.571 * rnd() ** 2;
    const size = 0.217 + height * (0.086 + 0.163 * rnd());
    const yaw = 0.419 * sin(x * 0.047) + 0.286 * (rnd() - 0.5);
    return { x, z, yaw, height, size, turn: TAU * rnd() };
  });
  const heads = new Ensemble(s, field.length, (k) => fold(k, false)).noShadow();
  const stems = field.map(({ x, z, height, yaw }) => pose(x, 0, z, yaw).scale(new Vector3(1, height, 1)));
  s.copies((k) => {
    k.post(0, -0.079, 0, 0.023, 1.091, 0x633434, Ink.lacquer, 4);
    k.box(0, 0.861, 0, 0.041, 0.182, 0.044, linen, Ink.luminous);
  }, stems).layers.set(1);
  const giants = [
    [-90, 2, 12.218],
    [-51, -56, 15.42],
    [-78, -141, 23.34],
    [-128, -165, 17.72],
    [-189, -128, 26.42],
    [-174, -22, 15.35],
    [-203, -59, 10.22],
    [-82, -105, 10.32],
    [-124, -39, 7.271],
  ];
  const vanes = new Ensemble(s, giants.length, (k) => fold(k, true));
  const k = s.k;
  giants.forEach(([x, z, h]) => {
    k.post(x, -0.272, z, 0.291, h + 0.47, iron, Ink.lacquer, 10, 0.158);
    k.post(x, 0.286, z, 0.417, 1.813, maroon, Ink.lacquer, 12);
    for (let j = 0; j < 5; j++) k.post(x, 1.273 + 0.61 * j, z, 0.337, 0.113, red, Ink.neon, 8);
    k.post(x, h - 0.911, z, 0.372, 1.267, maroon, Ink.shine);
    s.post(x, z, 0.365);
    s.light(x, 1.421, z, 8.421, red, 2.132);
  });
  s.flush();
  const hiss = s.hum(-149, -82, 104, 64, "hiss", 0.532);
  const rush = s.hum(-89, -43, 64, 55, "breath", 0.621);
  let next = 0;
  s.each(({ p, t, focus, dt, sound }) => {
    const close = hypot(p.x + 141, p.z + 77);
    const wind = 0.677 + 0.422 * sin(t * 0.436 + p.z * 0.041);
    hiss.gain = 0.421 + 0.472 * wind;
    rush.gain = 0.346 + 0.321 * wind;
    let near = 3.657,
      px = 0,
      pz = 0;
    if (close < 233)
      for (const v of field) {
        const d = hypot(v.x - p.x, v.z - p.z);
        if (d > 127) continue;
        const wave = 0.951 + sin(t * 1.353 + 0.136 * v.x + 0.072 * v.z);
        v.turn += dt * (0.71 + 1.219 * wave + 5.272 * fade(4, 0.443, d)) * (1 - 0.621 * focus);
        const size = v.size * fade(127, 75, d);
        heads.put(v.x + 0.082 * sin(v.yaw), v.height, v.z + 0.082 * cos(v.yaw), size, size, size, v.yaw, 0.147, v.turn);
        if (d < near) {
          near = d;
          px = v.x;
          pz = v.z;
        }
      }
    heads.flush();
    if (near < 2.16 && t >= next) {
      sound("paper", px, pz, 1 + 0.276 * wind, 0.23);
      next = t + 0.851;
    }
    giants.forEach(([x, z, h], j) => {
      const r = h * (j % 2 ? 0.357 : 0.448);
      const turn = (TAU * j) / giants.length + t * (0.48 + 5.913 / h) + 0.371 * sin(t * 0.72 + j);
      const yaw = 0.124 + 0.481 * sin(j * 3.553);
      vanes.put(x + sin(yaw) * r * 0.098, h, z + cos(yaw) * r * 0.098, r, r, r, yaw, 0.061, turn);
    });
    vanes.flush();
  });
}
