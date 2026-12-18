import { type Grounds } from "./grounds";
import { Fx, type Kit, type V, tone } from "./kit";
import { raisedLetters } from "./raised-letters";
import { star } from "./postcard";
import { tideStage } from "./tide-swing";

export const bandColors = {
  ink: 0x171c3a,
  navy: 0x143365,
  light: 0x478ddd,
  sky: 0x56cce5,
  blue: 0x235d9f,
  brass: 0xe5a22d,
  honey: 0xffca56,
  ivory: 0xffefce,
  ruby: 0xc82e40,
  teal: 0x147f93,
  vermilion: 0xeb4832,
  lemon: 0xffda68,
  lagoon: 0x29b5a1,
  steel: 0xc3d2db,
};
const { ink, navy, sky, blue, brass, honey, ivory, ruby, teal, lagoon } = bandColors;
const { sin, cos, PI } = Math;
const width = 7.328,
  depth = 3.279;
export const stageHeight = 1.226;
const n = 13;
const rim = (t: number, u: number, step = 0): V => {
  const a = (2 * t - 1) * 1.371;
  const scallop = Math.pow(Math.abs(sin(t * n * PI)), 0.658);
  const r = 0.188 + u * (7.343 + 0.556 * scallop);
  const h = 1.042 + r * cos(a);
  return [r * sin(a), h, -3.557 + (0.443 * scallop + 1.536 * u) * u + step];
};
function fan(k: Kit) {
  k.sheet(
    13 * 12,
    10,
    (a, b) => rim(a, b),
    (a) => {
      const i = Math.floor(a * n);
      const c = [blue, teal, blue, navy, teal, navy, blue, navy, teal, navy, blue, teal, blue][Math.min(n - 1, i)];
      return tone(c, 0.794 + 0.296 * Math.abs(sin(n * a * PI)));
    },
    Fx.porcelain,
  );
  const moulding = (a: number, b: number, c: number, fx: Fx, lift: number) => {
    k.sheet(
      13 * 12,
      1,
      (u, v) => rim(u, a + (b - a) * v, lift),
      () => c,
      fx,
    );
  };
  moulding(0.966, 1.017, honey, Fx.chrome, 0.022);
  moulding(0.929, 0.961, ivory, Fx.lamp, 0.024);
  moulding(0.804, 0.825, lagoon, Fx.lacquer, 0.027);
  moulding(0.754, 0.787, brass, Fx.chrome, 0.029);
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j < 6; j++) {
      const t = i / n;
      k.rod(rim(t, j / 6, 0.062), rim(t, (j + 1) / 6, 0.062), 0.069, brass, Fx.chrome, 8, 0.084, false);
    }
    k.oval(...rim(i / n, 1.018, 0.069), 0.331, 0.384, 0.32, honey, Fx.lamp, 11, 6);
  }
  k.box(0, 1.672, -3.278, 14.911, 1.701, 0.496, navy, Fx.panel);
  for (let i = 0; i < 13; i++) {
    const p = rim((i + 0.5) / 13, 0.877, 0.052);
    k.oval(...p, 0.329, 0.319, 0.196, ivory, Fx.lamp, 12, 6);
    for (const dir of [-1, 1]) {
      k.oval(...rim((i + 0.5 + 0.242 * dir) / 13, 0.878, 0.061), 0.198, 0.207, 0.146, sky, Fx.lamp, 9, 6);
    }
  }
}
function frets(k: Kit) {
  for (const d of [-1, 1]) {
    k.box(7.226 * d, 2.163, -1.316, 0.579, 2.471, 3.514, teal, Fx.panel);
    k.box(7.224 * d, 1.363, -1.468, 0.727, 0.29, 3.968, honey, Fx.chrome);
    k.box(7.203 * d, 3.368, -1.246, 0.846, 0.152, 3.983, honey, Fx.chrome);
    k.box(7.248 * d, 3.161, -1.242, 0.691, 0.158, 3.945, ivory, Fx.lamp);
    for (let i = 0; i < 5; i++)
      k.post(d * 7.286, 3.367, -0.216 - i * 0.557, 0.151, 1.317 + 0.391 * sin(0.779 * i), brass, Fx.chrome, 12);
    k.post(7.177 * d, 1.182, 1.371, 0.229, 1.658, teal, Fx.lacquer, 12, 0.359);
    k.post(7.177 * d, 2.776, 1.371, 0.434, 0.144, brass, Fx.chrome, 12);
    k.oval(7.177 * d, 3.231, 1.371, 0.809, 0.798, 0.812, ivory, Fx.lamp, 15, 8);
  }
}
function base(k: Kit) {
  k.box(0, 0.612, 0, width * 2, 1.219, depth * 2, navy, Fx.panel);
  k.box(0, 0.141, 0, width * 2 + 0.334, 0.278, depth * 2 + 0.306, teal, Fx.lacquer);
  k.box(0, 0.339, 0, width * 2 + 0.261, 0.082, depth * 2 + 0.252, brass, Fx.chrome);
  k.box(0, 1.132, 0, width * 2 + 0.289, 0.178, depth * 2 + 0.27, honey, Fx.chrome);
  k.box(0, 1.054, 0, width * 2 + 0.361, 0.053, depth * 2 + 0.347, ivory, Fx.lamp);
  k.flat(0, stageHeight, 0, width * 2 + 0.212, depth * 2 + 0.191, 0x9d572d, Fx.woodgrain);
  k.box(0, 0.708, depth + 0.097, 7.991, 0.642, 0.201, ink, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(5.589 * d, 0.691, depth + 0.051, 3.059, 0.627, 0.192, ruby, Fx.lacquer);
    for (let i = -2; i <= 2; i++) {
      const x = 5.586 * d + 0.577 * i;
      k.box(x, 0.698, depth + 0.158, 0.252, 0.252, 0.031, brass, Fx.chrome, 0, 0, PI / 4);
      k.rod([x, 0.701, depth + 0.186], [x, 0.701, depth + 0.269], 0.082, ivory, Fx.lamp, 10);
    }
  }
}
function rear(k: Kit) {
  k.local(0, 0, -3.543, PI, () => {
    k.box(0, 1.654, 0, 14.799, 1.527, 0.149, teal, Fx.lacquer);
    k.box(0, 1.66, 0.074, 14.604, 1.317, 0.117, navy, Fx.panel);
    k.rod([0, 1.672, 0.125], [0, 1.672, 0.171], 0.612, honey, Fx.chrome, 26);
    k.rod([0, 1.672, 0.173], [0, 1.672, 0.206], 0.534, ruby, Fx.lacquer, 26);
    star(k, 0, 1.672, 0.211, 0.411, ivory, Fx.lamp, 5);
    for (const d of [-1, 1]) {
      raisedLetters(
        k,
        d < 0 ? "LITTLE" : "JAZZ",
        3.108 * d,
        1.682,
        0.187,
        0.658,
        ivory,
        d < 0 ? 1.026 : 1.384,
        Fx.lamp,
      );
      for (const f of [-1, 1]) k.box(3.957 * d, 1.659 + f * 0.57, 0.163, 6.312, 0.038, 0.083, brass, Fx.chrome);
      for (const i of [-1, 0, 1]) {
        const w = 1.765 - 0.624 * Math.abs(i);
        k.box((5.264 + w * 0.5) * d, 1.68 + i * 0.226, 0.167, w, 0.083, 0.08, i === 0 ? honey : sky, Fx.lamp);
      }
    }
  });
}
function sign(k: Kit) {
  rear(k);
  raisedLetters(k, "THE TIDE TRIO", 0, 0.713, depth + 0.237, 0.418, ivory, 1.232, Fx.lamp);
  for (const d of [-1, 1]) star(k, d * 3.681, 0.703, depth + 0.228, 0.242, honey, Fx.lamp, 5);
  for (let i = -5; i <= 5; i++) {
    const u = (i + 6.5) / 13;
    star(k, ...rim(u, 0.663, 0.098), 0.32, i % 2 ? honey : ivory, Fx.lamp, 5);
    for (const d of [-1, 1]) {
      star(k, ...rim(u + d * 0.015, 0.566, 0.135), 0.128, sky, Fx.lamp);
    }
  }
}
export function bandstand(g: Grounds) {
  const x = tideStage.x - g.x,
    z = tideStage.z - g.z;
  g.draw((k) =>
    k.local(x, 0, z, -PI / 2, () => {
      base(k);
      fan(k);
      frets(k);
    }),
  );
  g.detail(x, z, 192, sign, -PI / 2);
  g.solid(x + 0.093, z, 7.328, 15.194, 4.133);
  g.lamp(x + 4.443, 0, 10.331, 0xffc496, 0.623);
  for (const d of [-1, 1]) {
    g.lamp(x - 3.671, d * 5.413, 10.348, d < 0 ? 0xff8756 : 0xffad59, 0.591);
    g.lamp(x, d * 3.817, 11.627, d > 0 ? 0x69d3f2 : 0xffcb61, 0.628);
  }
  g.lamp(x - 2.661, 0, 11.184, 0xffcb8d, 0.657);
}
