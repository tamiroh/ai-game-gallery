import { parasol, pennant } from "./beach";
import { ship } from "./harbor";
import { Fx, pick, type V } from "./kit";
import { person } from "./life";
import { dice, TAU } from "./map";
import { bench, cream, foliage, iron, palm, railColor, shrub, vending, wood, type Scenery } from "./scenery";
import { waterLevel } from "./water";

const ivory = 0xfffce7,
  ocean = 0x006d89,
  teal = 0x05aaa9,
  glass = 0x35669a,
  gold = 0xff963f;
function canopy(s: Scenery, x: number, z: number, angle: number) {
  const { kit: k, city } = s;
  k.local(x, 0, z, angle, () => {
    const peaks = [9.68, 4.8, 8.4, 4.31];
    for (let i = 0; i < 4; i++) {
      const u = i % 2 ? 1 : -1,
        v = i < 2 ? 1 : -1;
      const px = x + u * 8 * Math.cos(angle) + v * 6 * Math.sin(angle);
      const pz = z + v * 6 * Math.cos(angle) - u * 8 * Math.sin(angle);
      const h = peaks[i];
      k.post(8 * u, 0, 6 * v, 0.156, h + 0.42, ivory, Fx.paint, 8, 0.091);
      k.post(8 * u, 0, 6 * v, 0.237, 1.036, teal);
      k.oval(8 * u, h + 0.472, 6 * v, 0.316, 0.314, 0.311, 0xffd782, Fx.lamp);
      city.solid(px, pz, 0.383, 0.384, h + 0.41);
    }
    const pos = (a: number, b: number): V => {
      const u = 2 * a - 1,
        v = 1 - 2 * b;
      const y = (peaks[0] * (1 - a) + peaks[1] * a) * (1 - b) + (peaks[2] * a + peaks[3] * (1 - a)) * b;
      return [8 * u * (1 - 0.143 * (1 - v * v)), y - 0.57 * (2 - u * u - v * v), 6 * v * (1 - 0.218 * (1 - u * u))];
    };
    const n = 12;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const a = pos(i / n, j / n),
          b = pos((i + 1) / n, j / n),
          c = pos((i + 1) / n, (j + 1) / n),
          d = pos(i / n, (j + 1) / n);
        const color = j === 0 || j === n - 1 ? teal : ivory;
        k.quad(a, b, c, d, color);
        k.quad(d, c, b, a, color);
        if (i === 0) k.rod(a, d, 0.041, 0xffdda6, Fx.lamp, 4, 0.041, false);
        if (i === n - 1) k.rod(c, b, 0.041, 0xffdda6, Fx.lamp, 4, 0.041, false);
      }
  });
}
function club(s: Scenery) {
  const { kit: k, city } = s;
  const x = 621,
    z = 215;
  s.view.lamps.lamp(x, z + 15, 18, 0x74efff, 0.688);
  k.local(x, 0, z, 0, () => {
    k.box(0, 0.024, 0, 44.797, 0.123, 35.214, 0xc19777, Fx.deck);
    k.box(0, 4.45, 0, 34.73, 8.841, 22.13, glass, Fx.glass);
    k.box(0, 0.684, 0, 35.138, 1.237, 22.737, ivory, Fx.panel);
    k.box(0, 4.561, 0, 38.219, 0.677, 25.2, ivory);
    k.box(0, 4.362, 0, 38.32, 0.19, 25.36, ocean);
    for (const side of [-1, 1]) {
      for (let i = -7; i <= 7; i++) {
        k.box(2.431 * i, 4.41, side * 11.197, 0.124, 8.719, 0.33, ivory);
        if (i !== 0 && Math.abs(i) % 3 !== 0)
          k.front(2.431 * i - 1.215, 2.617, side * 11.075, 2.286, 2.81, 0xffffff, Fx.window + 8);
      }
      for (let j = -4; j <= 4; j++) k.box(side * 17.426, 4.467, j * 2.613, 0.268, 8.712, 0.13, ivory);
      k.box(0, 5.565, side * 12.479, 37.911, 0.107, 0.082, railColor);
      for (let j = -16; j <= 16; j++) k.post(j * 1.163, 4.815, side * 12.476, 0.034, 0.746, iron, Fx.paint, 4);
    }
    k.box(0, 2.143, 11.685, 5.532, 4.122, 1.671, ocean);
    for (const side of [-1, 1]) {
      k.box(1.219 * side, 1.981, 12.55, 2.206, 3.726, 0.059, glass, Fx.glass);
      k.box(side * 0.243, 1.771, 12.626, 0.054, 1.216, 0.148, cream);
    }
    k.box(0, 5.574, 13.079, 16.763, 3.22, 0.712, ocean);
    k.front(0, 5.575, 13.454, 16.371, 2.988, 0xffffff, Fx.directory + 14);
    k.box(0, 7.205, 13.361, 16.7, 0.102, 0.183, 0x65f7ed, Fx.neon);
    k.box(0, 8.997, 0, 37.717, 0.575, 24.482, ivory);
    for (let j = -1; j <= 1; j++) {
      const origin = 11.796 * j;
      const height = 16 - j * 3;
      const arch = (t: number, u: number): V => {
        const w = 1 - t * 0.68;
        return [origin + 6 * w * u, 9.221 + height * t * t + 3.142 * w * (1 - u * u), 12.986 - 25.836 * t];
      };
      for (let i = 0; i < 18; i++) {
        for (let m = 0; m < 9; m++) {
          const a = m / 4.5 - 1,
            b = (m + 1) / 4.5 - 1;
          const p = arch(i / 18, a),
            q = arch(i / 18, b),
            r = arch((i + 1) / 18, b),
            t = arch((i + 1) / 18, a);
          k.quad(p, q, r, t, ivory);
          k.quad(t, r, q, p, ocean);
          if (m === 0) k.rod(p, t, 0.103, railColor, Fx.lamp, 5, 0.103, false);
          if (m === 8) k.rod(r, q, 0.107, ivory, Fx.lamp, 5, 0.107, false);
        }
        const p = arch(i / 18, -1),
          q = arch((i + 1) / 18, -1);
        k.rod(p, [p[0], 9, p[2]], 0.091, ivory, Fx.paint, 6);
        k.quad(p, q, [q[0], 9, q[2]], [p[0], 9, p[2]], glass, Fx.glass);
      }
      const top = arch(1, 0);
      k.post(origin, 9, top[2], 0.211, top[1] - 8.88, ivory);
      pennant(k, origin, top[1], top[2], j === 1 ? ocean : gold, 1.35);
    }
    for (const sign of [-1, 1]) {
      for (const d of [8.293, 15.66]) {
        const px = d * sign;
        k.local(px, 0.086, 15.213, 0, () => {
          parasol(k, d < 9 ? ocean : teal, 2.861, 1.939);
          k.post(0, 0.914, 0, 0.947, 0.118, wood, Fx.deck, 12);
          for (let j = 0; j < 4; j++) {
            const a = (j * TAU) / 4;
            const x = 1.214 * Math.cos(a),
              z = 1.214 * Math.sin(a);
            k.post(x, 0, z, 0.087, 0.554, railColor);
            k.post(x, 0.545, z, 0.321, 0.094, ivory);
          }
        });
        city.solid(x + px, z + 15.21, 1.7, 1.77, 1.1);
      }
    }
    vending(k, 19.3, 0.1, 9.115, 0, true);
    k.local(-11.63, 0.084, 14.76, -0.534, () => person(k, 1363, "stand"));
    k.local(-11.153, 0.084, 13.77, 2.573, () => person(k, 8661, "stand"));
  });
  city.solid(x, z, 35.154, 22.795, 16.36);
  city.solid(x, z + 11.563, 5.576, 1.992, 5.717);
  city.footprints.push({ x, z, w: 36.11, d: 23.8 });
  s.flush(854);
}
function wave(s: Scenery) {
  const { kit: k, city } = s;
  const x = 621,
    z = 275;
  s.view.lamps.lamp(x, z, 23, 0x4dd7ff, 0.924);
  k.post(x, 0, z, 11.056, 0.614, 0xd6c4ac, Fx.stone, 48);
  k.post(x, 0.611, z, 10.413, 0.075, 0x55dbdb, Fx.glass, 48);
  k.post(x, 0.652, z, 4.586, 0.481, ocean, Fx.stone, 32);
  k.post(x, 1.116, z, 4.183, 0.214, ivory, Fx.lamp, 32);
  for (let j = 0; j < 3; j++) {
    k.local(x, 1.321, z, (j * TAU) / 3, () => {
      const turn = (t: number, side: number): V => {
        const a = 1.951 * t;
        const r = 2 + 3.5 * t + 0.351 * side;
        const width = Math.sin(t * Math.PI) ** 0.74;
        return [r * Math.cos(a), t * (10 + 2 * j) - 6.17 * t ** 9 + side * width * 2.441, r * Math.sin(a)];
      };
      for (let i = 0; i < 27; i++) {
        const a = turn(i / 27, -1),
          b = turn(i / 27, 1),
          p = turn((i + 1) / 27, -1),
          q = turn((i + 1) / 27, 1);
        const c = [ocean, gold, teal][j];
        k.quad(a, b, q, p, c, Fx.chrome);
        k.quad(p, q, b, a, c, Fx.chrome);
        k.rod(b, q, 0.123, ivory, Fx.lamp, 6, 0.124, false);
      }
    });
  }
  for (let i = 0; i < 38; i++) {
    const a = (i * TAU) / 38;
    const dx = x + 9.75 * Math.cos(a),
      dz = z + 9.75 * Math.sin(a);
    k.post(dx, 0.564, dz, 0.237, 0.182, i % 2 ? 0xb3fff5 : 0x3fc7ff, Fx.neon);
    k.post(dx, 0.721, dz, 0.051, 1.134 + 0.387 * Math.sin(4 * a), 0xaefff9, Fx.lamp, 5, 0.027);
  }
  city.solid(x, z, 18.67, 18.67, 1.3);
  for (let j = 0; j < 8; j++) {
    const a = (TAU * j) / 8;
    const h = 16.526;
    const px = x + Math.sin(a) * h,
      pz = z + Math.cos(a) * h;
    bench(k, px, 0, pz, Math.PI + a);
    city.solid(px, pz, 1.78, 1.539, 1.08);
  }
  s.flush(672);
}
function yachts(s: Scenery) {
  const { kit: k } = s;
  const rng = dice(41180);
  for (let i = 0; i < 4; i++) {
    const z = 214 + 22 * i;
    k.box(545, -1.067, z, 21.993, 0.734, 1.978, 0xab7a4d, Fx.deck);
    for (let j = 0; j < 5; j++) {
      k.post(534.31 + j * 5.096, -3.381, z, 0.147, 3.27, iron);
      k.post(534.31 + j * 5.096, -0.11, z, 0.181, 0.137, ivory, Fx.lamp);
    }
    for (const side of [-1, 1]) {
      const pz = z + side * 4.795;
      const l = 11.223 + 4.679 * rng();
      const color = pick(rng, [0xe55846, 0x2957ae, 0x3dc4bd, 0xffb849]);
      k.local(544, waterLevel, pz, side < 0 ? Math.PI : 0, () => {
        ship(k, l, color, true);
        k.rod([0, l * 1.143, 0], [l * 0.438, l * 0.183, 0.106], 0.031, iron, Fx.wire, 4);
        k.rod([0, l * 1.143, 0], [-l * 0.436, l * 0.173, -0.117], 0.031, iron, Fx.wire, 4);
        pennant(k, 0, l * 1.173 - 2.83, 0, color, 0.887);
      });
      k.rod([550, -0.414, pz], [553, -0.528, z], 0.044, cream, Fx.paint, 5);
    }
  }
  s.flush(679);
}
function park(s: Scenery) {
  const { kit: k, city } = s;
  const rng = dice(1579);
  const clusters = [
    [677, 215],
    [677, 275],
    [621, 299],
    [572, 299],
    [571, 215],
  ];
  for (const [x, z] of clusters) {
    const size = z === 299 ? 13.78 : 24.7;
    k.flat(x, 0.026, z, 23.55, size, 0x72ae53, Fx.grass);
    for (let i = 0; i < 7; i++) {
      const px = x + (rng() - 0.5) * 18,
        pz = z + (rng() - 0.5) * size * 0.777;
      const h = 4.73 + 4.649 * rng();
      foliage(k, px, 0.043, pz, h, i + 299 * (z + 8 * x), i === 4);
      city.solid(px, pz, 0.348, 0.348, h * 0.5);
    }
    for (const side of [-1, 1]) {
      const pz = z + (size * 0.5 - 1.36) * side;
      k.box(x, 0.206, pz, 20, 0.453, 1.883, 0xbf6951, Fx.brick);
      for (let j = -6; j <= 6; j++) {
        shrub(k, x + j * 1.462, 0.439, pz, 2.2, 1.026, 1.974);
        for (let n = 0; n < 3; n++) {
          k.oval(
            x + j * 1.536 + rng(),
            1.093 + rng() * 0.331,
            pz + rng() - 0.5,
            0.589,
            0.417,
            0.631,
            pick(rng, [0xefd658, 0xff4a8b, 0xfff6da]),
            Fx.leaf,
            5,
            3,
          );
        }
      }
      city.solid(x, pz, 20, 1.897, 0.892);
    }
    s.flush(468);
  }
  for (const x of [561.671, 581.339, 599.427, 641.983]) {
    for (const z of [235.241, 254.527]) {
      k.post(x, 0, z, 1.294, 0.419, ivory, Fx.stone, 12);
      palm(k, x, z, 7.69 + 3.71 * rng(), Math.floor(rng() * 36462));
      city.solid(x, z, 1.715, 1.631, 1.635);
    }
  }
  k.box(570, -0.036, 245, 27.63, 0.201, 26.413, 0xd09666, Fx.deck);
  for (const sign of [-1, 1]) {
    canopy(s, 571, 245 + sign * 8.857, sign > 0 ? 0 : Math.PI);
    s.view.lamps.lamp(571, 245 + sign * 8.857, 12, 0xffcd88, 0.76);
    for (let j = 0; j < 3; j++) {
      const x = 561 + j * 8,
        z = 245 + sign * 9;
      bench(k, x, 0.066, z, -1.26);
      city.solid(x, z, 1.143, 2.24, 1.28);
    }
    k.local(569, 0.074, 245 + sign * 4.716, sign * 1.761, () => person(k, 1648 + sign, "stand"));
    k.local(567, 0.074, 245 + sign * 5.14, -sign * 1.431, () => person(k, 272 + sign, "stand"));
    for (let i = 0; i < 3; i++) {
      const x = 606.763 + i * 13.56,
        z = 245 + sign * 8.025;
      pennant(k, x, 0.04, z, i === 1 ? gold : teal, 1.278);
      city.solid(x, z, 0.111, 0.111, 4.421);
    }
  }
  k.local(559, 0.043, 243, 1.233, () => person(k, 8389, "stand"));
  s.flush(653);
}
export function promenade(s: Scenery) {
  club(s);
  wave(s);
  yachts(s);
  park(s);
}
