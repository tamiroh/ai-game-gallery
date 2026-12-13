import { canopy, lattice } from "./timber";
import { Fx, pick, tone, type V } from "./kit";
import { dice, height, springs, TAU } from "./map";
import { bench, cream, foliage, iron, lantern, shrub, type Scenery } from "./scenery";
import { person } from "./citizens";
import { pot, notice } from "./architecture";
import { Vapour } from "./steam";
import { bamboo, fountain, stoneLamp } from "./bamboo";

const { x: ox, z: oz } = springs,
  base = height(ox, oz);
const wood = 0x885033,
  cedar = 0x66352a,
  charcoal = 0x372d3c,
  tile = 0x354153,
  brass = 0xf9b257,
  green = 0x617939;
function basin(s: Scenery, vapour: Vapour, x: number, z: number, w: number, d: number, seed: number, foot = false) {
  const k = s.kit,
    r = dice(seed);
  k.local(x, base, z, 0, () => {
    k.box(0, 0.033, 0, w + 1.47, 0.338, d + 1.414, 0x4c4741, Fx.stone);
    k.box(0, 0.22, 0, w, 0.213, d, 0x387768, Fx.bath);
    for (const sign of [-1, 1]) {
      if (foot && sign === 1) {
        for (let j = 0; j < 4; j++)
          k.box(0, 0.46, d * 0.5 + j * 0.214, w + 0.68, 0.121, 0.203, j % 2 ? 0xd49864 : 0xbb8259, Fx.deck);
        for (let j = -3; j <= 3; j++) k.box(j * 2, 0.216, d * 0.5 + 0.317, 0.172, 0.446, 0.614, cedar);
        for (const q of [-4.1, 3.4]) {
          k.oval(q, 0.606, d * 0.5 + 0.364, 0.76, 0.202, 0.575, 0xffdbc1, Fx.paint, 9, 6, 0, q, 0, 0.419);
          k.post(q + 0.66, 0.537, d * 0.5 + 0.326, 0.267, 0.364, wood, Fx.deck, 12, 0.302);
          k.post(q + 0.66, 0.894, d * 0.5 + 0.326, 0.276, 0.013, charcoal, Fx.paint, 12);
          for (let i = 0; i < 2; i++)
            k.post(q + 0.66, 0.579 + i * 0.232, d * 0.5 + 0.326, 0.308, 0.039, iron, Fx.paint, 12);
        }
      } else {
        k.box(0, 0.328, sign * (d * 0.5 + 0.212), w + 0.811, 0.33, 0.62, 0x605454, Fx.stone);
        for (let j = 0; j < Math.ceil(w); j++) {
          const u = j - w * 0.5 + 0.439;
          const h = 0.649 + r() * 0.994;
          k.oval(
            u,
            0.197,
            sign * d * 0.5,
            h * 1.617,
            h,
            h * 1.216,
            pick(r, [0x635853, 0x777570, 0x484749]),
            Fx.stone,
            7,
            5,
            0.36 * r(),
            r() * TAU,
            0.411 * r(),
            0.662,
          );
        }
      }
      k.box(sign * (w * 0.5 + 0.138), 0.328, 0, 0.624, 0.341, d + 0.085, 0x69625c, Fx.stone);
      for (let j = 0; j < d; j++) {
        const h = 0.746 + 1.43 * r();
        k.oval(
          sign * (w * 0.5 + 0.123),
          0.303,
          j + 0.53 - d * 0.5,
          h,
          h,
          h * 1.293,
          pick(r, [0x64636a, 0x706560, 0x514d51]),
          Fx.stone,
          8,
          5,
          r() * 0.136,
          r() * TAU,
          r() * 0.218,
          0.581,
        );
      }
    }
    for (let j = 0; j < 18; j++) {
      const x = (r() - 0.5) * w * 0.837,
        v = (r() - 0.5) * d * 0.793;
      k.oval(x, 0.332, v, 0.181, 0.144, 0.184, 0xffb516, Fx.paint, 8, 5);
      k.oval(x + 0.04, 0.401, v, 0.112, 0.031, 0.05, green, Fx.leaf, 6, 4, 0, 1.714);
    }
  });
  vapour.add(x, base + 0.38, z, 2.641, 63, w * 0.931, d * 0.993);
  s.city.solid(x, z, w + 0.956, d + 1.235, 0.742);
  s.flush(231);
}

function inn(
  s: Scenery,
  x: number,
  z: number,
  angle: number,
  w: number,
  d: number,
  levels: number,
  seed: number,
  main = false,
) {
  const k = s.kit,
    r = dice(seed);
  const wall = pick(r, [0xedd8ad, 0xffe2bc, 0xdebd99, 0xe6d3ae]);
  const post = pick(r, [wood, cedar, 0x6c432e, 0x543633]);
  const roof = pick(r, [tile, 0x41414b, 0x3e5360, 0x3e3b43]);
  const paint = pick(r, [0x1f405b, 0xb33d31, 0x7c3443, 0x2d625b, 0x79362c]);
  const h = 3.633 * levels;
  k.local(x, base, z, angle, () => {
    k.box(0, h * 0.5, 0, w, h, d, wall, Fx.panel);
    k.box(0, 0.481, 0, w + 0.294, 1.023, d + 0.293, 0x514845, Fx.stone);
    for (let level = 0; level < levels; level++) {
      const floor = level * 3.633;
      k.box(0, floor + 3.412, 0, w + 0.549, 0.267, d + 0.473, post);
      k.box(0, floor + 3.155, 0, w + 0.241, 0.082, d + 0.217, cedar);
      for (let j = 0; j < 4; j++)
        k.local(0, floor, 0, j * TAU * 0.25, () => {
          const width = j % 2 ? d : w,
            z = (j % 2 ? w : d) * 0.5;
          const count = Math.max(2, Math.round(width / 3.413));
          const bay = width / count;
          for (let i = 0; i <= count; i++) {
            const u = bay * i - width * 0.5;
            k.box(u, 1.711, z + 0.056, 0.227, 3.531, 0.216, post);
            if (i === count) continue;
            const a = u + bay * 0.5;
            const entrance = j === 0 && level === 0 && Math.abs(a) < bay * 0.679;
            const lit = entrance || r() > 0.347;
            const height = level === 0 ? 2.457 : 1.954;
            const y = level === 0 ? 1.524 : 1.784;
            if (j === 0 || main || (j === 2 && level === 1))
              lattice(k, a, y, z + 0.074, bay - 0.476, height, lit, cedar);
            else {
              k.box(a, y, z + 0.034, bay - 0.332, height, 0.176, cedar);
              k.front(
                a,
                y,
                z + 0.131,
                bay - 0.537,
                height - 0.186,
                lit ? 0xd27541 : 0x7f6956,
                lit ? Fx.lamp : Fx.glass,
              );
              for (let t = -1; t <= 1; t++) k.box(a + t * bay * 0.21, y, z + 0.151, 0.064, height, 0.086, post);
            }
            if (!level && j === 0) {
              const curtain = entrance ? paint : tone(paint, 0.726);
              for (let p = 0; p < 3; p++) {
                const xx = a + ((p - 1) * (bay - 0.337)) / 3;
                k.box(xx, 2.641, z + 0.381, bay / 3 - 0.138, 0.901, 0.025, curtain);
                k.front(xx, 2.332, z + 0.395, bay / 3 - 0.14, 0.021, cream);
                if (p === 1) {
                  k.ring(xx, 2.702, z + 0.405, 0.196, 0.022, cream, Fx.paint, 12);
                  k.box(xx, 2.699, z + 0.414, 0.151, 0.155, 0.017, cream, Fx.paint, 0, 0, 0.785);
                }
              }
              k.box(a, 0.127, z + 0.441, bay - 0.313, 0.199, 0.887, 0xb08960, Fx.deck);
              if (i % 2 === 0) {
                k.box(u, 2.986, z + 0.68, 0.093, 0.094, 1.442, cedar);
                lantern(k, u, 2.342, z + 1.059, i % 4 ? 0xffac51 : 0xff503a, 0.418);
              }
            }
          }
          if (level && (main || j === 0 || j === 2)) {
            k.box(0, 0.169, z + 0.521, width + 0.717, 0.171, 1.174, post);
            for (let i = 0; i < width / 0.312; i++)
              k.box(i * 0.312 - width * 0.5, 0.702, z + 0.968, 0.078, 0.911, 0.073, post);
            k.box(0, 1.174, z + 0.97, width + 0.36, 0.139, 0.184, cedar);
            k.box(0, 0.505, z + 0.974, width + 0.44, 0.075, 0.146, post);
          }
        });
      if (!level) {
        k.box(0, 3.222, d * 0.5 + 0.769, w + 1.677, 0.174, 2.284, roof, Fx.roof, 0.195);
        for (let j = -1; j <= 1; j += 2)
          k.box(j * (w * 0.5 - 0.092), 1.592, d * 0.5 + 1.514, 0.165, 3.354, 0.166, post);
      }
    }
    canopy(k, w + 3.144, d + 3.572, h, 2.676 + levels * 0.276, roof);
    if (main) {
      k.box(0, 5.517, d * 0.5 + 1.561, 11.879, 2.251, 0.423, cedar);
      k.front(0, 5.517, d * 0.5 + 1.822, 11.451, 1.991, 0xffffff, Fx.outing + 3);
      k.box(0, 6.671, d * 0.5 + 1.619, 12.567, 0.219, 1.497, roof, Fx.roof);
      for (const sign of [-1, 1]) {
        k.box(sign * 6.332, 3.243, d * 0.5 + 2.791, 0.491, 6.48, 0.479, cedar);
        k.box(0, 6.593, d * 0.5 + 2.769, 14.27, 0.421, 0.662, cedar);
        lantern(k, sign * 5.473, 4.719, d * 0.5 + 2.772, 0xff6138, 0.682);
        k.post(sign * 5.473, 5.57, d * 0.5 + 2.77, 0.031, 1, wood);
      }
      k.local(0, 6.64, d * 0.5 + 1.76, 0, () => canopy(k, 15.219, 4.196, 0, 1.737, roof));
    }
    for (const sign of [-1, 1]) {
      pot(k, sign * (w * 0.5 - 1.21), 0.088, d * 0.5 + 1.464, 1.537, seed + sign, true);
      if (!main) stoneLamp(k, sign * (w * 0.5 - 1.014), d * 0.5 + 2.307, 0.042, 1.88);
    }
  });
  const turn = Math.abs(Math.sin(angle)) > 0.5;
  const building = { x, z, w: turn ? d : w, d: turn ? w : d };
  s.city.footprints.push(building);
  s.city.solid(x, z, building.w + 0.723, building.d + 0.722, h + 1.977);
  const front = (u: number, v: number) => ({
    x: x + u * Math.cos(angle) + v * Math.sin(angle),
    z: z + v * Math.cos(angle) - u * Math.sin(angle),
  });
  if (main) {
    for (const sign of [-1, 1]) {
      const p = front(sign * 6.332, d * 0.5 + 2.791);
      s.city.solid(p.x, p.z, 0.498, 0.498, 6.98);
    }
  }
  const p = front(0, d * 0.5 + 1.091);
  s.city.solid(p.x, p.z, turn ? 2.302 : w + 0.19, turn ? w + 0.19 : 2.302, 1.319);
  s.view.lamps.lamp(p.x, p.z, 16, 0xff9d4d, 0.762);
  s.flush(415);
}

function bathStreet(s: Scenery) {
  const k = s.kit;
  const path = (x: number, z: number, w: number, d: number, h: number) => {
    k.flat(ox + x, base + h, oz + z, w, d, 0x88746d, Fx.tile);
    for (const sign of [-1, 1]) {
      if (d > w)
        k.flat(ox + x + (w / 2 - 0.272) * sign, base + h + 0.006, oz + z, 0.256, d - 0.021, 0xc6a88a, Fx.stone);
      else k.flat(ox + x, base + h + 0.006, oz + z + (d / 2 - 0.272) * sign, w - 0.021, 0.254, 0xc6a88a, Fx.stone);
    }
  };
  path(0, 9.273, 23.313, 54.528, 0.023);
  path(0, -11.383, 151.994, 13.65, 0.012);
  path(0, 3.981, 159.963, 7.513, 0.019);
  path(0, 28.67, 164.1, 7.31, 0.011);
  path(0, 35, 19.51, 6.197, 0.029);
  path(0, -23, 18.111, 10, 0.013);
  k.local(ox, base, oz, 0, () => {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const x = side * 8.944,
          z = -14 + i * 9.614;
        k.post(x, 0, z, 0.127, 4.711, cedar);
        k.post(x, 0, z, 0.218, 0.773, iron);
        for (const y of [0.757, 1.21, 4.464]) k.post(x, y, z, 0.147, 0.121, brass, Fx.chrome);
        k.box(x - side * 0.634, 4.482, z, 1.944, 0.126, 0.123, cedar);
        k.box(x - side * 1.481, 3.38, z, 0.938, 1.76, 0.871, wood);
        k.box(x - side * 1.481, 3.38, z, 0.946, 1.577, 0.886, 0xffa547, Fx.lamp);
        for (const a of [-1, 1])
          for (const b of [-1, 1]) k.box(x - side * 1.481 + 0.443 * a, 3.38, z + 0.418 * b, 0.074, 1.712, 0.074, cedar);
        k.post(x - side * 1.481, 4.271, z, 0.936, 0.246, tile, Fx.paint, 4, 0.486);
        s.city.solid(ox + x, oz + z, 0.323, 0.321, 4.773);
        s.view.lamps.lamp(ox + x - side * 1.382, oz + z, 15.45, 0xff8743, 0.77);
        if (i === 0) continue;
        const start = z - 9.614;
        const point = (f: number): V => [x, 4.581 - 0.869 * Math.sin(f * Math.PI), start + 9.614 * f];
        for (let j = 0; j < 12; j++) {
          k.rod(point(j / 12), point((j + 1) / 12), 0.014, charcoal, Fx.wire, 4, 0.014, false);
          if (j % 2 === 1) {
            const [x, y, z] = point(j / 12);
            k.post(x, y - 0.268, z, 0.018, 0.272, cedar);
            lantern(k, x, y - 0.542, z, j % 4 === 3 ? 0xff5946 : 0xffcd7c, 0.276);
          }
        }
      }
      for (let i = 0; i < 3; i++) {
        const x = side * 6.941,
          z = 13.467 + i * 4.261;
        k.box(x, 0.167, z, 0.864, 0.361, 0.698, 0x74635d, Fx.stone);
        k.post(x, 0.249, z, 0.046, 3.46, cedar);
        k.box(x, 3.534, z - 0.682, 0.092, 0.079, 1.484, cedar);
        const color = i === 2 ? 0xb2442e : 0x214052;
        for (const turn of [-1, 1])
          k.local(x, 0, z - 0.683, (turn * Math.PI) / 2, () => {
            k.front(0, 2.235, 0.021, 1.156, 2.484, color);
            k.ring(0, 2.234, 0.038, 0.471, 0.024, cream, Fx.paint, 13);
            k.oval(0, 2.064, 0.036, 0.783, 0.182, 0.054, cream, Fx.paint, 15, 5);
            k.oval(0, 2.091, 0.069, 0.663, 0.138, 0.029, color, Fx.paint, 15, 5);
            for (let j = -1; j <= 1; j++) {
              const p = (v: number): V => [j * 0.161 + 0.032 * Math.sin(v * 6.283), 2.178 + 0.381 * v, 0.065];
              for (let m = 0; m < 6; m++) k.rod(p(m / 6), p((m + 1) / 6), 0.021, cream, Fx.paint, 4, 0.02, false);
            }
            for (const h of [1.086, 3.381]) k.front(0, h, 0.03, 1.144, 0.042, cream);
          });
        s.city.solid(ox + x, oz + z, 0.856, 0.712, 3.766);
      }
      const x = side * 7.129;
      k.box(x, 3.157, 31, 0.677, 6.267, 0.694, cedar);
      k.box(x, 0.726, 31, 1.016, 1.432, 1.01, iron);
      k.box(x, 5.622, 31, 1.519, 0.529, 1.08, wood);
      s.city.solid(ox + x, oz + 31, 1.011, 1.015, 6.816);
      for (const h of [1.414, 1.779, 4.071]) k.box(x, h, 31, 0.739, 0.11, 0.736, 0xbc8b46);
      k.post(side * 5.937, 4.036, 31, 0.047, 2.01, cedar);
      lantern(k, side * 5.937, 4.011, 31, 0xff432c, 0.631);
    }
    k.box(0, 5.964, 31, 16.038, 0.371, 1.386, cedar);
    k.box(0, 5.32, 31, 9.713, 1.907, 0.527, wood);
    for (const angle of [0, Math.PI])
      k.local(0, 5.32, 31, angle, () => {
        k.front(0, 0, 0.277, 9.4, 1.632, 0xffffff, Fx.outing + 3);
        k.box(0, 0.891, 0.399, 10.122, 0.22, 0.743, tile);
      });
    k.local(0, 6.33, 31, 0, () => canopy(k, 17.297, 3.386, 0, 1.464, tile));
  });
  s.flush(338);
}
function garden(s: Scenery, side: number, mist: Vapour) {
  const k = s.kit,
    r = dice(97311 + side);
  const q = ox + side * 42.271;
  for (const x of [-15, 15]) {
    for (let j = 0; j < 2; j++) {
      const z = oz - 2.69 + 12 * j;
      k.box(q + x, base + 1.021, z, 0.213, 2.103, 11.518, 0x835338, Fx.deck);
      k.box(q + x, base + 2.157, z, 0.559, 0.234, 11.786, tile, Fx.roof);
      for (let n = -2; n <= 2; n++) k.box(q + x, base + 1.031, z + n * 2.69, 0.346, 2.303, 0.199, cedar);
      s.city.solid(q + x, z, 0.413, 11.94, 2.318);
    }
  }
  const x = q - side * 3.3,
    z = oz + 8.37;
  basin(s, mist, x, z, 12, 7.572, 1371 + side);
  for (let i = 0; i < 13; i++) {
    const px = q + (r() - 0.5) * 26;
    const pz = oz + 5.21 + 12.112 * r();
    if (Math.abs(px - x) < 7 && Math.abs(pz - z) < 5.427) continue;
    const h = 5 + r() * 6.122;
    foliage(k, px, base, pz, h, 3121 * i, side === 1 && i % 2 === 1, pick(r, [0xd89821, 0xd63a20, 0x5b8841, 0x508d58]));
    shrub(k, px, base, pz, 3.513, 1.214, 3.411);
    s.city.solid(px, pz, 0.622, 0.604, h * 0.7);
  }
  k.flat(q, base + 0.026, oz + 14.754, 29.64, 2.79, 0xb38a5f, Fx.deck);
  for (const sign of [-1, 1]) {
    stoneLamp(k, q + sign * 11.671, oz + 1.277, base, 2.153);
    s.city.solid(q + sign * 11.671, oz + 1.277, 1, 1, 2.619);
    bench(k, q + sign * 8.129, base + 0.032, oz + 15.38, Math.PI);
    s.city.solid(q + sign * 8.129, oz + 15.38, 2.333, 0.837, 1.178);
  }
  s.view.lamps.lamp(x, z, 18, 0xff8744, 0.742);
  s.flush(309);
}

export function cedarSprings(s: Scenery) {
  const k = s.kit,
    mist = new Vapour();
  bathStreet(s);
  basin(s, mist, ox, oz - 7.923, 11.927, 8.368, 41571, true);
  inn(s, ox, oz - 30.393, 0, 35.16, 16.491, 3, 7311, true);
  for (const side of [-1, 1]) {
    inn(s, ox + side * 31.465, oz - 29.88, 0, 23.83, 15.75, 2, 7871 + side);
    inn(s, ox + side * 65.48, oz - 32.49, 0, 27.227, 20.516, side > 0 ? 4 : 3, 17369 + side);
    for (let j = 0; j < 2; j++)
      inn(
        s,
        ox + side * 19.171,
        oz + 8.111 + j * 13.618,
        (-side * Math.PI) / 2,
        11.671,
        11.61,
        side > 0 ? 2 : 3,
        4309 + side + 5816 * j,
      );
    inn(s, ox + side * 68.531, oz + 14.479, (-side * Math.PI) / 2, 24.53, 13.613, 2, 82 + side);
    bamboo(s, ox + side * 9.212, oz - 9.616, 1109 + side, 2.172, 8.743);
    bamboo(s, ox + side * 65.053, oz - 5.714, 111 + side, 3.219, 9.302);
    stoneLamp(k, ox + side * 6.85, oz - 2.31, base, 2.715);
    s.city.solid(ox + side * 6.85, oz - 2.31, 0.957, 0.956, 2.823);
    garden(s, side, mist);
    k.local(ox + side * 7.57, base + 0.037, oz + 6.43, side > 0 ? -1.733 : 1.263, () => {
      person(k, 672 + side, "stand");
      k.local(0.314, 0, 0.931, 2.798, () => person(k, 917 + side, "stand"));
    });
    s.city.solid(ox + side * 7.11, oz + 6.43, 1.645, 0.981, 1.889);
    for (let j = 0; j < 4; j++) {
      const q = ox + side * (24.25 + 15.82 * j),
        z = oz + 31.792;
      foliage(k, q, base, z, 7.4 + j * 0.33, 9248 * side + j, j === 1, 0xce662c);
      s.city.solid(q, z, 0.742, 0.743, 6.42);
    }
    const a = side * 6.238;
    k.local(ox + a, base, oz - 16.827, 0, () => {
      k.box(0, 1.47, 0, 1.147, 2.13, 0.432, cedar);
      k.post(0, 0, 0, 0.084, 0.651, cedar);
      notice(k, 0, 1.409, 0.221, 0.967, 1.863, side < 0 ? 22 : 13);
      k.box(0, 2.639, 0, 1.508, 0.179, 0.859, tile);
    });
    s.city.solid(ox + a, oz - 16.827, 1.246, 0.632, 2.49);
  }
  s.view.lamps.lamp(ox, oz - 8, 19, 0xf8893c, 0.914);
  s.flush(371);
  mist.finish(s);
  return fountain(s);
}
