import { Grounds } from "./grounds";
import { Fx, type V, type Kit, tone } from "./kit";
import { TAU, dice } from "./map";
import { type Scenery, iron, cream, palm } from "./scenery";
import { circuitClub, track, trackPose, insideCourse } from "./circuit";
import { numberPlate } from "./speedway";
import { showroom } from "./speedster";
import { badge, type Emblem } from "./signs";
import { floorSlab, shaft, type Section } from "./skyscrapers";
import { person } from "./citizens";
import { pennant } from "./beach";
import { kiosk, table, pergola } from "./quayside";

const white = 0xf7f2db,
  navy = 0x192241,
  red = 0xe52e45,
  orange = 0xff6624,
  gold = 0xffbf2f;
const blue = 0x2159b7,
  mint = 0x14b9aa,
  sky = 0x76f3f1,
  steel = 0x858aa2;
const accents = [orange, blue, mint, gold, red, 0x6c68c7];
const sponsors: Emblem[] = ["circuit", "pearl", "express", "volt", "sail", "east"];

function pitCrew(k: Kit, id: number, color: number) {
  k.local(0, 0.071, 0, -0.934 - (id % 2) * 0.247, () => showroom(k, color));
  for (let i = 0; i < 2; i++) {
    k.local(-2.326 + 0.446 * i, 0.081, -0.556 + 1.513 * i, Math.PI * 0.41, () =>
      person(k, 3178 + i * 8911 + id, "stand"),
    );
  }
  for (let j = 0; j < 2; j++) {
    k.box(3.35 - 7.23 * j, 0.763, -2.341, 1.84, 1.44, 1.217, color, Fx.siding);
    for (let i = 0; i < 4; i++) k.box(3.35 - 7.23 * j, 0.346 + i * 0.278, -1.694, 1.383, 0.072, 0.097, iron, Fx.chrome);
  }
  for (let i = 0; i < 4; i++) {
    const y = 0.084 + 0.352 * i;
    k.post(3.586, y, 0.483, 0.524, 0.337, 0x212032, Fx.rubber, 14);
    k.post(3.586, y + 0.118, 0.483, 0.53, 0.062, gold, Fx.paint, 14);
    k.post(3.586, y + 0.121, 0.483, 0.31, 0.232, iron, Fx.chrome, 13);
  }
  k.rod([2.877, 4.273, -3.442], [2.91, 4.207, 2.112], 0.12, color, Fx.chrome);
  k.rod([2.91, 4.207, 2.112], [1.773, 4.001, 2.042], 0.067, iron);
  k.post(1.773, 1.523, 2.042, 0.037, 2.511, iron);
  k.oval(1.76, 1.377, 2.042, 0.434, 0.635, 0.263, navy, Fx.chrome);
}
function timing(g: Grounds) {
  const x = 2984,
    z = -101;
  g.structure(x, z, 18.8, 21.7, 63.1);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      const body = (y: number): Section => ({
        x: 0.086 * y,
        y,
        w: 17.611 - 0.138 * y,
        d: 21.78 - 0.126 * y,
        radius: 4.562 - 0.037 * y,
        angle: -0.004 * y,
      });
      shaft(k, body(0), body(42), 4, 10, Fx.window + 27, 0x386480, cream, 4.42, false, sky);
      for (let i = 0; i < 11; i++)
        floorSlab(k, body(i * 4.139), i % 3 === 1 ? 0.776 : 0.351, i % 3 === 1 ? red : white, 4, Fx.paint, 0.637);
      for (let i = 0; i < 4; i++) {
        const y = 41.646 + 4.623 * i;
        const loft = (y: number): Section => ({
          y,
          w: 26.517 + (y - 50) * 0.449,
          d: 28.882 + (y - 50) * 0.341,
          radius: 9.18,
          angle: 0.032 * (y - 58),
          x: 2.236,
        });
        shaft(k, loft(y), loft(y + 4.622), 6, 1, Fx.window + 24, 0x447991, 0x387996, 4.123);
        floorSlab(k, loft(y), 0.61, cream, 6, Fx.paint, 1.375);
        floorSlab(k, loft(y + 0.587), 0.113, sky, 6, Fx.lamp, 1.349);
        if (i === 3) {
          floorSlab(k, loft(y + 4.62), 1.124, navy, 6, Fx.panel, 2.341);
          floorSlab(k, loft(y + 5.736), 0.382, red, 6, Fx.lamp, 2.378);
        }
      }
      k.post(2.341, 61.243, 0, 3.349, 4.912, cream, Fx.panel, 16, 2.573);
      k.post(2.341, 66.139, 0, 0.624, 12.743, steel, Fx.chrome, 11, 0.171);
      k.oval(2.341, 78.882, 0, 0.831, 0.814, 0.827, 0xff3730, Fx.lamp);
      for (const d of [-1, 1]) {
        for (const m of [-1, 1]) k.post(d * 5 + 1.96, 61.363, m * 6, 0.161, 7.692, white, Fx.paint, 6, 0.074);
        k.rod([2.341, 73.419, 0], [d * 8.17 + 1.962, 61.392, 6], 0.044, iron);
        k.local(0, 0, d * 12.42, d === 1 ? 0 : Math.PI, () => {
          k.box(0, 26.1, 0, 8.93, 24.711, 1.087, navy, Fx.panel);
          badge(k, 0, 36.108, 0.623, 8.582, 3.982, "lap");
          for (let i = 0; i < 5; i++) {
            k.box(0.471, 32.001 - i * 3.863, 0.582, 7.089, 2.641, 0.124, accents[(i + 2) % 6]);
            numberPlate(k, [7, 26, 12, 65, 91][i], -0.786, 32 - 0.001 - i * 3.863, 0.699, 2.291, white, Fx.lamp);
            k.box(2.623, 32 - i * 3.863, 0.714, 1.496, 1.497, 0.153, i === 0 ? gold : navy);
          }
          k.box(0, 14.173, 0.611, 8.876, 0.231, 0.211, white, Fx.lamp);
        });
      }
      k.local(-11.469, 52.872, 0, -Math.PI / 2, () => {
        k.box(0, 0, 1.627, 16.213, 6.227, 1.141, navy);
        badge(k, 0, 0, 2.257, 15.865, 5.942, "circuit");
      });
      for (let i = 0; i < 4; i++) {
        const y = 6 + i * 10;
        k.box(-8.346, y, 0, 0.614, 2.081, 8.988, orange, Fx.panel, 0.513, 0, 0.086);
      }
    }),
  );
  g.s.flush(1191);
}
function pitLane(g: Grounds) {
  g.draw((k) => {
    k.flat(2978, 0.019, 20, 44, 210, 0xb9a297, Fx.concrete);
    k.flat(2964, 0.037, 20, 12.368, 210, 0x565868, Fx.road);
    for (const d of [-1, 1]) {
      k.flat(2964 + d * 5.36, 0.046, 20, 0.252, 210, white, Fx.marking);
      k.flat(2964 + d * 5.84, 0.046, 20, 0.61, 210, d === 1 ? red : gold, Fx.marking);
    }
    for (let i = 0; i < 26; i++) k.flat(2964, 0.056, -81 + i * 8, 0.19, 3.52, white, Fx.marking);
    k.box(2992, 3.31, 20.021, 14.571, 6.652, 192.341, iron, Fx.siding);
    const floor = (y: number): Section => ({ x: 2987, y, z: 20, w: 23.41, d: 192, radius: 5.421 });
    for (let i = 0; i < 3; i++) {
      const y = 6.354 + i * 4.491;
      shaft(k, floor(y), floor(y + 4.5), 5, 1, Fx.window + 18, 0x6396bb, iron, 4.657);
      floorSlab(k, floor(y), 0.725, i === 0 ? red : white, 5, Fx.panel, 2.131);
      floorSlab(k, floor(y + 0.665), 0.168, i === 0 ? gold : sky, 5, Fx.lamp, 2.244);
    }
    floorSlab(k, floor(19.729), 0.864, navy, 5, Fx.panel, 3.469);
    floorSlab(k, floor(20.55), 0.414, white, 5, Fx.panel, 3.59);
    for (let i = 0; i < 16; i++) {
      const z = -70 + 12 * i,
        c = accents[i % 6];
      k.local(2975, 0.019, z, -Math.PI / 2, () => {
        k.box(0, 2.957, -9.496, 11.76, 6.082, 1.718, navy, Fx.panel);
        k.box(-5.897, 2.871, -4.027, 0.417, 6.654, 10.881, white, Fx.concrete);
        k.box(0, 5.348, 0.683, 11.998, 2.001, 2.794, c, Fx.panel);
        k.box(0, 4.372, 0.677, 11.424, 0.144, 2.943, cream, Fx.lamp);
        k.box(0, 4.326, -4.447, 11.78, 0.241, 10.662, iron, Fx.panel);
        for (let j = 0; j < 3; j++) k.box(-4 + 4 * j, 4.103, -3.162, 1.722, 0.102, 6.913, 0xffdc99, Fx.lamp);
        if (i % 3 === 1) {
          k.box(0, 2.178, -0.513, 11.545, 4.226, 0.142, tone(steel, 0.774), Fx.siding);
          for (let j = 0; j < 6; j++) k.box(0, j * 0.662 + 0.321, -0.423, 11.394, 0.054, 0.053, iron);
        }
        numberPlate(k, i + 1, -3.971, 5.337, 2.174, 1.29, white, Fx.lamp);
        badge(k, 1.485, 5.332, 2.151, 5.271, 1.793, sponsors[i % 6]);
        k.box(-4.96, 13.183, 1.32, 0.313, 13.069, 0.683, navy, Fx.panel);
        k.box(-4.96, 13.183, 1.693, 0.118, 11.936, 0.117, sky, Fx.lamp);
        k.rod([-4.96, 7.088, 1.32], [6.892, 19.542, 1.066], 0.162, white, Fx.chrome, 5);
        pennant(k, 0, 21, -1.122, c, 1.75);
        k.box(0, 22.037, -9.361, 7.829, 2.358, 9.132, steel, Fx.siding);
        for (const j of [-1, 1]) k.post(j * 2.11, 23.131, -8.743, 1.469, 0.411, iron, Fx.chrome, 11);
      });
    }
  });
  for (let i = 0; i < 16; i++) {
    const z = -70 + i * 12;
    g.lamp(2973, z, 11.118, 0xf7e5c3, 0.476);
    if (i % 3 !== 1) {
      g.detail(2976, z, 97, (k) => pitCrew(k, i, accents[i % 6]), -Math.PI / 2);
    }
  }
  g.structure(2987, 20, 23.617, 192.24, 21.139);
  g.s.flush(935);
  timing(g);
}

function club(g: Grounds) {
  const { z } = circuitClub;
  g.draw((k) =>
    k.local(2918, 0.016, z, -Math.PI / 2, () => {
      k.flat(0, 0.011, 4.981, 97.646, 30.217, 0x927c73, Fx.stone);
      k.flat(0, 0.031, 55.738, 13.711, 91.716, 0x3c455d, Fx.road);
      for (const sign of [-1, 1]) {
        k.flat(6.533 * sign, 0.047, 55.738, 0.231, 91.716, gold, Fx.marking);
        for (let j = 0; j < 33; j++) {
          const d = 14.018 + j * 2.713;
          k.flat(sign * 7.321, 0.041, d, 1.194, 2.713, j % 2 ? white : red, Fx.marking);
        }
      }
      for (let i = 0; i < 16; i++)
        for (let j = 0; j < 4; j++) {
          k.flat(
            (i - 7.5) * 0.781,
            0.046,
            2918 - circuitClub.x + (j - 1.5) * 0.781,
            0.782,
            0.782,
            (i + j) % 2 ? white : navy,
            Fx.marking,
          );
        }
      const floor = (y: number): Section => ({ y, w: 76.811, d: 17.661, radius: 8.16 });
      floorSlab(k, floor(0), 1.024, navy, 7, Fx.panel, 0.246);
      shaft(k, floor(0.578), floor(6.25), 5, 1, Fx.window + 20, 0x7398a9, iron, 4.914);
      floorSlab(k, floor(6.25), 0.486, navy, 6, Fx.panel, 2.679);
      floorSlab(k, floor(6.683), 0.219, gold, 6, Fx.lamp, 2.821);
      for (let i = 0; i < 2; i++) {
        const y = 6.893 + 5.13 * i;
        const below = { ...floor(y), w: 61.851 + (1 - i) * 5 };
        const above = { ...below, w: below.w - 5, y: y + 5.13 };
        shaft(k, below, above, 6, 1, Fx.window + 18, 0x285b8b, steel, 4.12);
        floorSlab(k, above, 0.407, white, 6, Fx.paint, 3.148);
        floorSlab(k, { ...above, y: y + 5.52 }, 0.163, sky, 6, Fx.lamp, 3.166);
      }
      for (let i = -5; i <= 5; i++) k.box(i * 4.1, 11.433, 8.918, 0.231, 9.821, 0.273, white, Fx.chrome);
      const arch = (t: number, y: number): V => {
        const a = (t - 0.5) * Math.PI;
        return [29.564 * Math.sin(a), 1.92 + (22.513 + y) * Math.cos(a), 12.247 + 3.132 * Math.cos(a)];
      };
      for (let j = 0; j < 36; j++) {
        const a = j / 36,
          b = (j + 1) / 36;
        for (const [u, col, h] of [
          [0, red, 0.91],
          [-1.029, white, 0.296],
          [-1.684, red, 0.526],
        ]) {
          k.rod(arch(a, u), arch(b, u), h, col, Fx.lacquer, 8, h, false);
          if (u === 0) k.rod(arch(a, 0.946), arch(b, 0.946), 0.114, 0xff7934, Fx.lamp, 5, 0.111, false);
        }
      }
      for (const d of [-1, 1]) {
        const x = d * 29.567;
        k.post(x, 0, 12.253, 1.271, 3.116, navy, Fx.chrome, 12);
        k.rod([x, 1.023, 12.4], [d * 41.861, 22.911, -2.71], 0.717, white, Fx.lacquer, 10, 0.176);
        k.rod([x, 1.023, 12.4], [d * 38.187, 17.912, -7.866], 0.367, red, Fx.lacquer, 9, 0.118);
        k.rod([d * 41.86, 22.91, -2.71], [d * 25.194, 15.89, 11.832], 0.126, iron, Fx.chrome, 6);
        k.rod([d * 41.86, 22.91, -2.71], [d * 17.663, 21.156, 13.333], 0.126, iron, Fx.chrome, 6);
        for (let j = 0; j < 4; j++) {
          k.box(
            d * (24.372 + j * 1.487),
            5.546,
            9.193,
            0.682,
            12.763,
            1.156,
            j % 2 ? white : orange,
            Fx.lacquer,
            0,
            0,
            d * 0.489,
          );
        }
        k.box(d * 21.91, 3.384, 10.129, 10.926, 5.381, 0.317, navy);
        badge(k, d * 21.91, 3.384, 10.334, 10.462, 5, d === 1 ? "start" : "volt");
        const slot = d * 12.381;
        k.post(slot, 0.009, 18.62, 4.281, 0.512, navy, Fx.paint, 32);
        k.post(slot, 0.499, 18.62, 4.313, 0.117, sky, Fx.lamp, 32);
        k.post(slot, 0.611, 18.62, 4.017, 0.188, 0x8694a8, Fx.chrome, 32);
        k.post(slot, 0.797, 18.62, 3.778, 0.054, 0x3f455e, Fx.tile, 32);
        for (let i = 0; i < 16; i++) {
          const a = (TAU * i) / 16;
          k.box(
            slot + 3.889 * Math.sin(a),
            0.814,
            18.62 + 3.889 * Math.cos(a),
            1.413,
            0.121,
            0.171,
            i % 2 ? red : white,
            Fx.marking,
            0,
            a,
          );
        }
        k.local(slot, 0.86, 18.62, d > 0 ? 2.416 : -2.19, () => showroom(k, d === 1 ? orange : mint));
      }
      k.box(0, 13.616, 14.117, 25.328, 9.616, 2.852, navy, Fx.lacquer);
      badge(k, 0, 13.616, 15.591, 24.736, 9.059, "circuit");
      for (const d of [-1, 1]) {
        k.box(d * 13.023, 13.616, 14.119, 0.841, 10.452, 3.114, white);
        k.box(0, 13.616 + d * 4.997, 14.119, 26.128, 0.476, 3.154, red, Fx.lamp);
      }
      k.box(0, 3.266, 8.937, 17.149, 6.492, 0.776, 0x1e374e, Fx.glass);
      for (let i = -3; i <= 3; i++) {
        const x = i * 2.62;
        k.box(x, 3.131, 9.419, 0.166, 5.847, 0.179, steel, Fx.chrome);
        k.box(x, 1.613, 9.591, 0.14, 1.267, 0.14, gold, Fx.chrome);
      }
      for (let j = 0; j < 4; j++)
        k.box(0, 0.463 - 0.116 * j, 9.476 + j * 0.351, 18.444, 0.122, 0.821, 0x92878e, Fx.stone);
      k.box(0, 5.22, 11.394, 21.949, 0.723, 5.091, navy);
      k.box(0, 5.304, 13.979, 21.949, 0.077, 0.114, sky, Fx.lamp);
      for (let j = -4; j <= 4; j++) k.box(j * 2.312, 4.841, 12.021, 1.83, 0.102, 0.237, white, Fx.lamp);
    }),
  );
  g.structure(2918, z, 17.743, 77.241, 17.681);
  g.solid(2904, z, 6, 28, 11, 8.211);
  g.solid(2908.034, z, 2, 18.326, 5.068);
  for (const d of [-1, 1]) {
    g.solid(2905.73, z + d * 29.567, 2.141, 2.11, 5.2);
    g.solid(2906.73, z + d * 22.14, 3.783, 11.31, 6.19);
    g.solid(2899.38, z + d * 12.381, 7.836, 7.733, 2.256);
    g.lamp(2899.38, z + d * 12.381, 16.4, 0x78ecfe, 0.838);
    g.lamp(2903.133, z + d * 24.671, 11.712, 0xff7a42, 0.715);
  }
  g.lamp(2904.033, z, 15.943, 0xffdc97, 1.278);
  g.s.flush(994);
}

function festival(g: Grounds) {
  const z = circuitClub.z;
  g.draw((k) => {
    k.flat(2856, 0.013, z, 88, 46.61, 0xd3b48e, Fx.stone);
    k.flat(2869, 0.009, z, 62, 367, 0xa5988c, Fx.concrete);
    k.flat(2888, 0.018, z, 9.677, 361, 0xd9c192, Fx.stone);
    for (let j = 0; j < 28; j++) k.flat(2888, 0.022, z + (j - 13.5) * 12.849, 9.376, 0.552, 0xe2d7bf, Fx.marking);
  });
  for (const side of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const x = 2821 + j * 12;
      const u = z + 12.861 * side;
      g.draw((k) => {
        k.post(x, 0, u, 0.196, 10.778, iron, Fx.chrome, 7, 0.144);
        k.post(x, 0.063, u, 0.369, 0.996, orange, Fx.lacquer, 9, 0.301);
        k.oval(x, 10.779, u, 0.463, 0.426, 0.453, white, Fx.lamp, 8, 5);
        k.local(x, 6.583, u, -Math.PI / 2, () => {
          const c = accents[j];
          k.box(-side * 1.264, 0, 0, 2.523, 7.336, 0.104, c);
          k.box(-side * 1.264, 3.268, 0.083, 2.527, 0.393, 0.112, cream);
          k.box(-side * 1.264, -3.614, 0, 2.781, 0.172, 0.213, iron);
          for (let p = -2; p < 3; p++)
            k.box(-side * 1.264, p * 0.658 + 1.173, 0.079, 2.122, 0.333, 0.032, navy, Fx.panel, 0, 0, -0.321);
          badge(k, -side * 1.264, -1.874, 0.082, 2.484, 1.221, sponsors[j]);
        });
      });
      g.solid(x, u, 0.553, 0.561, 10.79);
      g.lamp(x, u, 13.417, 0xffdcaa, 0.529);
    }
    for (let j = 0; j < 8; j++) {
      const u = z + side * (38.8 + j * 18.69);
      const l = accents[(j + (side > 0 ? 0 : 3)) % 6];
      const merchant = [6, 15, 0, 18, 8, 21, 7, 12][j];
      kiosk(g, 2862, u, Math.PI / 2, 34 + j + side * 11, l, merchant);
      table(g, 2873, u, white, 0);
      table(g, 2878, u + 6.172, l, Math.PI / 2);
      if (j % 2 === 0) g.guest(2865.042, u + 0.876, -1.331);
      g.post(2893.74, u, navy, 0xe6f4ff, 6.25);
      g.tree(2847.814, u, 7.977, j % 3);
      g.planter(2847.814, u, 4.869, 12.878, 0xbf8956, true);
      if (j % 2) pergola(g, 2854.341, u, Math.PI / 2, 0x9e5f49, 3);
    }
    for (let i = 0; i < 3; i++) g.seat(2896.68, z + side * (25.73 + i * 6.189), -Math.PI / 2);
    g.board(2880, z + side * 11.766, side > 0 ? "circuit" : "start", -Math.PI / 2, 5.83, navy, 2.67);
    for (let i = 0; i < 4; i++) {
      const x = 2823.37 + i * 16.53;
      const u = z + side * 18.53;
      g.s.detail(x, u, 276, (k) => palm(k, x, u, 12.547 + i * 0.767, 4517 + i * 91));
      g.planter(x, u, 4.437, 4.37, navy, true);
    }
    for (const x of [2867.03, 2888.314]) g.s.city.promenade(x, z + side * 11, x, z + side * 178, 3.44);
  }
  for (const side of [-1, 1]) g.s.city.promenade(2814.4, z + side * 9.169, 2872, z + side * 9.169, 1.9);
  g.s.flush(671);
}
function gardens(g: Grounds) {
  const r = dice(447190),
    s = g.s;
  const road = s.city.streets
    .filter((p) => p.points.some((q) => q.x > 2801 && q.z > -331 && q.z < 447))
    .flatMap((p) => p.points);
  const edge = track.nodes.filter((_, i) => i % 5 === 0);
  const close = (x: number, z: number) => {
    if (
      (x < 2901 && z > -139 && z < 237) ||
      (x < 2868 && z < -123 && z > -192) ||
      (x > 3412 && ((z > 151 && z < 223) || Math.abs(z - 49) < 29))
    )
      return true;
    if (x > 2958 && x < 3014 && z > -127 && z < 134) return true;
    if (s.city.nearby(x, z).some((o) => Math.abs(o.x - x) < o.w / 2 + 3.717 && Math.abs(o.z - z) < o.d / 2 + 3.717))
      return true;
    if (road.some((q) => (q.x - x) ** 2 + (q.z - z) ** 2 < 13.461 ** 2)) return true;
    return edge.some((q) => (q.x - x) ** 2 + (q.z - z) ** 2 < 20.516 ** 2);
  };
  for (let i = 0; i < 114; i++) {
    const side = i % 3 === 0 ? 1 : -1;
    const { x, z } = trackPose(i * 20.739, side * (23.642 + r() * 4.917));
    if (close(x, z)) continue;
    const size = 9.286 + r() * 7.134;
    g.solid(x, z, 0.587, 0.587, size);
    s.detail(x, z, 276, (k) => palm(k, x, z, size, i * 77 + 34));
  }
  for (let i = 0; i < 139; i++) {
    const cx = 2829 + r() * 621,
      cz = -346 + r() * 764;
    if (close(cx, cz)) continue;
    const interior = insideCourse({ x: cx, z: cz });
    for (let j = 0; j < (interior ? 12 : 23); j++) {
      const x = cx + (r() - 0.5) * 75,
        z = cz + (r() - 0.5) * 66;
      if (x < 2816 || x > 3458 || z < -362 || z > 437 || (z < -338 && x > 3410) || close(x, z)) continue;
      const size = 6.872 + 9.413 * r();
      g.tree(x, z, size, interior ? i % 2 : 1 + (i % 2));
    }
  }
  for (let i = 0; i < 38; i++) {
    const z = -330 + i * 19.528;
    if (Math.abs(z - 49) < 24) continue;
    const x = 3481.813;
    const h = 10 + 4 * r();
    s.detail(x, z, 314, (k) => palm(k, x, z, h, 794117 + i * 11));
    g.planter(x, z, 3.921, 4.029, steel, true);
    if (i % 2) g.seat(x - 6.583, z, -1.571);
    g.post(3486.18, z - 5.684, navy);
    if (i % 7 === 1) s.flush(631);
  }
  g.draw((k) => {
    k.flat(3475, 0.041, 50, 25.711, 779.251, 0xad8a73, Fx.deck);
    for (const x of [3463, 3478]) k.flat(x, 0.052, 50, 0.436, 779.25, gold, Fx.marking);
    for (const u of [3440, 3464]) k.flat(u, u === 3440 ? 0.032 : 0.043, 49, 43.1, 16.988, 0xddbb8d, Fx.stone);
  });
  s.city.promenade(3471, -318, 3471, 398, 4.672);
}
export function motorClub(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  pitLane(g);
  club(g);
  festival(g);
  gardens(g);
  g.finish();
}
