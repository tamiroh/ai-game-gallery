import { type Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU, smooth, type Point } from "./map";

const { PI, sin, cos } = Math;
const brass = 0xe99736,
  gilt = 0xffce65,
  light = 0xfff0c6,
  jade = 0x278969,
  ink = 0x1b4850;
const wisteria = [0x91275f, 0xb43693, 0xef73ba, 0xf8b0e4, 0xffd6ee];
const sunbeam = [0xba2347, 0xe24050, 0xff763c, 0xffbc49, 0xffe993];

function vein(k: Kit, shape: (t: number) => V, r: number, c: number, n: number, fx = Fx.chrome) {
  let a = shape(0);
  for (let j = 1; j <= n; j++) {
    const b = shape(j / n);
    k.rod(a, b, r, c, fx, 5, r, false);
    a = b;
  }
}
function sepal(k: Kit, wing: boolean, side: number, colors: number[]) {
  const p = (u: number, v: number): V => {
    const a = 2 * u - 1;
    const breadth =
      (wing ? 0.865 : 0.496) *
      (0.093 + 0.907 * Math.pow(Math.max(0, sin(PI * v * (wing ? 0.938 : 0.979))), wing ? 0.539 : 0.852));
    const w = a * breadth * (1 + 0.097 * side * a);
    const h = v * (wing ? 1.919 : 1.592) * (1 - a * a * (wing ? 0.105 : 0.086));
    const sweep = sin(PI * v) * v;
    const x = w + side * (wing ? -0.179 : 0.082) * sweep;
    const z =
      (wing ? 0.263 : 0.146) * sin(PI * v * 1.082) +
      a * a * 0.121 * v +
      v * v * (0.047 * cos(17 * a) - 0.097 * (wing ? 0.79 : 1));
    return [x, h, z];
  };
  k.sheet(
    18,
    16,
    p,
    (u, v) => {
      const a = u * 2 - 1;
      const r = v + 0.121 * a * a + 0.134 * sin(v * 11.7 + a * 6);
      const c = colors[Math.min(4, Math.floor(Math.max(0, r) * (wing ? 4.635 : 3.995)))];
      return tone(c, 0.964 + 0.064 * sin(26 * a + v * 11));
    },
    Fx.washi,
  );
  for (const u of [0, 1]) {
    vein(k, (t) => p(u, t), 0.023, brass, 16);
    vein(k, (t) => p(t, u), 0.019, brass, 12);
  }
  for (let i = -2; i <= 2; i++) {
    const x = (t: number) => 0.5 + i * (0.044 + 0.142 * sin(t * 2.033));
    vein(
      k,
      (t) => {
        const a = p(x(t), t * 0.928);
        a[2] += 0.006;
        return a;
      },
      i ? 0.011 : 0.016,
      i ? gilt : brass,
      13,
    );
    if (!i) continue;
    const acorn = p(x(0.792), 0.743);
    k.oval(...acorn, 0.097, 0.161, 0.103, light, Fx.facet, 7, 4);
  }
  for (let j = 0; j < 13; j++) {
    const u = (j % 3) * 0.182 + 0.317 + sin(j * 1.122) * 0.041;
    const v = 0.116 + 0.068 * ((j / 3) | 0) + 0.035 * sin(j * 7.438);
    const a = p(u, v);
    k.oval(a[0], a[1], a[2] + 0.012, 0.051, 0.079, 0.054, j % 2 ? gilt : 0x6c174e, j % 2 ? Fx.lamp : Fx.chrome, 6, 4);
  }
}
function throat(k: Kit) {
  k.oval(0, 0, -0.033, 0.567, 0.532, 0.462, brass, Fx.chrome, 13, 8);
  k.oval(0, 0.038, 0.124, 0.425, 0.433, 0.434, light, Fx.lamp, 13, 7);
  const lip = (u: number, v: number): V => {
    const a = u * 2 - 1;
    const w = 0.428 + 0.197 * sin(v * PI * 2.401);
    return [
      a * w * (0.196 + 0.858 * v),
      -v * (0.809 - 0.476 * a * a) + 0.148 * sin(PI * v * 1.579) + 0.104 * sin(v * PI * 3.68) * v * v,
      0.188 + 0.478 * v + 0.263 * sin(v * PI * 1.238) + 0.194 * v * sin(PI * v * 2) * a * a,
    ];
  };
  k.sheet(
    19,
    14,
    lip,
    (u, v) => (v < 0.52 ? (u < 0.364 || u > 0.636 ? 0xffb324 : 0xffefbd) : v > 0.898 ? 0xffaaa1 : 0xdf1352),
    Fx.washi,
  );
  for (const u of [0, 1]) {
    vein(k, (t) => lip(u, t), 0.028, gilt, 17);
    vein(k, (t) => lip(t, u), 0.02, brass, 19);
  }
  for (const d of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const p = lip(0.5 + d * (0.225 + 0.061 * sin(j * 2.28)), 0.274 + j * 0.127);
      k.oval(p[0], p[1] + 0.016, p[2] + 0.008, 0.066, 0.072, 0.084, 0x8c1a45, Fx.chrome, 7, 4);
    }
    k.rod([0, 0.079, 0.122], [d * 0.112, -0.108, 0.572], 0.099, gilt, Fx.chrome, 9, 0.037);
    k.oval(d * 0.127, -0.094, 0.567, 0.16, 0.197, 0.241, 0xffc21d, Fx.lamp, 9, 7, -0.697);
  }
}
function foliage(k: Kit) {
  for (let j = 0; j < 15; j++) {
    const a = (TAU * j) / 15;
    const x = sin(a) * (1.414 + 0.237 * sin(j * 4.93));
    const z = cos(a) * (1.385 + 0.116 * cos(j * 8.411));
    k.local(x, 0.657, z, a + 1.08, () => {
      const r = 0.219 + 0.081 * sin(4.3 * j);
      const at = (u: number, v: number): V => [-r * v * sin(u * 5.896), 0.025 * v, r * v * cos(u * 5.896)];
      k.sheet(
        14,
        1,
        at,
        (u, v) => tone(j % 2 ? 0x55a44e : 0x2c8c66, 0.791 + 0.266 * v + 0.073 * sin(41 * u)),
        Fx.paint,
        1,
      );
      if (j % 3 !== 1) return;
      for (let i = 0; i < 7; i++) {
        const b = (i * TAU) / 7;
        k.oval(
          0.079 * sin(b),
          0.091,
          0.079 * cos(b),
          0.117,
          0.078,
          0.214,
          j % 2 ? 0xff7294 : light,
          Fx.washi,
          8,
          4,
          -0.633,
          b,
        );
      }
      k.oval(0, 0.128, 0, 0.115, 0.164, 0.124, gilt, Fx.lamp, 8, 4);
    });
  }
  for (let j = 0; j < 10; j++) {
    const angle = (TAU * j) / 10;
    k.local(0.149 * sin(angle), 0.652, 0.149 * cos(angle), angle, () => {
      const f = j % 2 ? 0.721 : 1;
      const frond = (u: number, v: number): V => {
        const a = 2 * u - 1;
        return [
          a * (0.052 + 0.367 * sin(PI * v)) + 0.137 * v,
          0.67 * sin(v * 2.986) + v * (1.303 - f) + 0.106 * v * a * a,
          v * f * (1.719 - 0.16 * a * a),
        ];
      };
      k.sheet(6, 8, frond, (u, v) => tone(j % 3 ? jade : 0x6bae47, 0.74 + 0.27 * u + 0.151 * v), Fx.lacquer);
      vein(k, (t) => frond(0.5, t), 0.02, brass, 9);
    });
  }
  const stem = (u: number): V => [-0.323 * sin(PI * u), 0.621 + 2.032 * u, -0.798 * sin(PI * u * 0.942)];
  for (let i = 0; i < 16; i++) {
    k.rod(stem(i / 16), stem((i + 1) / 16), 0.131, brass, Fx.chrome, 9);
    if (i % 3 === 1) k.oval(...stem(i / 16), 0.353, 0.293, 0.376, jade, Fx.chrome, 9, 5);
  }
  k.oval(...stem(1), 0.531, 0.552, 0.434, ink, Fx.chrome, 11, 8);
}
function planter(k: Kit, c: number) {
  k.post(0, 0.025, 0, 2.181, 0.173, ink, Fx.marble, 28, 2.078);
  k.post(0, 0.176, 0, 2.099, 0.052, gilt, Fx.chrome, 28);
  k.post(0, 0.217, 0, 1.982, 0.316, 0x308077, Fx.marble, 28, 1.917);
  k.post(0, 0.505, 0, 1.993, 0.113, ink, Fx.lacquer, 28, 2.055);
  k.post(0, 0.588, 0, 2.063, 0.052, gilt, Fx.chrome, 28);
  k.post(0, 0.615, 0, 1.96, 0.037, 0x168e9e, Fx.pool, 28);
  for (let j = 0; j < 28; j++) {
    const a = (TAU * (j + 0.5)) / 28;
    k.local(0, 0, 0, a, () => {
      k.box(0, 0.371, 1.952, 0.157, 0.157, 0.092, j % 2 ? gilt : c, j % 2 ? Fx.chrome : Fx.lamp, 0, 0, PI / 4);
      k.oval(0, 0.638, 1.816, 0.146, 0.091, 0.146, j % 2 ? light : c, Fx.lamp, 7, 4);
    });
  }
}
export function glassOrchid(g: Grounds, d: number) {
  const colors = d > 0 ? wisteria : sunbeam;
  const x = d * 9.379,
    z = -5.971;
  const front = d * -1.008;
  g.draw((k) => k.local(x, 0, z, front, () => planter(k, colors[2])));
  g.detail(x, z, 141, foliage, front);
  g.solid(x, z, 3.287, 3.28, 1.436);
  for (const s of [-1, 1]) {
    g.solid(x + s * 1.846, z, 0.377, 1.59, 0.614);
    g.solid(x, z + s * 1.846, 1.59, 0.377, 0.614);
  }
  g.lamp(x - d * 1.672, z + 1.321, 9.27, colors[3], 0.352);
  const k = new Kit(),
    view = g.s.view;
  throat(k);
  const blossom = view.mesh(k);
  blossom.name = "Crystal orchid";
  blossom.position.set(g.x + x, 2.658, g.z + z);
  const segments = [0, 2.474, -2.474, 1.212, -1.212].map((angle, i) => {
    const wing = i > 2;
    sepal(k, wing, Math.sign(angle), colors);
    const petal = view.mesh(k, blossom);
    petal.position.z = wing ? 0.044 : -0.122;
    petal.name = wing ? "Orchid wing" : "Sepal";
    petal.rotation.order = "ZXY";
    petal.rotation.z = angle;
    return petal;
  });
  return (t: number, p: Point) => {
    blossom.visible = view.camera.position.distanceToSquared(blossom.position) < 141 ** 2;
    if (!blossom.visible) return;
    const reach = smooth(10.693, 4.232, Math.hypot(p.x - blossom.position.x, p.z - blossom.position.z));
    const a = t * 1.221 + d * 1.671;
    blossom.rotation.set(
      -0.061 + 0.103 * reach + 0.057 * sin(a),
      front + d * 0.169 * cos(a * 0.564),
      0.072 * sin(a * 0.573),
      "YXZ",
    );
    for (const [i, petal] of segments.entries()) {
      const phase = a + i * 0.731;
      petal.rotation.x = (i > 2 ? 0.97 : 0.712) * (1 - reach) + 0.046 + 0.11 * sin(phase);
      petal.rotation.y = 0.056 * cos(phase);
    }
  };
}
