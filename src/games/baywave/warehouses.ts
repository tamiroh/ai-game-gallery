import { corridor } from "./back-lanes";
import { Grounds } from "./grounds";
import { Fx, tone, type Kit, type V } from "./kit";
import type { Lot, Block } from "./map";
import { rooftop } from "./roofs";
import { badge } from "./signs";
import { cream, iron, type Scenery } from "./scenery";
import { numberPlate } from "./speedway";
import { workshop, themes } from "./workshop-hall";
import { loadingYards } from "./loading-yard";

const { cos, sin, PI } = Math;
const zinc = 0x8999a3,
  black = 0x2f3546,
  red = 0xd14632,
  amber = 0xf4a532,
  pale = 0xffdaa7;
const colors = [0xb35947, 0x40626f, 0xc17d4f, 0x64829c, 0x974e42, 0x718b83, 0x9a7667, 0xba8c67];
const frames = [0x592e34, 0x133d4d, 0x295f68, 0x2b3957, 0x573336, 0x243f37, 0x534149, 0x164752];
const marks = [33, 12, 0, 14, 6, 16, 24, 31, 4, 22, 17, 2, 13];

function houseTop(k: Kit, l: Lot, peak: number, variant: number, c: number, beam: number) {
  const { w, d, seed } = l;
  const roof = variant === 3 ? 0x5d6379 : tone(beam, 1.264);
  if (variant === 0) {
    k.box(0, peak, 0, w + 0.614, 0.354, d + 0.622, beam);
    k.flat(0, peak + 0.191, 0, w, d, 0x909499, Fx.stone);
    rooftop(k, w, d, peak + 0.21, 2, seed, true);
    for (const s of [-1, 1]) k.box(0, peak + 0.591, d * 0.499 * s, w, 0.898, 0.249, c, Fx.brick);
    k.post(w * 0.289, peak, -d * 0.225, 0.623, 4.69, 0x904932, Fx.brick, 10, 0.469);
    k.post(w * 0.289, peak + 4.611, -d * 0.225, 0.594, 0.278, beam, Fx.panel, 10);
    k.post(w * 0.289, peak + 4.881, -d * 0.225, 0.412, 0.015, black, Fx.paint, 10);
    return;
  }
  const n = variant === 1 ? 6 : variant === 2 ? 8 : 2;
  const point = (i: number, z: number): V => [
    w * (i / n - 0.5),
    peak + (variant === 2 ? 3.242 * sin((i * PI) / n) : i % 2 ? (variant === 1 ? 2.649 : 3.413) : 0),
    z,
  ];
  for (let i = 0; i < n; i++) {
    const depth = d * 0.5 + 0.292;
    const glass = variant === 1 && i % 2 === 1;
    const a = point(i, depth),
      b = point(i + 1, depth),
      e = point(i, -depth),
      f = point(i + 1, -depth);
    k.quad(a, b, f, e, glass ? 0x729bb2 : roof, glass ? Fx.glass : Fx.roof);
    if (i > 0) k.rod(a, e, 0.104, zinc, Fx.panel, 6, 0.104, false);
    for (const dir of [-1, 1]) {
      const p = point(i, (dir * d) / 2),
        q = point(i + 1, (dir * d) / 2);
      const aa: V = [p[0], peak - 0.018, p[2]],
        bb: V = [q[0], peak - 0.018, p[2]];
      if (dir > 0) k.quad(aa, bb, q, p, c, Fx.brick);
      else k.quad(bb, aa, p, q, c, Fx.brick);
      k.rod(p, q, 0.164, beam, Fx.panel, 5, 0.164, false);
    }
  }
  for (const dir of [-1, 1]) {
    k.box(0, peak, dir * d * 0.5, w + 0.392, 0.301, 0.478, beam, Fx.panel);
    k.box(dir * w * 0.5, peak, 0, 0.484, 0.321, d + 0.535, beam, Fx.panel);
    if (variant === 1) continue;
    k.local(0, peak + 1.19, dir * (d * 0.5 + 0.049), dir < 0 ? PI : 0, () => {
      k.box(0, 0, 0, w * 0.453, 1.432, 0.193, beam, Fx.panel);
      k.front(0, 0, 0.111, w * 0.443, 1.274, 0x84b2c5, Fx.glass);
      for (let i = -3; i <= 3; i++) k.box(i * w * 0.054, 0, 0.139, 0.093, 1.382, 0.111, beam);
    });
  }
}
function mural(k: Kit, w: number, id: number, beam: number) {
  const sky = id % 3 === 0 ? 0x243555 : id % 3 === 1 ? 0x1e676e : 0x483264;
  k.box(0, 2.65, 0.106, w + 0.276, 4.333, 0.196, beam);
  k.front(0, 2.65, 0.227, w, 4.045, sky);
  const x = w * 0.183 * (id % 2 ? 1 : -1),
    y = 3.018;
  const sun = id % 3 === 0 ? 0xff9960 : id % 3 === 1 ? 0xf4c841 : 0xff6581;
  k.rod([x, y, 0.231], [x, y, 0.277], 1.29, sun, Fx.paint, 24);
  for (let j = 0; j < 3; j++) {
    const z = 0.29 + 0.018 * j,
      c = [0x668da2, 0x30668b, 0x143758][j];
    const v = (i: number): V => [
      w * (i / 28 - 0.5),
      1.382 + 0.521 * (2 - j) + 0.326 * sin(i * 0.353 + j + id) + 0.212 * cos(i * 0.691 + j),
      z,
    ];
    for (let i = 0; i < 28; i++) {
      const a = v(i),
        b = v(i + 1);
      k.quad([a[0], 0.629, z], [b[0], 0.629, z], b, a, c);
    }
  }
  for (let j = 0; j < 5; j++) {
    const a = (j - 2) * w * 0.125,
      b = 3.626 + 0.392 * cos(j * 3.71 + id);
    for (const s of [-1, 1])
      k.tri([a, b, 0.358], [a + s * 0.579, b + 0.213, 0.358], [a + s * 0.11, b + 0.146, 0.358], cream);
  }
  for (let j = 0; j < 2; j++) {
    const x = (j - 0.5) * w * 0.563;
    k.box(x, 4.943, 0.323, 1.683, 0.144, 0.71, beam);
    k.box(x, 4.851, 0.556, 1.581, 0.076, 0.149, pale, Fx.lamp);
  }
}
function shutter(k: Kit, w: number, mark: number, serial: number, beam: number, close: boolean) {
  const width = w * 0.453;
  const color = serial % 4 === 0 ? 0x913e36 : serial % 4 === 1 ? 0x58696e : serial % 4 === 2 ? 0x38717f : 0x75644f;
  if (!close) {
    k.box(0, 2.439, 0.097, width + 0.473, 4.871, 0.191, black, Fx.panel);
    k.front(0, 2.291, 0.213, width, 4.461, color, Fx.shutter);
    k.box(0, 4.795, 0.391, width + 0.714, 0.538, 0.736, beam);
    k.box(0, 4.751, 1.011, width + 1.419, 0.177, 2.161, beam, Fx.panel, 0.148);
    const x = 0.363 * w;
    k.box(-x, 2.226, 0.093, 4.134, 2.083, 0.228, beam);
    if (serial % 2 && mark < 24) badge(k, -x, 2.226, 0.241, 4.008, 1.851, mark);
    else k.front(-x, 2.226, 0.241, 4.008, 1.856, 0xffffff, Fx.sign + mark);
    k.box(x, 1.58, 0.104, 1.897, 3.151, 0.163, black);
    k.front(x, 1.536, 0.217, 1.596, 2.934, tone(beam, 1.452), Fx.panel);
    k.front(x, 2.238, 0.246, 1.189, 0.666, 0x7b96b9, Fx.glass);
    return;
  }
  for (const s of [-1, 1]) {
    const dx = s * (width * 0.5 + 0.339);
    k.rod([dx, 3.219, 0.183], [dx, 4.437, 1.955], 0.074, iron, Fx.paint, 5);
    k.box(dx, 2.151, 0.23, 0.292, 4.356, 0.322, beam);
    for (let j = 0; j < 6; j++) {
      k.box(dx, 0.212 + 0.268 * j, 0.242, 0.318, 0.278, 0.343, j % 2 ? black : amber);
    }
    k.box(s * width * 0.299, 4.543, 1.831, width * 0.321, 0.082, 0.143, pale, Fx.lamp);
  }
  for (let j = 0; j < 18; j++) k.box(0, 0.211 + 0.236 * j, 0.237, width, 0.042, 0.048, tone(color, 0.692));
  k.box(0, 0.196, 0.266, width + 0.023, 0.165, 0.117, zinc, Fx.chrome);
  numberPlate(k, serial, -width * 0.292, 2.315, 0.298, 1.625, cream);
  const dx = w * 0.363;
  k.box(dx - 0.551, 1.471, 0.254, 0.048, 0.351, 0.136, cream, Fx.chrome);
  k.box(dx, 3.244, 0.47, 2.476, 0.127, 1.133, beam);
  k.box(dx, 3.162, 0.894, 1.879, 0.043, 0.125, pale, Fx.lamp);
  for (const sign of [-1, 1]) k.box(dx + sign * 0.343, 2.212, 0.258, 0.042, 0.743, 0.034, beam);
}
function facade(
  k: Kit,
  w: number,
  h: number,
  id: number,
  seed: number,
  mark: number,
  wall: number,
  beam: number,
  style: number,
  close: boolean,
) {
  const high = h - 5.173;
  const bays = 5;
  const span = (w - 1.736) / bays;
  if (!close) {
    k.front(0, h * 0.5, 0, w, h, wall, seed % 3 ? Fx.brick : Fx.siding);
    k.box(0, 0.389, 0, w, 0.825, 0.251, tone(wall, 0.589), Fx.cutStone);
    k.box(0, 5.117, 0.037, w, 0.269, 0.276, beam, Fx.panel);
    k.front(
      0,
      5.191 + high * 0.5,
      0.063,
      w - 1.571,
      high - 0.057,
      tone(wall, 1.243),
      Fx.window + 16 + (id % 8),
      bays,
      1,
    );
    for (const d of [-1, 1]) {
      k.box(d * (w * 0.5 - 0.221), h * 0.5, 0.04, 0.476, h, 0.371, tone(beam, 1.263), Fx.panel);
      k.box(d * (w * 0.5 - 0.221), 0.719, 0.066, 0.563, 1.412, 0.409, tone(wall, 0.654), Fx.concrete);
    }
  } else {
    for (let i = 0; i <= bays; i++)
      k.box((i - bays * 0.5) * span, h - high * 0.5, 0.107, 0.125, high, 0.216, beam, Fx.panel);
    k.box(-0.5 * w + 0.611, h * 0.5, 0.142, 0.168, h, 0.164, zinc);
    k.box(0, h - 0.21, 0.161, w, 0.143, 0.396, zinc);
    k.box(w * 0.407, 5.582, 0.166, 1.611, 0.884, 0.139, beam);
    numberPlate(k, id, w * 0.407, 5.582, 0.241, 0.662, cream);
  }
  if (style === 0) shutter(k, w, mark, id, beam, close);
  else if (style === 1) {
    if (close) mural(k, w - 0.877, seed, beam);
  } else if (style === 2) {
    if (!close) {
      k.box(0, 2.152, 0.121, w * 0.829, 3.801, 0.216, beam);
      k.front(0, 2.118, 0.284, w * 0.791, 3.492, 0xffffff, Fx.shop + (mark % 8), 3, 1, 0, (mark % 24) + 1);
      k.box(0, 4.17, 0.491, w * 0.87, 0.223, 1.067, beam, Fx.panel);
    } else {
      for (let j = -6; j <= 6; j++) k.box(j * w * 0.066, 2.127, 0.328, j % 3 ? 0.078 : 0.175, 3.517, 0.147, beam);
      k.box(0, 3.017, 0.348, w * 0.793, 0.111, 0.152, beam);
      k.box(0, 4.038, 0.893, w * 0.843, 0.073, 0.113, pale, Fx.lamp);
      k.box(0, 4.373, 1.061, 5.23, 1.325, 0.18, beam);
      k.front(0, 4.376, 1.167, 5.073, 1.173, 0xffffff, Fx.sign + mark);
    }
  } else if (!close) {
    for (const d of [-1, 1]) {
      const dx = d * w * 0.258;
      k.box(dx, 2.894, 0.042, w * 0.309, 2.272, 0.169, beam, Fx.panel);
      k.front(dx, 2.892, 0.146, w * 0.293, 2.127, 0x809db2, Fx.glass);
    }
  } else {
    for (const d of [-1, 1]) {
      const dx = d * w * 0.258;
      k.box(dx, 3.035, 0.15, w * 0.302, 0.089, 0.094, beam);
      k.box(dx, 1.761, 0.251, w * 0.326, 0.192, 0.544, tone(wall, 1.363), Fx.brick);
      for (let j = -2; j <= 2; j++) k.box(dx + j * w * 0.052, 2.886, 0.187, 0.11, 2.21, 0.135, beam);
    }
    for (const y of [1.164, 1.459]) {
      k.box(0, y, 0.166, w - 0.987, 0.137, 0.126, seed % 2 ? red : iron, Fx.panel);
      for (let i = -3; i <= 3; i++) k.box(i * w * 0.129, y, 0.191, 0.081, 0.23, 0.24, iron);
    }
    k.box(0, 2.716, 0.137, w * 0.153, 1.951, 0.297, beam);
    k.front(0, 2.74, 0.303, w * 0.148, 1.854, 0xffffff, Fx.poster + 12 + (seed % 7));
  }
}
function depot(k: Kit, b: Block, l: Lot, i: number, close: boolean) {
  const { x, z, w, d, seed } = l;
  const index = (seed * 11 + Math.floor(seed / 97)) % colors.length;
  const wall = colors[index],
    beam = frames[index];
  const serial = 11 + ((b.i === 9 ? 6 + b.j : (b.i - 2) * 2 + b.j) * 4 + i);
  const variant = (b.i + b.j + i * 3) % 4;
  const h = 7.341 + 0.351 * (seed % 4);
  const mark = marks[(serial * 3 + 1) % marks.length];
  k.local(x, 0, z, 0, () => {
    if (!close) houseTop(k, l, h, variant, wall, beam);
    for (let side = -1; side <= 2; side++) {
      const width = side % 2 ? d : w;
      const t = side * PI * 0.5,
        f = (side % 2 ? w : d) * 0.5;
      const inner = side === (z < b.z ? 0 : 2);
      const adjacent = side === Math.sign(b.x - x);
      const style = side === l.face ? 0 : adjacent ? 3 : inner ? (serial % 3) + 1 : serial % 2 === 0 ? 2 : 1;
      k.local(sin(t) * f, 0, cos(t) * f, t, () =>
        facade(k, width, h, serial, seed + side * 11, mark, wall, beam, style, close),
      );
    }
  });
}

export function warehouses(s: Scenery, b: Block) {
  const { mid, span } = corridor(b),
    k = s.kit;
  const g = new Grounds(s, b.x, mid);
  const docks = b.i === 9;
  g.draw((k) => {
    k.flat(0, 0.011, 0, 55.718, span + 0.035, docks ? 0x978783 : 0xad9074, docks ? Fx.concrete : Fx.cobble);
    for (const d of [-1, 1]) {
      const z = d * (span * 0.5 - 0.372);
      k.flat(0, 0.024, z, 55.839, 0.507, 0x443d45, Fx.panel);
      k.flat(0, 0.032, z - d * 0.33, 55.839, 0.125, docks ? amber : cream, Fx.marking);
    }
  });
  for (const [i, l] of b.lots.entries()) {
    if (l.workshop) workshop(s, l, l.workshop);
    else {
      depot(k, b, l, i, false);
      const a = l.face * PI * 0.5,
        f = (l.face % 2 ? l.w : l.d) * 0.5 + 1.302;
      g.lamp(l.x - b.x + sin(a) * f, l.z - mid + cos(a) * f, 10.091, pale, 0.591);
      g.lamp(l.x - b.x, Math.sign(l.z - mid) * (span * 0.5 - 0.793), 10.744, docks ? 0xb0e7ff : pale, 0.453);
    }
  }
  const id = b.lots.find((l) => l.workshop)?.workshop;
  if (id) loadingYards(g, b, span, themes[id].mark);
  s.city.promenade(b.x - 25.719, mid, b.x + 25.719, mid, 1.829);
  s.detail(b.x, mid, 123, (k) => {
    for (const [i, l] of b.lots.entries()) if (!l.workshop) depot(k, b, l, i, true);
  });
  s.flush(768);
}
