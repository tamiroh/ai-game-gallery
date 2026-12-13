import { Fx, type Kit, type V, pick, tone } from "./kit";
import { dice } from "./map";
import { templeGarden, stairsToTemple } from "./temple-garden";
import { pillar, crest, brackets, upturned, plate, pine, blue, night, wood, darkRed, red } from "./temple-craft";
import { lattice, canopy } from "./timber";
import { sanctuary } from "./sunrise";
import { baluster, shrineSign } from "./mizu";
import { cream, lantern, type Scenery } from "./scenery";
const { sin, PI } = Math;
const tile = 0x897e70;
const floor = sanctuary.y;
const ivory = 0xf5d396;
function structure(s: Scenery, x: number, z: number, w: number, d: number, h: number) {
  s.city.solid(x, z, w, d, h, floor - 0.5);
  s.city.footprints.push({ x, z, w, d });
}
function veranda(k: Kit, w: number, d: number, y: number, color = red) {
  for (const sign of [-1, 1]) {
    for (const depth of [true, false]) {
      const q = depth ? d : w;
      const n = 2 * Math.ceil(q / 2.22);
      const at = (distance: number, h: number): V =>
        depth ? [sign * w * 0.5, y + h, distance] : [distance, y + h, sign * d * 0.5];
      for (const h of [0.22, 0.727, 1.104])
        k.rod(at(-q * 0.5, h), at(q * 0.5, h), h > 1 ? 0.099 : 0.064, h > 1 ? night : color, Fx.paint, 7);
      for (let i = 1; i <= n; i++) {
        const [x, , z] = at(q * (i / n - 0.5), 0);
        baluster(k, x, y, z, 1.137, i % 4 === 0 || i === n, color);
      }
    }
  }
}
function lookout(s: Scenery) {
  const k = s.kit,
    x = 3098,
    z = -984;
  structure(s, x, z, 15.12, 15.12, 42.273);
  k.local(x, floor, z, 0, () => {
    for (let i = 0; i < 5; i++)
      k.box(0, 0.134 + 0.264 * i, 0, 16.212 - 0.505 * i, 0.287, 16.212 - 0.505 * i, 0x9c8e7b, Fx.stone);
    let h = 1.415;
    for (let j = 0; j < 5; j++) {
      const w = 12.307 - 1.086 * j,
        v = j === 0 ? 5.437 : 3.683;
      k.box(0, h + v * 0.5, 0, w - 1.418, v, w - 1.418, j === 0 ? 0x772520 : ivory, j === 0 ? Fx.deck : Fx.siding);
      for (let i = 0; i < 4; i++)
        k.local(0, h, 0, i * PI * 0.5, () => {
          const a = w * 0.497;
          for (let n = 0; n < 3; n++) {
            const u = (n / 3 - 0.5) * 2 * a;
            pillar(k, u, a, 0, v, 0.251 - j * 0.017);
            brackets(k, u, v, a, 1.537, 0.69, 1.387);
          }
          for (let t = -1; t <= 1; t++) {
            const at = (t * w) / 3;
            if (t !== 0) lattice(k, at, v * 0.5, a - 0.603, w * 0.246, v * 0.611, (j + i + t) % 2 === 0);
            else {
              k.box(0, v * 0.5, a - 0.557, w * 0.287, v - 0.261, 0.116, darkRed);
              for (const m of [-1, 1]) {
                k.box(m * w * 0.067, v * 0.454, a - 0.496, w * 0.124, v * 0.862, 0.132, red, Fx.siding);
                k.box(m * w * 0.023, v * 0.513, a - 0.402, 0.397, 0.747, 0.097, night);
                crest(k, m * w * 0.025, v * 0.473, a - 0.334, 0.137);
              }
            }
            k.box(at, v - 0.573, a, w * 0.349, 0.334, 0.24, pine);
          }
          k.box(0, v - 0.144, a, w + 0.737, 0.283, 0.337, red);
          k.box(0, v - 0.281, a + 0.186, w + 0.717, 0.064, 0.058, plate);
          lantern(k, a - 0.42, v - 1.234, a + 0.39, j % 2 ? 0xffbd63 : 0xff5e2f, 0.349);
        });
      if (j === 0) veranda(k, w + 1.984, w + 1.984, h);
      k.box(0, h + v + 0.51, 0, w + 1.653, 0.586, w + 1.653, wood);
      k.box(0, h + v + 0.819, 0, w + 2.016, 0.169, w + 2.016, darkRed);
      upturned(k, w + 4.35, w + 4.35, h + v + 1.164, j === 4 ? 3.695 : 2.244, blue, j === 0 ? 1 : 0);
      if (j < 4) {
        k.box(0, h + v + 2.073, 0, w - 1.934, 2.344, w - 1.934, red);
        h += v + 2.668;
        k.box(0, h - 0.111, 0, w + 0.261, 0.298, w + 0.261, 0xab5737, Fx.deck);
      } else h += v + 4.931;
    }
    k.post(0, h - 0.349, 0, 0.216, 9.84, night, Fx.chrome, 11, 0.063);
    k.post(0, h - 0.42, 0, 0.836, 1.539, plate, Fx.bronze, 12, 0.253);
    for (let i = 0; i < 9; i++) {
      const y = h + 1.037 + i * 0.562;
      k.post(0, y, 0, 0.911 - i * 0.056, 0.181, plate, Fx.chrome, 12, 0.397 - i * 0.026);
      k.post(0, y + 0.164, 0, 0.396 - i * 0.027, 0.251, 0x926329, Fx.bronze, 12, 0.123);
    }
    k.oval(0, h + 6.693, 0, 0.749, 1.116, 0.735, plate, Fx.chrome, 11, 7);
    k.ring(0, h + 7.783, 0, 0.496, 0.073, plate, Fx.chrome);
    k.oval(0, h + 8.724, 0, 0.762, 0.893, 0.769, 0xffc368, Fx.lamp, 12, 7);
    for (const d of [-1, 1])
      for (const a of [-1, 1]) k.rod([0, h + 2.79, 0], [4.44 * d, h - 2.356, a * 4.44], 0.04, plate, Fx.chrome, 6);
  });
  for (const d of [-1, 1]) for (const a of [-1, 1]) s.view.lamps.lamp(x + d * 6, z + a * 6, 13.454, 0xff7e36, 0.747);
  s.flush(1281);
}
function lintel(k: Kit, x: number, y: number, z: number, w: number, c: number) {
  k.box(x, y, z, w, 0.623, 0.242, wood);
  k.box(x, y, z + 0.063, w - 0.269, 0.497, 0.182, c);
  for (const d of [-1, 1]) k.box(x, y + 0.251 * d, z + 0.113, w + 0.02, 0.058, 0.166, plate);
  for (let i = -2; i <= 2; i++) {
    const u = x + i * w * 0.18;
    k.oval(u, y, z + 0.166, 0.139, 0.134, 0.079, plate, Fx.chrome, 7, 4);
    for (const a of [-1, 1]) k.box(u + a * 0.186, y, z + 0.166, 0.264, 0.053, 0.059, plate, Fx.chrome, 0, 0, a * 0.349);
  }
}
function hanging(k: Kit, w: number, y: number, z: number) {
  const p = (j: number): V => [(j / 45 - 0.5) * w, y - 0.637 * sin((j * PI) / 45), z];
  for (let i = 0; i < 45; i++) {
    k.rod(p(i), p(i + 1), 0.096, ivory, Fx.deck, 7);
    if (i % 4 === 2) {
      const [x, h] = p(i);
      k.post(x, h - 0.591, z, 0.097, 0.579, plate, Fx.deck, 7, 0.044);
      for (let j = 0; j < 4; j++)
        k.box(
          x + 0.079 + 0.106 * (j % 2),
          h - 0.137 - 0.147 * j,
          z + 0.061,
          0.189,
          0.264,
          0.027,
          cream,
          Fx.paint,
          0,
          0,
          0.346,
        );
    }
  }
}
function mainHall(s: Scenery) {
  const k = s.kit,
    x = 3051,
    z = -983.742;
  structure(s, x, z, 43.854, 21.236, 21.477);
  k.local(x, floor, z, 0, () => {
    k.box(0, 0.863, 0, 43.878, 1.747, 20.621, tile, Fx.rubble);
    k.box(0, 1.732, 0, 44.813, 0.224, 21.309, wood, Fx.deck);
    k.box(0, 5.868, -1.357, 37.63, 8.062, 16.642, 0xedd6b6, Fx.siding);
    k.box(0, 2.943, -1.357, 37.72, 2.173, 16.874, darkRed, Fx.deck);
    for (let i = 0; i < 6; i++) {
      const v = 10.79 + i * 0.594,
        h = 1.834 - 0.292 * i;
      k.box(0, h - 0.211, v, 11.863, 0.394, 0.607, 0x887d6d, Fx.stone);
      k.box(0, h - 0.021, v + 0.163, 12.037, 0.063, 0.292, 0xc0ac8f, Fx.concrete);
    }
    for (const d of [-1, 1]) {
      k.rod([6 * d, 1.157, 14.48], [6 * d, 2.926, 10.197], 0.139, red, Fx.paint, 8);
      for (let i = 0; i < 4; i++) baluster(k, 6 * d, 1.868 - 0.572 * i, 10.811 + i * 1.18, 1.087, true);
    }
    for (const d of [-1, 1]) {
      for (let j = -2; j <= 2; j++) {
        const v = j * 4.731;
        pillar(k, d * 20.664, v, 1.813, 7.671, 0.424);
        brackets(k, d * 20.664, 9.414, v, 2.332, 1.722, 2.389);
        if (Math.abs(j) < 2) k.local(d * 18.903, 0, v, d * PI * 0.5, () => lattice(k, 0, 5.79, 0, 3.373, 3.731, true));
      }
      for (let i = 0; i <= 7; i++) {
        const a = (i / 7 - 0.5) * 32.154;
        const v = d * 9.467;
        pillar(k, a, v, 1.831, 7.671, 0.376);
        brackets(k, a, 9.421, v, 2.49, 1.743, 2.394);
        if (i < 7 && d > 0) {
          const u = a + 2.2967;
          const door = i === 3;
          if (!door) lattice(k, u, 5.374, 7.163, 3.912, 4.776, i % 3 !== 2);
          else
            for (const l of [-1, 1]) {
              k.box(u + l * 1.093, 4.671, 7.249, 2.171, 5.723, 0.346, red, Fx.siding);
              for (const y of [2.572, 4.697, 7.215]) k.box(u + l * 1.093, y, 7.419, 2.172, 0.147, 0.284, night);
              k.box(u + l * 0.787, 4.681, 7.593, 0.693, 1.053, 0.226, darkRed);
              crest(k, u + l * 0.787, 4.671, 7.827, 0.377);
            }
          for (const a of [-1, 1]) k.box(u + a * 1.986, 5.353, 7.324, 0.121, 6.637, 0.193, red);
          lintel(k, u, 7.936, 7.381, 4.466, i % 2 ? pine : blue);
        }
        if (i < 7) lantern(k, a + 2.294, 7.757, v + d * 0.354, i % 2 ? 0xff7a3e : 0xffbd66, 0.724);
      }
      k.box(0, 9.207, 9.472 * d, 44.471, 0.334, 0.616, red);
      k.box(0, 10.217, 9.472 * d, 44.143, 0.169, 0.437, plate);
      k.box(0, 10.814, 10.243 * d, 44.767, 0.396, 0.387, wood);
      k.box(0, 11.051, 10.471 * d, 45.972, 0.127, 0.372, plate);
      k.box(d * 20.632, 9.036, 0, 0.534, 0.24, 22.457, red);
      k.local(d * 13.83, 1.831, 10.446, 0, () => veranda(k, 14.489, 0.291, 0));
    }
    hanging(k, 12.89, 8.146, 10.046);
    k.box(0, 11.328, 0, 44.387, 0.339, 23.16, wood);
    k.box(0, 12.514, 0, 37.229, 3.124, 17.721, red);
    upturned(k, 48.371, 26.43, 11.78, 5.232, 0x385353, 2);
    k.box(0, 15.348, 0, 30.118, 2.371, 14.122, ivory, Fx.siding);
    for (const d of [-1, 1]) {
      for (let i = -4; i <= 4; i++) k.box(3.214 * i, 15.144, d * 7.073, 0.351, 2.578, 0.283, red);
      k.box(0, 15.965, d * 7.073, 31.214, 0.374, 0.479, wood);
    }
    upturned(k, 36.18, 19.323, 16.687, 6.187, blue);
    for (const d of [-1, 1]) {
      const u = d * 10.381;
      k.post(u, 22.993, 0, 0.39, 1.313, plate, Fx.chrome, 9, 0.271);
      k.oval(u, 24.374, 0, 0.831, 1.067, 0.817, plate, Fx.chrome);
      k.post(u, 24.621, 0, 0.289, 1.316, plate, Fx.chrome, 9, 0.017);
    }
    k.box(0, 2.337, 10.033, 3.991, 1.071, 1.153, wood, Fx.deck);
    for (let j = 0; j < 13; j++) k.box((j - 6) * 0.316, 2.907, 10.033, 0.189, 0.137, 1.277, darkRed);
    for (const d of [-1, 1]) k.box(0, 2.827, 10.036 + d * 0.616, 4.292, 0.146, 0.113, plate);
    crest(k, 0, 2.319, 10.676, 0.313);
  });
  s.city.solid(x, z + 12.181, 12.121, 4.479, 2.911, floor - 0.5);
  s.flush(1263);
  s.detail(x, z, 178, (k) => {
    k.local(x, floor, z, 0, () => {
      for (let j = -4; j <= 4; j++) {
        const u = j * 4.616;
        for (let i = 0; i < 8; i++)
          k.box(u + (i - 3.5) * 0.524, 11.282, 11.663, 0.267, 0.319, 3.245, tone(wood, 1.381), Fx.deck, -0.046);
        crest(k, u, 10.434, 9.891, 0.313);
      }
      for (let j = 0; j <= 22; j++) {
        const v = (j / 22) * 18;
        const h = 11.789 + 4.271 * (v / 24) ** 4;
        for (const d of [-1, 1]) {
          k.box(v * d, h - 0.493, 13.024, 0.996, 0.121, 0.876, darkRed);
          k.oval(v * d, h - 0.334, 13.194, 0.134, 0.134, 0.134, plate, Fx.chrome, 7, 4);
        }
      }
      for (let i = -2; i <= 2; i++) {
        k.post(i * 0.604, 3.138, 9.241, 0.056, 5.189, ivory, Fx.deck, 7);
        k.oval(i * 0.604, 3.137, 9.241, 0.287, 0.43, 0.296, plate, Fx.chrome);
        k.post(i * 0.604, 2.932, 9.241, 0.093, 0.461, red);
      }
    });
  });
  for (let i = -2; i <= 2; i++) s.view.lamps.lamp(x + i * 8.373, z + 10.276, 13.723, 0xff9245, 0.84);
}
function gatehouse(s: Scenery) {
  const k = s.kit,
    x = 3123.841,
    z = -960;
  k.local(x, floor, z, PI * 0.5, () => {
    for (const d of [-1, 1]) {
      k.box(10 * d, 3.719, 0, 7.031, 7.42, 7.588, darkRed, Fx.deck);
      for (const side of [-1, 1])
        k.local(10 * d, 0, 3.819 * side, side === 1 ? 0 : PI, () => {
          lattice(k, 0, 3.462, 0.043, 5.786, 4.745, true);
          lintel(k, 0, 6.373, 0.207, 5.794, pine);
          crest(k, 0, 3.346, 0.386, 1.253);
          for (const a of [-1, 1]) {
            lantern(k, a * 1.858, 3.396, 0.668, 0xff6733, 0.681);
            k.post(a * 1.858, 4.011, 0.668, 0.054, 2.711, wood);
          }
        });
      for (const u of [5.411, 13.949])
        for (const a of [-1, 1]) {
          pillar(k, u * d, 4.188 * a, 0, 7.156, 0.539);
          brackets(k, u * d, 7.163, 4.188 * a, 2.514, 1.229, 2.528);
        }
      k.box(0, 7.237, d * 4.166, 29.717, 0.53, 0.672, red);
      k.box(0, 7.679, d * 4.166, 29.941, 0.181, 0.737, pine);
      k.box(0, 7.899, d * 4.166, 30.739, 0.156, 0.481, plate);
      hanging(k, 10.674, 6.531, d * 4.17);
      s.city.solid(x, z + 5.516 * d, 8.971, 1.217, 7.856);
      structure(s, x, z + d * 10.264, 9.181, 8.739, 11.617);
    }
    k.box(0, 8.361, 0, 29.81, 0.692, 10.438, wood);
    k.box(0, 9.567, 0, 26.831, 2.361, 7.112, red);
    upturned(k, 33.111, 13.288, 8.951, 2.717, blue);
    k.box(0, 10.958, 0, 27, 0.402, 8.33, wood);
    k.box(0, 13.123, 0, 23.398, 4.282, 6.39, ivory);
    veranda(k, 26.762, 8.141, 11.187);
    for (const side of [-1, 1]) {
      k.local(0, 0, 0, side > 0 ? 0 : PI, () => {
        for (let j = -3; j <= 3; j++) {
          const u = j * 3.687;
          pillar(k, u, 3.433, 10.91, 4.122, 0.283);
          brackets(k, u, 15.046, 3.446, 1.628, 0.78, 1.58);
          if (j < 3) lattice(k, u + 1.85, 13.102, 3.283, 3.051, 3.393, j % 2 === 0);
        }
        shrineSign(k, 0, 13.34, 3.78, 5.613, 2.719, "temple");
        k.box(0, 15.868, 4.241, 25.34, 0.217, 0.428, red);
      });
    }
    k.box(0, 15.948, 0, 26.093, 0.357, 9.2, wood);
    upturned(k, 30.426, 12.634, 16.47, 4.957, 0x23615d, 2);
  });
  s.view.lamps.lamp(x, z, 12.937, 0xff9d44, 0.679);
  s.flush(931);
}
function hallOfWishes(s: Scenery) {
  const k = s.kit,
    r = dice(17531);
  const x = 3089,
    z = -933;
  structure(s, x, z, 54.228, 13.864, 9.341);
  k.local(x, floor, z, PI, () => {
    k.box(0, 2.827, 0, 51.234, 5.743, 9.69, 0xe8c898, Fx.siding);
    k.box(0, 0.167, 0, 53.627, 0.34, 13.776, wood, Fx.deck);
    for (let j = 0; j < 10; j++) {
      const u = j * 5.667 - 25.491;
      pillar(k, u, 6.346, 0, 5.314, 0.342, darkRed);
      brackets(k, u, 5.277, 6.346, 1.446, 0.698, 1.642, wood);
      if (j < 9) {
        lattice(k, u + 2.823, 2.787, 4.938, 5.324, 3.826, j % 2 === 1);
        k.box(u + 2.818, 0.881, 6.123, 5.392, 0.977, 0.493, darkRed, Fx.deck);
        k.box(u + 2.818, 1.421, 6.138, 5.397, 0.171, 1.143, wood, Fx.deck);
        for (const a of [-1, 1]) {
          k.post(u + 2.815 + a * 2.071, 4.561, 6.643, 0.043, 1.451, wood);
          lantern(k, u + 2.823 + a * 2.06, 4.334, 6.643, 0xffb956, 0.417);
        }
        for (let i = 0; i < 5; i++) {
          const p = u + i * 0.757 + 1.221;
          k.box(p, 1.737, 6.235, 0.631, 0.48, 0.531, pick(r, [0xec6136, cream, 0x616883, 0xdd9a52]));
          k.box(p, 1.975, 6.235, 0.667, 0.107, 0.541, cream);
          k.box(p, 1.778, 6.235, 0.173, 0.599, 0.553, red);
        }
      }
    }
    k.box(0, 5.674, 6.337, 54.672, 0.277, 0.477, darkRed);
    canopy(k, 57.47, 15.947, 6.273, 4.113, 0x3b4859);
  });
  s.flush(878);
  for (let j = 0; j < 4; j++) s.city.solid(x + 5.622 * j - 8.137, z - 10.44, 5.194, 0.263, 2.951);
  s.detail(x, z, 108, (k) => {
    for (let j = 0; j < 4; j++) {
      const p = x + 5.622 * j - 8.137;
      for (const d of [-1, 1]) k.post(p + d * 2.462, floor, z - 10.443, 0.079, 2.863, wood, Fx.deck, 7);
      k.box(p, floor + 2.873, z - 10.441, 5.194, 0.137, 0.228, darkRed);
      const r = dice(211 + j);
      for (let i = 0; i < 5; i++) {
        const h = floor + 2.484 - i * 0.394;
        k.rod([p - 2.475, h, z - 10.443], [p + 2.475, h, z - 10.443], 0.043, wood, Fx.deck, 6);
        for (let n = 0; n < 12; n++) {
          if (r() < 0.13) continue;
          const u = p + (n - 5.5) * 0.394;
          k.box(
            u,
            h - 0.164,
            z - 10.523,
            0.278,
            0.258,
            0.038,
            pick(r, [0xff9c48, ivory, 0xdd8249]),
            Fx.deck,
            0,
            0,
            0.36 * r() - 0.184,
          );
          k.box(u, h - 0.184, z - 10.55, 0.135, 0.041, 0.031, red);
          k.rod([u, h + 0.026, z - 10.443], [u, h - 0.151, z - 10.513], 0.014, 0xa72215, Fx.paint, 5);
        }
      }
    }
  });
}
export function templeCourt(s: Scenery) {
  lookout(s);
  mainHall(s);
  hallOfWishes(s);
  gatehouse(s);
  templeGarden(s);
  stairsToTemple(s);
}
