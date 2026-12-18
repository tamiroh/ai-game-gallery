import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { dice, TAU, wharf } from "./map";
import { cream, type Scenery } from "./scenery";

const { cos, sin, PI } = Math;
const colors = [0xe93262, 0x2289d9, 0xff9d19, 0x12a687, 0xa14cc7];
const sky = 0x252a50,
  gold = 0xffb33c,
  bamboo = 0x528349,
  coral = 0xea3325,
  candle = 0xffe383;
const center = wharf.x,
  span = 8.686,
  north = 1342.36,
  south = 1355.64;
const cable = (u: number) => 11.483 - 0.958 * (1 - u * u);
function star(k: Kit, x: number, y: number, z: number, r: number, c: number) {
  const at = (i: number): V => {
    const a = (i * PI) / 5;
    const w = r * (i % 2 ? 0.49 : 1);
    return [x + w * sin(a), y + w * cos(a), z];
  };
  for (let i = 0; i < 10; i++) {
    const face = i % 2 ? c : tone(c, 0.854);
    k.tri(at(i + 1), at(i), [x, y, z + r * 0.328], face, Fx.ricePaper);
    k.tri(at(i), at(i + 1), [x, y, z - r * 0.328], face, Fx.ricePaper);
  }
}
function mosaic(k: Kit) {
  const a = (i: number, r: number, h: number): V => [r * sin((i * TAU) / 80), h, r * cos((i * TAU) / 80)];
  k.post(0, 0.04, 0, 5.644, 0.012, 0x974245, Fx.tile, 48);
  for (const [i, [r, c]] of [
    [5.448, 0xffc370],
    [5.352, 0xa85e43],
    [5.18, 0x365677],
    [4.537, 0xffdba1],
    [4.432, 0x284574],
  ].entries())
    k.post(0, 0.051 + 0.0023 * i, 0, r, 0.004, c, Fx.tile, 64);
  for (let j = 0; j < 80; j++) {
    const shift = j % 2 ? 0.121 : -0.121;
    k.tri(
      a(j, 4.918 + shift, 0.067),
      a(j + 1, 4.918 - shift, 0.067),
      a(j, 4.918 - shift, 0.067),
      j % 2 ? cream : gold,
      Fx.marking,
    );
  }
  for (let i = 0; i < 10; i++) {
    const p = (j: number, r: number): V => a(j * 8, j % 2 ? r * 0.416 : r, 0.066);
    const ink = i % 2 ? 0xffdd83 : 0xf6a747;
    k.tri([0, 0.067, 0], p(i, 4.192), p(i + 1, 4.192), ink, Fx.tile);
    k.quad(p(i, 4.36), p(i + 1, 4.36), p(i + 1, 4.192), p(i, 4.192), cream, Fx.marking);
    const angle = (TAU * (i + 0.5)) / 10;
    k.local(sin(angle) * 3.476, 0.072, cos(angle) * 3.476, angle, () => {
      k.box(0, 0, 0, 0.261, 0.006, 0.267, colors[Math.floor(i / 2)], Fx.tile, 0, 0.785);
    });
  }
}
function bouquet(k: Kit, id: number) {
  const r = dice(7263 + id * 1381);
  for (let j = 0; j < 10; j++) {
    const angle = j * 2.391;
    const h = 4.653 + 3.517 * r();
    const lean = 0.414 + 1.793 * r();
    k.local(sin(angle) * 0.481, 1.01, cos(angle) * 0.481, angle, () => {
      const branch = (q: number): V => [0, h * q, lean * q * q - 0.094];
      const tint = tone(bamboo, 0.827 + 0.467 * r());
      for (let i = 0; i < 8; i++) {
        const a = branch(i / 8),
          b = branch((i + 1) / 8);
        k.rod(a, b, 0.067 - i * 0.004, tint, Fx.paint, 7, 0.063 - i * 0.004, false);
        k.post(...a, 0.083 - i * 0.004, 0.041, tone(tint, 0.721), Fx.paint, 7);
      }
      for (let i = 0; i < 6; i++) {
        const stem = branch(0.25 + 0.145 * i);
        const d = (i % 2 ? 1 : -1) * (0.797 + 0.388 * r());
        const end: V = [d, stem[1] + 0.336, stem[2] + 0.246];
        k.rod(stem, end, 0.031, tint, Fx.paint, 5, 0.011, false);
        for (let b = 0; b < 7; b++) {
          const sign = b % 2 ? 1 : -1;
          const from: V = [(b * d) / 6, stem[1] + 0.056 * b, stem[2] + 0.041 * b];
          const dst: V = [from[0] + d * 0.337, from[1] - 0.192 * r(), from[2] + sign * (0.471 + 0.322 * r())];
          const m: V = [(from[0] + dst[0]) / 2 - 0.118, from[1] + 0.054, (from[2] + dst[2]) / 2];
          const n: V = [m[0] + 0.241, from[1] + 0.064, m[2]];
          k.quad(from, m, dst, n, tint, Fx.leaf);
          k.quad(from, n, dst, m, tone(tint, 1.246), Fx.leaf);
        }
        if ((2 * i + j + id) % 5 > 2) continue;
        k.local(...end, TAU * r(), () => {
          const c = colors[(j + i + id) % 5];
          k.post(0, -0.191, 0, 0.013, 0.201, cream, Fx.wire, 4);
          k.sheet(
            1,
            5,
            (u, v) => [(u - 0.5) * 0.223, -0.182 - 0.718 * v, 0.086 * v],
            () => c,
            Fx.tanzaku,
          );
        });
      }
    });
  }
}
function stand(s: Scenery, x: number, z: number, id: number) {
  const k = s.kit;
  k.local(x, 0.047, z, 0, () => {
    k.post(0, 0, 0, 1.183, 0.151, sky, Fx.lacquer, 12, 1.263);
    k.post(0, 0.148, 0, 1.111, 0.901, colors[id], Fx.deck, 12, 1.231);
    k.post(0, 1.047, 0, 1.136, 0.028, 0x563e35, Fx.stone, 12);
    for (const y of [0.228, 0.916, 1.07]) k.post(0, y, 0, 1.171 + y * 0.083, 0.069, gold, Fx.chrome, 12);
    k.post(0, 1, 0, 0.181, 10.521, 0x46622f, Fx.woodgrain, 9, 0.102);
    for (let j = 2; j <= 11; j++) {
      k.post(0, j, 0, 0.204 - 0.007 * j, 0.089, 0x779737, Fx.lacquer, 9);
    }
    k.post(0, 11.247, 0, 0.213, 0.414, coral, Fx.lacquer, 10);
    star(k, 0, 12.103, 0, 0.649, candle);
  });
  s.detail(x, z, 93, (k) => k.local(x, 0.047, z, 0, () => bouquet(k, id)));
  s.city.solid(x, z, 2.327, 2.327, 11.821);
  s.view.lamps.lamp(x, z, 12.651, 0xffac63, 0.808);
}
function streamer(c: number, style: number, simple = false) {
  const k = new Kit();
  const accent = colors[(style + 2) % 5];
  k.post(0, -0.621, 0, 0.038, 0.629, cream, Fx.wire, 5);
  k.oval(0, -1.25, 0, 2.071, 2.066, 2.047, c, Fx.ricePaper, 16, 10);
  k.post(0, -2.234, 0, 0.881, 0.224, sky, Fx.lacquer, 16, 0.872);
  k.post(0, -2.319, 0, 0.901, 0.089, gold, Fx.chrome, 16);
  for (let i = 0; i < 10; i++) {
    const a = (TAU * i) / 10;
    k.local(0, -1.249, 0, a, () => {
      if (i % 2 === 0) star(k, 0, 0, 1.017, 0.369, candle);
      if (simple) return;
      for (const d of [-1, 1]) {
        const y = 0.439 * d;
        k.oval(0, y, 0.859, 0.542, 0.598, 0.463, (style + i + (d > 0 ? 1 : 0)) % 3 ? c : cream, Fx.ricePaper, 8, 5);
        k.oval(0, y * 1.791, 0.512, 0.479, 0.508, 0.507, i % 2 ? accent : c, Fx.ricePaper, 8, 5);
        k.oval(0, y, 0.072 + 0.961, 0.227, 0.219, 0.208, candle, Fx.ricePaper, 7, 4);
      }
    });
  }
  const n = simple ? 10 : 16;
  for (let i = 0; i < n; i++) {
    const a = (TAU * i) / n;
    const col = (i + style) % 5 === 1 ? accent : i % 4 === 3 ? 0xffecad : c;
    const len = 3.256 + 0.273 * cos(3 * a) + 0.511 * (i % 2);
    k.sheet(
      simple ? 1 : 3,
      simple ? 6 : 17,
      (u, v) => {
        const b = a + 0.411 * v + 0.178 * v * sin(a + v * 7.631);
        const w = (u - 0.5) * (0.409 + (simple ? 0.207 : 0));
        const r = 0.852 - 0.139 * v + 0.117 * v * sin(a * 2 + v * 9);
        return [r * sin(b) + w * cos(b), -2.277 - len * v, r * cos(b) - w * sin(b)];
      },
      () => col,
      Fx.fukinagashi,
    );
  }
  return k.build();
}
export function tanabata(s: Scenery) {
  const k = s.kit;
  const places = colors.map(() => [] as T.Matrix4[]);
  let j = 0;
  k.local(center, 0, 1349, 0, () => mosaic(k));
  for (const z of [north, south]) {
    for (const d of [-1, 1]) stand(s, center + d * span, z, j++);
    const point = (u: number): V => [center + span * u, cable(u), z];
    for (let i = 0; i < 10; i++) k.rod(point(i * 0.2 - 1), point((i + 1) * 0.2 - 1), 0.055, sky, Fx.wire, 6);
    for (let i = -2; i <= 2; i++) {
      const u = i * 0.337;
      const color = (i + (z === north ? 2 : 5)) % 5;
      const sz = i === 0 ? 1.071 : i % 2 === 0 ? 0.739 : 0.895;
      const m = new T.Matrix4().makeScale(sz, sz, sz);
      places[color].push(m.setPosition(...point(u)));
    }
  }
  for (const d of [-1, 1]) {
    const at = (v: number): V => [center + d * span, 11.483 - v * (1 - v) * 4.351, north + (south - north) * v];
    for (let i = 0; i < 12; i++) {
      k.rod(at(i / 12), at((i + 1) / 12), 0.039, sky, Fx.wire, 5);
      if (i < 3 || i > 9) continue;
      const [x, y, z] = at(i / 12);
      const drop = 1.064 + 1.182 * (i % 2) + 0.664 * sin(i * 1.373);
      k.post(x, y - drop, z, 0.023, drop, cream, Fx.wire, 5);
      k.local(x, y - drop - 0.376, z, PI / 2, () =>
        star(k, 0, 0, 0, i === 6 ? 0.996 : 0.551, i % 2 ? candle : colors[(i + d) % 5]),
      );
    }
    for (let i = 0; i < 22; i++) {
      const line = (v: number): V => [
        center + span * d * (v * 2 - 1),
        11.457 - 0.619 * sin(PI * v),
        north + (south - north) * v,
      ];
      const [x, y, z] = line(i / 22);
      k.rod([x, y, z], line((i + 1) / 22), 0.031, sky, Fx.wire, 5);
      if (i >= 19 || i <= 3 || i === 11) continue;
      const drop = 1.343 + 1.33 * (0.5 + 0.5 * cos(7 * i * 1.352 + d));
      k.post(x, y - drop, z, 0.027, drop, cream, Fx.wire, 4);
      k.local(x, y - drop, z, i * 0.741, () => star(k, 0, 0, 0, 0.312 + 0.173 * (i % 2), candle));
    }
  }
  k.post(center, 8.048, 1349, 0.059, 2.79, gold, Fx.chrome, 8);
  for (const angle of [0, PI / 2]) k.local(center, 7.249, 1349, angle, () => star(k, 0, 0, 0, 1.59, candle));
  s.view.lamps.lamp(center, 1349, 15.137, 0xffd981, 1.011);
  s.flush(423);
  for (const [i, group] of places.entries()) {
    s.instances(streamer(colors[i], i), group, 242, streamer(colors[i], i, true), 67);
  }
}
