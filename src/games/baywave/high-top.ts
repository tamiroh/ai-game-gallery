import * as T from "three";
import { Kit, Fx, tone, type V } from "./kit";
import { TAU, smooth, mix } from "./map";

const { PI, cos, sin, abs } = Math;
const snow = 0xfff6dd,
  azure = 0x285dc7,
  denim = 0x174b92,
  black = 0x182644;
const flame = 0xff5427,
  amber = 0xffbd37,
  blue = 0x2bd4eb,
  pale = 0x9deee9;

const half = 4.448;
const floor = (x: number) => 0.224 + 0.481 * smooth(2, 4.91, x) + 0.112 * smooth(-2.62, -4.65, x);
const radius = (x: number) => {
  const arc = Math.max(0, 1 - (x / half) ** 6) ** 0.481;
  const fit = 0.983 - 0.11 * cos((x + 0.671) * 1.211) + 0.118 * smooth(-1.428, 3.183, x);
  return 1.537 * fit * arc;
};
const upper = (x: number) => {
  const ankle = 2.652 * smooth(1.285, -2.633, x);
  const round = 1 - Math.abs(x / half) ** 16;
  return (0.761 + ankle + 0.111 * cos(x * 0.846)) * round;
};
const leather = (x: number, u: number, raise = 0): V => {
  const a = (u * PI) / 2;
  const f = sin(a);
  const z = radius(x) * Math.sign(f) * abs(f) ** 0.741;
  const well = 1.061 * smooth(1.291, 0.718, Math.hypot((x + 2.663) / 1.038, z / 0.926));
  const shell = raise * smooth(half, 4.308, abs(x));
  return [x, floor(x) + 0.69 + upper(x) * Math.max(0, cos(a)) ** 0.687 + shell * cos(a) - well, z + shell * f];
};

function cord(k: Kit, points: V[], r: number, c: number, fx: Fx = Fx.satin, sides = 7) {
  const curve = new T.CatmullRomCurve3(points.map((q) => new T.Vector3(...q)));
  k.tube(curve, () => r, c, fx, Math.max(9, points.length * 2), sides);
}
function outsole(k: Kit) {
  const sole = (u: number, y: number, f: number): V => {
    const a = TAU * u,
      t = -half * cos(a);
    return [t * f, floor(t) + y, (u > 0.5 ? -1 : 1) * radius(t) * f];
  };
  for (const [a, b, c, f, e] of [
    [-0.079, 0.123, denim, 1.006, 1.025],
    [0.122, 0.226, black, 1.025, 1.029],
    [0.225, 0.595, snow, 1.029, 1.022],
    [0.594, 0.649, amber, 1.022, 1.019],
    [0.647, 0.741, snow, 1.019, 1],
  ])
    k.sheet(
      84,
      2,
      (u, v) => sole(u, mix(a, b, v), mix(f, e, v)),
      () => c,
      Fx.rubber,
      1,
    );
  k.sheet(
    62,
    4,
    (u, v) => {
      const x = half * (2 * u - 1);
      return [x * 1.006, floor(x) - 0.078, (2 * v - 1) * radius(x) * 1.006];
    },
    () => black,
    Fx.rubber,
    1,
  );
  for (let i = -11; i <= 11; i++) {
    const x = i * 0.384,
      h = floor(x),
      width = radius(x);
    const a = Math.atan((floor(x + 0.02) - floor(x - 0.02)) / 0.04);
    for (const d of [-1, 1]) {
      k.box(
        x,
        h - 0.126,
        width * 0.508 * d,
        0.289,
        0.167,
        width * 0.924,
        i < -6 || i > 7 ? flame : denim,
        Fx.rubber,
        0,
        d * 0.168,
        a,
      );
      for (let j = 0; j < 2; j++) {
        const t = x + 0.163 * (j - 0.5),
          f = radius(t);
        k.oval(t, floor(t) + 0.387, f * 1.027 * d, 0.093, 0.198, 0.034, 0xdecab7, Fx.rubber, 6, 4, 0, 0, -0.126);
      }
    }
  }
  for (const d of [-1, 1]) {
    const notch = (v: number, y: number, s: number): V => {
      const x = -3.568 + v * 2.753;
      return [x * 1.027, floor(x) + y, radius(x) * d * s];
    };
    k.sheet(
      21,
      3,
      (u, v) => notch(u, 0.255 + 0.281 * v, 1.058),
      () => black,
      Fx.rubber,
    );
    k.sheet(
      22,
      4,
      (u, v) => notch(0.028 + 0.944 * u, 0.289 + 0.214 * v, 1.079),
      () => blue,
      Fx.neon,
    );
    for (let j = 0; j < 7; j++) {
      const p = 0.044 + j * 0.151;
      k.rod(notch(p, 0.295, 1.083), notch(p - 0.014, 0.521, 1.083), 0.027, black, Fx.lacquer, 6);
    }
  }
}
function panels(k: Kit) {
  k.sheet(
    74,
    44,
    (u, v) => leather(half * (2 * u - 1), 1 - 2 * v),
    () => snow,
    Fx.satin,
    1,
  );
  for (const d of [-1, 1]) {
    const strap = (u: number, v: number) => {
      const f = 0.611 + 0.38 * v;
      return leather(mix(-4.312, 3.361, u), d * (f - (0.142 + 0.087 * sin(u * 9)) * (1 - v)), 0.034);
    };
    k.sheet(53, 9, strap, () => azure, Fx.lacquer);
    const guard = (u: number, v: number) => leather(mix(-half, -2.551 + 0.892 * sin(v * PI), u), d * v, 0.067);
    k.sheet(21, 19, guard, () => denim, Fx.lacquer);
    const ankle = (u: number, v: number) => leather(mix(-4.212, -1.462 + 0.62 * v, u), d * (0.29 + 0.263 * v), 0.098);
    k.sheet(24, 7, ankle, () => flame, Fx.lacquer);
    const bumper = (u: number, v: number) => leather(mix(3.532 - 1.251 * v * v, half, u), v * d, 0.059);
    k.sheet(18, 18, bumper, () => azure, Fx.lacquer);
    for (let i = 0; i < 20; i++) {
      const f = (t: number) => leather(3.647 - 1.251 * t * t, d * t, 0.073);
      k.rod(f(i / 20), f((i + 0.589) / 20), 0.012, pale, Fx.satin, 5);
    }
    for (let i = 0; i < 26; i++) {
      const a = i / 26;
      const p = (v: number) =>
        leather(mix(-4.312, 3.361, v), d * (0.659 - (0.142 + 0.087 * sin(v * 9)) * 0.874), 0.049);
      k.rod(p(a), p(a + 0.021), 0.013, pale, Fx.satin, 5);
    }
    const row = (u: number, v: number) =>
      leather(mix(-1.798, 2.203, u) + 0.211 * v, d * (0.202 + 0.217 * v - 0.043 * u), 0.061);
    k.sheet(32, 5, row, () => flame, Fx.lacquer);
    k.sheet(
      24,
      3,
      (u, v) => leather(mix(-1.578, 2.38, u), d * (0.412 + 0.047 * v - 0.049 * u), 0.067),
      () => black,
      Fx.satin,
    );
    for (let i = 0; i < 7; i++) {
      const x = -1.337 + 0.534 * i;
      const b = d * (0.307 - (0.037 * i) / 6);
      k.rod(leather(x, b, 0.032), leather(x, b, 0.131), 0.143, amber, Fx.chrome, 16);
      k.rod(leather(x, b, 0.121), leather(x, b, 0.143), 0.101, black, Fx.satin, 12);
    }
  }
  for (let j = -2; j <= 2; j++) {
    const u = 0.071 * j;
    for (let i = 0; i < 4; i++) {
      const x = 2.306 + i * 0.298 - (j % 2 ? 0.093 : 0);
      k.rod(leather(x, u, -0.001), leather(x, u, 0.028), 0.039, 0x936851, Fx.rubber, 7);
    }
  }
}

function laces(k: Kit) {
  k.sheet(
    24,
    8,
    (u, v) => leather(mix(-1.984, 2.198, u), 0.202 - 0.404 * v, 0.062),
    () => azure,
    Fx.satin,
  );
  k.oval(-1.317, 3.905, 0, 0.612, 1.393, 1.604, azure, Fx.satin, 24, 12, 0, 0, -0.429, 0.578);
  k.box(-1.069, 4.383, 0, 0.342, 0.381, 1.019, flame, Fx.satin, 0, 0, -0.425);
  k.box(-0.923, 4.297, 0, 0.127, 0.193, 0.796, snow, Fx.satin, 0, 0, -0.425);
  for (let i = 0; i < 6; i++)
    for (const d of [-1, 1]) {
      const points: V[] = [];
      for (let j = 0; j <= 10; j++) {
        const f = j / 10;
        const h = (d < 0 ? 0.285 : 0.137) * Math.sin(PI * f);
        points.push(leather(-1.337 + 0.534 * (i + f), d * (0.307 - (0.037 * (i + f)) / 6) * (2 * f - 1), 0.116 + h));
      }
      cord(k, points, 0.066, snow);
    }
  cord(
    k,
    Array.from({ length: 11 }, (_, j) => leather(1.867, 0.27 - 0.054 * j, 0.118 + 0.223 * sin((j * PI) / 10))),
    0.071,
    snow,
  );
  for (const d of [-1, 1]) {
    const start = leather(-1.337, d * 0.307, 0.131);
    const tied: V = [-1.423, 4.304, 1.028 * d];
    cord(k, [start, [-1.341, 3.841, 0.982 * d], tied], 0.071, snow);
    k.oval(...tied, 0.267, 0.206, 0.276, snow, Fx.satin, 10, 6);
    cord(
      k,
      [tied, [-1.797, 4.497, 1.561 * d], [-1.635, 4.624, 1.892 * d], [-1.251, 4.532, 1.674 * d], tied],
      0.067,
      snow,
    );
    const e: V = [-0.244, 2.787, d * 1.769];
    cord(k, [tied, [-1.074, 4.181, d * 1.523], [-0.793, 3.752, d * 1.722], [-0.523, 3.212, d * 1.638], e], 0.064, snow);
    k.rod(e, [-0.101, 2.636, d * 1.789], 0.077, amber, Fx.chrome, 8);
  }
}

function cuff(k: Kit) {
  const band = (a: number, r: number, h: number): V => [
    -2.663 + 1.598 * r * cos(a),
    h + 0.178 * cos(a),
    1.402 * r * sin(a),
  ];
  for (const [a, b, f, e, c] of [
    [1, 0.988, 3.123, 4.061, denim],
    [0.989, 0.914, 4.055, 4.328, azure],
    [0.914, 0.706, 4.328, 4.296, flame],
    [0.706, 0.655, 4.296, 3.579, black],
  ]) {
    k.sheet(
      52,
      4,
      (u, v) => band(u * TAU, mix(a, b, v), mix(f, e, v)),
      () => c,
      c === black ? Fx.rubber : Fx.satin,
    );
  }
  k.sheet(
    48,
    7,
    (u, v) => band(u * TAU, 0.681 * v, 3.597 + 0.063 * v),
    () => black,
    Fx.rubber,
  );
  for (let j = 0; j < 21; j++)
    k.rod(band((j * TAU) / 21, 0.994, 3.937), band(((j + 0.646) * TAU) / 21, 0.994, 3.937), 0.024, pale, Fx.satin, 5);
  k.box(-4.272, 3.571, 0, 0.206, 1.581, 0.459, flame, Fx.satin, 0, 0, 0.227);
  k.box(-4.109, 4.347, 0, 0.229, 0.269, 0.477, amber, Fx.satin, 0, 0, 0.18);
  k.box(-4.287, 3.938, 0, 0.088, 0.464, 0.089, pale, Fx.lamp, 0, 0, 0.227);
}

function rays(k: Kit) {
  const x = -1.881,
    y = 2.167;
  for (const d of [-1, 1])
    k.local(x, y, d * 1.457, d < 0 ? PI - 0.121 : 0.121, () => {
      k.oval(0, 0, 0, 1.673, 1.679, 0.266, black, Fx.lacquer, 24, 12);
      k.ring(0, 0, 0.085, 0.773, 0.057, amber, Fx.chrome, 32);
      k.ring(0, 0, 0.119, 0.684, 0.021, blue, Fx.lamp, 32);
      const p = (i: number): V => {
        const a = (i * PI) / 6,
          r = i % 2 ? 0.292 : i % 4 ? 0.422 : 0.603;
        return [r * sin(a), r * cos(a), 0.158];
      };
      for (let j = 0; j < 12; j++) k.tri([0, 0, 0.223], p(j + 1), p(j), j % 2 ? amber : snow, Fx.lamp);
      k.oval(0, 0, 0.207, 0.408, 0.404, 0.147, flame, Fx.lacquer, 13, 8);
    });
  for (const d of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const fin = (u: number, v: number) => {
        const x = -1.176 + 0.167 * j + (1.748 + 0.358 * j) * u;
        const b = 0.632 + 0.092 * j + 0.122 * u - 0.274 * (1 - u) ** 1.369 + 0.037 * v * (1 - 0.811 * u);
        return leather(x, b * d, 0.086);
      };
      k.sheet(19, 3, fin, () => (j % 2 ? flame : amber), Fx.lacquer);
    }
  }
}
export function highTop(k: Kit) {
  outsole(k);
  panels(k);
  cuff(k);
  laces(k);
  rays(k);
}

export function pinion(k: Kit, d: number) {
  for (let j = 0; j < 5; j++) {
    const length = 2.568 + 0.479 * j;
    const high = 0.369 + 0.777 * j;
    const f = (u: number, b: number, v: number): V => {
      const jolt = Math.sin(u * PI) ** 0.671;
      const x = -u * length,
        y = u * high - 0.837 * u * (1 - u);
      const z = d * (u * (1.19 + 0.241 * j) + 0.641 * u * (1 - u));
      return [x, y + jolt * 0.391 * b, z + d * v * 0.144 * jolt];
    };
    const paint = [flame, amber, pale, blue, snow][j];
    k.sheet(
      22,
      11,
      (u, v) => f(0.002 + 0.996 * u, cos(v * TAU), sin(v * TAU)),
      (_, v) => tone(paint, 0.931 + 0.097 * cos(v * TAU)),
      j === 3 ? Fx.neon : Fx.lacquer,
      2,
    );
    for (const side of [-1, 1])
      cord(
        k,
        Array.from({ length: 13 }, (_, i) => f(i / 12, side, 0.0)),
        0.047,
        j === 4 ? amber : denim,
        Fx.lacquer,
        6,
      );
    cord(
      k,
      Array.from({ length: 10 }, (_, i) => f(0.079 + i * 0.081, 0.013, 1.314)),
      0.022,
      j === 4 ? blue : snow,
      Fx.lamp,
      5,
    );
  }
}
