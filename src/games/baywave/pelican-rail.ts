import { Fx, type Kit, type V } from "./kit";
import type { Grounds } from "./grounds";
import { pelicanLength, pelicanPose, type PelicanPose, liftEnd } from "./pelican-line";

const { PI, sin, cos, round } = Math;
export const colors = {
  teal: 0x0c808c,
  lagoon: 0x13afb7,
  deep: 0x174760,
  navy: 0x19304d,
  ink: 0x17263a,
  coral: 0xf15430,
  red: 0xa22a19,
  gold: 0xffaf3d,
  copper: 0xc88339,
  cream: 0xffe6ab,
  white: 0xfffbe6,
  silver: 0xb8c7d1,
  lemon: 0xffd152,
};
const { teal, deep, lagoon, navy, ink, coral, red, gold, copper, cream, white, silver } = colors;
export const gauge = 0.778,
  tie = 0.851,
  pipe = 0.088;
export function pos(q: PelicanPose, x: number, y: number, d = 0): V {
  const r = q.right,
    n = q.normal,
    t = q.f,
    p = q.point;
  return [p.x + x * r.x + y * n.x + d * t.x, p.y + x * r.y + y * n.y + d * t.y, p.z + x * r.z + y * n.z + d * t.z];
}
function tube(k: Kit, line: PelicanPose[], x: number, y: number, r: number, c: number, fx: Fx) {
  k.sheet(
    line.length - 1,
    8,
    (u, v) => pos(line[round(u * (line.length - 1))], x + r * cos(2 * PI * v), y + r * sin(2 * PI * v)),
    () => c,
    fx,
    1,
  );
}
function rib(k: Kit, line: PelicanPose[], x: number, y: number, w: number, h: number, c: number, fx: Fx) {
  const corner = (i: number, a: number) => pos(line[i], x + (a < 2 ? -1 : 1) * w * 0.5, y + (a % 3 ? 1 : -1) * h * 0.5);
  for (let i = 1; i < line.length; i++) {
    for (let j = 0; j < 4; j++) {
      const n = (j + 1) % 4;
      k.quad(corner(i, j), corner(i - 1, j), corner(i - 1, n), corner(i, n), c, fx);
    }
  }
}
function plank(k: Kit, q: PelicanPose, x: number, y: number, w: number, h: number, len: number, c: number, fx: Fx) {
  const points = [
    pos(q, x - w * 0.5, y - h * 0.5, -len * 0.5),
    pos(q, x + w * 0.5, y - h * 0.5, -len * 0.5),
    pos(q, x + w * 0.5, y - h * 0.5, len * 0.5),
    pos(q, x - w * 0.5, y - h * 0.5, len * 0.5),
    pos(q, x - w * 0.5, y + h * 0.5, -len * 0.5),
    pos(q, x + w * 0.5, y + h * 0.5, -len * 0.5),
    pos(q, x + w * 0.5, y + h * 0.5, len * 0.5),
    pos(q, x - w * 0.5, y + h * 0.5, len * 0.5),
  ];
  k.quad(points[4], points[5], points[6], points[7], c, fx);
  k.quad(points[0], points[3], points[2], points[1], c, fx);
  for (let j = 0; j < 4; j++) {
    const n = (j + 1) % 4;
    k.quad(points[j], points[n], points[n + 4], points[j + 4], c, fx);
  }
}

const blocks = 12,
  per = Math.ceil(pelicanLength / (blocks * tie)),
  step = pelicanLength / (per * blocks);
const links = Math.ceil((liftEnd + 1.821) / step);
function beam(k: Kit, line: PelicanPose[], start: number) {
  rib(k, line, 0, -0.41, 0.508, 0.313, deep, Fx.lacquer);
  rib(k, line, 0, -0.537, 0.689, 0.117, teal, Fx.lacquer);
  for (const s of [-1, 1]) {
    tube(k, line, gauge * s, 0, pipe, coral, Fx.lacquer);
    rib(k, line, 0.952 * s, -0.238, 0.197, 0.167, red, Fx.lacquer);
    rib(k, line, 1.062 * s, -0.22, 0.061, 0.094, cream, Fx.lamp);
  }
  if (start < links) {
    const chain = line.slice(0, 1 + (links - start) * 2);
    rib(k, chain, 0, -0.071, 0.227, 0.152, ink, Fx.rubber);
    for (const d of [-1, 1]) tube(k, chain, 0.16 * d, -0.045, 0.035, copper, Fx.chrome);
  }
  for (let j = 0; j < per; j++) {
    const q = line[j * 2],
      i = start + j;
    plank(k, q, 0, -0.206, 2.211, 0.161, 0.222, i % 5 ? lagoon : gold, Fx.lacquer);
  }
}

function fixings(k: Kit, line: PelicanPose[], start: number) {
  for (const s of [-1, 1]) {
    tube(k, line, gauge * s, 0.071, 0.03, silver, Fx.chrome);
  }
  for (let j = 0; j < per; j++) {
    const q = line[j * 2],
      i = start + j,
      m = i * step;
    for (const d of [-1, 1]) {
      k.rod(pos(q, d * gauge, -0.114), pos(q, d * gauge, -0.067), 0.112, navy, Fx.chrome, 7);
      if (i % 3 === 0) {
        k.rod(pos(q, d * 0.316, -0.506), pos(q, d * 0.881, -0.266), 0.051, teal, Fx.chrome, 6);
        const bulb = pos(q, d * 1.114, -0.229);
        k.oval(...bulb, 0.157, 0.162, 0.153, i % 9 ? cream : white, Fx.lamp, 7, 4);
      }
      if (i < links && i % 2 === 0)
        k.rod(pos(q, d * 0.426, -0.231), pos(q, d * 0.179, -0.118), 0.062, navy, Fx.lacquer, 7);
      if (m > pelicanLength - 32.3 || (m > 300 && m < 338)) {
        plank(k, q, 0.337 * d, -0.052, 0.066, 0.149, 0.746, silver, Fx.chrome);
        plank(k, q, 0.393 * d, -0.083, 0.095, 0.127, 0.637, gold, Fx.lacquer);
      }
    }
    if (i < links) {
      for (const b of [0, 1]) {
        plank(k, line[j * 2 + b], 0, 0.009, 0.113, 0.064, 0.328, silver, Fx.chrome);
        k.rod(pos(line[j * 2 + b], -0.11, 0.029), pos(line[j * 2 + b], 0.11, 0.029), 0.049, copper, Fx.chrome, 6);
      }
    }
  }
}
export function rails(g: Grounds) {
  for (let i = 0; i < blocks; i++) {
    const start = i * per;
    const line = Array.from({ length: per * 2 + 1 }, (_, j) => pelicanPose((start + j * 0.5) * step));
    g.draw((k) => beam(k, line, start));
    g.s.flush(927);
    const { x, z } = line[per].point;
    g.s.detail(g.x + x, g.z + z, 105, (k) => k.local(g.x, 0, g.z, 0, () => fixings(k, line, start)));
  }
}
