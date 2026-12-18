import { Matrix4, Vector3 } from "three";
import { raisedLetters } from "./raised-letters";
import { Grounds } from "./grounds";
import { Fx, Kit, pick, tone, type V } from "./kit";
import { dice, height, mix, TAU } from "./map";
import { steps, handrail } from "./hillside-lanes";
import { walkway } from "./landscape";
import type { Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const iron = 0x273451,
  timber = 0xb47237;
export function verge(s: Scenery, left: number, top: number, right: number, bottom: number, color = 0x81a743) {
  const w = right - left,
    d = bottom - top;
  s.kit.sheet(
    Math.ceil(w / 0.931),
    Math.ceil(d / 1.763),
    (u, v) => {
      const x = left + u * w,
        z = bottom - v * d;
      return [x, height(x, z) + 0.023, z];
    },
    () => color,
    Fx.grass,
    1,
  );
}
export function terraceSteps(s: Scenery, left: number, right: number, z: number, width: number, tint = 0xbdaba1) {
  steps(s.kit, left, z, right, z, width, tint, 0.42);
  for (const d of [-1, 1]) {
    const side = z + (width * 0.5 - 0.198) * d;
    handrail(s, left + 0.384, side, right - 0.384, side, 1.137, iron, timber);
    const count = Math.ceil((right - left) / 1.361);
    for (let j = 0; j <= count; j++) {
      const x = mix(left, right, j / count);
      const ground = height(x, side);
      s.kit.post(x, ground - 0.131, side, 0.167, 0.447, 0xa28576, Fx.stone, 8);
      s.kit.post(x, ground + 0.296, side, 0.133, 0.147, 0xffd574, Fx.lamp, 8);
    }
  }
}
function cluster(k: Kit, x: number, y: number, z: number, r: number, c: number, seed: number, detail: boolean) {
  k.oval(
    x,
    y,
    z,
    r * 1.981,
    r * 1.728,
    r * 1.981,
    tone(c, detail ? 0.687 : 1.037),
    Fx.leaf,
    detail ? 9 : 6,
    detail ? 5 : 4,
  );
  if (!detail) return;
  const rand = dice(16 + seed * 137);
  for (let i = 0; i < 22; i++) {
    const a = i * 2.4 + seed;
    const u = 1 - (i + 0.53) / 16.215,
      v = Math.sqrt(1 - u * u);
    const p: V = [x + cos(a) * v * r, y + 0.895 * r * u, z + sin(a) * v * r];
    const point = (dx: number, dy: number, h: number): V => [
      p[0] + r * (cos(a) * (v * h - u * dy) + sin(a) * dx),
      p[1] + r * (u * h + v * dy),
      p[2] + r * (sin(a) * (v * h - u * dy) - cos(a) * dx),
    ];
    const phase = rand() * PI;
    const petal = tone(c, 0.958 + rand() * 0.34);
    for (let j = 0; j < 4; j++) {
      const d = phase + (j * PI) / 2;
      const end = (l: number, m: number, h: number) => point(cos(d) * l - sin(d) * m, sin(d) * l + cos(d) * m, h);
      k.quad(
        end(0.026, 0, 0.023),
        end(0.173, -0.166, 0.059),
        end(0.344, 0, 0.091),
        end(0.173, 0.166, 0.059),
        petal,
        Fx.paint,
      );
    }
    k.tri(point(-0.073, -0.047, 0.055), point(0.076, -0.052, 0.055), point(0.001, 0.084, 0.056), 0xffedab);
  }
}
function ajisai(k: Kit, id: number, detail: boolean) {
  const r = dice(17133 + id * 317);
  const tint = [0x7dacff, 0xb293fc, 0xf092c5, 0xfdebd4][id];
  k.oval(0, 0.521, 0, 1.47, 1.132, 1.492, id % 2 ? 0x376c32 : 0x366d43, Fx.leaf, 8, 5);
  if (detail) {
    for (let i = 0; i < 17; i++) {
      const a = i * 2.338,
        v = 0.412 + r() * 0.345;
      k.oval(
        cos(a) * v,
        0.397 + 0.429 * r(),
        sin(a) * v,
        0.537,
        0.191,
        0.491,
        pick(r, [0x54923b, 0x467b39, 0x3f7146]),
        Fx.leaf,
        6,
        3,
        0.33,
        a,
        -0.421,
      );
    }
  }
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 5;
    const radius = i ? 0.558 : 0;
    cluster(
      k,
      radius * cos(a),
      i ? 0.898 + 0.134 * sin(4.771 * i + id) : 1.115,
      radius * sin(a),
      i ? 0.271 : 0.364,
      tint,
      i + id * 17,
      detail,
    );
  }
}
export class Hydrangeas {
  private groups: Matrix4[][] = [[], [], [], []];
  constructor(readonly s: Scenery) {}
  hedge(a: number, b: number, z: number, seed: number) {
    const rng = dice(seed);
    const n = Math.max(1, Math.round((b - a) / 1.426));
    for (let i = 0; i < n; i++) {
      const x = mix(a, b, (i + 0.5) / n),
        v = z + 0.297 * (rng() - 0.5);
      const scale = 0.916 + rng() * 0.316;
      const q = new Matrix4().makeRotationY(TAU * rng());
      q.scale(new Vector3(scale, scale, scale));
      q.setPosition(x, height(x, v), v);
      this.groups[pick(rng, [0, 0, 0, 1, 1, 2, 3])].push(q);
      this.s.city.solid(x, v, (b - a) / n + 0.012, 1.231, 1.57, height(x, v) - 0.481);
    }
  }
  finish() {
    for (const [id, placements] of this.groups.entries()) {
      if (!placements.length) continue;
      const k = new Kit();
      ajisai(k, id, false);
      const far = k.build();
      ajisai(k, id, true);
      this.s.instances(k, placements, 242, far, 43);
    }
  }
}
export function hydrangeaSteps(s: Scenery) {
  const hedges = new Hydrangeas(s);
  const g = new Grounds(s, 0, 0);
  const axis = -355.471;
  verge(s, -366.847, -369.948, -233.833, -344.623);
  walkway(
    s,
    [
      [-368.411, axis],
      [-232.706, axis],
    ],
    5.624,
    Fx.stone,
    0xcabcac,
    0.051,
  );
  walkway(
    s,
    [
      [-368.414, -366.238],
      [-351, -364.16],
      [-334, -362.609],
      [-314, -364.25],
      [-284, -365.937],
      [-259, -363.704],
      [-232.702, -365.713],
    ],
    3.803,
    Fx.cobble,
    0xb79771,
    0.066,
  );
  for (const x of [-340.419, -300.143, -264.748]) {
    walkway(
      s,
      [
        [x, -364.796],
        [x, -342.886],
      ],
      4.71,
      Fx.tile,
      0xc5b8ad,
      0.082,
    );
  }
  s.flush(351);
  for (const [i, [a, b]] of [
    [-366.41, -345.23],
    [-329.057, -305.232],
    [-291.339, -269.52],
    [-260.47, -236.126],
  ].entries()) {
    terraceSteps(s, a, b, axis, 5.557);
    for (const d of [-1, 1]) {
      hedges.hedge(a + 0.371, b - 0.371, axis + d * 3.932, 618 + i * 711 + d * 111);
      for (const x of [a + 0.554, b - 0.554]) {
        const z = axis + d * 4.983;
        const h = height(x, z);
        const k = s.kit;
        k.post(x, h - 0.265, z, 0.096, 3.014, iron);
        k.post(x, h + 2.558, z, 0.223, 0.667, 0xffd991, Fx.lamp, 8, 0.316);
        k.post(x, h + 3.203, z, 0.398, 0.29, iron, Fx.panel, 8, 0.067);
        k.post(x, h + 2.498, z, 0.253, 0.091, timber);
        g.solid(x, z, 0.223, 0.223, 3.616, h - 0.283);
        g.lamp(x, z, 7.177, 0xffcb86, 0.426);
      }
    }
    for (let j = 0; j < 4; j++) {
      const x = mix(a, b, (j + 0.5) / 4);
      g.tree(x, -347.137 - 0.331 * sin(j + i), 6.691 + 0.714 * sin(j * 1.471), i === 1 ? 4 : 2);
    }
  }
  for (const x of [-334.354, -294.013]) {
    const landing = new Grounds(s, x, -349.138, height(x, -349.138));
    landing.seat(0, 0, PI);
    landing.sitter(0.391, 0, PI);
    landing.planter(0, 1.534, 4.136, 1.218, 0x8e664c, true);
    g.tree(x + 2.741, -349.329, 6.613, 4);
  }
  const tower = new Grounds(s, -333.846, -362.718, height(-333.846, -362.718));
  tower.guest(0, 3.518, -1.38, 0.035, "camera");
  tower.guest(1.364, 3.045, -1.841, 0.037, "admire");
  for (const [x, d] of [
    [-366.429, -1],
    [-235.291, 1],
  ])
    gate(g, x, axis, d);
  g.finish(338);
  hedges.finish();
}

function gate(g: Grounds, x: number, z: number, d: number) {
  const base = height(x, z);
  g.detail(x, z, 137, (k) =>
    k.local(0, base, 0, (PI * d) / 2, () => {
      const blue = 0x314175,
        lavender = 0xa194f3,
        gold = 0xf5b35a;
      for (const side of [-1, 1]) {
        const u = side * 2.943;
        k.post(u, -0.217, 0, 0.146, 5.286, iron, Fx.paint, 8);
        k.post(u, -0.282, 0, 0.281, 1.139, blue, Fx.cutStone, 8, 0.252);
        for (const h of [0.838, 1.043, 3.881, 4.994]) k.post(u, h, 0, 0.181, 0.131, gold, Fx.chrome, 8);
        k.post(u, 5.107, 0, 0.067, 0.32, iron);
        k.oval(u, 5.341, 0, 0.189, 0.202, 0.187, gold, Fx.chrome, 8, 6);
        const arc = (a: number): V => [u - side * 1.119 * (1 - cos(a)), 2.732 + sin(a) * 1.086, 0];
        for (let j = 0; j < 8; j++) k.rod(arc((j * PI) / 16), arc(((j + 1) * PI) / 16), 0.063, blue, Fx.chrome, 6);
      }
      k.box(0, 4.413, 0, 6.813, 1.249, 0.363, blue, Fx.panel);
      k.box(0, 5.071, 0, 6.976, 0.139, 0.961, iron, Fx.panel);
      k.box(0, 3.742, 0, 6.863, 0.091, 0.522, gold, Fx.chrome);
      k.box(0, 3.667, 0, 4.637, 0.044, 0.089, 0xffe198, Fx.lamp);
      for (const angle of [0, PI])
        k.local(0, 4.416, 0, angle, () => {
          raisedLetters(k, "HYDRANGEA", 0, 0.198, 0.204, 0.413, 0xffecc5, 1.084, Fx.lamp);
          raisedLetters(k, "STEPS", 0, -0.319, 0.204, 0.26, 0xc7d7ff, 1.435, Fx.lamp);
          for (const side of [-1, 1]) {
            k.box(side * 1.665, -0.306, 0.204, 1.017, 0.038, 0.045, gold, Fx.chrome);
            const u = side * 2.746;
            k.ring(u, 0, 0.213, 0.493, 0.033, lavender, Fx.lamp, 14);
            for (let i = 0; i < 4; i++) {
              const a = (i * PI) / 2 - 0.329;
              k.oval(
                u + 0.252 * cos(a),
                0.252 * sin(a),
                0.237,
                0.373,
                0.338,
                0.086,
                i % 2 === 0 ? 0x72c9f5 : lavender,
                Fx.porcelain,
                7,
                4,
                0,
                0,
                a,
                0.583,
              );
            }
            k.oval(u, 0, 0.313, 0.169, 0.169, 0.108, gold, Fx.lamp, 9, 5);
          }
        });
    }),
  );
  for (const side of [-1, 1]) g.solid(x, z + side * 2.943, 0.51, 0.51, 5.024, base - 0.197);
  g.lamp(x, z, 7.314, 0xffcd86, 0.454);
}
