import { Kit, Fx, type V } from "./kit";
import type { Scenery } from "./scenery";

const pi = Math.PI;
const length = 1250;
const radius = 12,
  lane = 1.091;
const east = 693.245,
  south = 1385.617;
const x = east - radius,
  z = south - radius;
const start = 1141.288;
const straight = z - start;
const turn = pi * lane;
const coast = (length - 2 * turn) * 0.5 - straight - radius * pi * 0.5;
const end = x - coast;
const outside = (radius + lane) * pi * 0.5;
const inside = (radius - lane) * pi * 0.5;
const out = straight + outside + coast;

export const southLoop = { length, east, south, start, end, lane };
export type Lap = { x: number; z: number; a: number; bend: number };
export function runLap(meters: number, p: Lap) {
  let m = meters - length * Math.floor(meters / length);
  if (m < straight) {
    p.x = east + lane;
    p.z = start + m;
    p.a = 0;
    p.bend = 0;
  } else if ((m -= straight) < outside) {
    p.a = m / (radius + lane);
    p.x = x + (radius + lane) * Math.cos(p.a);
    p.z = z + (radius + lane) * Math.sin(p.a);
    p.bend = 1 / (radius + lane);
  } else if ((m -= outside) < coast) {
    p.x = x - m;
    p.z = south + lane;
    p.a = pi * 0.5;
    p.bend = 0;
  } else if ((m -= coast) < turn) {
    p.a = pi * 0.5 + m / lane;
    p.x = end + lane * Math.cos(p.a);
    p.z = south + lane * Math.sin(p.a);
    p.bend = 1 / lane;
  } else if ((m -= turn) < coast) {
    p.x = end + m;
    p.z = south - lane;
    p.a = pi * 1.5;
    p.bend = 0;
  } else if ((m -= coast) < inside) {
    const a = pi * 0.5 - m / (radius - lane);
    p.a = pi + a;
    p.x = x + (radius - lane) * Math.cos(a);
    p.z = z + (radius - lane) * Math.sin(a);
    p.bend = -1 / (radius - lane);
  } else if ((m -= inside) < straight) {
    p.x = east - lane;
    p.z = z - m;
    p.a = pi;
    p.bend = 0;
  } else {
    p.a = pi + (m - straight) / lane;
    p.x = east + lane * Math.cos(p.a);
    p.z = start + lane * Math.sin(p.a);
    p.bend = 1 / lane;
  }
  return p;
}

const clay = 0xb14b38,
  terracotta = 0xcb593f,
  green = 0x227c78,
  white = 0xffefd6;
const lineWidth = 0.061;
const lap = { x: 0, z: 0, a: 0, bend: 0 };
function paint(k: Kit, u: number, v: number, left: number, right: number, h: number, c: number, mat: Fx) {
  const vertex = (m: number, offset: number): V => {
    const p = runLap(m, lap);
    return [p.x + Math.cos(p.a) * offset, h, p.z + Math.sin(p.a) * offset];
  };
  const a = vertex(u, left),
    b = vertex(v, left),
    p = vertex(v, right),
    q = vertex(u, right);
  if (Math.hypot(a[0] - b[0], a[2] - b[2]) < 0.0001) k.tri(a, p, q, c, mat);
  else k.quad(a, b, p, q, c, mat);
}
function arrow(k: Kit, m: number) {
  const p = runLap(m, lap);
  k.local(p.x, 0.073, p.z, -p.a, () => {
    for (const d of [-1, 1]) {
      k.local(d * 0.294, 0, 0, -d * 0.736, () => k.flat(0, 0, 0, 0.161, 0.939, white, Fx.marking));
    }
  });
}
export function runningSurface(s: Scenery) {
  const k = s.kit;
  const cuts = [
    0,
    straight,
    straight + outside,
    out,
    out + turn,
    out + turn + coast,
    out + turn + coast + inside,
    length - turn,
    length,
  ];
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1],
      b = cuts[i],
      l = b - a;
    const corner = i === 4 || i === 8;
    const n = corner ? 24 : Math.ceil(l / (i === 2 || i === 6 ? 0.913 : 3.49));
    for (let j = 0; j < n; j++) {
      const u = a + (l * j) / n,
        v = a + (l * (j + 1)) / n;
      paint(k, u, v, -lane, lane, 0.043, i <= 3 ? terracotta : clay, Fx.acrylic);
      paint(k, u, v, lane, lane + 0.332, 0.033, green, Fx.acrylic);
      paint(k, u, v, lane - 0.107, lane - 0.026, 0.056, white, Fx.marking);
      if (i < 4) paint(k, u, v, -lane - lineWidth, -lane + lineWidth, 0.056, white, Fx.marking);
      if (corner) paint(k, u, v, -lane + 0.041, -lane + 0.157, 0.059, white, Fx.marking);
    }
  }
  for (let j = 0; j < 50; j++) {
    const m = 6.343 + 25 * j;
    const p = runLap(m, lap);
    if (Math.abs(p.bend) > 0.5) continue;
    arrow(k, m);
    if (j % 2 === 0) paint(k, m + 1.27, m + 1.389, -0.897, 0.934, 0.059, white, Fx.marking);
  }
  for (const m of [3.376, out + turn + 4.067]) {
    const p = runLap(m, lap);
    k.local(p.x, 0.067, p.z, -p.a, () => {
      for (let i = -4; i <= 4; i++)
        for (let j = -1; j <= 1; j++)
          k.flat(i * 0.214, 0, 0.214 * j, 0.215, 0.215, (i + j) % 2 ? white : green, Fx.marking);
    });
  }
  s.flush(464, false);
}
