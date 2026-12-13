import type { Object3D } from "three";
import { TAU } from "../map";
import { tone, type V } from "../kit";
import { Stage, Ink, cable } from "./stage";
import { butter, red, ink, teal, ivory } from "./relics";

const { PI, cos, sin, abs, floor } = Math;
const plum = 0x47284a,
  wood = 0x864545,
  fire = 0xf6353c,
  heat = 0xff8c42,
  indigo = 0x27234a;
const petals = [0xfe595b, 0xffb958, 0xabf4b8, 0x4bc4e4, 0xfa7994];
const location = (a: number, r: number, z: number): V => [r * cos(a), r * sin(a), z];

export function wheel(s: Stage, parent: Object3D, small: boolean) {
  const root = s.group(-13.217, 13.176, -10.414, 0.262, parent);
  const radius = 11.836,
    n = 18;
  s.draw(
    0,
    0,
    0,
    (k) => {
      for (const d of [-1, 1]) {
        k.rod([-5.14, -13.36, 3.11 * d], [0, 0, 1.769 * d], 0.47, fire, Ink.lacquer, 8, 0.28);
        k.rod([5.14, -13.36, 3.11 * d], [0, 0, 1.769 * d], 0.47, fire, Ink.lacquer, 8, 0.28);
        k.box(0, -12.81, d * 3.17, 11.476, 0.988, 1.142, plum, Ink.lacquer);
      }
      k.rod([0, 0, -2.181], [0, 0, 2.186], 1.617, fire, Ink.lacquer, 26);
      k.rod([0, 0, -2.297], [0, 0, 2.297], 1.17, heat, Ink.neon, 26);
    },
    0,
    root,
  );
  const disc = s.draw(
    0,
    0,
    0,
    (k) => {
      for (let i = 0; i < n; i++) {
        const a = (TAU * i) / n,
          b = (TAU * (i + 1)) / n;
        for (const d of [-1, 1]) {
          const z = d * 0.818;
          k.rod(location(a, radius, z), location(b, radius, z), 0.154, fire, Ink.lacquer, 5);
          k.rod(location(a, radius - 0.837, z), location(b, radius - 0.837, z), 0.094, petals[i % 5], Ink.luminous, 5);
          k.rod(location(a, radius, z), location(b, radius - 0.837, z), 0.078, heat, Ink.luminous, 5);
          k.rod(
            location(a, radius - 0.837, z),
            location(a, 0.779, z),
            0.089,
            i % 3 ? fire : ivory,
            i % 3 ? Ink.lacquer : Ink.neon,
            5,
          );
          if (!small) {
            k.rod(location(a, 7.434, z), location(b, 7.434, z), 0.048, petals[i % 5], Ink.neon, 5);
            k.oval(...location(a, 7.439, z), 0.316, 0.316, 0.316, ivory, Ink.luminous);
          }
        }
        k.rod(location(a, radius, -1.113), location(a, radius, 1.113), 0.111, butter, Ink.shine, 6);
      }
    },
    0,
    root,
  );
  for (let i = 0; i < n; i++) {
    const a = (TAU * i) / n;
    const cab = s.draw(
      ...location(a, radius, 0),
      (k) => {
        k.box(0, -0.911, 0, 1.36, 0.816, 1.322, petals[i % 5], Ink.lacquer);
        k.box(0, -0.367, 0, 1.31, 0.596, 1.271, i % 2 ? ivory : 0x99f5ef, Ink.luminous);
        k.box(0, -0.061, 0, 1.356, 0.16, 1.334, plum);
      },
      0,
      disc,
    );
    s.each(() => {
      cab.rotation.z = -disc.rotation.z;
    });
  }
  if (!small) {
    s.wall(-13.217, -10.414, 12.41, 7.23, 0.262);
    s.hum(-13.217, -10.414, 29, 40, "motor", 0.619);
  }
  return disc;
}

function harbor(s: Stage, parent: Object3D, small: boolean) {
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.post(0, -1.17, 0, 34.127, 1.171, 0x49375b, Ink.slate, 96);
      k.post(0, -1.571, 0, 34.647, 0.497, heat, Ink.neon, 96);
      k.post(0, -2.416, 0, 35.62, 0.887, plum, Ink.lacquer, 96);
      k.flat(0, 0.027, 1.72, 10.441, 53, 0x674f5d, Ink.wet);
      k.flat(0, 0.046, -0.513, 6.12, 53.48, 0x373157, Ink.asphalt);
      for (const d of [-1, 1]) {
        k.flat(d * 2.714, 0.053, -0.551, 0.092, 53.312, ivory);
        k.flat(d * 5.216, 0.043, 1.51, 0.138, 52.884, heat, Ink.luminous);
        for (let j = -5; j < 6; j++) {
          const z = j * 4.814;
          k.post(3.917 * d, 0, z, 0.113, 4.596, wood, Ink.bark, 7);
          k.box(d * 3.26, 4.374, z, 1.721, 0.157, 0.166, plum);
          if (j < 5) cable(k, [3.919 * d, 4.589, z], [3.919 * d, 4.589, z + 4.814], 0.633, 0.036, ink, 0, 6);
          k.oval(
            2.632 * d,
            3.636,
            z,
            0.741,
            1.186,
            0.741,
            j % 2 ? fire : butter,
            Ink.neon,
            small ? 8 : 15,
            small ? 5 : 11,
            0,
            0,
            0,
            0.768,
          );
          for (const y of [3.04, 4.19]) k.post(2.632 * d, y, z, 0.231, 0.091, plum, Ink.lacquer);
          if (!small) {
            for (let n = -3; n <= 3; n++) {
              const r = 0.38 - 0.009 * n * n;
              k.post(2.632 * d, 3.646 + n * 0.113, z, r, 0.016, plum, Ink.lacquer, 13);
            }
            s.post(3.92 * d, z, 0.133);
            if (j % 2 === 0) s.light(2.61 * d, 3.673, z, 8.163, j % 3 ? heat : 0xff5463, 2.654, 0.041);
          }
        }
      }
      for (let i = 0; i < 27; i++) {
        const a = (TAU * i) / 27,
          r = 27.611 + 1.15 * cos(i * 17.39);
        const x = r * sin(a),
          z = r * cos(a);
        if (abs(x) < 4.31 || (z > 0 && abs(x) < 22)) continue;
        const height = 4.18 + (0.5 + cos(i * 6.754 + 0.649) * 0.5) * 9.81 + (i % 3 === 1 ? 5.603 : 0);
        const w = 5.071,
          d = 4.739;
        const col = tone([0x24577b, 0x8f414a, 0x50708f, 0x388277, 0xc65345][i % 5], 1.049);
        k.local(x, 0, z, PI + a, () => {
          k.box(0, height * 0.5, 0, w, height, d, col, Ink.bricks);
          k.box(0, height, 0, w + 0.21, 0.311, d + 0.124, indigo, Ink.lacquer);
          k.box(0, height + 0.691, 0, w * 0.61, 1.413, d * 0.583, 0x46637a, Ink.grille);
          k.front(
            0,
            height * 0.5 + 0.384,
            d * 0.5 + 0.061,
            w - 0.41,
            height - 1,
            col,
            Ink.windows,
            3,
            floor(height / 1.61),
          );
          k.box(0, 2.339, d * 0.5 + 0.337, w + 0.044, 0.586, 0.833, petals[i % 5], Ink.luminous);
          k.box(0, 1.15, d * 0.5 + 0.116, 2.13, 2.31, 0.218, plum, Ink.lacquer);
          if (i % 2 === 0) {
            k.post(0.316, height + 0.916, 0, 0.081, 2.537, iron);
            k.oval(0.316, height + 3.553, 0, 0.293, 0.293, 0.293, red, Ink.neon);
          }
        });
        if (!small) s.wall(x, z, w + 0.26, d + 0.533, a);
      }
      const tx = 14.131,
        tz = -11.411;
      if (!small) s.post(tx, tz, 3.311);
      for (let j = 0; j < 6; j++) {
        const y = j * 4.141,
          r = 4.673 - 0.763 * j,
          to = r - 0.763;
        const col = j % 2 ? ivory : fire;
        for (let i = 0; i < 4; i++) {
          const p = (idx: number, h: number, r: number): V => [
            tx + sin(idx * PI * 0.5 + 0.441) * r,
            h,
            tz + cos(idx * PI * 0.5 + 0.441) * r,
          ];
          k.rod(p(i, y, r), p(i, y + 4.16, to), 0.217, col, Ink.lacquer);
          k.rod(p(i, y, r), p(i + 1, y + 4.16, to), 0.093, col, Ink.luminous, 5);
          k.rod(p(i + 1, y, r), p(i, y + 4.16, to), 0.093, col, Ink.luminous, 5);
          k.rod(p(i, y, r), p(i + 1, y, r), 0.147, col, Ink.lacquer, 6);
        }
      }
      k.post(tx, 12.212, tz, 3.694, 1.801, indigo, Ink.lacquer, 10);
      k.post(tx, 12.616, tz, 3.773, 0.887, butter, Ink.neon, 10);
      k.post(tx, 23.861, tz, 0.189, 5.637, ivory, Ink.luminous);
      k.oval(tx, 29.63, tz, 0.661, 0.661, 0.661, red, Ink.neon, 12, 7);
      for (let j = -1; j <= 1; j++) {
        const z = j * 9.44 + 7.451;
        for (const d of [-1, 1]) {
          const x = 9.324 * d;
          const c = [fire, teal, heat][j + 1];
          k.box(x, 0.757, z, 5.236, 1.511, 6.314, wood, Ink.bark);
          k.box(x, 1.427, z, 5.66, 0.187, 6.623, c, Ink.lacquer);
          for (const dx of [-1, 1])
            for (const dz of [-1, 1]) k.post(x + dx * 2.414, 1.294, z + dz * 3.072, 0.079, 3.071, wood, Ink.bark);
          for (let i = 0; i < 10; i++) {
            for (const sign of [-1, 1]) {
              k.box(
                x + 1.454 * sign,
                4.287,
                z + (0.687 * i - 3.087),
                3.318,
                0.246,
                0.691,
                i % 2 ? c : ivory,
                Ink.lacquer,
                0,
                0,
                -sign * 0.477,
              );
            }
          }
          if (!small) {
            s.wall(x, z, 5.616, 6.573);
            for (let i = 0; i < 7; i++) {
              const m = z - 2.551 + i * 0.846;
              k.box(x - d * 2.734, 3.262, m, 0.103, 0.967, 0.791, c);
              k.oval(x - d * 2.801, 3.262, m, 0.036, 0.529, 0.55, ivory, Ink.porcelain, 11, 6);
              k.oval(x - d * 2.83, 3.262, m, 0.026, 0.257, 0.291, ink, Ink.black, 9, 6);
            }
          }
        }
      }
      for (let j = 0; j < 28; j++) {
        const a = (TAU * j) / 28;
        if (!small) s.wall(34.116 * sin(a), 34.116 * cos(a), 9.43, 0.769, a);
        if (abs(sin(a)) < 0.199) continue;
        if (!small) s.post(19.664 * sin(a), 19.664 * cos(a), 0.318);
        k.local(19.664 * sin(a), 0, 19.664 * cos(a), a, () => {
          k.post(0, 0, 0, 0.328, 5.21, wood, Ink.bark, 7, 0.189);
          for (let i = 0; i < 8; i++) {
            const t = (i * TAU) / 8;
            k.oval(
              1.148 * sin(t),
              5.112,
              1.148 * cos(t),
              0.88,
              0.617,
              2.876,
              i % 2 ? teal : 0x1a6659,
              0,
              7,
              4,
              0.236,
              t,
            );
          }
        });
      }
    },
    0,
    parent,
  );
}
const iron = 0x505467;
export function town(s: Stage, parent: Object3D, small: boolean) {
  harbor(s, parent, small);
  const round = wheel(s, parent, small);
  s.each((a) => {
    round.rotation.z = a.t * 0.127;
  });
}
