import { inclinePosition, passing } from "./incline";
import { Fx, Kit } from "./kit";
import { height } from "./map";
import { shrineSign } from "./mizu";
import { cream, iron, lantern, wood, type Scenery } from "./scenery";
import { footStation, hillStation, inclineZ, inclineHeight, stationSlope } from "./sunrise";
import { canopy, lattice } from "./timber";
import type { Simulation } from "./simulation";
import { person } from "./citizens";
import { stoneLamp } from "./bamboo";
import { Grove } from "./cedars";
const { PI, abs, sqrt } = Math;
const tilt = Math.atan(stationSlope);
const gradient = sqrt(1 + stationSlope ** 2);
const gray = 0x727988,
  green = 0x204846,
  gold = 0xffb73f,
  cedar = 0x833f29,
  vermilion = 0xd64627;
function trestle(s: Scenery) {
  const k = s.kit;
  const start = footStation.x - 4,
    end = hillStation.x + 4;
  const n = 46;
  for (let i = 0; i <= n; i++) {
    const x = start + ((end - start) * i) / n;
    const y = inclineHeight(x),
      z = inclineZ;
    const wide = passing(x),
      w = 1.578 + wide;
    const bottom = height(x, z);
    const h = Math.max(0.296, y - bottom - 0.872);
    const top = y - 0.863;
    if (i % 2 === 0 || h < 2.7) {
      for (const d of [-1, 1]) {
        const v = z + d * (w - 0.571);
        const foot = height(x, v) - 0.661;
        const rise = Math.max(0.18, top - foot);
        k.box(x, foot + rise * 0.5, v, 0.652, rise, 0.617, green);
        k.box(x, foot + 0.571, v, 1.279, 1.381, 1.211, 0x9c9090, Fx.concrete);
        if (h > 4.81) {
          k.rod([x, foot + 0.717, v], [x, top, z - d * (w - 0.671)], 0.146, green, Fx.paint, 6);
          k.rod([x, foot + 0.717, v], [x + 5.599, top + 5.599 * stationSlope, v], 0.154, 0x577663, Fx.paint, 6);
          k.box(x, top - 0.692, v, 0.881, 0.213, 0.831, vermilion);
        }
      }
      k.box(x, top, z, 0.941, 0.65, 2 * w + 0.311, green);
    }
    if (i < n) {
      const u = start + ((end - start) * (i + 1)) / n;
      const spacing = u - x;
      s.city.solid((x + u) * 0.5, z, spacing + 0.24, 2 * w + 0.181, 105, 0);
      k.box(
        (x + u) * 0.5,
        (inclineHeight(u) + y) * 0.5 - 0.593,
        z,
        spacing * gradient + 0.061,
        0.411,
        2 * w,
        0x494044,
        Fx.concrete,
        0,
        0,
        tilt,
      );
      for (const d of [-1, 1]) {
        k.box(
          (x + u) * 0.5,
          (inclineHeight(u) + y) * 0.5 - 0.667,
          z + d * (w - 0.126),
          spacing * gradient + 0.043,
          0.694,
          0.168,
          green,
          Fx.paint,
          0,
          0,
          tilt,
        );
        k.box(
          (x + u) * 0.5,
          (inclineHeight(u) + y) * 0.5 - 0.361,
          z + d * (w - 0.126),
          spacing * gradient + 0.043,
          0.132,
          0.251,
          vermilion,
          Fx.paint,
          0,
          0,
          tilt,
        );
      }
    }
  }
  for (let i = 0; i < 211; i++) {
    const x = start + ((end - start) * i) / 211;
    const a = start + ((end - start) * (i + 1)) / 211;
    const w = passing(x),
      v = passing(a),
      y = inclineHeight(x);
    k.box(x, y - 0.272, inclineZ, 0.218, 0.178, 2 * w + 2.267, 0x684236, Fx.deck, 0, 0, tilt);
    for (const d of w + v > 0 ? [-1, 1] : [1]) {
      const z = inclineZ + d * w,
        q = inclineZ + d * v;
      for (const [l, h, r, c] of [
        [0, -0.103, 0.031, 0x372f42],
        [0.739, -0.06, 0.07, gray],
        [-0.739, -0.06, 0.07, gray],
      ]) {
        k.rod([x, y + h, z + l], [a, inclineHeight(a) + h, q + l], r, c, Fx.chrome, 6, r, false);
      }
      if (i % 4 === 0) k.rod([x, y - 0.121, z - 0.084], [x, y - 0.121, z + 0.084], 0.123, 0x4a4343, Fx.paint, 9);
    }
  }
  for (const x of [start, end]) {
    k.box(x, inclineHeight(x) + 0.417, inclineZ, 0.432, 1.323, 2.293, green, Fx.paint, 0, 0, tilt);
    for (const d of [-1, 1])
      k.oval(x - 0.13, inclineHeight(x) + 0.628, inclineZ + 0.736 * d, 0.473, 0.449, 0.446, 0xb04925, Fx.rubber, 7, 4);
  }
  s.flush(847);
}
function terminus(s: Scenery, upper: boolean) {
  const k = s.kit,
    { x, y, z } = upper ? hillStation : footStation;
  const dir = upper ? -1 : 1;
  const place = upper ? "temple" : "falls";
  const next = upper ? "falls" : "temple";
  const trees = new Grove(s);
  k.local(x, y, z, upper ? PI : 0, () => {
    k.box(0, -0.673, 0, 14.92, 1.487, 6.678, 0x93887b, Fx.rubble);
    for (let i = -2; i <= 2; i++) {
      k.box(i * 3.229, -5.72, -2.661, 0.437, 10.411, 0.431, green);
      k.rod([i * 3.229, -3.881, -1.121], [i * 3.229, -1.14, -2.918], 0.164, green, Fx.paint, 6);
    }
    k.box(0, -0.037, 0.15, 15.521, 0.237, 6.886, 0xb8936a, Fx.tile);
    k.box(0, 0.091, -2.681, 14.817, 0.032, 0.408, gold, Fx.dots);
    k.box(0, 0.101, -3.09, 15.071, 0.037, 0.104, cream);
    for (const a of [-1, 1]) {
      for (const v of [-2.517, 2.267]) {
        const u = a * 4.581;
        k.box(u, 2.161, v, 0.294, 4.223, 0.321, cedar);
        k.box(u, 0.282, v, 0.493, 0.511, 0.464, iron, Fx.stone);
        k.box(u, 3.917, v, 0.817, 0.254, 0.512, vermilion);
        k.box(u, 3.812, v, 0.364, 0.047, 0.354, gold);
        k.rod([u, 2.712, v], [u - a * 0.958, 3.942, v], 0.079, cedar, Fx.paint, 7);
        lantern(k, u - a * 0.629, 3.056, v, 0xff6227, 0.315);
        s.city.solid(x + dir * u, z + dir * v, 0.438, 0.442, 4.417);
      }
      const u = a * 6.077;
      k.box(u, 1.833, -0.006, 2.446, 3.624, 4.736, a < 0 ? 0xe2cc9f : 0xcdccac, Fx.siding);
      k.box(u, 0.623, 2.382, 2.551, 1.083, 0.188, cedar, Fx.deck);
      k.box(u, 3.651, 0, 2.759, 0.312, 5.191, green);
      lattice(k, u, 1.832, 2.397, 2.213, 1.341, a === 1);
      k.local(u, 0, 0.12, -a * PI * 0.5, () => lattice(k, 0, 1.788, 1.241, 3.867, 1.287, a === 1));
      shrineSign(k, u, 2.99, 2.484, 2.041, 0.706, a > 0 ? "tickets" : next);
      for (let i = 0; i < 9; i++) k.box(u + 0.264 * (i - 4), 0.621, 2.447, 0.056, 1.126, 0.119, 0x581e1c);
      k.box(u, 1.14, 2.533, 2.694, 0.098, 0.747, wood, Fx.deck);
      s.city.solid(x + u * dir, z, 2.66, 5.233, 4.741, y - 0.572);
    }
    for (const d of [-1, 1]) {
      k.local(0, 0, 2.486 * d, d === 1 ? 0 : PI, () => {
        k.box(0, 3.838, 0, 13.735, 0.323, 0.241, vermilion);
        if (d === 1) {
          shrineSign(k, 0, 3.719, 0.181, 4.417, 1.467, place);
          k.local(0, 0, -0.223, PI, () => shrineSign(k, 0, 3.719, 0, 4.417, 1.467, next));
        }
      });
    }
    canopy(k, 17.272, 7.492, 4.52, 2.117, upper ? 0x385854 : 0x42455e);
    for (const u of [-3.044, 3.044]) {
      k.post(u, 0.067, 2, 0.286, 0.955, green, Fx.paint, 8);
      k.post(u, 0.98, 2, 0.337, 0.163, 0x212131, Fx.paint, 8);
      k.box(u, 1.174, 1.956, 0.418, 0.109, 0.482, iron, Fx.paint, 0.226);
      k.box(u, 1.233, 1.978, 0.269, 0.035, 0.281, 0x4bffc8, Fx.neon, 0.226);
      s.city.solid(x + u * dir, z + 2 * dir, 0.571, 0.57, 1.351, y - 0.121);
    }
    for (let i = 0; i < 7; i++) k.box(0, 3.876, (i - 3) * 0.711, 12.79, 0.207, 0.11, cedar);
    k.box(0, 3.636, -0.361, 2.336, 0.112, 0.691, cream, Fx.lamp);
    s.view.lamps.lamp(x, z, 10.731, 0xffc275, 0.921);
  });
  s.flush(621);
  for (const sign of [-1, 1]) {
    const px = x + 8.24 * sign;
    stoneLamp(k, px, z + dir * 3.922, height(px, z + dir * 3.922), 2.611);
    for (let i = 0; i < 3; i++)
      trees.plant(
        px + (1.34 + i * 3.714) * sign,
        z + dir * (5.67 + i * 0.821),
        8.469 + i * 1.287,
        i % 2 ? 0 : 4,
        sign * 0.73,
      );
    trees.plant(px + sign * 1.511, z + dir * 5, 1.48, 10, 0.471, 1.631);
  }
  trees.finish();
  s.flush(281);
  s.detail(x, z, 103, (k) => {
    for (const [a, v, id] of [
      [3.86, 1.69, 3178],
      [3.76, 0.731, 4127],
      [-3.243, -1.357, 2241],
    ]) {
      k.local(x + a * dir, y + 0.09, z + dir * v, (a > 0 ? 1.915 : 3.164) + (upper ? PI : 0), () =>
        person(k, id, "stand"),
      );
    }
  });
}
function carriage(k: Kit, c: number, id: number) {
  const w = 1.342;
  k.box(0, 0.332, 0, 6.815 * gradient, 0.352, 2.29, iron, Fx.paint, 0, 0, tilt);
  for (let i = -2; i <= 2; i++) {
    const x = i * w,
      y = 1.07 + x * stationSlope;
    k.box(x, y - 0.469, 0, w + 0.019, 0.831, 2.39, c);
    k.box(x, y - 0.053, 0, w + 0.013, 0.131, 2.44, wood, Fx.deck);
    k.box(x, y + 2.379, 0, w + 0.019, 0.171, 2.6, cream);
    k.box(x, y + 2.488, 0, w + 0.072, 0.125, 2.637, c);
    k.box(x, y + 2.27, 0, 0.886, 0.053, 0.233, cream, Fx.lamp);
    if (i < 2) {
      k.box(x + 0.662, y + 1.616, 0, 0.074, 1.51, 2.494, cream);
      k.box(x + 0.632, y + 1.114, 0, 0.089, 0.32, 2.547, green);
    }
    if (!i) {
      for (let j = 0; j < 7; j++) {
        k.rod([-0.323, y + 1.836, -1.039 + 0.211 * j], [-0.323, y + 2.234, -1.039 + 0.211 * j], 0.013, iron, Fx.chrome);
        k.oval(-0.323, y + 1.796, -1.039 + 0.211 * j, 0.149, 0.211, 0.033, cream, Fx.paint, 8, 6);
      }
    } else {
      k.box(x + 0.311, y + 0.46, 0, 0.559, 0.177, 2.14, 0x367767);
      k.box(x + 0.531, y + 0.781, 0, 0.174, 0.742, 2.14, 0x397673);
    }
    for (const d of [-1, 1]) {
      const z = d * 1.211;
      k.box(x, y + 0.473, z, w, 0.994, 0.14, c);
      k.box(x, y + 0.852, z, w, 0.121, 0.187, cream);
      k.box(x, y + 0.972, z, w, 0.076, 0.197, gold);
      for (const a of [-1, 1]) k.box(x + a * 0.63, y + 1.571, z, 0.104, 1.39, 0.139, cream);
      k.box(x, y + 2.171, z, w, 0.28, 0.151, cream);
      k.box(x, y + 2.352, z, w + 0.101, 0.137, 0.307, green);
      k.box(x, y + 0.115, z, w, 0.189, 0.176, green);
      if (i === 0) {
        k.post(x + 0.19, y + 1.141, z, 0.018, 0.991, iron, Fx.chrome, 6);
        k.box(x, y + 0.561, z, 0.042, 1.118, 0.189, green);
      } else if (abs(i) === 1)
        k.oval(x, y + 0.53, z + d * 0.082, 0.727, 0.334, 0.104, cream, Fx.paint, 9, 5, 0.0, 0, 0, 0.472);
    }
  }
  for (const d of [-1, 1]) {
    const x = 2.284 * d,
      y = stationSlope * x + 0.292;
    for (const a of [-1, 1]) {
      const z = 0.768 * a;
      k.rod([x, y, z - a * 0.121], [x, y, z + a * 0.121], 0.381, 0x252737, Fx.paint, 12);
      k.rod([x, y, z + a * 0.12], [x, y, z + a * 0.152], 0.243, gray, Fx.chrome, 11);
    }
    k.local(3.341 * d, 1.07 + stationSlope * 2 * w * d, 0, d * PI * 0.5, () => {
      k.box(0, 0.163, 0, 2.534, 1.609, 0.122, c);
      k.box(0, 0.881, 0.013, 2.55, 0.168, 0.161, cream);
      k.box(0, 2.154, 0, 2.539, 0.273, 0.138, cream);
      k.box(0, 2.076, 0.089, 1.339, 0.111, 0.154, gold, Fx.lamp);
      k.box(0, -0.381, 0.139, 2.612, 0.197, 0.314, green);
      k.box(0, 0.166, 0.113, 1.631, 0.472, 0.071, cream);
      k.box(0, 0.142, 0.159, 1.423, 0.411, 0.043, green);
      for (const a of [-1, 1]) {
        k.post(a * 1.146, 0.711, 0.003, 0.04, 1.457, cream);
        k.rod([a * 0.937, 0.418, 0.031], [a * 0.937, 0.418, 0.191], 0.192, gray, Fx.chrome, 10);
        k.rod([a * 0.937, 0.418, 0.191], [a * 0.937, 0.418, 0.212], 0.151, cream, Fx.lamp, 10);
      }
      for (let i = -3; i <= 3; i++) k.box(i * 0.181, 0.14, 0.204, 0.041, 0.239, 0.028, cream);
    });
  }
  k.local(1.438, 1.072 + stationSlope * w, -0.689, PI * 0.7, () => person(k, 392 + id, "stand"));
}
export function funicular(s: Scenery) {
  trestle(s);
  terminus(s, false);
  terminus(s, true);
  const cars = [vermilion, 0x1e8f7e].map((color, id) => {
    const k = new Kit();
    carriage(k, color, id);
    return s.view.mesh(k);
  });
  return (sim: Simulation) => {
    const riding = sim.trip === "falls",
      time = riding ? sim.tripTime : 0;
    const { p } = sim;
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i],
        leg = i ^ sim.carSwap;
      const q = inclinePosition(time, leg);
      car.visible = abs(p.x - q.x) < 525 && abs(p.z - q.z) < 525;
      if (car.visible) {
        car.position.set(q.x, q.y, q.z);
        car.rotation.y = q.yaw;
      }
    }
  };
}
