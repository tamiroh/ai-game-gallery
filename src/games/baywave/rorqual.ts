import { CatmullRomCurve3, Vector3 } from "three";
import { Fx, type Kit, type V } from "./kit";
import { mix, smooth, TAU } from "./map";

const { cos, sin, PI } = Math;
const bone = 0xf3d09d,
  shell = 0xffe6ba,
  shadow = 0xbf8f68,
  steel = 0x213142;
const bind = (k: Kit, path: V[], r: (t: number) => number, c = bone, n = 16, sides = 8) => {
  const curve = new CatmullRomCurve3(path.map((p) => new Vector3(...p)));
  k.tube(curve, r, c, Fx.ivory, n, sides);
};
function skull(k: Kit) {
  k.oval(-7.16, 6.856, 0, 1.573, 1.422, 1.468, bone, Fx.ivory, 18, 12, 0, 0, 0.454, 0.807);
  k.oval(-7.47, 7.131, 0, 1.816, 0.947, 1.936, shell, Fx.ivory, 16, 8, 0, 0, 0.441);
  bind(
    k,
    [
      [-7.861, 6.98, 0],
      [-9.523, 6.781, 0],
      [-12.21, 6.353, 0],
      [-13.835, 6.152, 0],
    ],
    (q) => 0.199 - 0.145 * q,
    bone,
    25,
  );
  for (const d of [-1, 1]) {
    const row = (x: number, y: number, z: number): V => [x, y, z * d];
    for (const h of [-1, 1]) {
      k.sheet(
        24,
        7,
        (t, q) => {
          const a = sin(t * PI),
            b = sin(q * PI);
          const w = 0.99 + 0.57 * a - 1.025 * t;
          return row(
            -7.541 - 6.278 * t - 0.184 * q,
            7.059 - 0.935 * t - 0.37 * q * (0.46 + w) + 0.146 * a + 0.17 * b + h * (0.056 + 0.18 * (1 - t) * b),
            0.157 * (1 - t) + 0.067 + w * q,
          );
        },
        (t, q) => (q > 0.911 || t < 0.121 ? shell : bone),
        Fx.ivory,
      );
    }
    bind(
      k,
      [row(-7.13, 7.431, 0.299), row(-8.27, 7.327, 0.234), row(-10.48, 6.858, 0.133), row(-13.925, 6.118, 0.092)],
      (t) => 0.176 - 0.103 * t,
      shell,
      24,
    );
    bind(
      k,
      [
        row(-7.506, 6.416, 1.146),
        row(-8.779, 6.427, 1.426),
        row(-10.617, 6.305, 1.18),
        row(-12.266, 6.126, 0.721),
        row(-14.034, 5.921, 0.087),
      ],
      (t) => 0.146 - 0.069 * t,
      shell,
      28,
      11,
    );
    bind(
      k,
      [row(-6.76, 6.84, 0.533), row(-7.516, 7.108, 1.258), row(-8.14, 6.947, 1.68), row(-8.72, 6.54, 1.397)],
      (t) => 0.239 - 0.1 * t,
      bone,
    );
    bind(
      k,
      [
        row(-6.772, 6.61, 0.399),
        row(-7.025, 6.312, 1.141),
        row(-7.219, 6.071, 1.608),
        row(-8.06, 5.948, 1.765),
        row(-8.584, 6.362, 1.456),
      ],
      (t) => 0.149 - 0.087 * t,
      shell,
    );
    k.oval(-7.43, 6.246, 1.231 * d, 0.84, 1.191, 0.611, bone, Fx.ivory, 12, 6, 0.295 * d, 0.042, 0.32);
    k.oval(-8.114, 6.713, 1.568 * d, 0.94, 0.772, 0.444, bone, Fx.ivory, 12, 8, 0.546 * d, 0, 0.446);
    bind(
      k,
      [
        row(-7.092, 6.21, 1.136),
        row(-6.91, 5.62, 1.59),
        row(-8.46, 5.276, 1.913),
        row(-10.847, 5.053, 1.74),
        row(-12.992, 4.827, 0.98),
        row(-14.107, 4.797, 0.102),
      ],
      (t) => 0.244 - 0.126 * t + 0.094 * cos(7 * t) ** 12,
      bone,
      38,
      12,
    );
    k.oval(-7.336, 5.695, d * 1.723, 1.415, 0.756, 0.44, bone, Fx.ivory, 12, 7, 0.078 * d, 0.252 * d, 0.399);
    k.oval(-7.112, 5.939, d * 1.581, 0.661, 0.419, 0.581, shell, Fx.ivory, 10, 7, 0, 0.094 * d);
    k.oval(-14.087, 4.805, d * 0.164, 0.351, 0.343, 0.417, shell, Fx.ivory, 9, 7);
    k.rod(row(-13.647, 4.831, 0.584), row(-13.665, 5.984, 0.298), 0.016, steel, Fx.chrome, 5);
    k.rod(row(-13.665, 5.984, 0.298), row(-13.4, 11.21, 1.348), 0.016, steel, Fx.chrome, 5);
  }
}
const spine = (i: number): V => {
  const t = i / 59,
    x = -6.487 + 20.056 * (t - 0.069 * sin(t * TAU)),
    u = x + 6.487;
  const y = 6.974 + 0.43 * sin(0.349 * u) - 0.772 * smooth(1.352, 6.224, x) + 1.696 * smooth(8.831, 14.836, x);
  const z = -0.583 * sin(u * 0.266) + 0.731 * sin(u * 0.662) * smooth(-4, 9, x);
  return [x, y, z];
};
function backbone(k: Kit) {
  for (let i = 0; i < 60; i++) {
    const [x, y, z] = spine(i),
      [u, v, w] = spine(i + 0.5),
      [a, b, c] = spine(i - 0.5);
    const size = (1.084 - 0.904 * smooth(34, 60, i)) * (0.861 + 0.139 * smooth(0, 9, i));
    const width = 0.888 + 0.093 * sin(i * 0.19);
    const p = (t: number): V => [
      mix(x, t > 0 ? u : a, Math.abs(t)),
      mix(y, t > 0 ? v : b, Math.abs(t)),
      mix(z, t > 0 ? w : c, Math.abs(t)),
    ];
    k.rod([a, b, c], [u, v, w], 0.088, steel, Fx.chrome, 6);
    k.rod(p(-width), p(width), 0.286 * size, bone, Fx.ivory, 12);
    for (const d of [-1, 1]) {
      k.rod(p(d * width), p(d * 0.638), 0.357 * size, shell, Fx.ivory, 10, 0.281 * size);
      const tip = (0.485 + 0.656 * smooth(3, 19, i)) * (1 - smooth(28, 43, i));
      if (tip > 0.059) {
        const e: V = [x - 0.047 - 0.135 * size, y + 0.086, z + d * tip];
        k.rod([x, y, z], e, 0.102 * size, bone, Fx.ivory, 7, 0.067 * size);
        k.oval(...e, 0.182 * size, 0.178 * size, 0.179 * size, shell, Fx.ivory, 7, 5);
      }
    }
    const h = (0.618 + 0.701 * smooth(1, 15, i)) * (1 - smooth(32, 54, i));
    if (h > 0.157) {
      const rise = x + h * (0.262 + 0.175 * sin(i * 0.091));
      k.rod([x, y + 0.14 * size, z], [rise, y + h, z], 0.166 * size, bone, Fx.ivory, 7, 0.065 * size);
      k.oval(rise, y + h, z, 0.154 * size, 0.197 * size, 0.262 * size, shell, Fx.ivory, 7, 5, 0, 0, -0.348);
    }
    if (i >= 34 && i < 53) {
      const depth = (0.29 + 0.653 * sin((PI * (i - 34)) / 19)) * size;
      for (const side of [-1, 1])
        k.rod(
          [x, y - 0.094 * size, z + side * 0.195 * size],
          [x + 0.097, y - depth, z],
          0.056 * size,
          bone,
          Fx.ivory,
          6,
          0.043 * size,
        );
    }
    if ([3, 18, 31, 42, 54].includes(i))
      for (const d of [-1, 1]) {
        k.rod([x, y + 0.08, z], [x, 11.232, d * 1.769], 0.018, steel, Fx.chrome, 5);
      }
  }
}
function ribCage(k: Kit, d: number) {
  for (let j = 0; j < 16; j++) {
    const [x, y, z] = spine(j + 7);
    const q = j / 15,
      out = sin(PI * q),
      w = 1.521 + 0.349 * out - 0.381 * q,
      h = 2.867 + 0.741 * out - 0.714 * q ** 3;
    const rib = (u: number, v: number, l: number): V => [x + u * (0.412 + 0.706 * q), y - v * h, z + l * w * d];
    bind(
      k,
      [
        rib(-0.068, 0.003, 0.144),
        rib(-0.142, 0.023, 0.561),
        rib(-0.116, 0.18, 0.864),
        rib(0.036, 0.487, 0.999),
        rib(0.455, 0.742, 0.874),
        rib(1, 0.99 - 0.127 * q, 0.419 + 0.173 * q),
      ],
      (t) => (0.078 + 0.056 * cos(t * PI) ** 10) * (1 - 0.318 * q),
      bone,
      19,
      8,
    );
    k.oval(...rib(1, 0.99 - 0.127 * q, 0.419 + 0.173 * q), 0.193, 0.183, 0.221, shell, Fx.ivory, 7, 5);
  }
}
function flipper(k: Kit, d: number) {
  const p = (x: number, y: number, z: number): V => [x, y + 0.104 * (z - 1.984) * d, z * d - 0.434];
  const point = p(-4.774, 4.704, 2.179);
  k.sheet(
    14,
    8,
    (s, t) => {
      const a = -0.87 + 1.761 * s;
      return p(
        -4.774 + sin(a) * t * 2.17,
        4.704 + cos(a) * t * 2.083,
        2.178 + 0.075 * t + 0.331 * sin(t * PI) + 0.096 * sin(a * 3.935) * t,
      );
    },
    (s, t) => (t > 0.878 || s < 0.052 ? bone : shadow),
    Fx.ivory,
  );
  const rim = Array.from({ length: 14 }, (_, i) => {
    const a = -0.87 + (1.761 * i) / 13;
    return p(-4.774 + sin(a) * 2.17, 4.704 + cos(a) * 2.083, 2.253 + 0.096 * sin(a * 3.935));
  });
  bind(k, rim, (t) => 0.116 - 0.052 * sin(t * PI), shell);
  for (const i of [0, 6, 13]) k.rod(point, rim[i], 0.161, bone, Fx.ivory, 9, 0.079);
  const elbow = p(-4.291, 4.226, 3.044);
  k.rod(point, elbow, 0.267, bone, Fx.ivory, 10, 0.222);
  for (const a of [point, elbow]) k.oval(...a, 0.698, 0.584, 0.577, shell, Fx.ivory, 10, 8);
  for (const side of [-1, 1]) {
    const joint = p(-3.678 + 0.158 * side, 4.215, 4.053 - 0.12 * side);
    bind(
      k,
      [elbow, p(-4.073 + 0.252 * side, 4.13, 3.502 - 0.106 * side), joint],
      (q) => 0.118 + 0.051 * cos(q * PI) ** 2,
      bone,
      11,
    );
    k.oval(...joint, 0.418, 0.326, 0.388, shell, Fx.ivory, 8, 6);
  }
  for (let i = 0; i < 4; i++) {
    const n = [5, 8, 7, 4][i],
      side = i - 1.5;
    const f = (q: number) =>
      p(
        -3.607 + side * 0.199 + ((1.339 * q + 0.355 * q * q) * n) / 8,
        4.184 + 0.064 * i + 0.267 * q * q,
        4.177 - side * 0.164 + (1.613 * q * n) / 8,
      );
    for (let j = 0; j < n; j++) {
      const r = 0.102 - (0.049 * j) / n;
      k.rod(f(j / n), f((j + 0.92) / n), r, bone, Fx.ivory, 8, r * 0.75);
      k.oval(...f(j / n), r * 2.411, r * 2.091, r * 2.361, shell, Fx.ivory, 8, 5);
    }
  }
  k.rod(elbow, p(-5.371, 10.594, 4.271), 0.014, steel, Fx.chrome, 5);
}
export function rorqual(k: Kit) {
  skull(k);
  backbone(k);
  for (const side of [-1, 1]) {
    ribCage(k, side);
    flipper(k, side);
  }
}
