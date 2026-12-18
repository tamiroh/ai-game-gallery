import { Border } from "./flower-hills";
import { Grounds } from "./grounds";
import { Fx, pick, type V } from "./kit";
import { bordersRoute, lawn, trees, wildflowers, type Track } from "./landscape";
import { dice, height, TAU } from "./map";
import { type Scenery } from "./scenery";

const { cos, sin, PI } = Math;
const ink = 0x215364,
  brass = 0xd78e34,
  sugar = 0xfff2cf,
  flame = 0xff9946,
  blush = 0xf04865,
  amber = 0xffd76e,
  foam = 0x93f1f7;
const clear = (tracks: Track[], x: number, z: number, pad: number) => !tracks.some((t) => bordersRoute(t, x, z, pad));

export function westLawn(s: Scenery) {
  const carpet = (a: number, b: number, c: number, d: number, tint?: number) => lawn(s, a, b, c, d, tint);
  carpet(-193, 374, -102.195, 430.55);
  carpet(-215, 405, -193, 430.55);
  carpet(-215, 455.45, -193, 474);
  carpet(-193, 455.45, -102.195, 511, 0x86ae48);
  carpet(-140.81, 511, -102.195, 572);
  carpet(-116.5, 349.2, -102.195, 374);
  carpet(-144, 371.14, -116.5, 374);
  s.flush(655);
}

function sunGate(s: Scenery, t: Track, night: boolean) {
  const end = t.sample.points.findLastIndex((point) => point.x < -134);
  const { x, z, angle } = t.sample(end / (t.sample.points.length - 1));
  const y = height(x, z);
  const g = new Grounds(s, x, z, y);
  const rim = night ? 0x204973 : 0xbe4f35,
    light = night ? foam : amber;
  const width = 4.327;
  const arch = (i: number, d: number, rise = 0): V => [
    cos((PI * i) / 32) * (width + rise),
    3.568 + sin((PI * i) / 32) * (width + rise),
    d,
  ];
  for (const side of [-1, 1]) {
    const dx = side * width * cos(angle),
      dz = -side * width * sin(angle);
    const level = height(x + dx, z + dz) - y;
    g.draw((k) =>
      k.local(0, 0, 0, angle, () => {
        const u = side * width;
        k.post(u, level - 0.36, 0, 0.588, 1.12, 0xb7a58b, Fx.stone, 8, 0.471);
        k.post(u, level + 0.731, 0, 0.513, 0.139, brass, Fx.bronze);
        k.post(u, level + 0.818, 0, 0.254, 2.797 - level, ink, Fx.paint, 8, 0.176);
        k.post(u, 3.225, 0, 0.245, 0.367, brass, Fx.bronze, 8, 0.351);
        for (const dir of [-1, 1]) {
          k.post(u, level + 1.157, 0.237 * dir, 0.038, 1.793 - level, light, Fx.lamp, 5);
          k.rod([u, 2.811, 0.135 * dir], [u * 0.853, 5.705, 0.135 * dir], 0.086, brass, Fx.bronze, 6);
        }
      }),
    );
    g.solid(dx, dz, 0.92, 0.92, 3.547 - level, level);
    g.lamp(dx, dz, 12.26, light, 0.611);
  }
  g.draw((k) =>
    k.local(0, 0, 0, angle, () => {
      for (let j = 0; j < 32; j++) {
        k.rod(arch(j, 0), arch(j + 1, 0), 0.248, rim, Fx.paint, 8, 0.248, false);
        k.rod(arch(j, 0, 0.244), arch(j + 1, 0, 0.244), 0.074, brass, Fx.bronze, 6, 0.074, false);
        k.rod(arch(j, 0, -0.231), arch(j + 1, 0, -0.231), 0.056, light, Fx.lamp, 6, 0.056, false);
        for (const d of [-1, 1]) {
          const p = arch(j + 0.5, d * 0.241);
          k.oval(...p, 0.129, 0.127, 0.119, sugar, Fx.lamp, 6, 4);
        }
        if ((j + 1) % 2 === 0 && j < 31) {
          const length = (j + 1) % 4 === 0 ? 0.976 : 0.632;
          k.rod(arch(j + 1, 0, 0.251), arch(j + 1, 0, length), 0.137, brass, Fx.bronze, 6, 0.037);
          k.oval(...arch(j + 1, 0, length), 0.217, 0.211, 0.212, light, Fx.lamp, 6, 4);
        }
      }
      if (night) {
        const moon = (a: number): V => [-0.552 + 1.416 * sin(a), 6.253 - 1.416 * cos(a), 0];
        for (let j = 0; j < 23; j++) {
          const a = -3.41 + j * 0.224;
          const r = (u: number) => 0.039 + 0.245 * sin((u * PI) / 23);
          k.rod(moon(a), moon(a + 0.224), r(j), sugar, Fx.lamp, 9, r(j + 1), false);
        }
        for (const [x, h, w] of [
          [1.662, 6.26, 0.299],
          [2.346, 5.592, 0.201],
          [0.153, 6.241, 0.412],
          [-2.72, 5.426, 0.261],
        ]) {
          k.rod([x, h, 0], [x, 3.568 + Math.sqrt(width ** 2 - x * x), 0], 0.016, ink, Fx.paint, 4);
          for (let i = 0; i < 4; i++) {
            const a = (TAU * i) / 4;
            k.rod([x, h, 0], [x + w * cos(a), h + 1.62 * w * sin(a), 0], w * 0.331, light, Fx.lamp, 6, 0.007);
          }
        }
      } else {
        k.rod([0, 6.425, -0.141], [0, 6.425, 0.141], 1.361, flame, Fx.lamp, 24);
        for (let j = 0; j < 5; j++) {
          const h = 5.217 + j * 0.246,
            w = Math.sqrt(1.362 ** 2 - (6.425 - h) ** 2);
          for (const d of [-1, 1])
            k.box(0, h, 0.146 * d, w * 2, 0.16 - 0.022 * j, 0.026, j > 2 ? sugar : blush, Fx.paint);
        }
        for (const [x, h, d] of [
          [-1.728, 5.821, 0.26],
          [0.961, 6.578, -0.28],
          [2.266, 5.964, 0.1],
        ]) {
          k.rod([x, h, 0], [x, 3.568 + Math.sqrt(width ** 2 - x * x), 0], 0.014, ink, Fx.paint, 4);
          for (const side of [-1, 1]) {
            k.rod([x, h, d], [x + 0.362 * side, h + 0.297, d], 0.086, sugar, Fx.paint, 6, 0.116);
            k.rod(
              [x + 0.362 * side, h + 0.297, d],
              [x + 0.837 * side, h + 0.382, d - 0.156],
              0.116,
              sugar,
              Fx.paint,
              6,
              0.011,
            );
          }
        }
      }
    }),
  );
  g.finish(581);
}

function verge(s: Scenery, tracks: Track[], west: boolean) {
  const bulb = west ? 0xffbd77 : 0x83f5e8;
  for (const track of tracks) {
    const count = Math.floor(track.sample.distance / 11.372);
    for (let j = 0; j < count; j++) {
      const side = j % 2 ? -1 : 1;
      const { x, z } = track.sample((j + 0.53) / count, side * (track.width * 0.5 + 0.865));
      if (
        west
          ? x <= -213 || x >= -103 || Math.abs(z - 443) < 12.742 || Math.hypot(x + 130, z - 360) < 15.81
          : z < 382 || (z > 425 && z < 473) || z > 488
      )
        continue;
      if (!clear(tracks, x, z, 0.188) || s.city.occupied({ x, z, w: 0.59, d: 0.59 }, 2.83)) continue;
      const y = height(x, z);
      const color = west ? brass : ink;
      const g = new Grounds(s, x, z, y);
      g.draw((k) => {
        k.post(0, -0.224, 0, 0.191, 1.097, ink, Fx.paint, 6, 0.118);
        k.post(0, 0.811, 0, 0.197, 0.093, color, Fx.bronze, 6);
        k.post(0, 0.894, 0, 0.131, 0.42, bulb, Fx.lamp, 6, 0.22);
        k.post(0, 1.287, 0, 0.287, 0.167, color, Fx.paint, 6, 0.082);
      });
      g.solid(0, 0, 0.334, 0.332, 1.37);
      g.lamp(0, 0, 8.659, bulb, 0.427);
    }
  }
  s.flush(263);
}

function slopeFlowers(s: Scenery, tracks: Track[], west: boolean) {
  const beds = new Border();
  const colors = west
    ? [0xff9634, 0xfb4457, 0xffcc47, sugar, 0xfe7778]
    : [0x5677f2, 0x6dd5ef, sugar, 0x8a63df, 0xd591e7];
  const first = west ? -191 : 561,
    last = west ? -105 : 645;
  for (const side of west ? [-1, 1] : [-1]) {
    for (let j = 0; j < 16; j++) {
      const depth = 14.451 + j * 3.331;
      const base = side * depth + 443;
      const z = (x: number) => base + 1.564 * sin((x - first) * 0.109 + j * 0.413) + 0.851 * cos(x * 0.181);
      const width = j % 3 === 1 ? 1.267 : 1.854;
      const color = colors[(j + (side > 0 ? 3 : 0)) % colors.length];
      let start = first;
      for (let i = first; i <= last; i++) {
        const v = z(i);
        if (
          i < last &&
          Math.abs(v - 443) > 13.62 &&
          Math.abs(v - 443) < (west ? 68.14 : 58.133) &&
          clear(tracks, i, v, width * 0.729) &&
          !s.city.occupied({ x: i, z: v, w: 1.23, d: width }, 0.37)
        )
          continue;
        const run = i - start - 1,
          origin = start;
        if (run > 4)
          beds.ribbon(
            s,
            run,
            (u, d) => {
              const x = origin + run * u;
              return [x, z(x) + d];
            },
            width,
            color,
          );
        start = i + 1;
      }
    }
  }
  beds.finish(s);
  s.flush(391);
}

function rest(s: Scenery, tracks: Track[], east: boolean) {
  for (const [i, track] of tracks.entries()) {
    const n = Math.ceil(track.sample.distance / 54);
    for (let j = 0; j < n; j++) {
      const dir = (i + j) % 2 === 0 ? -1 : 1;
      for (const side of [dir, -dir]) {
        const { x, z, angle } = track.sample((j + 0.53) / n, side * (track.width * 0.5 + 1.856));
        if (
          east
            ? z < 381 || (z > 425 && z < 474) || z > 487
            : x < -211 || x > -104.4 || Math.abs(z - 443) < 13.14 || Math.hypot(x + 130, z - 360) < 17.5
        )
          continue;
        if (!clear(tracks, x, z, 1.269) || s.city.occupied({ x, z, w: 2.411, d: 2.411 }, 1.255)) continue;
        const dx = height(x - 1, z) - height(x + 1, z),
          dz = height(x, z - 1) - height(x, z + 1);
        const face = Math.hypot(dx, dz) < 0.123 ? angle - (side * PI) / 2 : Math.atan2(dx, dz);
        const g = new Grounds(s, x, z, height(x, z) + 0.086);
        g.draw((k) => k.box(0, -0.264, 0, 2.961, 0.529, 1.319, 0x99887a, Fx.stone, 0, face));
        g.seat(0, 0, face);
        if ((j + i) % 3 !== 1) g.sitter(0, 0, face);
        break;
      }
    }
  }
}
function westOrchard(s: Scenery, tracks: Track[]) {
  const g = new Grounds(s, 0, 0);
  const r = dice(947516);
  const cedars = [];
  for (let i = 0; i < 228; i++) {
    const x = -212 + 105 * r(),
      z = 376 + 192 * r();
    if (
      Math.abs(z - 443) < 14.53 ||
      (x < -190 && (z < 407 || z > 471)) ||
      (z > 509 && x < -138) ||
      (Math.abs(z - 443) < 28 && x > -142) ||
      !clear(tracks, x, z, 2.15)
    )
      continue;
    if (s.city.occupied({ x, z, w: 5, d: 5 }, 1.084)) continue;
    const h = 5.01 + r() * 4.68;
    if (x < -176 || (z > 530 && r() < 0.616)) cedars.push({ x, z, h: h + 0.427 });
    else g.tree(x, z, h, pick(r, [2, 5, 4, 0, 3, 5]));
    if (r() < 0.316) wildflowers(s, x, z, 1.531, i + 6614, 0.514);
  }
  trees(s, cedars, 53393);
  g.finish(522);
}

export function slopeGardens(s: Scenery, west: Track[], east: Track[]) {
  sunGate(s, west[0], false);
  sunGate(s, west[1], true);
  rest(s, west, false);
  rest(s, east, true);
  verge(s, west, true);
  verge(s, east, false);
  westOrchard(s, west);
  slopeFlowers(s, west, true);
  slopeFlowers(s, east, false);
}
