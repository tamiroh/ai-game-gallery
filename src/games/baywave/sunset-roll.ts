import { palmWalk } from "./palm-walk";
import { skateCourt } from "./skate-court";
import { rollerTeam } from "./skaters";
import { Grounds } from "./grounds";
import { Fx, Kit, pick, type V } from "./kit";
import { rollerRink, dice, TAU, type Point } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron, type Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const teal = 0x0f938f,
  ice = 0x92fff0,
  plum = 0x302358,
  red = 0xc32c59,
  pink = 0xff71a5,
  gold = 0xffb638;
const rx = 12.136,
  rz = 17.281,
  y = 0.051;
function finish(k: Kit) {
  const ink = 0x23375a;
  for (const [height, r, c] of [
    [0.057, 4.917, ink],
    [0.059, 4.701, cream],
    [0.061, 4.567, teal],
    [0.063, 4.212, plum],
  ])
    k.post(0, height - 0.004, 0, r, 0.004, c, Fx.paint, 64);
  for (let i = 0; i < 17; i++) {
    const z = (i / 16 - 0.5) * 6.921;
    const half = (3.724 ** 2 - z * z) ** 0.5;
    k.flat(
      0,
      0.068,
      z,
      half * 2,
      0.394 - 0.009 * i,
      i < 3 ? 0xffcc44 : i < 6 ? 0xffa140 : i < 9 ? 0xff6535 : i < 12 ? 0xff4373 : 0xcf3985,
    );
  }
  for (const d of [-1, 1]) {
    const tip: V = [d * 5.921, 0.071, 0];
    for (let i = -1; i <= 1; i++) {
      const q = (a: number, b: number): V => [d * a, 0.073 + i * 0.002, b + i * 0.661];
      const a = q(0.718, 0.204),
        b = q(5.21, -0.231),
        c = q(3.677, 0.211),
        m = q(0.728, -0.297);
      k.quad(...(d > 0 ? ([m, a, c, b] as const) : ([a, m, b, c] as const)), cream);
      if (i === 0) k.tri(a, d > 0 ? c : tip, d > 0 ? tip : c, cream);
    }
  }
  for (let j = 0; j < 8; j++)
    k.local(0, 0, 0, (TAU * j) / 8 + 0.173, () => {
      const a: V = [0, 0.073, 1.821],
        b: V = [0.384, 0.073, 0.348],
        m: V = [-0.384, 0.073, 0.348];
      k.tri(a, b, m, j % 2 ? ink : cream);
    });
  k.post(0, 0.076, 0, 0.491, 0.003, plum, Fx.paint, 12);
  k.post(0, 0.079, 0, 0.232, 0.002, cream, Fx.paint, 12);
}
function surface(g: Grounds) {
  const count = 96,
    points = (i: number, h = y, d = 0): V => [(rx + d) * sin((i * TAU) / count), h, (rz + d) * cos((i * TAU) / count)];
  g.draw((k) => {
    for (let i = 0; i < count; i++) {
      const ring = (r: number, depth: number, ink: number, level = 0.062, fx = Fx.paint) => {
        k.quad(
          points(i, level, r),
          points(i, level, r + depth),
          points(i + 1, level, r + depth),
          points(i + 1, level, r),
          ink,
          fx,
        );
      };
      k.tri([0, y, 0], points(i), points(i + 1), 0xc78753, Fx.rink);
      ring(0.017, 0.947, plum, 0.052, Fx.tile);
      ring(0.137, 0.093, i % 3 ? cream : gold);
      ring(0.66, 0.231, i % 2 ? pink : teal);
      ring(-0.381, 0.442, teal);
      ring(-0.536, 0.163, cream);
      ring(-0.998, 0.471, red);
      ring(-1.277, 0.29, gold);
      ring(-1.46, 0.19, plum);
      ring(-6.269, 0.336, teal);
      ring(-6.617, 0.362, cream);
      if (i % 4 < 2) ring(-3.921, 0.094, cream);
      if (i % 6 === 0) {
        const a = (i * TAU) / count;
        const x = (rx - 3.887) * sin(a),
          z = (rz - 3.887) * cos(a);
        k.local(x, 0, z, -Math.atan2(-(rz - 3.887) * sin(a), (rx - 3.887) * cos(a)), () => {
          k.tri([-0.445, 0.069, 0.633], [0.566, 0.069, 0], [-0.445, 0.069, -0.633], cream);
        });
      }
      if (i % 8 === 0) {
        const [px, , pz] = points(i, y, -0.416);
        g.lamp(px, pz, 10.122, i % 16 ? 0x76eaff : 0xff71a8, 0.681);
      }
      const open = i % 24 < 5 || i % 24 > 18;
      if (open) continue;
      const base: V = points(i, 1.026, 0.435),
        end: V = points(i + 1, 1.026, 0.435);
      const xx = (base[0] + end[0]) * 0.5,
        zz = (base[2] + end[2]) * 0.5;
      g.solid(xx, zz, Math.abs(base[0] - end[0]) + 0.24, Math.abs(base[2] - end[2]) + 0.24, 1.108);
      k.rod(base, end, 0.087, plum, Fx.lacquer, 9, 0.087, false);
      k.rod(points(i, 0.243, 0.435), points(i + 1, 0.243, 0.435), 0.07, plum, Fx.paint, 8, 0.07, false);
      k.rod(
        points(i, 0.875, 0.435),
        points(i + 1, 0.875, 0.435),
        0.038,
        i % 24 > 11 ? pink : ice,
        Fx.lamp,
        7,
        0.038,
        false,
      );
      if (i % 2 === 1)
        for (const j of i % 24 === 17 ? [i, i + 2] : [i]) {
          const [a, , b] = points(j, 0, 0.435);
          k.post(a, 0.042, b, 0.094, 1.051, teal, Fx.chrome);
          k.post(a, 0.047, b, 0.174, 0.168, plum, Fx.lacquer);
          k.oval(a, 1.109, b, 0.226, 0.211, 0.226, gold, Fx.chrome, 9, 5);
        }
    }
    finish(k);
  });
  g.lamp(0, 0, 12.871, 0x91c4f6, 0.457);
}
function prism(g: Grounds) {
  const r = dice(763124),
    k = new Kit();
  const point = (i: number, j: number): V => {
    const a = (i * TAU) / 48,
      b = (j / 24 - 0.5) * PI;
    const h = sin(b) * 1.077,
      w = cos(b) * 1.077;
    return [w * sin(a), h, w * cos(a)];
  };
  for (let i = 0; i < 48; i++)
    for (let j = 0; j < 24; j++) {
      const color = pick(r, [0x9f7eda, 0xd9f5ef, 0x35bfcb, 0x78fff7, 0xec7ab8, 0xffb2df, 0x7387ec, 0x344487, 0x97ddd2]);
      if (j === 0) k.tri(point(i, j), point(i + 1, j + 1), point(i, j + 1), color, Fx.mirror);
      else if (j === 23) k.tri(point(i, j), point(i + 1, j), point(i, j + 1), color, Fx.mirror);
      else k.quad(point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1), color, Fx.mirror);
    }
  const ball = g.s.view.mesh(k);
  ball.position.set(g.x, 6.916, g.z);
  g.draw((k) => {
    k.post(0, 7.893, 0, 0.176, 0.325, plum, Fx.chrome);
    k.post(0, 8.046, 0, 0.055, 1.658, iron, Fx.chrome);
    k.post(0, 5.803, 0, 0.089, 0.156, gold, Fx.chrome);
    k.post(0, 9.6, 0, 0.486, 0.253, teal, Fx.panel);
    for (let j = 0; j < 4; j++) {
      const d = j >= 2 ? 1 : -1,
        a = j % 2 ? 1 : -1,
        x = d * 11.426,
        z = a * 10.032;
      k.post(x, 0, z, 0.168, 11.14, plum, Fx.panel, 10, 0.117);
      k.post(x, 0.019, z, 0.327, 1.43, teal, Fx.chrome, 12, 0.229);
      k.post(x, 1.211, z, 0.263, 0.141, pink, Fx.lamp, 12);
      g.solid(x, z, 0.618, 0.618, 11.237);
      k.post(x, 10.87, z, 0.284, 0.29, gold, Fx.chrome);
      k.oval(x, 11.368, z, 0.592, 0.637, 0.592, ice, Fx.lamp, 12, 7);
      for (let i = 0; i < 20; i++) {
        const p = (i: number): V => {
          const t = i / 20;
          return [t * x, 9.732 + 1.274 * t - 2.97 * t * (1 - t), t * z];
        };
        k.rod(p(i), p(i + 1), 0.031, iron, Fx.paint, 6, 0.031, false);
        if (i % 2 === 1) {
          const [u, v, w] = p(i);
          k.post(u, v - 0.168, w, 0.052, 0.197, plum);
          k.oval(u, v - 0.252, w, 0.212, 0.258, 0.212, i % 4 === 1 ? gold : cream, Fx.lamp, 7, 5);
        }
      }
      for (const h of [3.259, 8.152]) {
        const q = (t: number): V => [x * (1 - t * 0.042), h - t * 0.163, z * (1 - t * 0.055)];
        k.rod(q(0), q(1), 0.121, plum, Fx.chrome, 9, 0.286);
        k.rod(q(1), q(1.042), 0.211, h < 4 ? pink : ice, Fx.lamp, 10);
      }
    }
  });
  return (t: number) => {
    const eye = g.s.view.camera.position;
    ball.visible = (eye.x - g.x) ** 2 + (eye.z - g.z) ** 2 < 264 ** 2;
    if (ball.visible) ball.rotation.y = t * 0.23562;
  };
}
function arches(g: Grounds) {
  for (const d of [-1, 1]) {
    const z = d * 17.82;
    g.draw((k) => {
      for (const u of [-1, 1]) {
        const x = 5.083 * u;
        k.post(x, 0, z, 0.185, 4.892, plum, Fx.panel, 9);
        k.post(x, 0, z, 0.349, 0.483, teal, Fx.chrome, 10, 0.213);
        k.post(x, 0.529, z, 0.233, 2.471, red, Fx.lacquer);
        k.post(x, 0.691, z, 0.241, 0.102, ice, Fx.lamp, 9);
        k.post(x, 2.687, z, 0.238, 0.118, gold, Fx.chrome, 9);
        g.solid(x, z, 0.562, 0.562, 5.157);
      }
      k.box(0, 4.886, z, 11.172, 1.489, 0.381, plum, Fx.lacquer);
      k.box(0, 5.751, z, 10.873, 0.294, 0.427, teal, Fx.lacquer);
      k.box(0, 4.136, z, 11.441, 0.239, 0.433, red, Fx.panel);
      for (const p of [-1, 1])
        k.local(0, 0, z, p === 1 ? 0 : PI, () => {
          k.box(0, 4.154, 0.233, 11.303, 0.081, 0.047, gold, Fx.lamp);
          k.box(0, 5.667, 0.237, 10.993, 0.093, 0.051, pink, Fx.lamp);
          raisedLetters(k, "SUNSET ROLL", 0, 4.924, 0.241, 0.793, cream, 1.047, Fx.lamp);
          for (const u of [-1, 1]) {
            for (let i = 0; i < 3; i++)
              k.box(
                (5.089 - 0.124 * i) * u,
                4.676 + 0.277 * i,
                0.228,
                0.763 - 0.134 * i,
                0.136,
                0.129,
                [red, pink, ice][i],
                Fx.lamp,
              );
          }
        });
    });
  }
}
export function sunsetRoll(s: Scenery) {
  const g = new Grounds(s, rollerRink.x, rollerRink.z);
  surface(g);
  arches(g);
  const turn = prism(g);
  g.finish(489);
  skateCourt(s);
  palmWalk(s);
  const skate = rollerTeam(s);
  return (t: number, p: Point, clock = t) => {
    turn(clock);
    skate(t, p);
  };
}
