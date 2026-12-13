import * as T from "three";
import { Kit, Fx, tone, type V } from "./kit";
import { TAU } from "./map";
import { hillTowers } from "./pearl-rise";
import { cream, iron, type Scenery } from "./scenery";
import { badge } from "./signs";
import { clay, snow } from "./stucco";
import type { TerracePlants } from "./bougainvillea";
import { woodwork } from "./milling";
import type { Simulation } from "./simulation";
import { rotorSpeed, flourMill } from "./grist";

const { sin, cos, tan, PI } = Math;
const oak = 0x834020,
  beech = 0xc88445,
  peat = 0x512e22,
  gold = 0xd69a41,
  brick = 0xa84e31,
  mortar = 0xdcb48c;
const half = PI / 12;
const radius = (y: number) => 6.137 - 0.1047 * y;
function shutter(k: Kit, x: number, y: number, z: number, w: number, h: number, c: number) {
  k.local(x, y, z, 0, () => {
    k.box(0, 0, 0, w, h, 0.117, c);
    k.front(0, 0, 0.063, w * 0.81, h * 0.86, c, Fx.shutter);
    for (const d of [-1, 1]) {
      k.box(0, d * h * 0.364, 0.091, w, 0.052, 0.066, iron);
      k.box(0.414 * w * d, 0, 0.082, 0.083, h, 0.076, tone(c, 1.174));
    }
  });
}
function hatch(k: Kit, start: number, end: number, j: number, story: number, color: number, open: boolean) {
  const door = j === 0 && story === 0;
  const sill = door ? 0.016 : start + 1.185,
    height = door ? 3.37 : 1.992;
  const h = sill + height;
  const c = story === 0 ? 0xffe4b2 : snow;
  const halfWidth = door ? 1.092 : 0.613;
  const full = (p: number) => tan(half) * radius(p);
  const at = (u: number, y: number, offset = 0): V => [u, y, radius(y) + offset];
  const wall = (x0: number, x1: number, x2: number, x3: number, y0: number, y1: number) => {
    k.quad(at(x0, y0), at(x1, y0), at(x2, y1), at(x3, y1), c, Fx.limewash);
    if (open) k.quad(at(x1, y0, -0.369), at(x0, y0, -0.369), at(x3, y1, -0.369), at(x2, y1, -0.369), mortar, Fx.stone);
  };
  if (j % 2 === 1) {
    wall(-full(start), full(start), full(end), -full(end), start, end);
    return;
  }
  if (!door) wall(-full(start), full(start), full(sill), -full(sill), start, sill);
  wall(-full(h), full(h), full(end), -full(end), h, end);
  const a = halfWidth;
  wall(-full(sill), -a, -a, -full(h), sill, h);
  wall(a, full(sill), full(h), a, sill, h);
  const center = (h + sill) / 2;
  for (const d of [-1, 1]) {
    k.box(
      d * (a + 0.09),
      center,
      radius(center),
      0.241,
      height + 0.344,
      open ? 0.981 : 0.436,
      door ? mortar : cream,
      Fx.stone,
      -0.104,
    );
    k.box(
      0,
      center + d * 0.5 * height,
      radius(center + d * 0.5 * height),
      a * 2 + 0.698,
      0.181,
      open ? 1.037 : 0.621,
      door ? mortar : cream,
      Fx.stone,
    );
    if (!door && story === 0)
      shutter(k, d * (a + 0.523), center, radius(center) + 0.22, 0.599, height, color === brick ? peat : color);
  }
  if (door) {
    k.box(0, center, radius(center), 2 * a, height, 0.367, oak, Fx.deck);
    k.box(0, center, radius(center) + 0.209, 0.062, height, 0.091, peat);
    for (const s of [-1, 1]) {
      for (const p of [1.084, -1.091])
        k.box(s * a * 0.52, center + p, radius(center) + 0.206, a, 0.137, 0.118, peat, Fx.panel);
      k.ring(s * 0.23, 1.247, radius(center) + 0.366, 0.098, 0.032, gold, Fx.chrome, 10);
    }
    badge(k, 0, h + 0.856, radius(h) + 0.194, 3.28, 1.08, "mistral");
    k.box(0, h + 0.856, radius(h) + 0.064, 3.447, 1.261, 0.219, peat);
    return;
  }
  if (!open)
    k.box(
      0,
      center,
      radius(center),
      2 * a,
      height,
      0.127,
      j === 4 ? 0xffc15d : 0x1f4661,
      j === 4 ? Fx.lamp : Fx.glass,
      -0.104,
    );
  k.box(0, center, radius(center) + 0.156, 0.069, height, 0.073, color, Fx.paint, -0.104);
  k.box(0, h - 0.619, radius(h - 0.619) + 0.127, a * 2, 0.083, 0.101, color);
}
function band(k: Kit, y: number, size: number, h: number, c: number, fx = Fx.stone) {
  const r = radius(y) + size;
  for (let i = y === 0.472 ? 1 : 0; i < 12; i++) {
    k.local(0, 0, 0, i * half * 2, () => k.box(0, y, r, r * tan(half) * 2 + 0.061, h, 0.148, c, fx));
  }
}
function railing(k: Kit, r: number, h: number, c: number, top: number) {
  k.post(0, h - 0.21, 0, r, 0.239, oak, Fx.deck, 48);
  for (let i = 0; i < 48; i++) {
    const angle = (i * TAU) / 48;
    const p = (a: number, y: number): V => [sin(a) * (r - 0.121), y, cos(a) * (r - 0.121)];
    const a = p(angle, h),
      b = p(angle, h + 1.105);
    k.rod(a, b, 0.076, c, Fx.paint, 5);
    k.rod(b, p(angle + TAU / 48, h + 1.105), 0.069, top, Fx.paint, 6, 0.069, false);
    k.rod(p(angle, h + 0.471), p(angle + TAU / 48, h + 0.471), 0.042, c, Fx.paint, 4, 0.042, false);
    k.rod(p(angle, h - 0.161), p(angle + TAU / 48, h - 0.161), 0.123, peat, Fx.deck, 6, 0.123, false);
    if (i % 3 === 0)
      k.rod(
        p(angle, h - 0.235),
        [(r - 2.371) * sin(angle), h - 1.826, (r - 2.371) * cos(angle)],
        0.124,
        oak,
        Fx.deck,
        6,
      );
  }
}
function body(k: Kit, color: number, j: number) {
  const open = j === 0;
  const courses = [-0.712, 5.891, 10.759, 18.866];
  for (let i = 0; i < 12; i++) {
    k.local(0, 0, 0, (i * PI) / 6, () => {
      for (let n = 0; n < 3; n++) hatch(k, courses[n], courses[n + 1], i, n, color, open);
    });
  }
  band(k, 0.472, 0.066, 1.041, mortar);
  band(k, 5.466, 0.119, 0.367, cream);
  band(k, 10.666, 0.057, 0.351, color, Fx.azulejo);
  band(k, 16.647, 0.057, 0.573, color);
  band(k, 17.013, 0.079, 0.218, cream);
  band(k, 18.362, 0.121, 0.385, oak, Fx.deck);
  railing(k, 7.11, 5.933, color, cream);
  if (open) railing(k, 6.918, 10.763, color, cream);
  if (!open) k.post(0, 5.939, 0, 5.616, 0.398, peat, Fx.deck, 24);
  k.post(0, 18.665, 0, 4.906, 0.427, peat, Fx.deck, 32);
  k.post(0, 19.064, 0, 4.911, 5.179, j % 2 ? color : brick, Fx.pantile, 36, 0.061);
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6;
    k.rod([4.918 * sin(a), 19.068, 4.918 * cos(a)], [0, 24.402, 0], 0.113, j % 2 ? color : clay, Fx.pantile, 6);
    k.rod([4.969 * sin(a), 18.796, 4.969 * cos(a)], [4.317 * sin(a), 18.037, 4.317 * cos(a)], 0.101, oak, Fx.deck, 5);
  }
  k.post(0, 24.171, 0, 0.086, 1.936, iron, Fx.chrome);
  k.oval(0, 24.313, 0, 0.671, 0.931, 0.671, gold, Fx.chrome, 12, 7);
  k.oval(0, 26.119, 0, 0.347, 0.451, 0.347, 0xffbd5f, Fx.lamp, 9, 4);
  k.front(0.908, 25.488, 0, 1.813, 0.736, color, Fx.flag);
  k.local(0, 25.488, 0, PI, () => k.front(-0.909, 0, 0.011, 1.812, 0.734, color, Fx.flag));
  k.rod([0, 17.713, 4.123], [0, 17.713, 8.392], 0.469, peat, Fx.deck, 12, 0.382);
  k.rod([0, 17.713, 4.142], [0, 17.713, 4.694], 0.816, iron, Fx.chrome, 12, 0.772);
}
function canvas(k: Kit, color: number, n: number) {
  const tip = 14.681;
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n;
    const point = (r: number, y: number, m = 0): V => [r * cos(a) - m * sin(a), r * sin(a) + m * cos(a), y];
    k.rod(point(0.831, -0.238), point(tip, 0.419), 0.156, oak, Fx.deck, 8, 0.071);
    k.rod(point(3.918, -0.137), point(6.321, 0), 0.176, beech, Fx.deck, 7, 0.149);
    k.rod(point(3.936, -0.137), point(4.233, -0.12), 0.18, peat, Fx.panel, 8);
    const ra = TAU / n;
    const field = (u: number, v: number): V => {
      const width = (1 - u) * 0.387 + u * ra * 7.691;
      const d = 4.118 + u * 9.832 - v * (0.278 + 0.557 * u) * ra;
      const z = -0.083 + 0.447 * u - 0.176 * v * u + sin(v * PI) * 0.886 * (0.13 + 0.87 * u);
      return point(d, z, 0.08 + v * width);
    };
    for (const [begin, end, c] of [
      [0, 0.076, color],
      [0.076, 0.818, snow],
      [0.818, 0.864, color],
      [0.864, 0.931, cream],
      [0.931, 1, color],
    ]) {
      k.sheet(
        1,
        6,
        (u, v) => field(begin + u * (end - begin), v),
        () => c,
        Fx.silk,
      );
    }
    k.rod(field(0, 1), field(1, 1), 0.041, cream, Fx.paint, 4, 0.04, false);
    const end = point(tip, 0.419),
      next: V = [tip * cos(a + ra), tip * sin(a + ra), 0.419];
    k.rod(end, next, 0.035, oak, Fx.paint, 5, 0.035, false);
    k.rod(end, [0, 0, 1.871], 0.033, beech, Fx.paint, 4, 0.039, false);
    k.rod(field(1, 1), next, 0.047, peat, Fx.paint, 4, 0.047, false);
    k.rod(field(0, 1), point(3.579, -0.146), 0.04, peat, Fx.paint, 4, 0.04, false);
    k.oval(...end, 0.212, 0.212, 0.246, 0xffba52, Fx.lamp, 6, 4);
  }
  for (const [z, z2, r, c] of [
    [-0.723, 0.431, 1.19, oak],
    [0.322, 0.578, 0.899, peat],
    [0.549, 1.575, 0.594, color],
    [1.433, 2.018, 0.351, gold],
  ]) {
    k.rod([0, 0, z], [0, 0, z2], r, c, Fx.paint, 16, r * 0.862);
  }
  for (let i = 0; i < n; i++)
    k.oval(0.739 * cos((i * TAU) / n), 0.739 * sin((i * TAU) / n), 0.588, 0.184, 0.184, 0.146, beech, Fx.chrome, 6, 4);
}
export function windmills(s: Scenery, plants: TerracePlants) {
  const k = new Kit();
  const rotations: T.Mesh[] = [];
  const register = woodwork(s);
  for (const [i, q] of hillTowers.entries()) {
    const { x, y, z, scale: b, angle: a, cloth: c } = q;
    const root = new T.Group();
    root.position.set(x, y, z);
    root.rotation.y = a;
    root.scale.setScalar(b);
    s.view.scene.add(root);
    body(k, c, i);
    const tower = s.view.mesh(k, root);
    const rotor = new Kit();
    canvas(rotor, c, i % 2 ? 8 : 10);
    const sails = s.view.mesh(rotor, root);
    sails.position.set(0, 17.713, 8.327);
    rotations.push(sails);
    tower.layers.enable(1);
    sails.layers.enable(1);
    for (let j = -8; j <= 8; j++) {
      for (const d of [0, 1]) {
        const t = (17.713 + Math.sqrt(225 - (j * 1.813) ** 2)) * b;
        const vx = x + b * (j * 1.813 * cos(a) + d * 9.213 * sin(a));
        const vz = z + b * (d * 9.213 * cos(a) - j * 1.813 * sin(a));
        s.airspace.reserve(vx, vz, y + t);
        s.city.solid(vx, vz, 2.081 * b, 2.026 * b, 2.137 * b, y + t - 1.261 * b);
      }
    }
    s.airspace.reserve(x, z, y + 26.343 * b);
    s.city.solid(x, z, 10.771 * b, 9.639 * b, 23.618 * b, y - 0.773);
    s.city.solid(x, z, 7.341 * b, 11.916 * b, 20.381 * b, y - 0.651);
    s.city.solid(x, z, 12.146 * b, 6.337 * b, 20.381 * b, y - 0.653);
    s.city.solid(x, z, 13.358 * b, 12.883 * b, 2.091 * b, y + b * 4.971);
    s.city.footprints.push({ x, z, w: 12.093 * b, d: 12.093 * b });
    s.view.lamps.lamp(x + 6.556 * sin(a), z + 6.556 * cos(a), 12.517, 0xffb86d, 0.421);
    const dx = x - 2.527 * b * cos(a) + 5.684 * b * sin(a),
      dz = z + 2.527 * b * sin(a) + 5.684 * b * cos(a);
    plants.vine(dx, y, dz, a - 0.414, i, 1.156 * b);
  }
  return (sim: Simulation, time: number) => {
    const close = Math.abs(sim.p.x - flourMill.x) < 1114 && Math.abs(sim.p.z - flourMill.z) < 1114;
    for (const [j, sails] of rotations.entries()) {
      sails.parent!.visible = close;
      if (close) sails.rotation.z = rotorSpeed(j) * time + j * 1.1;
    }
    register(sim, time);
  };
}
