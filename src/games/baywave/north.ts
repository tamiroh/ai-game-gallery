import { crossing } from "./avenues";
import { Fx, pick, tone, type V } from "./kit";
import { dice, height, TAU } from "./map";
import { bench, cream, foliage, iron, lantern, shrub, vending, wood, type Scenery } from "./scenery";

const pale = 0xfffbda,
  brick = 0x9c4532,
  navy = 0x273151;
function prism(s: Scenery) {
  const { kit: k, city } = s;
  const { x, z } = crossing;
  const rng = dice(17381);
  for (let index = 0; index < 4; index++) {
    const angle = (index * TAU) / 4;
    const ox = x + 34 * Math.cos(angle) - 34 * Math.sin(angle),
      oz = z - 34 * Math.cos(angle) - 34 * Math.sin(angle);
    const wall = [0x376c91, 0x7697b6, 0xad8788, 0x546293][index];
    const pink = [0xfd4379, 0xff8332, 0x2cefe6, 0x7d70ff][index];
    const high = [139, 56, 87, 51][index];
    const half = 19.213;
    const r = 11.367;
    k.local(ox, 0, oz, angle, () => {
      const arc = (a: number, y: number, pad: number): V => [
        -half + r + (r + pad) * Math.sin(a),
        y,
        half - r + (r + pad) * Math.cos(a),
      ];
      const band = (y: number, h: number, color: number, fx: number, cells = 1, rows = 1, pad = 0) => {
        const parts = 18;
        for (let i = 0; i < parts; i++) {
          const a = ((i / parts - 1) * TAU) / 4,
            b = (((i + 1) / parts - 1) * TAU) / 4;
          k.quad(
            arc(a, y, pad),
            arc(b, y, pad),
            arc(b, y + h, pad),
            arc(a, y + h, pad),
            color,
            fx,
            cells / parts,
            rows,
            (i * cells) / parts,
          );
        }
      };
      const len = half * 2 - r;
      k.local(0, 0, 0, Math.PI, () =>
        k.front(0, high * 0.5, half, 2 * half, high, wall, Fx.window + 19, 9, Math.floor(high / 3.34)),
      );
      k.local(0, 0, 0, Math.PI / 2, () =>
        k.front(0, high * 0.5, half, 2 * half, high, wall, Fx.window + 19, 9, Math.floor(high / 3.34)),
      );
      for (const side of [0, 1]) {
        k.local(0, 0, 0, (-side * Math.PI) / 2, () => {
          const x = ((side ? -1 : 1) * r) / 2;
          const glass = Fx.window + 16 + index * 2;
          k.front(x, high * 0.5, half, len, high, wall, glass, 8, Math.floor(high / 3.44));
          k.box(x, 4.676, half + 0.414, len, 0.463, 1.727, iron);
          k.box(x, 4.784, half + 1.243, len, 0.193, 0.119, pink, Fx.neon);
          for (let j = 0; j < 4; j++) {
            const dx = x + len * (j / 4 - 0.381);
            k.box(dx, 6.161, half + 0.261, len / 4 - 0.146, 2.753, 0.247, iron);
            const label = pick(rng, [0, 3, 10, 12, 15, 16, 17, 18, 19, 20, 22, 24, 29, 39]);
            k.front(dx, 6.161, half + 0.419, len / 4 - 0.398, 2.425, 0xffffff, Fx.sign + label);
            k.front(dx, 2.297, half + 0.147, len / 4, 4.54, 0xffffff, Fx.shop, 1, 1, 0, label < 24 ? label + 1 : 20);
            k.box(dx - len * 0.125, 2.316, half + 0.137, 0.201, 4.576, 0.423, 0xb4c6d9, Fx.chrome);
          }
          k.box(x, 14.415, half + 0.213, len, 12.775, 0.611, navy);
          const ads = [34, 22, 15, 16, 39, 21, 24, 19];
          k.front(x, 14.418, half + 0.534, len - 0.46, 12.223, 0xffffff, Fx.sign + ads[2 * index + side]);
          for (let j = 0; j < 6; j++) {
            k.box(
              x + len * (j / 5 - 0.5),
              high * 0.5 + 10.517,
              half + 0.193,
              0.247,
              high - 21,
              0.317,
              0x8bb0be,
              Fx.chrome,
            );
          }
          for (const y of [22.237, high - 2.1]) {
            k.box(x, y, half + 0.191, len, 0.543, 0.45, navy);
            k.box(x, y + 0.27, half + 0.373, len, 0.128, 0.211, pink, Fx.neon);
          }
        });
      }
      band(0, high, wall, Fx.window + 20, 5, Math.floor(high / 3.406));
      band(0.123, 4.318, pale, Fx.shop + ((index + 1) % 8), 3, 1, 0.156);
      band(4.467, 0.416, pink, Fx.neon, 1, 1, 0.689);
      band(4.883, 3.08, 0xffffff, Fx.sign + pick(rng, [15, 19, 20, 21, 34]), 1, 1, 0.348);
      band(
        8,
        12.998,
        0x182043,
        index === 0 || index === 2 ? Fx.marquee : Fx.directory + (index === 1 ? 13 : 9),
        1,
        1,
        0.517,
      );
      for (const y of [7.931, 20.874, high - 0.351]) band(y, 0.192, pink, Fx.neon, 1, 1, 0.721);
      k.box(r * 0.5, high, 0.0, len, 0.557, half * 2 + 0.382, wall);
      k.box(-half + r * 0.5, high, -r * 0.5, r, 0.556, len, wall);
      k.post(-half + r, high - 0.345, half - r, r, 0.628, wall, Fx.paint, 28);
      k.box(0, high + 2.619, 0, 22, 5.213, 22, wall);
      k.post(4, high + 4.54, 0, 0.167, 9.92, iron);
      k.post(4, high + 14.419, 0, 0.184, 0.536, 0xff4b43, Fx.neon);
      for (let n = 0; n < 5; n++) {
        const a = (TAU * (n + 1)) / 24;
        const dx = -half + r - (r + 1.28) * Math.cos(a),
          z = half - r + (r + 1.28) * Math.sin(a);
        k.post(dx, 0, z, 0.146, 4.546, iron);
        k.post(dx, 0.39, z, 0.172, 0.302, 0x5cf9ff, Fx.lamp);
      }
    });
    city.solid(ox, oz, half * 2, half * 2, high);
    city.footprints.push({ x: ox, z: oz, w: half * 2, d: half * 2 });
    const px = x + Math.cos(angle) * 11 - Math.sin(angle) * 11,
      pz = z - Math.sin(angle) * 11 - Math.cos(angle) * 11;
    k.local(px, 0, pz, angle, () => {
      k.post(0, 0, 0, 0.163, 7.137, steel);
      k.post(0, 0, 0, 0.237, 0.813, iron);
      k.box(-3.796, 6.683, 0, 7.621, 0.123, 0.188, steel);
      k.box(-6.716, 6.37, 0, 1.811, 0.795, 0.478, navy);
      k.box(-3.085, 6.091, 0.038, 4.174, 1.317, 0.17, iron);
      k.front(-3.085, 6.091, 0.134, 4.056, 1.226, 0xffffff, Fx.directory);
      k.box(-0.254, 3.612, 0, 0.831, 1.061, 0.447, iron);
      k.front(-0.254, 3.614, 0.229, 0.764, 0.971, 0xffffff, Fx.walker);
      for (let j = 0; j < 3; j++)
        k.rod(
          [-7.24 + j * 0.528, 6.358, 0.229],
          [-7.24 + j * 0.528, 6.358, 0.317],
          0.196,
          [0x36ffac, 0xffb226, 0xff393a][j],
          j === 1
            ? index % 2 === 0
              ? Fx.amberNorth
              : Fx.amberEast
            : (index % 2 === 0) === (j === 0)
              ? Fx.red
              : Fx.signal,
          11,
        );
    });
    city.solid(px, pz, 0.324, 0.324, 7.14);
  }
  s.flush(898);
}
const steel = 0x687184;
function arcade(s: Scenery) {
  const { kit: k, city } = s;
  const x = -583,
    z = -461;
  const random = dice(57128);
  for (const side of [-1, 1]) {
    for (let i = -3; i <= 3; i++) {
      if (i === 0) continue;
      const zz = z + Math.sign(i) * (5.63 + 10.57 * Math.abs(i));
      const xx = x + side * 19.72;
      const y = height(x + side * 10.352, zz);
      const wall = pick(random, [0x934231, 0xbb6a44, 0xa2553d, 0x8a3f36]);
      k.local(xx, y, zz, (-side * Math.PI) / 2, () => {
        k.box(0, 2.806, 0, 10.48, 14.62, 18.494, wall, Fx.brick);
        const brand = pick(random, [1, 2, 4, 6, 7, 11, 14]);
        k.front(0, 1.871, 9.292, 9.46, 3.821, 0xffffff, Fx.shop, 1, 1, 0, brand + 1);
        k.front(0, 7.146, 9.295, 9.676, 5.428, wall, Fx.window + 4, 3, 2);
        k.box(0, 4.023, 9.51, 10.526, 0.561, 0.781, cream);
        k.box(0, 9.824, 0, 10.61, 0.681, 19.018, cream);
        k.box(0, 10.331, 0, 10.67, 0.577, 19.151, navy);
        k.box(
          0,
          3.828,
          10.241,
          10.171,
          0.143,
          2.189,
          pick(random, [0x1d6258, 0xb13329, 0xde9228, 0x285381]),
          Fx.paint,
          0.269,
        );
        k.front(0, 4.223, 10.798, 5.241, 1.932, 0xffffff, Fx.sign + brand);
        for (const side of [-1, 1]) {
          k.box(side * 4.965, 4.924, 9.399, 0.494, 9.827, 0.584, tone(wall, 0.81), Fx.brick);
          k.box(side * 4.965, 0.481, 9.399, 0.639, 0.968, 0.856, cream, Fx.stone);
          lantern(k, side * 4.133, 3.114, 10.918, 0xff9149, 0.317);
        }
      });
      city.solid(xx, zz, 18.55, 10.512, 14.821, y - 4.438);
      city.footprints.push({ x: xx, z: zz, w: 18.55, d: 10.512 });
    }
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const zz = z + side * (10.89 + j * 7.671),
        y = height(x, zz) + 0.236;
      const curve = (t: number): V => [
        x + Math.cos(t * Math.PI) * 9.612,
        y + 6.528 + Math.sin(Math.PI * t) * 3.666,
        zz,
      ];
      for (let i = 0; i < 16; i++) {
        const start = curve(i / 16),
          end = curve((i + 1) / 16);
        k.rod(start, end, 0.174, 0x325052, Fx.paint, 6, 0.174, false);
        if (i % 2 === 1) k.oval(...start, 0.238, 0.377, 0.237, 0xffbb59, Fx.lamp, 8, 4);
      }
      for (const dx of [-9.613, 9.613]) {
        const base = height(x + dx, zz);
        k.post(x + dx, base, zz, 0.169, 6.611 + y - base, 0x325052, Fx.paint, 6);
        k.post(x + dx, base, zz, 0.27, 1.324, iron);
        city.solid(x + dx, zz, 0.443, 0.443, 6.87);
      }
      if (j === 4) {
        k.box(x, y + 8.477, zz, 10.916, 2.882, 0.628, 0x334744);
        for (const a of [0, Math.PI])
          k.local(x, y + 8.477, zz, a, () => k.front(0, 0, 0.341, 10.539, 2.646, 0xffffff, Fx.directory + 4));
      }
      if (j < 4) {
        const next = zz + side * 7.671;
        for (const d of [-1, 1]) {
          const a: V = [x + d * 9.612, y + 6.529, zz],
            b: V = [a[0], height(x, next) + 6.769, next];
          k.rod(a, b, 0.112, iron, Fx.paint, 5);
        }
      }
    }
  }
  const px = x - 43,
    pz = z - 31,
    py = height(px, pz);
  for (const delta of [-1, 1]) {
    k.post(px, py - 2, pz + delta * 5.472, 3.544, 38 + delta * 5, brick, Fx.brick, 14, 2.431);
    k.post(px, py + 36 + delta * 5, pz + delta * 5.472, 2.671, 0.762, iron, Fx.paint, 14);
  }
  city.solid(px, pz, 7, 17.86, 43);
  s.flush(739);
}
function falls(s: Scenery) {
  const { kit: k, city } = s;
  const rng = dice(71179);
  const x = 37,
    z = -756;
  for (let i = -6; i <= 6; i++) {
    const xx = x + i * 5.117,
      zz = z - 7 - 2.8 * rng();
    const h = 8 + 12 * rng();
    k.oval(
      xx,
      h * 0.45,
      zz,
      9.266,
      h * 1.67,
      11.871,
      pick(rng, [0x665654, 0x797375, 0x575669, 0x867774]),
      Fx.stone,
      8,
      6,
      0.168,
      0.082,
      0.134,
      0.681,
    );
    city.solid(xx, zz, 7.55, 8.41, h);
    k.oval(xx, h * 0.97, zz, 9.851, h * 0.722, 8.615, 0x4a863f, Fx.leaf, 9, 5);
  }
  k.box(x, 3.973, z - 2.421, 35.64, 11.598, 5.342, 0x525169, Fx.stone);
  k.box(x, 9.81, z - 1.241, 35.44, 0.223, 3.56, 0x98dada, Fx.glass);
  for (let j = 0; j < 9; j++) {
    const xx = x + (j - 4) * 3.31;
    const t = j * 0.761;
    const strip = (u: number, v: number): V => [
      xx + (v - 0.5) * 3.327,
      9.962 - u * u * 11.275,
      z + 0.554 + (2.336 + 0.853 * Math.cos(t)) * u,
    ];
    for (let i = 0; i < 12; i++)
      k.quad(strip((i + 1) / 12, 0), strip((i + 1) / 12, 1), strip(i / 12, 1), strip(i / 12, 0), 0x77bcce, Fx.cascade);
    k.oval(xx, -1.43, z + 3.18, 5.12, 1.56, 4.96, 0x98daf3, Fx.cascade, 9, 4);
    for (let i = -1; i <= 1; i++)
      k.oval(xx + i * 0.911, -1.276, z + 3.267 + rng() * 2.4, 1.991, 1.862, 2.277, 0x9ee3eb, Fx.cascade, 6, 4);
  }
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const xx = x + sign * (26.471 + rng() * 7.433),
        zz = z + 6.11 * i;
      foliage(k, xx, 0, zz, 7 + 6 * rng(), (i + 7) * 3445 + sign);
      city.solid(xx, zz, 0.726, 0.721, 6);
    }
    const xx = x + sign * 30.8;
    k.box(xx, 3.361, z + 7.116, 8.244, 2.46, 0.573, wood, Fx.deck);
    k.front(xx, 3.403, z + 7.419, 7.822, 2.144, 0xffffff, Fx.directory + 7);
    for (const dx of [-3.31, 3.31]) {
      k.post(xx + dx, 0, z + 7.116, 0.154, 3.341, wood);
      city.solid(xx + dx, z + 7.116, 0.3, 0.3, 3.88);
    }
  }
  s.flush(541);
}
function campus(s: Scenery) {
  const { kit: k, city } = s;
  for (const college of [false, true]) {
    const x = college ? 453 : 173,
      z = college ? -546 : -536;
    const y = height(x, z);
    const wall = college ? brick : 0xf6d3b5;
    k.local(x, y, z, 0, () => {
      k.box(0, 7.341, 0, 66.8, 14.57, 27.581, wall, college ? Fx.brick : Fx.concrete);
      k.box(0, 14.86, 0, 67.854, 0.685, 28.737, pale);
      for (const dir of [0, Math.PI]) {
        k.local(0, 0, 0, dir, () => {
          k.front(0, 7.443, 13.833, 65.3, 13.27, wall, Fx.window + 3, 14, 3);
          k.box(0, 7.112, 16.327, 26.524, 0.668, 6.087, pale);
          k.front(0, 8.452, 16.921, 11.26, 2.78, 0xffffff, Fx.directory + (college ? 11 : 10));
          for (let i = 0; i < 8; i++) {
            const p = (i - 3.5) * 3.471;
            k.post(p, 0.171, 18, 0.466, 6.957, pale, Fx.paint, 10, 0.396);
            k.post(p, 0.06, 18, 0.617, 0.613, steel);
          }
          k.front(0, 2.966, 13.937, 12.824, 5.729, 0x548cad, Fx.glass);
        });
      }
      for (const a of [-1, 1])
        k.local(0, 0, 0, (a * TAU) / 4, () => k.front(0, 7.536, 33.44, 26.672, 13.522, wall, Fx.window + 3, 7, 3));
      const top = college ? 36 : 46;
      k.box(0, top * 0.5, 0, 12.371, top, 12.371, wall, Fx.brick);
      for (let i = 0; i < 4; i++)
        k.local(0, 0, 0, (i * TAU) / 4, () => {
          k.front(0, (top + 8) * 0.5, 6.246, 10.877, top - 22, wall, Fx.window + 4, 3, 4);
          k.rod([0, top - 4, 6.228], [0, top - 4, 6.517], 3.133, pale, Fx.lamp, 24);
          for (let j = 0; j < 12; j++) {
            const a = (j * TAU) / 12;
            k.box(
              Math.sin(a) * 2.564,
              top - 4 + Math.cos(a) * 2.564,
              6.564,
              0.174,
              0.478,
              0.079,
              iron,
              Fx.paint,
              0,
              0,
              -a,
            );
          }
          k.rod([0, top - 4, 6.588], [1.91, top - 5.038, 6.589], 0.121, navy);
          k.rod([0, top - 4, 6.614], [-0.7, top - 2.655, 6.615], 0.164, navy);
        });
      k.box(0, top + 0.238, 0, 13.863, 0.715, 13.866, cream);
      k.post(0, top + 0.614, 0, 9.711, 12.959, 0x29605c, Fx.roof, 4, 0.644);
      k.post(0, top + 13.415, 0, 0.156, 3.61, cream);
      k.post(0, top + 16.794, 0, 0.26, 0.336, 0xff5241, Fx.neon);
    });
    city.footprints.push({ x, z, w: 67, d: 28 });
    city.solid(x, z, 67, 28, 16);
    for (const side of [-1, 1]) {
      city.solid(x, z + 18 * side, 25.62, 0.95, 7);
      for (const sign of [-1, 1]) {
        const xx = x + 24 * sign,
          zz = z + 22 * side;
        shrub(k, xx, 0, zz, 14.63, 0.91, 2.27);
        bench(k, xx, 0, zz + 1.76);
        city.solid(xx, zz + 0.7, 14.51, 3.353, 1.125);
      }
    }
  }
  vending(k, 210, 0, -543, Math.PI / 2);
  s.flush(842);
}
export function north(s: Scenery) {
  prism(s);
  arcade(s);
  falls(s);
  campus(s);
}
