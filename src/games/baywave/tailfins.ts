import { type Kit, Fx, type V, tone } from "./kit";
import { TAU, mix, smooth } from "./map";
import { sodaTints } from "./soft-serve";
import { star } from "./postcard";
import { raisedLetters } from "./raised-letters";

const { PI, sin, cos } = Math;
const { steel, pearl, cherry, gold } = sodaTints;
const tire = 0x1c2032;
const hubs = [-1.692, 1.647];
const front = -2.718,
  back = 2.772;
const radius = 0.389;
function wheel(k: Kit, dir: number, color: number) {
  const disc = (x: number, w: number, r: number, c: number, fx: number, end = r) =>
    k.rod([dir * x, radius, 0], [dir * (x + w), radius, 0], r, c, fx, 24, end);
  disc(0.781, 0.271, radius, tire, Fx.rubber);
  disc(1.049, 0.037, 0.389, tire, Fx.rubber, 0.355);
  disc(1.082, 0.011, 0.31, pearl, Fx.porcelain);
  disc(1.093, 0.016, 0.237, steel, Fx.chrome);
  disc(1.105, 0.011, 0.191, color, Fx.lacquer);
  disc(1.116, 0.038, 0.159, steel, Fx.chrome, 0.107);
  k.oval(dir * 1.142, radius, 0, 0.11, 0.205, 0.205, pearl, Fx.chrome, 12, 7);
  k.local(1.197 * dir, radius, 0, (PI * dir) / 2, () => {
    star(k, 0, 0, 0, 0.071, cherry, Fx.lacquer, 5);
    for (let i = 0; i < 12; i++) {
      const a = (TAU * i) / 12;
      k.oval(0.178 * cos(a), 0.178 * sin(a), -0.081, 0.027, 0.023, 0.011, tire, Fx.rubber, 6, 3);
    }
  });
}
const bulge = (z: number, w: number) => Math.exp(-((z / w) ** 2));
function silhouette(z: number) {
  const frontArch = bulge(z - hubs[0], 0.894),
    rearArch = bulge(z - hubs[1], 1.061);
  const end = smooth(-2.327, front, z),
    fin = smooth(0.515, back, z);
  const base = 1.017 + 0.054 * frontArch + 0.069 * rearArch - 0.054 * end - 0.079 * smooth(2.388, back, z);
  const belt = 0.939 + 0.136 * frontArch + 0.081 * end + 0.044 * rearArch + 0.187 * fin * fin;
  const axle = z > 0 ? hubs[1] : hubs[0];
  const hole = Math.abs(z - axle);
  const arch = hole < 0.487 ? 0.351 + 0.489 * Math.sqrt(1 - (hole / 0.487) ** 2) : 0.292;
  return { base, belt, arch };
}
function sidePanel(k: Kit, c: number, d: number) {
  const station = (t: number) => mix(front, back, d > 0 ? 1 - t : t);
  k.sheet(
    102,
    7,
    (t, v) => {
      const z = station(t);
      const { base, belt, arch } = silhouette(z);
      const x = base + 0.027 * sin(PI * v) - 0.031 * (1 - v) ** 5;
      return [d * x, mix(arch, belt, v), z];
    },
    () => c,
    Fx.lacquer,
    1,
  );
  k.sheet(
    89,
    7,
    (t, v) => {
      const z = station(t);
      const { base, belt } = silhouette(z);
      const a = PI * 0.5 * v;
      return [d * (base - 0.178 * (1 - cos(a))), belt + 0.101 * sin(a), z];
    },
    () => c,
    Fx.lacquer,
    1,
  );
  const top = (t: number) => {
    const z = station(t);
    const { base, belt } = silhouette(z);
    return { u: base - 0.178, y: belt + 0.101, z };
  };
  k.sheet(
    82,
    4,
    (t, v) => {
      const { u, y, z } = top(t);
      return [d * mix(u, 0.753, v), y - 0.073 * v, z];
    },
    () => c,
    Fx.lacquer,
  );
  k.sheet(
    51,
    1,
    (t, v) => {
      const { y, z } = top(t);
      return [d * 0.753, mix(y - 0.073, 0.338, v), z];
    },
    () => tone(c, 0.534),
    Fx.lacquer,
  );
  for (const j of [0, 1]) {
    const axle = hubs[j];
    k.local(0, 0, axle, 0, () => wheel(k, d, c));
    for (let i = 0; i < 18; i++) {
      const p = (a: number): V => {
        const z = axle - 0.488 * cos(a);
        return [d * (silhouette(z).base - 0.016), 0.351 + 0.489 * sin(a), z];
      };
      k.rod(p((i * PI) / 18), p(((i + 1) * PI) / 18), 0.023, steel, Fx.chrome, 6, 0.023, false);
    }
  }
  k.rod([d * 0.993, 0.317, -1.181], [d * 0.994, 0.317, 1.134], 0.036, steel, Fx.chrome);
  k.rod([d * 1.036, 0.905, 0.351], [d * 1.048, 0.896, 0.643], 0.034, steel, Fx.chrome);
  const stripe = (q: number): V => {
    const z = mix(-1.255, 2.724, q),
      { base, belt } = silhouette(z);
    return [(base + 0.029) * d, Math.max(silhouette(z).arch + 0.132, belt - 0.082 - 0.217 * sin(q * PI) ** 4), z];
  };
  const side = (q: number): V => {
    const [x, y, z] = stripe(q);
    return [x, y - 0.13 * (1 - q) - 0.076 * q, z];
  };
  for (let i = 0; i < 42; i++) {
    const a = i / 42,
      b = (i + 1) / 42;
    const p = stripe(a),
      q = stripe(b),
      u = side(a),
      v = side(b);
    if (d > 0) k.quad(u, p, q, v, pearl, Fx.lacquer);
    else k.quad(v, q, p, u, pearl, Fx.lacquer);
    k.rod(p, q, 0.017, steel, Fx.chrome, 6, 0.017, false);
    k.rod(u, v, 0.013, steel, Fx.chrome, 6, 0.013, false);
  }
}

function deck(k: Kit, c: number, tail: boolean) {
  const a = tail ? 1.133 : front,
    b = tail ? back : -0.819;
  k.sheet(
    28,
    24,
    (u, t) => {
      const z = mix(a, b, 1 - u);
      const { belt } = silhouette(z);
      const x = t * 2 - 1;
      const lid = tail
        ? 1.013 + 0.071 * smooth(1.102, 2.776, z)
        : 0.921 + 0.176 * sin(0.326 + (0.636 * PI * (z - front)) / (b - a));
      const center = lid + 0.032 * bulge(x, 0.297);
      return [x * 0.789, mix(center, belt + 0.043, x ** 6), z];
    },
    () => c,
    Fx.lacquer,
  );
  k.oval(0, 0.594, (a + b) * 0.5, 1.654, 0.567, b - a + 0.091, c, Fx.lacquer, 16, 8, 0, 0, 0, 0.284);
}
function fins(k: Kit, d: number, c: number) {
  function nav(u: number, v: number): V {
    const z = 1.021 + u * 1.839;
    const { belt, base } = silhouette(Math.min(back, z));
    const y = mix(belt - 0.039, belt + 0.066 + 0.411 * u ** 2, v);
    return [d * (base - 0.114 + 0.073 * v), y, z];
  }
  k.sheet(
    29,
    8,
    (u, v) => {
      const [x, y, z] = nav(u, v);
      return [x + 0.066 * d * sin(v * PI), y, z];
    },
    () => c,
    Fx.lacquer,
  );
  k.sheet(
    29,
    8,
    (u, v) => {
      const [x, y, z] = nav(u, v);
      return [x - 0.094 * d * (1 - v), y, z];
    },
    () => c,
    Fx.lacquer,
  );
  for (let j = 0; j < 18; j++) {
    const u = j / 18,
      v = (j + 1) / 18;
    k.rod(nav(u, 1), nav(v, 1), 0.029, steel, Fx.chrome, 8, 0.029, false);
  }
  const [x, y, z] = nav(1, 1);
  k.rod([x, y, z], [x - 0.061 * d, 1.068, 2.831], 0.069, steel, Fx.chrome, 9, 0.183);
  for (let i = 0; i < 2; i++) {
    const lampX = x - d * (0.042 + 0.068 * i),
      h = 1.297 - 0.28 * i;
    k.rod([lampX, h, 2.593], [lampX, h, 2.868], 0.13, steel, Fx.chrome, 16, 0.143);
    k.rod([lampX, h, 2.867], [lampX, h, 3.034], 0.109, 0xe62336, Fx.lamp, 16, 0.047);
    k.oval(lampX, h, 3.023, 0.111, 0.111, 0.139, cherry, Fx.lacquer, 11, 6);
  }
}
function radiator(k: Kit, c: number) {
  k.oval(0, 0.681, front + 0.016, 2.052, 0.626, 0.172, c, Fx.lacquer, 20, 12, 0, 0, 0, 0.32);
  k.oval(0, 0.722, front - 0.098, 1.406, 0.472, 0.137, steel, Fx.chrome, 20, 11, 0, 0, 0, 0.323);
  k.oval(0, 0.722, front - 0.117, 1.335, 0.401, 0.149, tire, Fx.mesh, 20, 11, 0, 0, 0, 0.331);
  for (let i = -8; i <= 8; i++) {
    k.rod(
      [0.069 * i, 0.552, front - 0.199],
      [0.069 * i, 0.887 - 0.023 * (i % 2), front - 0.198],
      0.013,
      steel,
      Fx.chrome,
      6,
    );
  }
  for (let i = -2; i <= 2; i++) k.box(0, 0.714 + i * 0.082, front - 0.187, 1.218, 0.021, 0.022, steel, Fx.chrome);
  for (const d of [-1, 1]) {
    for (const i of [0, 1]) {
      const x = d * (0.71 + i * 0.248),
        h = 0.986 - 0.061 * i;
      k.oval(x, h, front + 0.159, 0.362, 0.354, 0.718, c, Fx.lacquer, 14, 9, -0.016, 0, 0, 0.462);
      k.rod([x, h, front - 0.108], [x, h, front - 0.209], 0.154, steel, Fx.chrome, 17, 0.142);
      k.rod([x, h, front - 0.203], [x, h, front - 0.222], 0.117, tire, Fx.rubber, 18);
      k.oval(x, h, front - 0.221, 0.219, 0.219, 0.068, pearl, Fx.lamp, 14, 9);
      k.oval(x + 0.041, h + 0.023, front - 0.253, 0.074, 0.067, 0.018, 0xffffff, Fx.chrome, 8, 4);
    }
    k.rod([0, 0.964, front - 0.137], [0.494 * d, 1.017, front - 0.11], 0.026, steel, Fx.chrome);
    k.oval(d * 0.825, 0.683, front - 0.091, 0.303, 0.131, 0.128, steel, Fx.chrome, 12, 7);
    k.oval(d * 0.825, 0.683, front - 0.131, 0.26, 0.104, 0.098, gold, Fx.lacquer, 12, 7);
    k.rod([d * 0.472, 0.339, front - 0.216], [d * 0.473, 0.619, front - 0.237], 0.068, steel, Fx.chrome, 11);
  }
  k.oval(0, 1.037, front - 0.131, 0.177, 0.149, 0.123, gold, Fx.chrome, 11, 7);
  k.rod([0, 1.086, front - 0.068], [0, 1.162, -2.16], 0.047, steel, Fx.chrome, 9, 0.013);
}
function bumpers(k: Kit, d: number) {
  const z = d > 0 ? back : front;
  k.oval(0, 0.423, z + d * 0.124, 2.251, 0.241, 0.29, steel, Fx.chrome, 24, 10, 0, 0, 0, 0.31);
  for (const s of [-1, 1]) {
    k.oval(1.021 * s, 0.419, z - d * 0.079, 0.191, 0.24, 0.597, steel, Fx.chrome, 14, 8, 0, 0, 0, 0.46);
    if (d > 0) {
      k.rod([s * 0.746, 0.287, z - 0.142], [s * 0.746, 0.287, z + 0.212], 0.08, steel, Fx.chrome, 13);
      k.rod([s * 0.746, 0.287, z + 0.201], [s * 0.746, 0.287, z + 0.223], 0.056, tire, Fx.rubber, 11);
    }
  }
  k.local(0, 0.417, z + 0.259 * d, d > 0 ? 0 : PI, () => {
    k.box(0, 0, 0, 0.557, 0.202, 0.064, 0x294b82, Fx.lacquer);
    raisedLetters(k, d > 0 ? "PEARL" : "BAY", 0, 0, 0.049, 0.097, pearl, 0.907, Fx.paint);
  });
}
export function roadster(k: Kit, c: number) {
  k.box(0, 0.327, 0, 1.587, 0.161, 4.981, tire, Fx.rubber);
  deck(k, c, false);
  deck(k, c, true);
  for (const d of [-1, 1]) {
    sidePanel(k, c, d);
    fins(k, d, c);
    bumpers(k, d);
  }
  k.oval(0, 0.698, back - 0.083, 2.023, 0.767, 0.451, c, Fx.lacquer, 20, 12, 0, 0, 0, 0.341);
  k.oval(0, 0.798, back + 0.148, 1.409, 0.161, 0.094, steel, Fx.chrome, 16, 7);
  k.oval(0, 0.782, back + 0.146, 0.294, 0.231, 0.143, gold, Fx.chrome, 15, 8);
  star(k, 0, 0.786, back + 0.221, 0.082, cherry, Fx.lacquer, 5);
  radiator(k, c);
}
