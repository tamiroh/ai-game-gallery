import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
import { floatWagon } from "./treasure-ship";

const { sin, cos, PI } = Math;
const mint = 0x3ddaaf,
  jade = 0x139486,
  cyan = 0x3bdaf7,
  blue = 0x2161cb,
  sea = 0x095a76;
const white = 0xfff6d3,
  gold = 0xffb625,
  ruby = 0xff4d36,
  black = 0x211b34,
  pearl = 0xcafeff;
function taper(k: Kit, points: V[], size: number, c: number, fx = Fx.ricePaper, length = 16) {
  const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  k.tube(path, (t) => size * (1 - 0.976 * t ** 1.463), c, fx, length, 8);
}
function head(k: Kit) {
  k.oval(0, 0.13, -0.179, 3.413, 3.317, 3.178, jade, Fx.ricePaper, 18, 11);
  k.oval(0, -0.424, 0.973, 2.566, 2.049, 2.67, mint, Fx.ricePaper, 15, 9);
  k.oval(0, -0.779, 1.784, 2.369, 1.321, 2.207, jade, Fx.ricePaper, 15, 9, 0, 0, 0, 0.721);
  k.oval(0, -0.393, 2.447, 1.862, 0.781, 1.166, sea, Fx.lacquer, 14, 9, 0, 0, 0, 0.76);
  k.oval(0, -1.342, 1.478, 2.434, 1.387, 1.916, 0x682039, Fx.paint, 14, 8);
  k.oval(0, -2.114, 1.807, 2.223, 0.707, 2.248, mint, Fx.ricePaper, 15, 9, 0.257);
  k.oval(0, -1.967, 2.348, 1.581, 0.359, 1.014, ruby, Fx.lacquer, 15, 8, 0.197);
  k.oval(0, 1.659, 0.347, 0.817, 0.93, 0.803, gold, Fx.lacquer, 11, 7);
  k.oval(0, 1.786, 0.667, 0.519, 0.578, 0.394, ruby, Fx.ricePaper, 11, 6);
  for (const d of [-1, 1]) {
    k.oval(0.429 * d, -0.365, 2.923, 0.487, 0.417, 0.323, black, Fx.lacquer, 11, 6, 0, 0, d * 0.179);
    k.oval(1.059 * d, 0.563, 0.832, 1.167, 1.237, 0.886, sea, Fx.lacquer, 15, 9);
    k.oval(1.027 * d, 0.602, 1.089, 0.994, 1.037, 0.729, white, Fx.ricePaper, 13, 8);
    k.oval(0.976 * d, 0.552, 1.316, 0.643, 0.691, 0.438, gold, Fx.ricePaper, 12, 8);
    k.oval(0.929 * d, 0.567, 1.456, 0.392, 0.518, 0.256, black, Fx.lacquer, 12, 8);
    k.oval(0.877 * d, 0.696, 1.573, 0.147, 0.176, 0.112, white, Fx.lamp, 7, 4);
    k.oval(0.984 * d, 1.143, 1.125, 1.938, 0.471, 0.428, gold, Fx.ricePaper, 13, 7, 0, 0, d * 0.483);
    k.oval(1.653 * d, 0.178, -0.516, 1.128, 2.61, 1.119, jade, Fx.ricePaper, 12, 7, 0.613, -d * 0.147, -d * 0.683);
    k.oval(1.927 * d, 0.321, -0.271, 0.579, 1.941, 0.526, ruby, Fx.ricePaper, 11, 7, 0.604, -d * 0.146, -d * 0.669);
    for (let i = 0; i < 4; i++) {
      const x = (1.063 - i * 0.119) * d,
        z = 1.511 + i * 0.337;
      k.post(x, -1.838, z, 0.022, i === 3 ? 0.728 : 0.516, white, Fx.ricePaper, 8, 0.148);
      k.post(x, -2.136, z, 0.138, 0.387, white, Fx.ricePaper, 8, 0.019);
    }
    taper(
      k,
      [
        [0.809 * d, 1.046, -0.613],
        [1.377 * d, 1.933, -0.776],
        [1.574 * d, 2.676, -1.238],
        [2.094 * d, 3.636, -1.86],
      ],
      0.339,
      gold,
      Fx.chrome,
    );
    taper(
      k,
      [
        [1.592 * d, 2.628, -1.238],
        [2.231 * d, 2.748, -1.222],
        [2.723 * d, 3.21, -1.528],
      ],
      0.149,
      gold,
      Fx.chrome,
    );
    taper(
      k,
      [
        [1.252 * d, 1.89, -0.764],
        [1.377 * d, 2.274, -0.242],
        [1.338 * d, 2.919, -0.131],
      ],
      0.154,
      gold,
      Fx.chrome,
    );
    for (let i = 0; i < 5; i++) {
      const y = 0.659 - 0.508 * i;
      taper(
        k,
        [
          [1.091 * d, y, 0.654],
          [1.936 * d, y - 0.122, 0.365],
          [2.811 * d, y + 0.456 - 0.261 * i * 0.5, -0.439],
          [(3.041 - 0.18 * i) * d, y + 0.99 - 0.356 * i, -0.901],
        ],
        0.467,
        i % 2 ? jade : mint,
      );
    }
    taper(
      k,
      [
        [0.773 * d, -0.846, 2.393],
        [1.931 * d, -0.784, 2.917],
        [3.304 * d, -0.361, 2.817],
        [4.087 * d, 0.759, 1.913],
        [3.571 * d, 1.821, 1.721],
        [3.142 * d, 1.593, 2.01],
      ],
      0.131,
      gold,
      Fx.ricePaper,
      32,
    );
  }
  for (let i = -2; i <= 2; i++) {
    taper(
      k,
      [
        [i * 0.33, -2.099, 2.115],
        [i * 0.339, -2.521, 2.236],
        [i * 0.407, -3.296, 2.033],
        [i * 0.611, -3.97 + 0.199 * Math.abs(i), 1.39],
      ],
      0.266,
      i % 2 ? gold : white,
    );
  }
}

const spine: V[] = [
  [-8.438, 7.391, -0.842],
  [-7.073, 5.159, -0.681],
  [-6.349, 3.661, -0.18],
  [-4.061, 5.223, 0.547],
  [-1.273, 5.911, 0.441],
  [2.163, 3.388, -0.113],
  [5.611, 4.472, -0.666],
  [6.939, 8.031, -1.053],
  [5.884, 11.269, -1.062],
  [3.617, 11.482, -0.623],
  [1.693, 10.241, 0.319],
];
function scales(k: Kit) {
  const path = new T.CatmullRomCurve3(spine.map((p) => new T.Vector3(...p)));
  const segments = 120;
  const frame = path.computeFrenetFrames(segments, false);
  const at = (u: number, v: number, extra = 0): V => {
    const j = Math.round(u * segments);
    const p = path.getPointAt(j / segments);
    const r = (0.291 + 0.846 * (1 - (1 - u) ** 3)) * (1 + 0.067 * sin(u * TAU * 28)) + extra;
    const a = v * TAU;
    p.addScaledVector(frame.normals[j], r * sin(a));
    p.addScaledVector(frame.binormals[j], r * cos(a));
    return p.toArray();
  };
  k.sheet(
    segments,
    20,
    (u, v) => at(u, v),
    (u, v) => (v > 0.628 && v < 0.89 ? 0xffd576 : Math.floor(u * 28) % 2 === 0 ? mint : jade),
    Fx.ricePaper,
  );
  for (let j = 3; j < segments - 3; j += 4) {
    const t = j / segments;
    for (let i = 0; i < 12; i++) {
      k.rod(at(t, i / 12, 0.016), at(t, (i + 1) / 12, 0.016), 0.047, gold, Fx.chrome, 5, 0.047, false);
    }
    const dst = at(t, 0.257, 0.891 + sin(t * 12.371) * 0.206);
    taper(k, [at((j - 3) / segments, 0.251, -0.073), at(t, 0.251, 0.259), dst], 0.259, ruby, Fx.ricePaper, 6);
  }
  for (let j = -1; j <= 1; j++) {
    taper(
      k,
      [spine[1], spine[0], [-8.611 + j * 0.381, 7.852, -0.881 + j * 0.243], [-8.279 + j, 9.011, -1.323 + j * 0.5]],
      0.414,
      j === 0 ? gold : cyan,
    );
  }
}
function wave(k: Kit, h: number, c: number) {
  const points: V[] = [];
  for (let i = 0; i <= 13; i++) {
    const a = i * 0.343,
      r = (1 - i * 0.053) * h;
    points.push([i * 0.063 * h - r * 0.731 * cos(a), 0.325 * h + r * sin(a), 0.124 * h * cos(a)]);
  }
  taper(k, points, h * 0.427, c, Fx.ricePaper, 27);
  k.oval(...points[0], h * 0.849, h * 0.882, h * 0.84, c, Fx.ricePaper, 10, 7);
  const r = h * 0.144;
  for (let i = 0; i < 8; i++) {
    const p = points[i + 3];
    k.oval(
      p[0],
      p[1] + r * (1.499 - 0.166 * i),
      p[2],
      r * (2.33 - 0.104 * i),
      r * (2.361 - 0.107 * i),
      r * (3.61 - 0.198 * i),
      pearl,
      Fx.ricePaper,
      8,
      5,
    );
  }
}
export function tideDragon(s: Scenery) {
  const g = new Grounds(s, 263.216, 1413.57);
  g.draw((k) => {
    floatWagon(k, 16.387, 4.832, sea);
    k.box(0, 1.892, 0, 15.556, 0.718, 4.541, blue, Fx.woodgrain);
    k.oval(0, 2.164, 0, 15.461, 2.368, 3.713, sea, Fx.lacquer, 20, 9);
    scales(k);
    for (let i = -3; i <= 3; i++) {
      const x = 2.316 * i;
      k.local(x, 2.049, 1.851, i > 0 ? PI : 0, () => wave(k, 1.114 + 0.171 * (i + 3), i % 2 ? blue : cyan));
      k.local(x, 1.939, -1.732, i < 0 ? PI : 0, () => wave(k, 1.676 - 0.121 * i, i % 2 ? cyan : sea));
    }
    k.local(1.374, 10.172, 0.801, -0.517, () => k.pitch(0, 0.407, () => head(k)));
    k.post(-3.614, 4.132, 1.947, 0.057, 3.592, sea, Fx.lacquer);
    k.oval(-3.614, 7.806, 1.947, 1.991, 1.996, 1.987, 0xffaf54, Fx.ricePaper, 18, 11);
    k.ring(-3.614, 7.806, 1.947, 1.127, 0.057, gold, Fx.chrome, 28);
    k.oval(-3.386, 8.244, 2.782, 0.342, 0.43, 0.266, white, Fx.lamp, 8, 5);
    k.oval(-3.139, 8.073, 2.773, 0.157, 0.168, 0.142, white, Fx.lamp, 7, 4);
    k.box(0, 1.298, 3.041, 5.734, 1.052, 0.218, gold, Fx.chrome);
    k.box(0, 1.298, 3.192, 5.633, 0.919, 0.151, sea, Fx.lacquer);
  });
  g.detail(0, 0, 51, (k) => raisedLetters(k, "TIDE DRAGON", 0, 1.298, 3.297, 0.474, white, 0.926, Fx.ricePaper));
  g.solid(0, 0.116, 17.687, 6.092, 6.517);
  for (const d of [-1, 1]) {
    g.lamp(d * 5.415, 1.436, 13.279, d < 0 ? 0xff9143 : 0x41cbde, 1.121);
    g.guest(d * 6.613, 4.609, d * 0.793, 0.037, "camera");
  }
  g.guest(-3.864, 4.703, -0.743, 0.034, "admire");
  g.guest(-4.847, 4.527, -0.477);
  g.finish(677);
}
