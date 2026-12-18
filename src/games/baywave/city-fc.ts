import { bannerCloth } from "./cloth";
import * as T from "three";
import { Grounds } from "./grounds";
import { clamp, dice, mix, smooth, TAU, type Block, type Point } from "./map";
import { Fx, type Kit, type V } from "./kit";
import { cream, iron, type Scenery } from "./scenery";
import { badge } from "./signs";
import { pennant } from "./beach";
import { team, footballKit } from "./trackfield";
import { person } from "./citizens";

const { PI, sin, cos } = Math;
const red = 0xe63936,
  blue = 0x1a5fc0,
  navy = 0x22334f,
  white = 0xfff8e7,
  gold = 0xffb337;
const width = 15.394,
  line = 21.316,
  goal = 3.059;

function net(k: Kit) {
  for (const d of [-1, 1]) {
    k.post(goal * d, 0.039, 0, 0.068, 2.371, white, Fx.paint, 9);
    k.rod([goal * d, 2.368, 0], [goal * d, 1.943, -1.051], 0.042, iron, Fx.chrome, 6);
    k.rod([goal * d, 1.943, -1.051], [goal * d, 0.067, -1.65], 0.046, white, Fx.paint, 6);
    k.rod([goal * d, 0.082, -1.65], [goal * d, 0.082, 0], 0.062, white, Fx.paint, 6);
  }
  k.rod([-goal, 2.382, 0], [goal, 2.382, 0], 0.082, white, Fx.paint, 9);
  k.rod([-goal, 0.082, -1.652], [goal, 0.082, -1.651], 0.066, white, Fx.paint, 7);
  const wire = (a: V, b: V) => k.rod(a, b, 0.011, cream, Fx.paint, 4, 0.011, false);
  for (let i = 0; i <= 36; i++) {
    const x = goal * (i / 18 - 1);
    wire([x, 0.083, -1.654], [x, 1.942, -1.051]);
    wire([x, 1.942, -1.051], [x, 2.381, 0]);
  }
  for (let i = 0; i <= 20; i++) {
    const j = Math.min(1, i / 14),
      a = Math.max(0, (i - 14) / 6);
    const y = 0.09 + 1.852 * j + 0.441 * a,
      z = -1.65 + 0.597 * j + 1.053 * a;
    wire([-goal, y, z], [goal, y, z]);
    if (!a) for (const d of [-1, 1]) wire([goal * d, y, 0], [goal * d, y, z]);
  }
  for (let i = 1; i <= 9; i++)
    for (const d of [-1, 1]) {
      const a = i / 9;
      wire([goal * d, 0.075, -1.651 * a], [goal * d, 2.381 - 0.437 * a, -1.056 * a]);
    }
}

function pitch(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.011, 0, 55.812, 54.772, 0xbd7863, Fx.cobble);
    k.flat(0, 0.022, 0, 38.116, 48.196, 0x328754, Fx.grass);
    for (let i = 0; i < 14; i++)
      k.flat(0, 0.029, ((i - 6.5) * line) / 7, width * 2, line / 7, i % 2 ? 0x3c844b : 0x539641, Fx.grass);
    const stripe = (x: number, z: number, w: number, d: number) => k.flat(x, 0.051, z, w, d, white, Fx.marking);
    stripe(0, 0, width * 2, 0.126);
    k.post(0, 0.054, 0, 0.181, 0.017, white);
    for (let i = 0; i < 48; i++) {
      const p = (t: number, r: number): V => [r * sin((t * TAU) / 48), 0.053, r * cos((t * TAU) / 48)];
      k.quad(p(i, 4.577), p(i + 1, 4.577), p(i + 1, 4.446), p(i, 4.446), white, Fx.marking);
    }
    for (const d of [-1, 1]) {
      stripe(d * width, 0, 0.111, line * 2);
      stripe(0, line * d, width * 2, 0.121);
      stripe(0, (line - 6.438) * d, 16.384, 0.126);
      stripe(0, (line - 2.381) * d, 9.418, 0.122);
      k.post(0, 0.05, (line - 5.143) * d, 0.186, 0.016, white);
      for (const a of [-1, 1]) {
        stripe(a * 8.149, d * (line - 3.219), 0.132, 6.52);
        stripe(a * 4.68, d * (line - 1.19), 0.122, 2.48);
        pennant(k, width * a, 0.051, d * line, 0xffc023, 0.493);
        k.box(a * 8.119, 0.652, d * 23.471, 9.113, 1.211, 0.279, navy, Fx.panel);
        k.box(a * 8.119, 1.309, d * 23.467, 9.172, 0.117, 0.298, gold);
        g.solid(a * 8.119, d * 23.471, 9.182, 0.354, 1.376);
        k.local(a * 8.119, 0.671, d * 23.471, d === -1 ? 0 : PI, () => {
          badge(k, -2.041, 0, 0.155, 3.695, 1.078, a === 1 ? "volt" : "express");
          badge(k, 2.041, 0, 0.154, 3.698, 1.077, a === 1 ? "east" : "pearl");
        });
      }
    }
  });
  for (const d of [-1, 1]) {
    g.detail(0, line * d, 216, net, d === -1 ? 0 : PI);
    for (const a of [-1, 1]) g.solid(a * goal, (line + 0.704) * d, 0.159, 1.719, 2.457);
    g.solid(0, (line + 1.446) * d, 6.224, 0.297, 2.059);
  }
}

function bleachers(g: Grounds, side: number) {
  const color = side > 0 ? red : blue;
  const x = side * 18.981;
  const a = (-side * PI) / 2;

  g.draw((k) =>
    k.local(x, 0, 0, a, () => {
      k.box(0, 2.282, -7.637, 35.876, 4.564, 0.619, navy, Fx.panel);
      k.box(0, 4.389, -7.833, 36.037, 0.501, 0.548, color);
      k.box(0, 4.667, -7.831, 36.079, 0.093, 0.574, cream);
      k.box(0, 0.677, 0.253, 35.611, 1.327, 0.38, navy);
      k.box(0, 1.356, 0.273, 35.728, 0.11, 0.431, color);
      for (let j = -3; j <= 3; j++)
        badge(
          k,
          4.927 * j,
          0.704,
          0.457,
          4.692,
          1.084,
          (["express", "east", "volt", "skyline", "pearl", "east", "volt"] as const)[j + 3],
        );
      for (let i = 0; i < 6; i++) {
        const y = 1.136 + 0.553 * i,
          z = -0.763 - i * 1.219;
        k.box(0, y * 0.5, z, 35.59, y, 1.26, i % 2 ? 0x8a8181 : 0x626779, Fx.concrete);
        for (const d of [-1, 1]) k.box(d * 9.07, y + 0.143, z - 0.194, 16.381, 0.24, 0.56, color);
        k.box(0, y + 0.078, z + 0.484, 1.763, 0.199, 0.619, 0xc1bcac, Fx.stone);
      }
      for (let i = -2; i <= 2; i++) {
        const x = i * 8.779;
        const top: V = [x, 10.686, -6.48];
        k.rod([x, 1.76, -7.617], top, 0.204, cream, Fx.paint, 8, 0.113);
        k.rod(top, [x, 7.618, 0.61], 0.055, iron, Fx.chrome, 5);
        k.rod(top, [x, 7.452, -8.393], 0.051, navy, Fx.chrome, 5);
        k.rod([x, 5.172, -7.2], [x, 7.698, 0.62], 0.146, cream, Fx.paint, 7);
        k.oval(...top, 0.319, 0.293, 0.331, gold, Fx.lamp, 7, 5);
      }
      for (let i = -2; i < 2; i++) {
        const at = (u: number, v: number): V => [
          (i + u) * 8.812,
          7.183 + 0.449 * v + sin(u * PI) * (0.513 + 1.279 * v),
          -8.381 + 9.161 * v,
        ];
        k.sheet(12, 3, at, (u, v) => (u > 0.9 || v > 0.91 ? color : 0xffedcf), Fx.silk);
        k.sheet(12, 3, at, () => cream, Fx.silk, 1, 1, 1);
        for (let j = 0; j < 12; j++) {
          k.rod(at(j / 12, 1), at((j + 1) / 12, 1), 0.136, color, Fx.paint, 7, 0.136, false);
          k.rod(at(j / 12, 0), at((j + 1) / 12, 0), 0.136, cream, Fx.paint, 7, 0.136, false);
        }
        k.box((i + 0.5) * 8.81, 7.108, -1.733, 6.62, 0.123, 0.377, 0xffedba, Fx.lamp);
      }
      k.local(0, 0, -8.04, PI, () => {
        for (let i = -3; i <= 3; i++) {
          const u = i * 4.979;
          k.box(u, 2.237, 0.053, 4.481, 3.527, 0.147, color, Fx.panel);
          k.front(u, 2.277, 0.152, 4.063, 3.276, cream, Fx.poster + [2, 9, 5, 16, 8, 12, 6][i + 3]);
          k.box(u, 4.131, 0.191, 4.206, 0.083, 0.4, 0xffe5b5, Fx.lamp);
        }
      });
    }),
  );
  g.solid(22.716 * side, 0, 8.381, 35.584, 4.981);
  for (let j = -15; j <= 15; j += 10) g.lamp(17.363 * side, j, 13.762, 0xffd593, 0.541);
  g.detail(
    x,
    0,
    112,
    (k) => {
      const r = dice(side * 582 + 5236);
      for (let i = 0; i < 6; i++) {
        const y = 1.136 + 0.553 * i,
          z = -0.763 - i * 1.219;
        for (const sign of [-1, 1]) {
          for (let j = 0; j < 17; j++) {
            const u = sign * (1.517 + j * 0.924);
            k.box(u, y + 0.256, z - 0.101, 0.738, 0.179, 0.541, i % 3 ? color : cream);
            k.box(u, y + 0.523, z - 0.374, 0.727, 0.628, 0.121, i % 3 ? color : cream, Fx.paint, -0.124);
            if (r() < 0.135) k.local(u, y - 0.443, z - 0.101, PI, () => person(k, Math.round(61778 * r()), "seated"));
          }
        }
      }
      for (const d of [-1, 1]) {
        k.rod([d * 0.872, 1.941, -0.269], [d * 0.872, 4.696, -6.47], 0.061, cream, Fx.chrome, 7);
        for (let j = 0; j < 6; j++)
          k.post(d * 0.872, 1.081 + j * 0.558, -0.39 - j * 1.157, 0.042, 0.961, cream, Fx.chrome, 6);
      }
    },
    a,
  );
}

function endStand(g: Grounds, side: number) {
  const a = side === 1 ? 0 : PI;
  g.draw((k) =>
    k.local(0, 0, 25.957 * side, a, () => {
      k.box(0, 1.867, 0, 18.513, 3.734, 3.025, navy, Fx.panel);
      k.box(0, 3.714, 0, 19.186, 0.284, 3.803, blue, Fx.paint);
      k.box(0, 3.909, 0, 19.261, 0.169, 3.867, gold);
      for (const d of [-1, 1]) {
        k.post(5.571 * d, 3.961, 0, 0.089, 3.006, iron);
        k.post(8.34 * d, 3.893, 0, 0.068, 3.64, cream);
        bannerCloth(k, 8.34 * d, 7.029, 0, 1.969, 1.026, d > 0 ? blue : red);
        k.box(4.337 * d, 1.847, 1.555, 7.93, 2.964, 0.124, cream);
        k.front(4.337 * d, 1.907, 1.648, 7.736, 2.738, cream, Fx.shop + (d > 0 ? 4 : 3));
        k.box(4.337 * d, 3.364, 2.086, 8.357, 0.204, 1.249, red);
        k.box(4.337 * d, 3.214, 2.528, 8.366, 0.091, 0.246, 0xffd884, Fx.lamp);
        k.local(4.497 * d, 1.876, -1.562, PI, () => badge(k, 0, 0, 0, 7.773, 2.546, d > 0 ? "bird" : "volt"));
        for (let j = 0; j < 4; j++) k.box(d * (0.455 + 2.609 * j), 1.68, 1.721, 0.119, 3.149, 0.181, navy);
      }
      k.box(0, 5.878, 0, 13.552, 3.643, 0.416, navy);
      k.box(0, 7.775, 0, 13.79, 0.167, 0.494, gold);
      k.front(0, 5.862, 0.231, 13.222, 3.457, white, Fx.sign + 40);
      k.local(0, 5.873, 0, PI, () => k.front(0, 0, 0.229, 13.235, 3.422, white, Fx.sign + 40));
    }),
  );
  g.structure(0, 25.961 * side, 18.489, 3.17, 4.053);
  g.lamp(0, 26.743 * side, 14.181, 0xffc889, 0.894);
  for (const d of [-1, 1]) {
    const x = d * 21.229,
      z = 21.626 * side;
    g.draw((k) => {
      k.post(x, 0, z, 0.24, 16.762, iron, Fx.paint, 9, 0.147);
      k.local(x, 16.79, z, Math.atan2(-x, -z), () => {
        k.box(0, 0, 0, 4.81, 2.38, 0.346, navy);
        for (let i = 0; i < 5; i++)
          for (const j of [-1, 1]) {
            k.box(i * 0.932 - 1.864, j * 0.572, 0.203, 0.821, 0.98, 0.147, 0xfff5cd, Fx.lamp, 0.29);
          }
      });
    });
    g.solid(x, z, 0.566, 0.567, 16.943);
    g.lamp(10.11 * d, 13.831 * side, 23.421, 0xffe9cd, 0.817);
    g.guest(10.491 * d, 22.21 * side, 0.57 * d + (side === 1 ? 0 : PI));
    g.planter(24.147 * d, 25.181 * side, 4.874, 1.519, cream, true);
    g.tree(23.456 * d, 22.681 * side, 6.716, 1);
  }
}
const formation = [
  [0, -19.817],
  [-8, -11.26],
  [6.47, -7.73],
  [-9.241, 4.26],
  [6.626, 10.119],
  [0.586, 13.39],
];
const route = [0, 2, 1, 3, 2, 4, 5, 4];
function game(g: Grounds) {
  const s = g.s,
    root = new T.Group();
  root.position.set(g.x, 0, g.z);
  s.view.scene.add(root);
  const home = team(s, root, [1, 5, 6, 9, 11, 10], red, white, 0xad6941, 117);
  const away = team(s, root, [1, 3, 12, 14, 16, 7], blue, navy, 0xefaa6f, 149);
  const ball = s.view.mesh(footballKit(), root);
  ball.scale.setScalar(0.716);
  const pass = (n: number) => {
    const turn = n % route.length,
      id = route[turn];
    const side = Math.floor(n / route.length) % 2 ? -1 : 1;
    const [u, v] = formation[id];
    return { id, side, x: side * u, z: side * v };
  };
  return (time: number, p: Point) => {
    const eye = s.view.camera.position;
    root.visible = Math.hypot(eye.x - g.x, eye.z - g.z) < 178;
    if (!root.visible) return;
    const q = time / 1.684,
      n = Math.floor(q),
      t = q - n;
    const from = pass(n),
      to = pass(n + 1);
    const u = clamp((t - 0.167) / 0.832);
    const air = n % 4 === 2;
    const swerve = sin(u * PI) * (air ? 1.426 : -0.387);
    const along = 1.17 * u - 0.17 * u * u;
    const x = mix(from.x, to.x, along) + swerve,
      z = mix(from.z, to.z, along);
    const h = 0.174 + (air ? 4 * u * (1 - u) * 2.574 : 0.083 * Math.abs(sin(u * PI * 3)));
    ball.position.set(x, h, z);
    ball.rotation.set(time * 6.032, time * 3.126, -time * 2.911);
    s.view.contacts.stamp(g.x + x, g.z + z, 0, 0.516, 0.433, 0.817 / (1 + h), 0.042);
    for (const d of [-1, 1]) {
      const side = d === 1 ? home : away;
      formation.forEach(([a, b], i) => {
        const now = from.id === i && from.side === d,
          next = to.id === i && to.side === d;
        const active = now ? smooth(0.731, 0.201, t) : next ? smooth(0.311, 0.963, t) : 0;
        const phase = 0.993 * time + 3.015 * i + 1.293 * d;
        let u = d * a + (1 - active) * (i ? sin(phase) * 1.964 + clamp(x - a * d, -10, 10) * 0.193 : 0.71 * sin(phase));
        let v = d * b + (1 - active) * (i ? 2.48 * cos(phase * 0.828) : 0.068 * sin(phase));
        const dir = Math.atan2(now ? u - to.x : u - x, now ? v - to.z : v - z);
        u += active * (0.52 * sin(dir) - 0.141 * cos(dir));
        v += active * (0.52 * cos(dir) + 0.141 * sin(dir));
        const dx = u + g.x - p.x,
          dz = v + g.z - p.z,
          dist = Math.hypot(dx, dz);
        if (dist < 1.161 && dist > 0.003) {
          u += dx * (1.161 / dist - 1);
          v += dz * (1.161 / dist - 1);
        }
        side.move(
          i,
          u,
          v,
          dir,
          time * 7.853 + phase,
          (1 - active) * (i ? 0.618 : 0.216),
          now ? Math.exp(-(((t - 0.191) / 0.078) ** 2)) : 0,
          0.103 * cos(phase),
        );
      });
      side.finish();
    }
  };
}

export function cityFC(s: Scenery, b: Block) {
  const g = new Grounds(s, b.x, b.z);
  pitch(g);
  for (const d of [-1, 1]) {
    bleachers(g, d);
    endStand(g, d);
  }
  g.lamp(0, 0, 26.932, 0xfff2ce, 0.672);
  g.finish(684);
  return game(g);
}
