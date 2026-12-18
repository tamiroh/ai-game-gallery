import * as T from "three";
import { BridgeCables } from "./bridge-cables";
import { platforms, riverTrack, expressTrack, expressColumns, transitLines, type Track } from "./transit";
import { Fx, Kit, type V } from "./kit";
import { canals, eastStreets, westStreets } from "./eastbank";
import { bench, cream, type Scenery } from "./scenery";
import { badge } from "./signs";
import { person } from "./citizens";
import { height } from "./map";

const steel = 0x597586,
  concrete = 0xb5b2a6,
  signal = 0xff9d33,
  gold = 0xffcb59;
const blue = 0x174365,
  metal = 0x413c49,
  beacon = 0xffecae;
function rails(s: Scenery, line: number) {
  const { track, length } = transitLines[line];
  const point = (d: number, u: number, y: number): V => {
    const p = track(d);
    return [p.x + u * Math.cos(p.angle), p.y + y, p.z + u * Math.sin(p.angle)];
  };
  const ties = new Kit();
  ties.box(0, -0.263, 0, 3.077, 0.148, 0.229, 0x776761, Fx.panel);
  for (const d of [-1, 1]) ties.box(d * 2.063, 0.27, 0, 0.089, 1.339, 0.123, steel, Fx.panel);
  const sleeper = ties.build();
  const n = Math.ceil(length / 157),
    k = s.kit;
  const w = length / n;
  for (let j = 0; j < n; j++) {
    const start = j * w;
    const poses: T.Matrix4[] = [];
    for (let i = 0; i < 92; i++) {
      const p = track(start + (i / 92) * w);
      poses.push(new T.Matrix4().makeRotationY(-p.angle).setPosition(p.x, p.y, p.z));
    }
    s.instances(sleeper, poses, 158);
    const curve = Array.from({ length: 17 }, (_, i) => track(start + (w * i) / 16).angle).some(
      (a) => Math.min(Math.abs(Math.sin(a)), Math.abs(Math.cos(a))) > 0.007,
    );
    const pieces = curve ? 54 : 10;
    const step = w / pieces;
    for (let i = 0; i < pieces; i++) {
      const t = start + i * step;
      const a = (x: number, y: number) => point(t, x, y),
        b = (x: number, y: number) => point(t + step, x, y);
      k.quad(a(-2.11, -0.314), a(2.11, -0.314), b(2.11, -0.314), b(-2.11, -0.314), 0x76757e, Fx.concrete);
      k.quad(a(1.773, -1.613), a(-1.773, -1.613), b(-1.773, -1.613), b(1.773, -1.613), steel, Fx.panel);
      s.airspace.reserve(...toColumn(a(0, 4.74)));
      const open = platforms.some((p) => p.line === line && Math.abs(p.d - (t + step * 0.5)) < (line ? 40 : 26));
      for (const sign of [-1, 1]) {
        const edge = 2.119 * sign;
        const rim = 1.773 * sign;
        const corner = a(edge, -0.314),
          end = b(edge, -0.314);
        const curveA = a(rim, -1.613),
          curveB = b(rim, -1.613);
        if (sign === 1) k.quad(corner, curveA, curveB, end, concrete, Fx.concrete);
        else k.quad(end, curveB, curveA, corner, concrete, Fx.concrete);
        const rail = 0.812 * sign;
        k.rod(a(rail, -0.093), b(rail, -0.093), 0.11, metal, Fx.chrome, 5, 0.11, false);
        k.rod(a(rail, -0.061), b(rail, -0.061), 0.074, 0xaba9a2, Fx.chrome, 5, 0.074, false);
        k.rod(a(edge, -0.354), b(edge, -0.354), 0.146, steel, Fx.panel, 5, 0.146, false);
        if (!open) {
          k.rod(a(edge, 0.977), b(edge, 0.977), 0.061, cream, Fx.panel, 4, 0.061, false);
          k.rod(a(edge, 0.379), b(edge, 0.379), 0.042, steel, Fx.panel, 4, 0.042, false);
        }
      }
    }
    s.flush(931);
  }
}
const toColumn = ([x, y, z]: V): V => [x, z, y];
function support(s: Scenery, track: Track, d: number, roadway = false, water = false) {
  const { x, y, z, angle } = track(d),
    k = s.kit;
  const high = y - 1.564;
  const sides = roadway ? [-6.587, 6.587] : [0];
  k.local(x, 0, z, -angle, () => {
    k.box(0, high - 0.43, 0, roadway ? 14.63 : 5.313, 0.894, 1.978, concrete, Fx.concrete);
    for (const u of sides) {
      const xx = x + u * Math.cos(angle),
        zz = z + u * Math.sin(angle);
      const level = water ? -4.21 : height(xx, zz) - 0.12;
      const radius = water ? 1.913 : roadway ? 0.537 : 0.912;
      const w = water ? 4.471 : roadway ? 1.189 : 2.148;
      const n = water ? 12 : 8;
      k.post(u, level, 0, radius, high - level - 0.694, water ? steel : concrete, Fx.concrete, n, radius * 0.873);
      k.post(u, high - 3.358, 0, radius * 0.88, 2.571, steel, Fx.panel, n, w * 0.766);
      if (roadway) k.rod([u, high - 4.132, 0], [u * 0.467, high - 1, 0], 0.491, concrete, Fx.concrete, 6);
      if (!water) {
        k.post(u, 0, 0, radius * 1.184, 1.701, steel, Fx.panel, n);
        k.post(u, 1.661, 0, radius * 1.203, 0.219, beacon, Fx.lamp, n);
        s.city.solid(xx, zz, w, w, high - level);
        s.view.lamps.lamp(xx, zz, 10, beacon, 0.316);
      } else {
        k.post(u, -3.656, 0, 4.111, 6.391, concrete, Fx.concrete, 12, 3.816);
        k.post(u, 2.681, 0, 3.883, 0.493, signal, Fx.lamp, 12);
        k.post(u, 3.166, 0, 3.837, 1.731, concrete, Fx.stone, 12, 2.187);
      }
    }
  });
}
function piers(s: Scenery) {
  const q = platforms;
  for (let z = -1150; z < 1283; z += 36.115) {
    for (const x of [2110, 2214]) {
      if (
        z > 1267 ||
        canals.some((v) => Math.abs(v - z) < 12.38) ||
        q.some((a) => a.line === 0 && Math.abs(a.x - x) < 25 && Math.abs(a.z - z) < 26)
      )
        continue;
      const d = x > 2162 ? z + 1188 : 2470 + Math.PI * 52 + 1282 - z;
      support(s, riverTrack, d);
    }
    if (Math.round(z * 10) % 4 < 1) s.flush(974);
  }
  for (const d of [14, 43.7, 74]) support(s, expressTrack, d);
  for (const x of expressColumns) support(s, expressTrack, x - 972, false, true);
  for (const x of [1482, 1516]) support(s, expressTrack, x - 972);
  const xs = [...westStreets, ...eastStreets.slice(0, 3)];
  for (let i = 1; i < xs.length; i++) {
    const p = xs[i - 1],
      x = xs[i];
    if (p === 2080) continue;
    for (const d of [0.207, 0.569, 0.883]) support(s, expressTrack, p + (x - p) * d - 972, true);
    s.flush(882);
  }
  for (const x of [2102, 2229]) support(s, expressTrack, x - 972);
  for (let d = 1524; d < 1661; d += 31.122) support(s, expressTrack, d);
  s.flush(1187);
}

function truss(s: Scenery) {
  const k = s.kit;
  const cables = new BridgeCables(s);
  for (const [a, b] of [
    [1046, 1093],
    [1093, 1152],
    [1152, 1372],
    [1372, 1431],
    [1431, 1482],
    [2102, 2229],
  ]) {
    const n = b - a > 190 ? 32 : b - a > 110 ? 18 : 8;
    const w = b - a;
    const high = w * 0.166 + 1.219;
    const c = w > 190 ? 0xdf5745 : w > 100 ? 0x11709b : steel;
    const p = (j: number, offset: number, top = false): V => {
      const x = a + (w * j) / n,
        y = expressTrack(x - 972).y;
      const rise = top ? 5.812 + ((high * 4 * j) / n) * (1 - j / n) : -1.121;
      return [x, y + rise, -179 + offset];
    };
    for (let j = 0; j < n; j++) {
      const r = w > 190 ? 0.836 : 0.531;
      for (const d of [-1, 1]) {
        const l = d * (w > 190 ? 5.841 : 3.721);
        const q = p(j, l, true),
          e = p(j + 1, l, true);
        k.rod(q, e, r, c, Fx.panel, 8, r, false);
        k.rod(p(j, l), p(j + 1, l), 0.561, steel, Fx.panel, 6, 0.561, false);
        cables.add(p(j, l), q, w > 125 ? 0.191 : 0.281, c);
        if (w < 90) cables.add(p(j, l, j % 2 === 0), p(j + 1, l, j % 2 !== 0), 0.239, c);
        k.rod(p(j, 2 * d), p(j, l), 0.331, steel, Fx.panel, 6);
        if (w > 96) k.oval(q[0], q[1] + r, q[2], 0.622, 0.553, 0.611, beacon, Fx.neon, 7, 4);
        if (d === 1) {
          k.rod(q, p(j, -l, true), 0.351, c, Fx.panel, 6);
          k.rod(q, p(j + 1, -l, true), 0.208, c, Fx.panel, 5);
        }
      }
    }
    for (const d of [1, -1]) {
      const l = d * (w > 190 ? 5.841 : 3.721);
      cables.add(p(n, l), p(n, l, true), 0.284, c);
    }
  }
  s.flush(1387);
  for (const start of [2470, 2470 * 2 + Math.PI * 52]) {
    const p = (j: number, offset: number, top = false): V => {
      const { x, y, z, angle } = riverTrack(start + (Math.PI * 52 * j) / 28);
      return [
        x + offset * Math.cos(angle),
        y + (top ? 8 + 17.446 * Math.sin((Math.PI * j) / 28) : -1.322),
        z + offset * Math.sin(angle),
      ];
    };
    for (let j = 0; j < 28; j++) {
      for (const side of [-1, 1]) {
        const d = side * 4.173;
        const a = p(j, d, true),
          b = p(j + 1, d, true);
        k.rod(a, b, 0.593, 0x1a857b, Fx.panel, 7, 0.593, false);
        k.rod(p(j, d), p(j + 1, d), 0.331, steel, Fx.panel, 6, 0.331, false);
        cables.add(p(j, d), a, j % 7 === 0 ? 0.407 : 0.094, 0x236879);
        k.rod(p(j, 0), p(j, d), 0.237, steel, Fx.panel, 5);
        k.oval(a[0], a[1] + 0.593, a[2], 0.451, 0.48, 0.431, 0xffcd62, Fx.lamp, 6, 4);
        if (side > 0) k.rod(a, p(j, -d, true), 0.228, 0x1a857b, Fx.panel, 5);
      }
    }
    for (const j of [0, 3, 25, 28]) support(s, riverTrack, start + (Math.PI * 52 * j) / 28);
  }
  cables.finish();
  s.flush(1167);
}

function stop(s: Scenery, id: number) {
  const q = platforms[id],
    route = transitLines[q.line];
  const { x, y, z } = route.track(q.d);
  const along = q.line === 0,
    sign = along ? -q.side : q.side;
  const n = along ? 6 : 10,
    w = n * 6.24,
    h = y + (along ? 0.778 : 0.977);
  const rotate = along ? -Math.PI / 2 : 0;
  const k = s.kit,
    c = route.color,
    terminal = q.title === "East Terminal";
  k.local(x, h, z, rotate, () => {
    k.box(0, -0.396, 4.367 * sign, w, 0.793, 5.186, concrete, Fx.concrete);
    k.box(0, 0.018, 4.379 * sign, w, 0.058, 5.113, 0xa9a4a1, Fx.tile);
    k.box(0, 0.067, 2.376 * sign, w, 0.041, 0.484, gold, Fx.paint);
    k.box(0, -0.177, 1.736 * sign, w, 0.285, 0.151, c, Fx.panel);
    k.box(0, -0.286, 6.977 * sign, w, 0.32, 0.148, c, Fx.panel);
    for (const i of [-1, 1]) {
      k.box(i * (w / 2 - 0.067), 0.681, 4.367 * sign, 0.103, 1.362, 5.15, steel, Fx.panel);
      k.box(i * (w / 2 - 0.067), 1.373, 4.367 * sign, 0.157, 0.09, 5.16, beacon, Fx.lamp);
    }
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5 - n * 0.5) * 6.24;
      k.box(a, 0.542, 6.873 * sign, 6.237, 1.147, 0.13, steel, Fx.panel);
      k.box(a, 1.163, 6.872 * sign, 6.28, 0.111, 0.184, blue);
      k.box(a, 2.137, 6.624 * sign, 0.23, 4.267, 0.293, blue, Fx.panel);
      k.rod([a, 2.067, 6.614 * sign], [a, 4.373, 3.993 * sign], 0.13, c, Fx.panel, 6);
      if (!terminal) {
        k.box(a, 4.587, 1.617 * sign, 0.248, 0.326, 11.37, steel, Fx.panel);
        k.box(a, 2.285, -3.311 * sign, 0.24, 4.661, 0.292, blue, Fx.panel);
      }
    }
    if (!terminal) {
      k.box(0, 4.796, 1.491 * sign, w + 0.846, 0.332, 11.303, 0xe0dacd, Fx.roof);
      k.box(0, 4.693, 7.169 * sign, w + 0.981, 0.771, 0.264, c, Fx.panel);
      k.box(0, 4.693, -4.07 * sign, w + 0.981, 0.771, 0.264, c, Fx.panel);
      k.box(0, -0.398, -2.94 * sign, w, 0.678, 2.197, steel, Fx.concrete);
      for (const u of [-2.576, 4.223]) k.box(0, 4.311, u * sign, w, 0.11, 0.245, beacon, Fx.lamp);
    }
    for (const d of [-1, 1]) {
      k.local(d * w * 0.316, 0, 6.41 * sign, 0, () => {
        k.box(0, 2.498, 0, 6.181, 2.045, 0.298, blue);
        for (const j of [0, Math.PI]) k.local(0, 2.498, 0, j, () => badge(k, 0, 0, 0.174, 5.944, 1.824, 96 + id));
      });
    }
    if (!terminal && q.title !== "Crown North" && q.title !== "Skyport Shore") {
      for (const u of [-w * 0.361, w * 0.361]) {
        k.post(u, -h, 4.69 * sign, 0.546, h - 0.633, steel, Fx.panel, 8);
        k.post(u, -2.831, 4.69 * sign, 0.513, 2.113, concrete, Fx.concrete, 8, 1.721);
        s.city.solid(x + (along ? -4.69 * sign : u), z + (along ? u : 4.69 * sign), 1.084, 1.084, h);
      }
    }
  });
  s.detail(x, z, 142, (k) =>
    k.local(x, h + 0.051, z, rotate, () => {
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5 - n * 0.5) * 6.24;
        bench(k, u, 0, 5.798 * sign, sign > 0 ? Math.PI : 0);
        const count = (i * 11 + 5 * id) % 4;
        for (let j = 0; j < count; j++) {
          const seed = 4271 + id * 433 + i * 17 + 197 * j;
          k.local(
            u + j * 1.179 - 1.572,
            0,
            (3.577 + 0.311 * Math.sin(seed)) * sign,
            (sign > 0 ? Math.PI : 0) + 0.741 * Math.sin(seed * 0.571),
            () => person(k, seed, "stand"),
          );
        }
        for (let t = 0; t < 8; t++)
          k.box(u + t * 0.78 - 2.73, 0.039, 2.373 * sign, 0.121, 0.071, 0.388, 0xffec77, Fx.paint);
      }
    }),
  );
  if (!terminal) {
    const angle = along ? (sign > 0 ? Math.PI / 2 : -Math.PI / 2) : sign > 0 ? Math.PI : 0;
    const liftX = q.x + (along ? 0 : q.title === "Skyport Shore" ? -6.923 : q.title === "Crown North" ? -5.771 : 5.771);
    const liftZ = q.z + (along ? 5.771 : 0);
    const width = q.title === "Crown North" ? 2.893 : 3.697;
    k.local(liftX, 0, liftZ, angle, () => {
      k.box(0, h * 0.5 + 2, 0, 4.873, h + 4, width, blue, Fx.panel);
      for (const d of [-1, 1]) {
        k.box(2.44 * d, h * 0.5 + 1.684, 0, 0.355, h + 3.368, width + 0.17, steel, Fx.panel);
        k.box(2.439 * d, h * 0.5, 0, 0.456, h - 0.313, width + 0.347, c, Fx.panel);
        k.local(0, 0, width * 0.513 * d, d < 0 ? Math.PI : 0, () => {
          k.front(0, h * 0.5, 0, 3.882, h - 0.086, 0x276287, Fx.glass);
          for (let i = 1; i < Math.floor(h / 4); i++) k.box(0, 4 * i, 0.077, 4.37, 0.19, 0.182, steel, Fx.chrome);
          k.box(0, 4.271, 0.168, 4.98, 2.477, 0.267, c);
          badge(k, 0, 4.271, 0.342, 4.796, 2.249, 96 + id);
          k.box(0, 3.051, 0.711, 5.319, 0.286, 1.719, blue, Fx.panel);
          k.box(0, 2.891, 0.932, 4.411, 0.046, 0.495, beacon, Fx.lamp);
          k.box(0, 1.37, 0.067, 3.429, 2.74, 0.211, 0x8299a5, Fx.chrome);
          k.box(0, 1.37, 0.176, 0.046, 2.74, 0.033, ironBar, Fx.panel);
          k.box(2, 1.17, 0.243, 0.212, 0.312, 0.108, signal, Fx.lamp);
        });
      }
      for (const d of [-1, 1])
        k.local(d * 2.712, 0, 0, (d * Math.PI) / 2, () => {
          if (q.title === "Skyport Shore" && d > 0) {
            k.box(0, 1.408, 0.026, 3.468, 2.819, 0.164, steel, Fx.chrome);
            k.box(0, 1.361, 0.116, 2.981, 2.741, 0.118, 0x8394a2, Fx.chrome);
            k.box(0, 1.361, 0.201, 0.051, 2.741, 0.055, ironBar);
            k.box(1.612, 1.316, 0.132, 0.226, 0.277, 0.124, signal, Fx.lamp);
          }
          k.box(0, 4.218, 0, width + 0.668, 1.733, 0.326, blue, Fx.panel);
          badge(k, 0, 4.223, 0.192, width + 0.524, 1.637, 96 + id);
          k.box(0, 3.279, 0.093, width + 0.674, 0.168, 0.388, beacon, Fx.lamp);
        });
      k.box(0, h + 3.953, 0, 5.386, 0.617, width + 0.724, c, Fx.panel);
      k.box(0, h + 4.33, 0, 5.511, 0.132, width + 0.777, beacon, Fx.lamp);
      k.box(0, h - 0.219, width * 0.5 + 1.497, 4.267, 0.491, 4.587, steel, Fx.concrete);
    });
    s.city.solid(liftX, liftZ, along ? width + 0.233 : 5.32, along ? 5.32 : width + 0.233, h + 4.33);
    s.view.lamps.lamp(q.x, q.z, 13.721, 0xffb675, 0.766);
  }
  s.flush(697);
}

const ironBar = 0x303444;
export function viaduct(s: Scenery) {
  rails(s, 0);
  rails(s, 1);
  piers(s);
  truss(s);
  for (let id = 0; id < platforms.length; id++) stop(s, id);
}
