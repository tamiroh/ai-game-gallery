import { Matrix4 } from "three";
import type { Kit, V } from "../kit";
import { Ink, Stage, pose } from "./stage";
import { red, ink, butter, ivory } from "./relics";
import { gold } from "./postage";
import { shaft } from "./shaft";

const { PI, abs, sin, cos } = Math;
const iron = 0x332b4b,
  mint = 0x70ffe0,
  night = 0x1e1636,
  brass = 0xaf6960;
const color = [0x4b3672, 0x883d5a, 0x3c528b, 0x2c696c, 0x553059];

function tenement(k: Kit, shade: number, j: number, far = false) {
  k.box(0, 29, 0, 10.13, 58, 9.97, shade, Ink.bricks);
  for (let d = 0; d < 4; d++) {
    k.local(0, 0, 0, d * PI * 0.5, () => {
      k.front(0, 28.79, 5.116, 9.654, 56.391, shade, Ink.windows, 6, 19);
      k.box(4.864, 29, 5.171, 0.386, 58, 0.819, iron, Ink.bricks);
      if (j % 2 === 0) {
        const glow = j % 3 === 0 ? 0xff652f : mint;
        k.box(-4.739, 27.117, 5.154, 0.047, 51.361, 0.137, glow, Ink.luminous);
      }
      for (let i = 1; i <= 16; i += far ? 3 : 1) {
        const y = 3.173 * i;
        k.front(0, y, 5.422, 9.814, 0.187, iron, Ink.lacquer);
        if (!far) {
          k.quad(
            [-4.924, y - 0.094, 5.041],
            [4.924, y - 0.094, 5.041],
            [4.924, y - 0.094, 5.423],
            [-4.924, y - 0.094, 5.423],
            iron,
          );
          if (j % 2 && d % 2 === 0) {
            k.front(0, y + 0.761, 5.746, 9.73, 0.069, brass);
            k.front(3.761, y + 0.559, 5.729, 1.311, 1.117, shade, Ink.grille);
          }
        }
      }
    });
  }
  k.box(0, -0.393, 0, 10.618, 0.781, 10.636, iron, Ink.lacquer);
  k.box(0, -0.777, 0, 9.911, 0.138, 9.931, j % 2 ? 0xf45234 : mint, Ink.luminous);
  k.box(0, -1.051, 0, 9.861, 0.431, 9.754, night, Ink.slate);
  for (const d of [-1, 1]) {
    k.box(3.017 * d, -1.944, 2, 2.081, 2.381, 3.776, shade, Ink.grille);
    k.box(1.911 * d, -2.191, -2.438, 2.431, 3.112, 3.086, iron, Ink.bricks);
    k.post(1.919 * d, -5.985, -2.441, 0.12, 3.917, iron, Ink.lacquer, 6);
    k.post(1.92 * d, -6.309, -2.441, 0.211, 0.589, red, Ink.neon, 5);
  }
}

function tram(s: Stage, x: number, y: number, z: number, yaw: number) {
  const k = s.k;
  const start: V = [x, y, z];
  k.local(...start, yaw, () => {
    k.box(0, 0, 0, 286, 0.513, 3.681, night, Ink.grille);
    for (const d of [-1, 1]) {
      k.box(0, -0.392, d * 0.78, 286, 0.311, 0.207, iron, Ink.shine);
      k.box(0, -0.283, d * 1.668, 286, 0.062, 0.061, mint, Ink.luminous);
      for (let i = -7; i < 8; i++) {
        const u = i * 18.726;
        k.rod([u + d * 0.731, 34, 1.342 * d], [u, 0, 1.338 * d], 0.162, iron, Ink.lacquer);
        k.rod([u + d * 3.141, 12, 1.661 * d], [u, 0, 1.714 * d], 0.071, brass, Ink.shine);
        k.box(u, 0.362, 0, 1.394, 1.063, 4.711, brass, Ink.grille);
      }
    }
  });
  const carriage = s.group(...start, yaw);
  carriage.rotation.x = PI;
  const train = s.draw(
    0,
    0,
    0,
    (k) => {
      for (let j = -2; j <= 2; j++) {
        const x = 12.736 * j;
        k.oval(x, 1.906, 0, 12.617, 3.237, 2.621, 0x672c51, Ink.lacquer, 17, 9, 0, 0, 0, 0.167);
        k.box(x, 3.487, 0, 12.264, 0.184, 2.561, iron, Ink.lacquer);
        for (const d of [-1, 1]) {
          for (let i = 0; i < 8; i++) {
            const u = x - 5.379 + 1.511 * i;
            k.box(u, 2.069, d * 1.273, 1.34, 1.212, 0.119, night);
            k.box(u, 2.091, d * 1.329, 1.192, 1.017, 0.077, j % 2 ? 0xff8856 : butter, Ink.luminous);
            if ((i * 3 + j) % 5) {
              k.oval(u + 0.086, 1.861, d * 1.389, 0.383, 0.542, 0.241, ink, Ink.black, 7, 5);
              k.box(u, 1.68, d * 1.397, 0.531, 0.251, 0.103, ink, Ink.black);
            }
          }
          k.box(x, 1.12, d * 1.283, 12.464, 0.156, 0.134, mint, Ink.neon);
          k.rod([x + 4.72 * d, 0.293, -1.118], [x + 4.72 * d, 0.293, 1.118], 0.351, iron, Ink.grille);
          k.box(x + 6.22 * d, 2.189, 0, 0.261, 1.178, 2.173, iron, Ink.shine);
        }
      }
      for (const d of [-1, 1]) k.oval(31.883, 1.34, 0.832 * d, 0.515, 0.441, 0.419, ivory, Ink.neon);
    },
    0,
    carriage,
  );
  const light = s.group(31.921, 1.414, 0, PI / 2, train);
  shaft(s, light, 32, 0.881, 6.11, 0xffdd86, 0.374);
  const track = s.hum(0, 0, 51, 29, "motor", 0.621);
  let before = -14;
  s.each((a) => {
    const t = ((a.t * 13.471 + 128) % 316) - 158;
    train.position.x = t;
    track.x = x + t * cos(yaw);
    track.z = z - t * sin(yaw);
    if (abs(t) < 8 && a.age - before > 15) {
      before = a.age;
      a.sound("train", track.x, track.z, 0.57, 0.689);
      a.sound("wire", track.x, track.z, 0.424, 0.393);
    }
  });
}

export function invertedCity(s: Stage) {
  const builds = color.map(() => [] as Matrix4[]),
    outer = color.map(() => [] as Matrix4[]);
  const rnd = s.rng;
  for (let i = -8; i <= 8; i++) {
    for (let j = -11; j <= 9; j++) {
      const x = i * 14.615 + 3.771 * sin(j * 6.71);
      const z = j * 14.617 + 3.661 * sin(i * 1.415);
      const width = 0.716 + rnd() * 0.563;
      const twist = 0.17 * sin(i * j);
      if (abs(x) < 11 && z < 43 && z > -90) continue;
      const close = abs(x) < 44 && z < 55 && z > -84;
      if (!close && rnd() > 0.41) {
        const y = -12 - rnd() * 34;
        outer[(i + 2 * j + 75) % 5].push(pose(x, y, z, twist, width).multiply(new Matrix4().makeRotationX(PI)));
      }
      if (rnd() > 0.68) continue;
      const floor = close ? 32 + rnd() * 27 : 8 + rnd() * 32;
      (close ? builds : outer)[(i + 3 * j + 75) % 5].push(pose(x, floor, z, twist, width));
    }
  }
  builds.forEach((all, i) => s.copies((k) => tenement(k, color[i], i), all).layers.set(1));
  outer.forEach((all, i) => s.copies((k) => tenement(k, color[i], i, true), all).layers.set(1));
  for (const side of [-1, 1]) {
    const horizon = s.group(0, 0, 0);
    for (let j = 0; j < 3; j++) {
      const copies = [];
      for (let i = -8; i < 7; i++) {
        const x = side * (45 + rnd() * 24),
          y = j * 16 - 12,
          z = i * 16.13;
        copies.push(
          pose(x, y, z, 0.14 * cos(x), 0.651 + rnd() * 0.427).multiply(new Matrix4().makeRotationZ((-side * PI) / 2)),
        );
      }
      s.copies((k) => tenement(k, color[j * 2], j), copies, horizon).layers.set(1);
    }
    s.each((a) => {
      horizon.position.y = 2.547 * cos(0.113 * a.t + side) + 3.177 * s.air.channel;
    });
  }
  tram(s, 0, 24.117, -9.63, 0.413);
  const k = s.k;
  for (let j = 0; j < 39; j++) {
    const x = (j % 2 ? 1 : -1) * (45 + 68 * rnd()),
      z = (rnd() - 0.5) * 189;
    const h = 2 + 24 * rnd();
    k.rod([x, h, z], [x, 73, z], 0.124, night, Ink.lacquer);
    k.post(x, h, z, 0.652, 0.404, gold, Ink.lacquer);
    k.oval(x, h - 1, z, 1.616, 2.277, 1.616, j % 2 ? red : butter, Ink.neon, 7, 6);
  }
  s.flush();
}
