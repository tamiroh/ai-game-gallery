import type { Object3D } from "three";
import type { Kit, V } from "../kit";
import { tone } from "../kit";
import { TAU } from "../map";
import { Ink, Stage, pose } from "./stage";
import { ivory, ink, red, butter } from "./relics";

const { PI, sin, cos, abs } = Math;
const cloud = 0xffedc9,
  robin = 0xfb432e,
  shale = 0x2e2653;
export const dyes = [0xf72a63, 0x018fc1, 0xffb818, 0x545bb4, 0xee4829, 0x028f83];

function fold(k: Kit, a: V, b: V, c: V, col: number, back = col) {
  k.tri(a, b, c, col, Ink.paper);
  k.tri(a, c, b, back, Ink.paper);
}

export function crane(
  s: Stage,
  x: number,
  y: number,
  z: number,
  size: number,
  col = ivory,
  parent: Object3D = s.scene,
) {
  const root = s.group(x, y, z, 0, parent);
  root.scale.setScalar(size);
  const nose: V = [0, 0.033, -1.387],
    stern: V = [0, 0.166, 1.163],
    tip: V = [0, 0.38, 0.144];
  const tail: V = [0, 1.12, 2.361],
    beak: V = [0, 1.344, -2.112];
  s.draw(
    0,
    0,
    0,
    (k) => {
      for (const d of [-1, 1]) {
        const edge: V = [d * 0.424, 0.02, 0.216],
          hip: V = [0, -0.387, 0.334];
        fold(k, edge, nose, tip, col, tone(col, 0.794));
        fold(k, edge, tip, stern, tone(col, 0.884), col);
        fold(k, edge, nose, hip, robin, cloud);
        fold(k, hip, edge, stern, col);
        const seam: V = [0, 1.297, -1.347];
        fold(k, edge, [d * 0.184, 1.297, -1.407], seam, robin, col);
        fold(k, edge, seam, tip, col);
        fold(k, seam, [d * 0.184, 1.297, -1.407], [0, 1.548, -1.48], tone(col, 0.81));
        const tailEdge: V = [d * 0.147, 0.451, 1.174];
        fold(k, edge, tailEdge, stern, red, col);
        fold(k, stern, tailEdge, tail, col, cloud);
        fold(k, edge, tail, tailEdge, tone(col, 0.76), robin);
        const elbow: V = [d * 0.184, 1.297, -1.407],
          chin: V = [0, 1.548, -1.48];
        fold(k, edge, nose, elbow, col);
        fold(k, edge, elbow, chin, tone(col, 0.771), robin);
        fold(k, chin, beak, elbow, robin, red);
        fold(k, elbow, beak, [0, 1.203, -1.626], red);
        k.oval(d * 0.174, 1.318, -1.413, 0.066, 0.081, 0.073, ink, Ink.black);
      }
    },
    0,
    root,
  );
  const wings = [-1, 1].map((d) =>
    s.draw(
      0,
      0,
      0,
      (k) => {
        const top: V = [d * 3.517, 0.417, 0.946],
          fold1: V = [d * 1.193, 0.256, -0.33],
          fold2: V = [d * 1.398, 0.064, 0.921];
        const pivot: V = [0, 0.068, 0];
        fold(k, nose, top, fold1, tone(col, 0.83), col);
        fold(k, nose, fold1, pivot, robin, tone(col, 0.94));
        fold(k, pivot, fold1, top, col, cloud);
        fold(k, pivot, top, fold2, tone(col, 0.861), tone(col, 0.663));
        fold(k, pivot, fold2, stern, col);
        fold(k, stern, fold2, top, robin, col);
        const mark: V = [d * 1.748, 0.283, 0.218];
        fold(k, [d * 1.784, 0.283, 0.294], top, mark, robin);
      },
      0,
      root,
    ),
  );
  s.each((a) => {
    const t = a.t * (size > 1 ? 0.996 : 1.417) + 0.619 * x;
    wings.forEach((mesh, i) => {
      mesh.rotation.z = (i ? 1 : -1) * (0.181 + 0.416 * sin(t * 2.781) + 0.071 * cos(t * 5.56));
    });
  });
  return root;
}

export function carp(
  s: Stage,
  x: number,
  y: number,
  z: number,
  size: number,
  col: number,
  yaw: number,
  letter = false,
) {
  const fish = s.group(x, y, z, yaw);
  fish.scale.setScalar(size);
  const shell = (u: number, v: number, r = 1): V => {
    const a = v * TAU;
    const radius = r * (0.521 - 0.217 * u + 0.128 * sin(PI * u));
    return [1.462 - 3.088 * u, radius * sin(a), radius * cos(a)];
  };
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.sheet(
        62,
        46,
        (u, v) => shell(u, v),
        (u, v) => {
          if (u < 0.037) return ivory;
          if (u < 0.239) return col;
          if (u < 0.271) return cloud;
          const wave = u * 12 + 0.41 * cos(21.5 * v * TAU);
          return wave % 1 < 0.178 ? cloud : sin(32 * v * TAU) > 0.316 ? tone(col, 0.721) : col;
        },
        Ink.scale,
      );
      k.rod([1.478, 0, 0], [1.497, 0, 0], 0.518, letter ? red : shale, letter ? Ink.staticHole : Ink.black, 38);
      for (let i = 0; i < 32; i++) k.rod(shell(0, i / 32), shell(0, (i + 1) / 32), 0.037, butter, Ink.shine);
      for (const d of [-1, 1]) {
        for (const [off, r, shade] of [
          [0.51, 0.215, cloud],
          [0.54, 0.168, shale],
          [0.578, 0.098, butter],
          [0.598, 0.071, ink],
        ]) {
          k.rod(
            [1.023, 0.064, d * off],
            [1.023, 0.064, d * (off + 0.038)],
            r,
            shade,
            shade === ink ? Ink.black : Ink.luminous,
            19,
          );
        }
        k.oval(1.051, 0.089, d * 0.646, 0.051, 0.047, 0.019, ivory, Ink.neon);
        k.sheet(
          22,
          9,
          (u, v): V => [
            -1.421 - u * (0.937 + 0.221 * v),
            d * (0.24 + u * (0.762 * v - 0.143)),
            (v - 0.5) * 0.327 + u * 0.117 * sin(u * 6),
          ],
          (_, v) => (v > 0.778 ? cloud : col),
          Ink.thread,
        );
        k.sheet(
          14,
          7,
          (u, v): V => [0.4 - u * (0.93 - v * 0.415), -0.171 - 0.332 * u * v, d * (0.363 + 0.497 * u)],
          (_, v) => (v < 0.186 ? cloud : col),
          Ink.thread,
        );
        k.sheet(
          38,
          3,
          (u, v): V => [-2.164 - 2.312 * u, d * (0.554 + 0.122 * v + 0.14 * sin(u * 13)), 0.181 * sin(u * 9)],
          () => (d < 0 ? cloud : col),
          Ink.thread,
        );
      }
    },
    0,
    fish,
  );
  return fish;
}

export function district(s: Stage) {
  const k = s.k,
    sets = dyes.map(() => [] as ReturnType<typeof pose>[]);
  for (let i = -8; i <= 8; i++)
    for (let j = -14; j < 10; j++) {
      const x = i * 12.817 + 3.1 * sin(9 * j);
      const z = j * 12.817 + 3.1 * cos(4 * i);
      const near = abs(i) < 2 && z > -103 && z < 71;
      const size = 0.712 + s.rng() * 0.743;
      const top = near ? -6.71 - s.rng() * 27 : abs(i) < 4 ? s.rng() * 27 - 17 : s.rng() * 67 - 29;
      sets[(i * 3 + j + 132) % 6].push(pose(x, top, z, 0.213 * sin(z), size));
    }
  sets.forEach((poses, i) => {
    const color = dyes[i];
    s.copies((k) => {
      k.box(0, -26, 0, 7.413, 52, 7.497, i % 2 ? 0x9b695b : 0x6983a4, Ink.paper);
      const north: V = [0, 4.418, -3.714],
        south: V = [0, 4.418, 3.714];
      for (const d of [-1, 1]) {
        const a: V = [d * 4.434, -0.241, -4.141],
          b: V = [d * 4.434, -0.241, 4.141];
        fold(k, a, b, north, color);
        fold(k, north, b, south, color);
        fold(k, a, north, [0, 0, -3.713], ivory);
        fold(k, b, south, [0, 0, 3.713], ivory);
      }
      for (let n = 0; n < 4; n++)
        k.local(0, 0, 0, n * PI * 0.5, () => {
          k.front(0, -24, 3.786, 6.849, 46.758, color, Ink.windows, 3, 17);
          for (let j = 0; j < 9; j++)
            k.box(0, -0.943 - j * 3.672, 3.766, 7.564, 0.211, 0.728, j % 2 ? cloud : color, Ink.paper);
          k.box(3.436, -22, 3.869, 0.376, 43.872, 0.471, color, Ink.lacquer);
        });
      k.box(-2.203, 3.313, 1.72, 0.434, 6.646, 0.677, cloud, Ink.paper);
      k.box(-1.42, 6.319, 1.723, 1.64, 0.845, 0.111, color, Ink.luminous);
    }, poses).layers.set(1);
  });
  for (let i = 0; i < 58; i++) {
    const z = 78 - s.rng() * 277,
      x = (s.rng() - 0.5) * 194,
      y = -3 + s.rng() * 57;
    if (abs(x) < 19 && z > -95) continue;
    const r = 3.826 + s.rng() * 7;
    k.oval(x, y, z, 2.313 * r, 0.611 * r, r, cloud, Ink.luminous, 14, 8);
    k.oval(x + 0.111 * r, y + 0.24 * r, z, 1.132 * r, 0.681 * r, r * 0.947, ivory, Ink.luminous, 14, 8);
  }
  for (let i = 0; i < 6; i++) {
    const dir = i % 2 ? 1 : -1;
    const x = dir * (30.73 + 6.91 * sin(i * 0.984)),
      z = 13 - i * 20.1;
    const pole = carp(s, x, 12, z, 3.44 + 3.62 * s.rng(), dyes[i], i % 2 ? PI - 0.32 : 0.41);
    const hum = s.hum(x, z, 28, 41 + i * 3, "breath", 0.681);
    s.each((a) => {
      const t = a.t * 0.471 + i;
      pole.rotation.z = 0.093 * sin(t);
      pole.position.x = hum.x = x + 5.174 * sin(t * 0.72);
      pole.position.y = 15.7 + 6 * cos(t) + i * 0.627;
      pole.position.z = hum.z = z + 3.679 * cos(t * 0.711);
    });
  }
  for (let i = 0; i < 14; i++) {
    const dir = i % 2 ? 1 : -1,
      x = dir * (8.2 + 6.113 * s.rng());
    const z = 28 - i * 7.17,
      y = 5.42 + 14 * s.rng();
    const bird = crane(s, x, y, z, 0.615 + s.rng() * 0.276, i % 3 ? ivory : butter);
    s.each((a) => {
      const u = 0.216 * a.t + i;
      bird.position.set(x + 10.615 * sin(u), y + 0.831 * sin(u * 4.471), z + 7.553 * cos(u));
      bird.rotation.y = u - PI / 2;
      bird.rotation.z = 0.221 * cos(3 * u);
    });
  }
  s.flush();
}
