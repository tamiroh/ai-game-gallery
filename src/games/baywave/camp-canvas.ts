import { guitarist } from "./camp-guitar";
import { Grounds } from "./grounds";
import { campHut } from "./coast-walk";
import { Fx, tone, type Kit, type V } from "./kit";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
import { star } from "./postcard";
import { campColors } from "./camp-colors";

const { abs, sin, cos, PI } = Math;
const { khaki, white, cedar, cherry, pine, lemon, steel, wood, teal, ochre, midnight } = campColors;
const { half, depth } = campHut;

export function campLamp(k: Kit, x: number, y: number, z: number, color: number) {
  k.local(x, y, z, 0, () => {
    k.post(0, 0, 0, 0.172, 0.116, color, Fx.lacquer, 12, 0.151);
    k.post(0, 0.113, 0, 0.174, 0.066, steel, Fx.chrome, 12, 0.14);
    k.oval(0, 0.321, 0, 0.227, 0.361, 0.228, lemon, Fx.lamp, 12, 9, 0, 0, 0, 0.71);
    k.post(0, 0.479, 0, 0.16, 0.061, color, Fx.lacquer, 12, 0.072);
    k.post(0, 0.521, 0, 0.083, 0.06, steel, Fx.chrome, 9);
    k.post(0, 0.569, 0, 0.157, 0.087, color, Fx.lacquer, 12, 0.051);
    k.ring(0, 0.691, 0, 0.071, 0.014, steel, Fx.chrome, 10);
    for (const d of [-1, 1]) {
      k.rod([d * 0.149, 0.101, 0], [d * 0.168, 0.494, 0], 0.019, color, Fx.lacquer, 7);
      k.rod([d * 0.168, 0.494, 0], [d * 0.06, 0.597, 0], 0.021, color, Fx.lacquer, 7);
      for (const e of [-1, 1]) k.rod([d * 0.124, 0.153, 0.032 * e], [0, 0.498, 0.123 * e], 0.008, steel, Fx.chrome, 5);
    }
  });
}
export function campFlags(k: Kit, a: V, b: V, dip: number, index: number, lights = false) {
  const n = Math.ceil(Math.hypot(b[0] - a[0], b[2] - a[2]) / (lights ? 0.812 : 0.718));
  const at = (i: number, d = 0): V => {
    const v = i / n;
    return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v - 4 * v * (1 - v) * dip - d, a[2] + (b[2] - a[2]) * v];
  };
  for (let i = 0; i < n; i++) {
    const p = at(i + 0.116),
      q = at(i + 0.884),
      t = at(i + 0.564, 0.611 + 0.077 * sin(i * 3.49));
    const c = [cherry, lemon, teal, khaki, ochre, pine][(index + i) % 6];
    k.rod(at(i), at(i + 1), 0.017, wood, Fx.paint, 5, 0.017, false);
    if (!lights) {
      k.tri(p, q, t, c, Fx.washi);
      k.tri(q, p, t, c, Fx.washi);
    }
    if (lights || i % 3 === 1) {
      const [x, y, z] = at(i, 0.163);
      k.post(x, y, z, 0.062, 0.17, steel, Fx.chrome, 6);
      k.oval(x, y - 0.093, z, 0.217, 0.254, 0.217, i % 4 ? 0xffdf8f : 0xff9945, Fx.lamp, 9, 6);
    }
  }
}
function canopy(k: Kit) {
  const peak = (x: number, z: number): V => {
    const e = abs(x),
      u = 1 - z * z;
    const y =
      5.913 -
      2.641 * e -
      0.224 * u -
      0.269 * sin(PI * e) +
      0.059 * cos(8 * PI * z) * e * e +
      0.066 * sin(PI * 8 * x) * u;
    return [x * (half + 0.537 - 0.161 * u), y, z * (depth + 0.591 - 0.104 * e)];
  };
  for (const d of [-1, 1]) {
    const side = peak(d, 1);
    for (let j = 0; j < 8; j++) {
      const a = j / 8,
        c = j % 2 === 0 ? khaki : 0xffedc6;
      k.sheet(
        5,
        9,
        (u, v) => peak((a + 0.125 * u) * d, 1 - 2 * v),
        (_, v) => tone(c, 0.93 + 0.093 * cos(2 * PI * v)),
        Fx.washi,
      );
      for (const z of [-1, 1]) {
        k.sheet(
          6,
          1,
          (u, v) => {
            const [x, y, t] = peak(d * (a + u * 0.125), z);
            return [x, y - v * (0.184 + 0.147 * sin(PI * u)), t + 0.028 * z * v];
          },
          () => (j % 2 ? cherry : ochre),
          Fx.washi,
        );
      }
    }
    for (let j = 0; j < 16; j++) {
      const t = -1 + j / 8;
      k.sheet(
        5,
        2,
        (u, v) => {
          const [x, y, z] = peak(d, t + u / 8);
          return [x + d * 0.043 * v, y - v * (0.343 + 0.154 * sin(PI * u)), z];
        },
        () => (j % 2 ? cherry : ochre),
        Fx.washi,
      );
      const a = peak(0, t),
        b = peak(0, t + 0.125);
      if (d > 0) k.rod(a, b, 0.061, pine, Fx.paint, 7, 0.061, false);
    }
    const x = d * half;
    for (const z of [-depth, depth]) {
      k.post(x, 0.033, z, 0.121, 3.447, cedar, Fx.woodgrain, 9, 0.087);
      k.post(x, 0.025, z, 0.187, 0.464, steel, Fx.panel, 9, 0.154);
      k.post(x, 0.491, z, 0.127, 0.106, ochre, Fx.lacquer);
      k.post(x, 3.292, z, 0.128, 0.254, wood, Fx.panel);
      k.rod([x, 2.617, z], [x - d * 1.531, 4.113, z], 0.068, cedar, Fx.woodgrain, 7);
      k.rod([x, 3.325, z], [0, 5.728, z], 0.083, cedar, Fx.woodgrain, 8);
    }
    k.rod([x, 3.251, -depth], [x, 3.251, depth], 0.088, wood, Fx.woodgrain, 8);
    k.sheet(
      16,
      8,
      (u, v) => [x + d * (0.086 + 0.092 * sin(u * 44) + 0.113 * sin(PI * v)), 0.083 + v * 3.184, (2 * u - 1) * depth],
      (_, v) => tone(khaki, 0.786 + v * 0.179),
      Fx.washi,
    );
    k.box(x, 0.275, 0, 0.583, 0.449, depth * 2, pine, Fx.panel);
    for (let j = 0; j < 9; j++) {
      const z = (j - 4) * 0.819;
      k.rod([x - d * 0.201, 0.41, z - 0.409], [x - d * 0.201, 0.071, z], 0.042, khaki, Fx.paint, 5);
      k.rod([x - d * 0.201, 0.071, z], [x - d * 0.201, 0.41, z + 0.409], 0.042, khaki, Fx.paint, 5);
    }
    k.local(0, 0, d * (depth + 0.23), d < 0 ? PI : 0, () => {
      k.rod([-0.783, 5.191, 0], [-0.783, 4.244, 0], 0.022, wood, Fx.paint, 6);
      k.rod([0.783, 5.191, 0], [0.783, 4.244, 0], 0.022, wood, Fx.paint, 6);
      k.box(0, 4.207, 0, 4.063, 0.869, 0.18, pine, Fx.panel);
      for (const side of [-1, 1]) {
        k.box(0, 4.206 + side * 0.426, 0, 4.227, 0.073, 0.263, cedar, Fx.woodgrain);
        star(k, side * 1.786, 4.205, 0.096, 0.158, lemon, Fx.lamp, 5);
      }
    });
    k.rod([x, 3.388, -depth], [x, 3.251, -side[2]], 0.058, wood, Fx.paint, 6);
    campFlags(k, [x, 3.253, depth], [x, 3.253, -depth], 0.368, 1, true);
  }
  k.rod([0, 5.739, depth], [0, 5.739, -depth], 0.11, cedar, Fx.woodgrain, 10);
  k.flat(0, 0.043, 0, half * 2 + 0.593, depth * 2 + 0.516, 0xb88a56, Fx.deck);
  k.flat(0, 0.053, 0, half * 2 - 0.717, depth * 2 + 0.083, pine, Fx.rubber);
  for (const d of [-1, 1]) {
    k.flat(0, 0.06, d * (depth - 0.202), half * 2 - 0.741, 0.134, khaki, Fx.marking);
    k.flat(d * (half - 0.548), 0.06, 0, 0.147, depth * 2 - 0.347, khaki, Fx.marking);
    k.flat(0, 0.063, d * (depth - 0.367), half * 2 - 0.741, 0.076, ochre, Fx.marking);
    campFlags(k, [-half, 3.493, (depth - 0.131) * d], [half, 3.493, (depth - 0.131) * d], 0.423, d + 1, true);
  }
}

export function bedroll(k: Kit, c: number) {
  k.oval(0, 0.097, 0, 0.952, 0.184, 2.231, midnight, Fx.rubber, 13, 9, 0, 0, 0, 0.439);
  k.oval(0, 0.189, 0.043, 0.883, 0.186, 2.056, tone(c, 0.74), Fx.paint, 13, 9, 0, 0, 0, 0.511);
  for (let j = 0; j < 7; j++)
    k.oval(
      0,
      0.249,
      0.883 - j * 0.224,
      0.892,
      0.287,
      0.292,
      tone(c, 0.897 + 0.012 * j),
      Fx.paint,
      13,
      8,
      0,
      0,
      0,
      0.616,
    );
  k.oval(0, 0.271, -0.784, 0.812, 0.224, 0.422, white, Fx.paint, 12, 9, 0, 0.101, 0, 0.682);
  k.oval(0, 0.282, -0.469, 0.914, 0.304, 0.191, khaki, Fx.washi, 12, 7, -0.133, 0.062, 0, 0.478);
  k.rod([-0.37, 0.328, -0.419], [-0.37, 0.328, 0.973], 0.012, ochre, Fx.chrome, 6);
}
export function boxSeat(k: Kit, c: number) {
  k.box(0, 0.282, 0, 0.831, 0.538, 0.692, c, Fx.panel);
  k.box(0, 0.58, 0, 0.865, 0.066, 0.716, cedar, Fx.woodgrain);
  for (const d of [-1, 1]) {
    for (const a of [-1, 1]) k.box(0.391 * d, 0.279, a * 0.327, 0.068, 0.524, 0.067, steel, Fx.chrome);
    k.box(0.413 * d, 0.387, 0, 0.023, 0.082, 0.248, steel, Fx.chrome);
    k.box(0, 0.434, 0.348 * d, 0.131, 0.258, 0.027, ochre, Fx.chrome);
  }
}
export function canvasHouse(s: Scenery) {
  const g = new Grounds(s, campHut.x, campHut.z);
  g.draw(canopy);
  g.detail(0, 0, 157, (k) => {
    for (const d of [-1, 1]) {
      k.local(0, 4.201, d * (depth + 0.23), d < 0 ? PI : 0, () => {
        raisedLetters(k, "FIREFLY CAMP", 0, 0, 0.102, 0.248, lemon, 1.067, Fx.lamp);
        k.local(0, 0, 0, PI, () =>
          raisedLetters(k, d > 0 ? "OTTER POINT" : "PELICAN RUN", 0, 0, 0.102, 0.239, lemon, 1.062, Fx.lamp),
        );
      });
      for (const a of [-1, 1]) {
        const x = d * (half - 0.572),
          z = a * (depth - 0.569);
        k.local(x, 0.038, z, 0, () => {
          boxSeat(k, wood);
          campLamp(k, 0, 0.622, 0, cherry);
        });
      }
      for (let i = 0; i < 2; i++) {
        k.local(d * (2.737 + i * 1.251), 0.062, -1.88, d * 0.06 - 0.095, () =>
          bedroll(k, (d < 0 ? [teal, cherry] : [ochre, pine])[i]),
        );
      }
      k.local(d * 4.948, 2.058, -0.247, -d * PI * 0.5, () => {
        k.box(0, 0.003, 0.035, 1.574, 1.813, 0.094, wood, Fx.woodgrain);
        k.front(0, 0, 0.084, 1.43, 1.666, 0x364665, Fx.washi);
        k.oval(0.371, 0.458, 0.096, 0.303, 0.303, 0.045, lemon, Fx.lamp, 13, 6);
        for (let j = -1; j <= 1; j++) {
          const x = j * 0.333,
            h = 0.472 - 0.221 * abs(j),
            z = 0.138 + 0.029 * j;
          k.tri([x - 0.354, -0.587, z], [x + 0.354, -0.587, z], [x, h, z], j % 2 ? teal : pine);
          k.tri([x - 0.097, h - 0.286, z + 0.006], [x + 0.097, h - 0.286, z + 0.006], [x, h, z + 0.006], white);
        }
        for (let j = 0; j < 5; j++) star(k, -0.553 + j * 0.141, 0.492 + 0.188 * cos(j * 2.42), 0.109, 0.041, lemon);
      });
    }
  });
  for (const d of [-1, 1]) {
    g.solid(d * half, 0, 0.437, 2 * depth + 0.318, 3.363);
    g.solid(d * 3.371, -1.88, 2.379, 2.344, 0.416);
    for (const a of [-1, 1]) {
      g.solid(d * (half - 0.572), a * (depth - 0.569), 0.817, 0.669, 1.357);
      g.lamp(d * (half - 0.981), a * (depth - 0.83), 7.942, 0xffb362, 0.615);
    }
    g.solid(d * 3.933, 0, 3.458, 9, 1.762, 2.799);
  }
  g.solid(0, 0, 4.411, 9.106, 2.748, 3.38);
  const play = guitarist(g);
  g.finish(526);
  return play;
}
