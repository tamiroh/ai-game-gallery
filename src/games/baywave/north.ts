import { arcadeGlass, brickEnds } from "./brick-arcade";
import { prismHall } from "./prism-hall";
import { liftX, liftZ } from "./coast-route";
import { crossing, prismSites, halfWidth as half, cornerRadius as r } from "./prism-plan";
import { Fx, pick, tone, type V } from "./kit";
import { dice, height, millsSite, TAU } from "./map";
import { cream, iron, lantern, type Scenery } from "./scenery";

const pale = 0xfffbda,
  brick = 0x9c4532,
  navy = 0x273151;
function prism(s: Scenery) {
  const { kit: k, city } = s;
  const { x, z } = crossing;
  const rng = dice(17381);
  for (const { index, angle, x: ox, z: oz, wall, neon: pink, high } of prismSites) {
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
      for (const angle of [Math.PI, Math.PI / 2])
        k.local(0, 0, 0, angle, () => {
          const glass = (left: number, right: number) =>
            k.front(
              (left + right) * 0.5,
              (high + 4.427) * 0.5,
              half,
              right - left,
              high - 4.427,
              wall,
              Fx.window + 19,
              ((right - left) * 9) / (2 * half),
              Math.floor((high - 4.427) / 3.34),
              ((left + half) * 9) / (2 * half),
            );
          if (index === 3 && angle === Math.PI / 2) {
            glass(-half, liftX - 1.791);
            glass(liftX + 1.791, half);
            for (const d of [-1, 1])
              k.box(liftX + d * 1.816, (high + 4.427) * 0.5, half, 0.378, high - 4.427, 0.388, navy, Fx.panel);
            for (let j = 0; j < 14; j++) k.box(liftX, 4.806 + j * 3.328, half, 3.721, 0.115, 0.192, steel, Fx.chrome);
          } else glass(-half, half);
        });
      for (const side of [0, 1]) {
        k.local(0, 0, 0, (-side * Math.PI) / 2, () => {
          const x = ((side ? -1 : 1) * r) / 2;
          const glass = Fx.window + 16 + index * 2;
          k.front(x, (high + 4.427) * 0.5, half, len, high - 4.427, wall, glass, 8, Math.floor((high - 4.427) / 3.44));
          k.box(x, 4.676, half + 0.414, len, 0.463, 1.727, iron);
          k.box(x, 4.784, half + 1.243, len, 0.193, 0.119, pink, Fx.neon);
          for (let j = 0; j < 4; j++) {
            const dx = x + len * (j / 4 - 0.375);
            k.box(dx, 6.161, half + 0.261, len / 4 - 0.146, 2.753, 0.247, iron);
            const label = pick(rng, [0, 3, 10, 12, 15, 16, 17, 18, 19, 20, 22, 24, 29, 39]);
            k.front(dx, 6.161, half + 0.419, len / 4 - 0.398, 2.425, 0xffffff, Fx.sign + label);
            if (j !== 1 + side)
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
        index === 0 ? 0x2c2459 : 0xffffff,
        index === 0 ? Fx.panel : index === 2 ? Fx.marquee : Fx.directory + (index === 1 ? 13 : 9),
        1,
        1,
        0.517,
      );
      for (const y of [7.931, 20.874, high - 0.351]) band(y, 0.192, pink, Fx.neon, 1, 1, 0.721);
      if (index === 3) {
        const slab = (u: number, v: number, w: number, d: number) =>
          k.box((u + w) / 2, high, (v + d) / 2, w - u, 0.557, d - v, wall);
        const a = liftZ - 2.044,
          b = liftZ + 2.044,
          edge = half + 0.191;
        slab(-half + r, -edge, a, edge);
        slab(a, -edge, b, -liftX - 2.061);
        slab(a, -liftX + 2.061, b, edge);
        slab(b, -edge, half, edge);
      } else k.box(r * 0.5, high, 0.0, len, 0.557, half * 2 + 0.382, wall);
      k.box(-half + r * 0.5, high, -r * 0.5, r, 0.556, len, wall);
      k.post(-half + r, high - 0.345, half - r, r, 0.628, wall, Fx.paint, 28);
      if (index !== 3) {
        k.box(0, high + 2.619, 0, 22, 5.213, 22, wall);
        k.post(4, high + 4.54, 0, 0.167, 9.92, iron);
        k.post(4, high + 14.419, 0, 0.184, 0.536, 0xff4b43, Fx.neon);
      }
      for (let n = 0; n < 5; n++) {
        const a = (TAU * (n + 1)) / 24;
        const dx = -half + r - (r + 1.28) * Math.cos(a),
          z = half - r + (r + 1.28) * Math.sin(a);
        k.post(dx, 0, z, 0.146, 4.546, iron);
        k.post(dx, 0.39, z, 0.172, 0.302, 0x5cf9ff, Fx.lamp);
      }
    });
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
  for (const site of prismSites) prismHall(s, site);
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
      const brand = pick(random, [1, 2, 4, 6, 7, 11, 14]);
      brickEnds(s, xx, y, zz, side, i, wall, brand);
      k.local(xx, y, zz, (-side * Math.PI) / 2, () => {
        k.box(0, 1.806, 0, 10.48, 16.62, 18.494, wall, Fx.brick);
        k.front(0, 1.871, 9.292, 9.46, 3.821, 0xffffff, Fx.shop, 1, 1, 0, brand + 1);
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
      city.solid(xx, zz, 18.55, 10.512, 16.821, y - 6.438);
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
  const { x: px, z: pz } = millsSite;
  const py = height(px, pz);
  for (const delta of [-1, 1]) {
    k.post(px, py - 2, pz + delta * 5.472, 3.544, 38 + delta * 5, brick, Fx.brick, 14, 2.431);
    k.post(px, py + 36 + delta * 5, pz + delta * 5.472, 2.671, 0.762, iron, Fx.paint, 14);
  }
  city.solid(px, pz, 7, 17.86, 43);
  s.flush(739);
  arcadeGlass(s);
}
export function north(s: Scenery) {
  prism(s);
  arcade(s);
}
