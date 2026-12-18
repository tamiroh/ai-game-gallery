import { freighter } from "./coast";
import { Fx, Kit, pick, tone } from "./kit";
import { dice, smooth } from "./map";
import { cream, iron, wood, type Scenery } from "./scenery";
import { person } from "./life";

const red = 0xe25329,
  straw = 0xffac26,
  blue = 0x315575,
  white = 0xe9e3d6;
const colors = [0x9b422e, 0x3c7d74, 0xc7922e, 0xb7b4ac, 0x245473, 0x6184a1, 0xc65731];
export function container(k: Kit, c: number, id: number) {
  k.box(0, 1.31, 0, 12.213, 2.579, 2.47, c, Fx.panel);
  for (const d of [-1, 1]) {
    k.local(0, 0, 0, d < 0 ? Math.PI : 0, () => {
      k.front(0, 1.298, 1.251, 4.72, 1.808, white, Fx.island + 3 + (id % 3));
      for (let i = 0; i < 2; i++) k.box(0, 0.121 + i * 2.384, 1.231, 12.22, 0.128, 0.08, tone(c, 0.687));
      k.box(6.102, 1.318, 0, 0.062, 2.418, 2.35, tone(c, 0.853), Fx.siding);
      for (let i = -1; i <= 1; i++) k.box(6.157, 1.318, i * 0.741, 0.069, 2.425, 0.059, 0xb39f89);
    });
  }
}
export function stacks(s: Scenery, x: number, z: number, n: number, rows: number, seed: number) {
  const k = s.kit,
    r = dice(seed);
  for (let i = 0; i < n; i++) {
    const u = x + (i - (n - 1) * 0.5) * 12.869;
    for (let j = 0; j < rows; j++) {
      const v = z + (j - (rows - 1) * 0.5) * 2.887;
      const h = Math.floor(1 + r() * 4);
      for (let level = 0; level < h; level++) {
        const tint = Math.floor(r() * colors.length);
        k.local(u, 0.021 + 2.618 * level, v, 0, () => container(k, colors[tint], tint));
      }
      s.city.solid(u, v, 12.234, 2.54, h * 2.626);
    }
  }
  s.city.footprints.push({ x, z, w: n * 12.856, d: rows * 2.86 });
}
export function crane(s: Scenery, z: number, id: number, x = -327) {
  const k = s.kit;
  const beam = id % 2 ? blue : red;
  k.local(x, 0, z, 0, () => {
    for (const side of [-1, 1]) {
      const dz = side * 9.14;
      for (const u of [-10.22, 10.22]) {
        k.box(u, 2.152, dz, 2.644, 2.387, 8.241, beam);
        k.box(u, 3.423, dz, 2.726, 0.251, 8.341, straw);
        k.box(u, 1.29, dz, 2.746, 0.346, 8.299, iron);
        for (let n = -2; n < 3; n++) {
          k.rod([u - 1.324, 0.819, dz + n * 1.624], [u + 1.324, 0.819, dz + n * 1.624], 0.773, iron, Fx.rubber, 8);
          k.box(u + 1.348, 2.183, dz + n * 1.624, 0.087, 0.994, 0.686, straw, Fx.paint, 0.445);
        }
        const sideX = u < 0 ? -1 : 1;
        k.rod([u, 3, dz], [sideX * 6.12, 34.186, side * 4.621], 1.363, beam, Fx.paint, 5, 0.963);
        k.rod([u, 4.51, dz], [-sideX * 6.113, 34.186, side * 4.621], 0.331, beam, Fx.paint, 5);
        s.city.solid(x + u, z + dz, 2.752, 8.516, 6.87);
        s.view.lamps.lamp(x + u, z + dz, 18.066, 0xffb557, 0.867);
        k.box(u, 3.811, dz, 0.688, 0.514, 1.866, cream, Fx.neon);
      }
      k.box(0, 14.434, side * 7.369, 19.756, 0.991, 1.574, beam);
      k.box(0, 15.131, side * 7.369, 19.932, 0.305, 1.766, cream);
      k.box(0, 14.614, side * 8.26, 11.962, 3.234, 0.113, blue);
      k.local(0, 14.614, side * 8.335, side === 1 ? 0 : Math.PI, () =>
        k.front(0, 0, 0, 11.83, 3.11, white, Fx.island + 2),
      );
      k.box(-6.271, 43.401, side * 4.411, 1.416, 22.946, 1.544, beam);
      k.rod([6.187, 34.232, side * 4.46], [-6.28, 54.31, side * 4.41], 0.733, beam, Fx.paint, 6);
      for (const reach of [-45, -28, 15.62]) {
        k.rod([-6.29, 54.36, side * 4.421], [reach, 36.118, side * 4.41], 0.096, iron, Fx.paint, 5);
      }
      for (const h of [33.557, 36.832]) k.box(-13.621, h, side * 4.417, 69.363, 0.697, 0.778, beam);
      for (let a = 0; a < 16; a++) {
        const q = -48.138 + 4.314 * a;
        k.rod([q, 33.57, side * 4.412], [q + 2.15, 36.83, side * 4.412], 0.224, beam, Fx.paint, 4);
        k.rod([q + 2.15, 36.83, side * 4.412], [q + 4.314, 33.57, side * 4.412], 0.224, beam, Fx.paint, 4);
        if (a % 3 === 0) k.box(q, 33.113, side * 4.44, 0.886, 0.242, 0.876, 0xffd59c, Fx.lamp);
      }
      k.post(-6.29, 54.476, side * 4.42, 0.336, 0.798, 0xff411c, Fx.neon);
    }
    k.box(-6.291, 54.331, 0, 1.479, 0.968, 9.411, beam);
    k.box(14.76, 35.105, 0, 11.831, 6.918, 8.667, cream, Fx.panel);
    k.box(14.761, 37.863, 0, 11.926, 0.522, 8.74, beam);
    k.box(14.77, 32.334, 0, 11.967, 0.913, 8.781, beam);
    k.box(17.39, 30.083, 0, 5.519, 3.537, 6.694, iron, Fx.concrete);
    k.local(20.718, 35.214, 0, Math.PI / 2, () => k.front(0, 0, 0, 8.131, 4.314, white, Fx.island + 2));
    k.box(10.508, 30.109, 3.577, 2.823, 3.136, 2.442, straw);
    k.box(10.497, 30.549, 3.568, 2.941, 1.522, 2.583, 0x31688e, Fx.glass);
  });
  s.flush(873);
  k.local(0, 0, 0, Math.PI / 2, () => container(k, pick(dice(834 + id), colors), id));
  k.box(0, 2.862, 0, 2.882, 0.612, 12.634, straw);
  for (let i = -5; i <= 5; i++) k.box(1.471, 2.866, i, 0.052, 0.578, 0.46, iron, Fx.paint, 0.471);
  const load = s.view.mesh(k);
  k.box(0, 0, 0, 3.863, 1.771, 9.381, straw);
  const pulley = s.view.mesh(k);
  for (const u of [-1, 1]) for (const v of [-1, 1]) k.post(0.993 * u, 0, 3.829 * v, 0.067, 1, iron, Fx.paint, 5);
  const cables = s.view.mesh(k);
  return (time: number) => {
    const t = (time + id * 1.657 + 6.841) % 16;
    const position = smooth(1.86, 5.762, t) * smooth(13.762, 9.86, t);
    const travel = Math.sin(Math.PI * position);
    const y = 13.488 * (1 - position) + 6.65 * position + 11.48 * travel;
    const px = x - 31.195 + 30.784 * position;
    pulley.position.set(px, 33.211, z);
    load.position.set(px, y, z - 0.183 * Math.sin(t * 3) * travel);
    load.rotation.z = 0.026 * Math.sin(t * 2.564) * travel;
    cables.position.set(px, y + 3.053, z);
    cables.scale.y = 30.22 - y;
  };
}

export function carriage(k: Kit) {
  k.box(0, 0.798, 1.659, 1.337, 0.318, 0.243, 0x435371, Fx.panel);
  for (const side of [-1, 1]) {
    k.box(side * 0.528, 1.052, 1.658, 0.158, 1.596, 0.193, black);
    k.box(side * 0.523, 0.277, 2.57, 0.194, 0.137, 1.797, iron);
  }
}
export function forklift(k: Kit, fixed = true) {
  k.box(0, 0.741, 0, 1.668, 0.728, 2.693, straw);
  k.box(0, 0.425, 0, 1.629, 0.271, 2.82, iron);
  k.box(0, 1.076, -0.892, 1.693, 0.807, 1.083, straw);
  k.box(0, 1.462, -0.938, 1.692, 0.193, 0.963, black);
  k.box(0, 2.596, 0, 1.779, 0.216, 1.702, iron);
  k.box(0, 1.025, -1.456, 1.531, 0.379, 0.071, black, Fx.panel);
  for (let n = -2; n <= 2; n++) k.box(0, 1.043 + n * 0.068, -1.51, 1.219, 0.024, 0.031, 0x6b7789);
  k.box(0, 1.001, 0.693, 1.432, 0.652, 0.339, straw);
  k.rod([-0.314, 1.291, 0.728], [-0.314, 1.638, 0.489], 0.045, iron, Fx.chrome, 7);
  k.ring(-0.314, 1.636, 0.491, 0.229, 0.021, black, Fx.rubber, 11);
  k.box(-0.309, 1.64, 0.494, 0.466, 0.037, 0.047, iron);
  k.post(0.413, 1.289, 0.693, 0.02, 0.352, iron, Fx.chrome, 7);
  k.oval(0.412, 1.644, 0.689, 0.106, 0.128, 0.101, red, Fx.paint, 7, 5);
  k.box(0, 3.323, 1.482, 1.263, 0.189, 0.246, straw);
  if (fixed) carriage(k);
  k.post(0, 0.887, 1.483, 0.109, 0.766, iron, Fx.panel, 8);
  k.post(0, 1.638, 1.48, 0.06, 1.663, 0xa0b1b5, Fx.chrome, 8);
  for (const n of [-1, 1]) {
    k.box(n * 0.654, 1.341, -1.453, 0.251, 0.122, 0.073, 0xff3616, Fx.red);
    k.box(n * 0.686, 2.481, 0.891, 0.356, 0.255, 0.331, black);
    k.box(n * 0.686, 2.477, 1.048, 0.283, 0.158, 0.051, cream, Fx.lamp);
    k.rod([n * 0.61, 0.431, 0.873], [n * 0.963, 0.431, 0.873], 0.108, black, Fx.rubber, 8);
  }
  k.post(0.608, 2.658, -0.539, 0.141, 0.284, 0xff790e, Fx.neon);
  k.box(0, 1.057, -0.179, 0.876, 0.215, 0.66, black);
  k.box(0, 1.453, -0.491, 0.79, 0.927, 0.242, black);
  for (const side of [-1, 1]) {
    for (const z of [-0.89, 0.88]) {
      k.rod([side * 0.596, 0.431, z], [side * 0.917, 0.431, z], 0.444, black, Fx.rubber, 11);
      k.rod([side * 0.918, 0.431, z], [side * 0.936, 0.431, z], 0.224, straw, Fx.paint, 9);
      k.post(side * 0.74, 0.95, z * 0.83, 0.061, 1.609, iron);
    }
    k.box(side * 0.523, 1.776, 1.482, 0.177, 3.276, 0.218, iron);
  }
}
const black = 0x292e43;
function roadGate(s: Scenery, x: number, z: number, angle: number, id: number) {
  const k = s.kit;
  k.local(x, 0, z, angle, () => {
    for (const side of [-1, 1]) {
      k.post(side * 7.649, 0, 0, 0.198, 8.818, iron);
      k.box(side * 7.649, 0.617, 0, 0.817, 1.289, 0.827, 0x99918e, Fx.concrete);
      k.rod([side * 7.647, 4.752, 0], [side * 5.071, 7.1, 0], 0.109, iron);
      s.city.solid(x + Math.cos(angle) * side * 7.649, z - Math.sin(angle) * side * 7.649, 0.813, 0.814, 8.826);
    }
    k.box(0, 7.712, 0, 15.319, 2.951, 0.439, iron);
    k.front(0, 7.712, 0.236, 14.943, 2.719, white, Fx.island + id);
    k.local(0, 7.712, -0.239, Math.PI, () => k.front(0, 0, 0, 14.943, 2.719, white, Fx.island + 1));
    for (const dx of [-4.84, 0, 4.84]) k.box(dx, 9.214, 0, 1.793, 0.095, 0.778, cream, Fx.lamp);
  });
}
export function port(s: Scenery) {
  const k = s.kit;
  const hoists = [1118, 1196, 1287].map((z, i) => {
    k.local(-358, -1.392, z, Math.PI / 2, () => freighter(k, 74 + i));
    s.flush(621);
    return crane(s, z, i);
  });
  for (const [x, n, weight, rows] of [
    [-257, 2, 1, [1151, 1167, 1218]],
    [-257, 2, 1, [1276, 1327, 1373]],
    [-249, 3, 2, [1036, 1052, 1072, 1093]],
    [-314, 2, 3, [1142, 1171, 1223]],
    [-314, 2, 3, [1261, 1319, 1346]],
  ] as const) {
    for (const z of rows) stacks(s, x, z, n, 4, z * weight);
    s.flush(489);
  }
  for (const z of [1153, 1226, 1257, 1332]) stacks(s, -181, z, 1, 3, z + 67);
  s.flush(489);
  for (let j = 0; j < 20; j++) {
    const z = 1012 + j * 19.051;
    if ([1118, 1196, 1287].some((c) => Math.abs(z - c) < 16)) continue;
    k.box(-337, 0.075, z, 0.817, 0.28, 6.593, straw);
    for (let q = -2; q < 3; q++) k.flat(-337, 0.226, z + q * 1.313, 0.827, 0.683, black);
    s.city.solid(-339.161, z, 1.069, 1.066, 0.888);
    k.post(-339.161, 0.06, z, 0.457, 0.679, iron, Fx.paint, 8);
    k.post(-339.161, 0.721, z, 0.614, 0.156, straw, Fx.paint, 10);
  }
  s.flush(441);
  for (const [x, z, angle] of [
    [-306, 1205, -0.648],
    [-304, 1303, 1.174],
    [-256, 1197, -0.974],
    [-321.442, 1151.132, 0.17],
    [-172, 1273, -0.751],
  ]) {
    k.local(x, 0, z, angle, () => forklift(k));
    const sn = Math.sin(angle),
      cs = Math.cos(angle);
    for (const [offset, w, h] of [
      [-0.752, 1.942, 2.951],
      [0.742, 1.933, 3.396],
      [2.397, 1.36, 0.395],
    ]) {
      const span = offset > 2 ? 2.157 : 1.518;
      s.city.solid(
        x + sn * offset,
        z + cs * offset,
        Math.abs(sn) * span + Math.abs(cs) * w,
        Math.abs(cs) * span + Math.abs(sn) * w,
        h,
      );
    }
    s.city.solid(x + 2.262, z - 1.214, 0.546, 0.546, 1.943);
    k.local(x + 2.262, 0, z - 1.214, angle + 1.487, () => person(k, x + z, "serve", false, "crew"));
    for (const u of [4.119, 5.429]) {
      k.box(x - u, 0.656, z, 1.249, 1.342, 1.247, wood, Fx.siding);
      for (const i of [-0.364, 0.364]) k.box(x - u + i, 0.656, z, 0.082, 1.346, 1.313, iron);
    }
    s.city.solid(x - 4.771, z, 2.57, 1.258, 1.481);
    s.flush(328);
  }
  roadGate(s, -152, 1102, Math.PI, 0);
  roadGate(s, -284, 1144, Math.PI, 2);
  roadGate(s, -152, 557, Math.PI, 0);
  s.flush(517);
  return (time: number) => {
    for (const move of hoists) move(time);
  };
}
