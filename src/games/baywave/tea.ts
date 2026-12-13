import { tuft } from "./leaves";
import * as T from "three";
import { Fx, Kit, pick, tone, type V } from "./kit";
import { height, leafHouse, TAU, dice, inside, type Point } from "./map";
import { lattice, canopy } from "./timber";
import { Vapour } from "./steam";
import { person } from "./citizens";
import { pot, notice } from "./architecture";
import { foliage, wood, cream, iron, lantern, bench, type Scenery } from "./scenery";

const { x: cx, z: cz } = leafHouse;
const deck = height(cx, cz);
const bamboo = 0x90824b,
  rail = 0x774530,
  green = 0x265943,
  cedar = 0x55392d,
  champagne = 0xf1cc7b;
function fieldPoint(angle: number, distance: number) {
  const radius =
    distance + Math.sin(angle * 4 + 0.03 * distance) * 3.061 + 4.291 * Math.cos(angle * 2.976 + 0.037 * distance);
  return { x: cx + Math.sin(angle) * radius, z: cz + Math.cos(angle) * radius };
}
function open(s: Scenery, p: Point) {
  if (p.z < -1616 || p.z > -1277 || p.x > 682 || p.x < 354) return false;
  if (s.ground.at(p) !== "grass") return false;
  if (s.city.nearby(p.x, p.z).some((o) => inside(p, o, 1.875))) return false;
  for (const side of [-1, 1]) {
    if (
      s.ground.at({ x: p.x + side * 3.761, z: p.z }) !== "grass" ||
      s.ground.at({ x: p.x, z: p.z + side * 3.761 }) !== "grass"
    )
      return false;
  }
  return true;
}
function sprigs(k: Kit, center: V[], color: number) {
  const r = dice(center[0][0] * 135 + center[0][2] * 711);
  for (let i = 1; i < center.length; i++) {
    const p = center[i - 1],
      q = center[i];
    for (let b = 0; b < 10; b++) {
      const t = (b + r()) / 10,
        d = ((b % 3) - 1) * 0.711;
      const theta = Math.atan2(p[2] - q[2], q[0] - p[0]);
      const x = p[0] + (q[0] - p[0]) * t + Math.sin(theta) * d,
        z = p[2] + (q[2] - p[2]) * t + Math.cos(theta) * d;
      const y = p[1] + (q[1] - p[1]) * t - 0.327 * d * d;
      tuft(k, x, y, z, theta, 1.533 + d * 0.78, 0.786, 0.994, tone(color, 1.077 + 0.285 * r()), b % 2);
    }
    for (let j = 0; j < 14; j++) {
      const t = r(),
        shift = r() - 0.5;
      const x = p[0] + (q[0] - p[0]) * t + shift;
      const z = p[2] + (q[2] - p[2]) * t + r() - 0.5;
      const y = p[1] + (q[1] - p[1]) * t - 0.074;
      for (let b = 0; b < 4; b++) {
        const h = 0.138 + 0.157 * r(),
          a = r() * TAU,
          w = 0.036 + 0.073 * r();
        const u = Math.cos(a),
          v = Math.sin(a);
        const A: V = [x, y, z],
          B: V = [x + h * u - w * v, y + h * 0.732, z + h * v + w * u];
        const C: V = [x + h * 1.433 * u, y + h * 0.83, z + h * 1.433 * v],
          D: V = [x + 0.529 * h * u + w * v, y + h * 0.531, z + 0.529 * h * v - w * u];
        const ink = tone(color, 0.891 + 0.524 * r());
        k.quad(A, B, C, D, ink, Fx.leaf);
        k.quad(A, D, C, B, tone(ink, 0.812), Fx.leaf);
      }
    }
  }
}
function pickers(s: Scenery) {
  const rng = dice(335892);
  for (let i = 0; i < 33; i++) {
    const a = rng() * TAU,
      r = 36 + Math.floor(rng() * 23) * 4.36;
    const p = fieldPoint(a, r + 2.144);
    const base = fieldPoint(a, r);
    if (s.ground.at(p) !== "grass" || s.city.nearby(p.x, p.z).some((o) => inside(p, o, 0.673))) continue;
    if (!s.city.nearby(base.x, base.z).some((o) => inside(base, o, 0.582) && o.w === 2.002)) continue;
    const y = height(p.x, p.z),
      turn = Math.atan2(p.x - base.x, p.z - base.z);
    s.city.solid(p.x, p.z, 0.608, 0.666, 1.883);
    s.detail(p.x, p.z, 91, (k) =>
      k.local(p.x, y, p.z, turn, () => {
        person(k, 1719 + 173 * i, "serve");
        k.post(0, 1.72, 0, 0.431, 0.076, 0xbc7f39, Fx.paint, 19, 0.386);
        k.post(0, 1.789, 0, 0.396, 0.191, 0xf9ca6c, Fx.paint, 19, 0.117);
        k.post(0, 1.851, 0, 0.311, 0.029, green, Fx.paint, 19, 0.268);
        k.post(0, 0.707, 0.384, 0.179, 0.541, wood, Fx.paint, 15, 0.249);
        for (let j = 0; j < 11; j++)
          k.post(0, 0.732 + j * 0.047, 0.384, 0.194 + 0.006 * j, 0.023, bamboo, Fx.paint, 15);
        k.oval(0, 1.269, 0.383, 0.443, 0.251, 0.446, 0x92af36, Fx.tea, 9, 5);
        for (let j = -1; j <= 1; j++)
          tuft(k, j * 0.073, 1.314, 0.385 + j * 0.054, i + j, 0.673 * j, 0.389, 0.415, 0xbadd39, i % 2);
        for (const d of [-1, 1]) k.rod([0.186 * d, 1.142, 0.322], [0.18 * d, 1.389, 0.035], 0.022, bamboo, Fx.paint, 5);
      }),
    );
  }
}
function terraces(s: Scenery) {
  const r = dice(43199),
    k = s.kit;
  for (let j = 0; j < 31; j++) {
    const radius = 35 + 4.36 * j;
    const n = Math.ceil((radius * TAU) / 2.214);
    const ink = pick(r, [0x78ad33, 0x6ca23b, 0x57913d, 0x83aa27, 0x89ac37]);
    const profile = [
      [0.784, -0.293],
      [1.074, 0.523],
      [1.015, 0.859],
      [0.761, 1.099],
      [0.418, 1.249],
      [0, 1.297],
      [-0.429, 1.257],
      [-0.776, 1.076],
      [-0.984, 0.83],
      [-1.073, 0.504],
      [-0.781, -0.297],
    ];
    const contour = (i: number): V[] => {
      const t = (TAU * i) / n;
      const p = fieldPoint(t, radius),
        top = height(p.x, p.z);
      return profile.map(([d, h]) => {
        const q = fieldPoint(t, radius + d);
        return [q.x, (h < 0 ? height(q.x, q.z) : top) + h + 0.029 * Math.sin(i * 13 + j * 191), q.z];
      });
    };
    const ready = (i: number) => {
      const a = (i * TAU) / n;
      const p = fieldPoint(a, radius);
      if (Math.abs(Math.sin(4 * a)) < 12 / radius || !open(s, p)) return false;
      return true;
    };
    const plot = Array.from({ length: n + 1 }, (_, i) => ready(i));
    let path: V[] = [];
    function finish() {
      if (path.length > 1) {
        const line = path;
        const p = line[line.length >> 1];
        s.detail(p[0], p[2], 42, (k) => sprigs(k, line, ink));
      }
      path = [];
    }
    for (let i = 1; i <= n; i++) {
      if (!plot[i - 1] || !plot[i]) {
        finish();
        continue;
      }
      const a = contour(i - 1),
        b = contour(i);
      for (let m = 0; m < a.length - 1; m++) {
        const tint = tone(ink, [0.442, 0.619, 0.841, 0.937, 1.063, 1, 0.929, 0.814, 0.663, 0.434][m]);
        k.quad(a[m], b[m], b[m + 1], a[m + 1], tint, Fx.tea);
      }
      for (const end of [i < 2 || !plot[i - 2] ? a : [], i === n || !plot[i + 1] ? b : []]) {
        for (let v = 1; v < end.length - 1; v++) {
          if (end === a) k.tri(end[0], end[v], end[v + 1], ink, Fx.tea);
          else k.tri(end[0], end[v + 1], end[v], ink, Fx.tea);
        }
      }
      if (!path.length) path.push(a[5]);
      path.push(b[5]);
      const x = (a[5][0] + b[5][0]) * 0.5,
        z = (a[5][2] + b[5][2]) * 0.5;
      s.city.solid(x, z, 2.002, 2.003, 1.224);
      if (path.length > 13) finish();
    }
    finish();
    if (k.count > 4273) s.flush(468);
  }
  s.flush(468);
}

function fan(s: Scenery, x: number, z: number, turn: number) {
  const y = height(x, z),
    k = s.kit;
  k.local(x, y, z, turn, () => {
    k.post(0, -0.19, 0, 0.364, 0.5, iron);
    k.post(0, 0.224, 0, 0.123, 6.748, 0xb4bec3, Fx.paint, 7, 0.084);
    k.box(0, 1.44, 0, 0.398, 0.671, 0.393, 0x7b8179);
    for (let j = 0; j < 7; j++) k.box(0, 1.517 + j * 0.027, 0.199, 0.248, 0.018, 0.011, iron);
    k.rod([0, 6.818, -0.723], [0, 7, 0.428], 0.271, cream, Fx.paint, 10, 0.227);
    k.box(0, 7.277, -0.566, 0.076, 0.832, 0.576, green);
    for (let j = 0; j < 3; j++) k.post(0, 2.017 + 0.434 * j, 0, 0.133, 0.211, j % 2 ? iron : champagne);
  });
  s.city.solid(x, z, 0.386, 0.396, 7.5);
  const blades = new Kit();
  blades.rod([0, 0, -0.151], [0, 0, 0.274], 0.176, 0xf26732, Fx.paint, 9, 0.105);
  for (let j = 0; j < 3; j++) {
    const a = (TAU * j) / 3;
    const point = (r: number, u: number, v: number): V => [
      Math.sin(a) * r + u * Math.cos(a),
      Math.cos(a) * r - u * Math.sin(a),
      v,
    ];
    blades.quad(
      point(0.108, -0.083, 0.06),
      point(0.112, 0.081, 0.041),
      point(1.19, 0.219, -0.054),
      point(1.228, -0.116, 0.019),
      cream,
    );
    blades.quad(
      point(0.108, -0.083, 0.06),
      point(1.228, -0.116, 0.019),
      point(1.19, 0.219, -0.054),
      point(0.112, 0.081, 0.041),
      cream,
    );
    blades.rod(point(1.17, -0.105, 0.019), point(1.17, 0.208, -0.044), 0.043, 0xf1753c, Fx.paint, 4);
  }
  const root = s.view.mesh(blades);
  root.position.set(x + Math.sin(turn) * 0.503, y + 7, z + Math.cos(turn) * 0.503);
  root.rotation.y = turn;
  return root;
}
export const teaSeat = { x: cx + 17.74, z: cz + 4.602, y: deck + 1.367, yaw: 1.851 };
function table(s: Scenery, vapour: Vapour, x: number, z: number, angle: number) {
  const k = s.kit;
  k.local(x, deck + 0.077, z, angle, () => {
    k.box(0, 0.69, 0, 1.727, 0.1, 1.148, rail, Fx.deck);
    for (const d of [-1, 1]) {
      for (const a of [-1, 1]) {
        k.box(0.703 * d, 0.347, a * 0.465, 0.087, 0.712, 0.084, cedar);
        k.box(0.371 * d, 0.208, a * 1.036, 0.079, 0.447, 0.277, cedar);
      }
      k.box(0, 0.427, d * 1.013, 1.287, 0.09, 0.447, wood, Fx.deck);
      k.oval(0, 0.493, d * 1.013, 0.646, 0.093, 0.469, 0xc34d38, Fx.paint, 10, 6, 0, 0.211, 0, 0.424);
    }
    k.box(0, 0.751, 0.102, 1.19, 0.031, 0.637, 0x73382d);
    k.box(0, 0.778, 0.102, 1.142, 0.029, 0.598, 0x262639);
    for (const d of [-1, 1]) {
      k.box(0.567 * d, 0.803, 0.102, 0.024, 0.046, 0.623, 0x521f27);
      k.box(0, 0.81, 0.118 + d * 0.294, 1.168, 0.037, 0.021, 0x5a2833);
    }
    for (let i = 0; i < 54; i++) {
      const u = (i - 26.5) * 0.019;
      k.box(u, 0.798, 0.098, 0.017, 0.003, 0.507, i % 2 ? 0xac793d : 0x9d673a);
      for (const v of [-0.112, 0.307]) k.box(u, 0.8, v, 0.02, 0.003, 0.008, 0x6b362a);
    }
    for (let i = 0; i < 16; i++) {
      const a = (TAU * i) / 16;
      k.local(-0.225, 0.881, 0.169, a, () => {
        k.box(0, 0, 0.155, 0.017, 0.059, 0.005, green, Fx.paint, 0.263);
        k.box(0, 0.001, 0.157, 0.044, 0.017, 0.006, green, Fx.paint, 0.263);
        k.oval(0.023, 0.014, 0.159, 0.012, 0.013, 0.007, 0x528e7c, Fx.paint, 6, 4);
      });
    }
    k.post(-0.225, 0.796, 0.169, 0.108, 0.04, 0xc0a785, Fx.paint, 19);
    k.post(-0.225, 0.822, 0.169, 0.138, 0.131, cream, Fx.paint, 24, 0.172);
    k.post(-0.225, 0.949, 0.169, 0.174, 0.017, 0x48796b, Fx.paint, 24);
    k.post(-0.225, 0.965, 0.169, 0.162, 0.002, 0xf1e3c1, Fx.paint, 24);
    k.post(-0.225, 0.967, 0.169, 0.149, 0.002, 0x82a632, Fx.paint, 24);
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4;
      k.oval(
        -0.225 + 0.124 * Math.sin(a),
        0.97,
        0.169 + 0.128 * Math.cos(a),
        0.019,
        0.007,
        0.02,
        0xbdd763,
        Fx.paint,
        6,
        3,
      );
    }
    k.post(0.211, 0.797, 0.174, 0.226, 0.025, 0x4f8b85, Fx.paint, 18, 0.237);
    k.post(0.211, 0.82, 0.174, 0.21, 0.005, 0xeacb9b, Fx.paint, 18);
    for (let i = 0; i < 3; i++)
      k.oval(
        0.211 + 0.113 * Math.sin(2.1 * i),
        0.877,
        0.174 + 0.119 * Math.cos(i * 2.1),
        0.162,
        0.129,
        0.163,
        [0xf4918d, 0xa5cf74, cream][i],
        Fx.paint,
        11,
        7,
        0,
        0,
        0,
        0.729,
      );
    k.rod([-0.102, 0.825, -0.103], [0.417, 0.825, -0.103], 0.011, bamboo, Fx.paint, 5, 0.019);
    k.post(-0.381, 0.817, -0.062, 0.069, 0.152, bamboo, Fx.paint, 18, 0.056);
    k.post(-0.381, 0.947, -0.062, 0.061, 0.013, 0x472c28, Fx.paint, 20);
    k.post(-0.381, 0.969, -0.062, 0.059, 0.039, 0xe8bb6b, Fx.paint, 24);
    for (let j = 0; j < 33; j++)
      k.local(-0.381, 1.004, -0.062, (TAU * j) / 33, () => {
        k.rod([0, 0, 0.052], [0, 0.066, 0.083], 0.004, champagne, Fx.paint, 4);
        k.rod([0, 0.066, 0.083], [0, 0.104, 0.095], 0.003, champagne, Fx.paint, 4);
        k.rod([0, 0.104, 0.095], [0, 0.119, 0.089], 0.003, champagne, Fx.paint, 4);
      });
    k.oval(0.459, 0.952, -0.242, 0.264, 0.29, 0.261, green, Fx.paint, 16, 7, 0, 0, 0, 0.66);
    for (let i = 0; i < 27; i++) {
      const a = (TAU * i) / 27;
      k.local(0.459, 0.952, -0.242, a, () => {
        const h = 0.031 * Math.sin((i * TAU) / 9);
        k.oval(0, h, 0.131, 0.014, 0.014, 0.009, champagne, Fx.paint, 6, 4);
      });
    }
    k.post(0.459, 1.061, -0.242, 0.103, 0.011, champagne, Fx.paint, 29);
    k.oval(0.459, 1.082, -0.242, 0.192, 0.073, 0.192, cedar, Fx.paint, 14, 6);
    k.post(0.459, 1.082, -0.242, 0.036, 0.069, green);
    k.rod([0.503, 0.963, -0.24], [0.685, 1.016, -0.204], 0.044, green, Fx.paint, 9, 0.03);
    k.rod([0.378, 0.984, -0.249], [0.233, 1.046, -0.231], 0.062, green, Fx.paint, 11, 0.046);
  });
  const u = x - 0.225 * Math.cos(angle) + 0.169 * Math.sin(angle),
    v = z + 0.225 * Math.sin(angle) + 0.169 * Math.cos(angle);
  vapour.add(u, deck + 1.053, v, 0.186, 6, 0.137, 0.105);
  s.city.solid(x, z, 2.549, 1.612, 0.974, deck);
}
function pavilion(s: Scenery) {
  const k = s.kit;
  const mist = new Vapour();
  k.local(cx, deck, cz, 0, () => {
    k.flat(8, 0.036, 0.369, 26.486, 25.694, 0x9e6542, Fx.deck);
    k.flat(15.781, 0.033, 1.717, 21.367, 32.624, 0x9b7453, Fx.deck);
    k.flat(0, 0.046, 7.414, 16.381, 5.36, 0xcfa97b, Fx.stone);
    k.box(2.973, 2.322, -5.183, 13.713, 4.776, 10.214, 0xd9a679, Fx.siding);
    k.box(2.973, 0.338, -5.183, 14.18, 0.774, 10.634, 0x58463b, Fx.stone);
    k.box(2.973, 4.766, -5.183, 15.042, 0.285, 12.166, cedar);
    k.local(3, 0, -5.016, 0, () => canopy(k, 17.516, 14.611, 4.829, 3.28));
    for (let i = -2; i <= 2; i++) {
      const q = 2.973 + 2.621 * i;
      lattice(k, q, 2.046, 0.018, 2.512, 2.988, i !== 2 && i !== -1);
      k.local(q, 0, -10.414, Math.PI, () => lattice(k, 0, 2.206, 0, 2.517, 2.59, i % 2 === 1));
    }
    for (const d of [-1, 1])
      k.local(2.973 + 6.927 * d, 0, -5.183, (d * Math.PI) / 2, () => {
        for (let j = -1; j <= 1; j++) lattice(k, j * 3.27, 2.021, 0, 2.976, 2.871, j !== 1);
      });
    for (const d of [-1, 1]) {
      for (const q of [3, 5.9]) {
        k.box(2.99 + q * d, 1.798, 2.893, 0.269, 3.668, 0.279, cedar);
        k.box(2.99 + q * d, 0.211, 2.893, 0.373, 0.442, 0.371, iron);
      }
      const x = 3 + d * 4.266;
      lantern(k, x, 2.313, 2.861, 0xf07f39, 0.477);
      k.post(x, 2.771, 2.851, 0.049, 0.973, cedar);
      pot(k, x, 0, 4, 1.568, 75363 + d, true);
    }
    k.box(3, 3.842, 1.702, 14.064, 0.272, 4.565, green, Fx.roof, 0.236);
    k.box(3, 3.318, 3.164, 13.525, 0.194, 0.596, rail);
    k.box(3, 3.022, 3.502, 6.173, 1.374, 0.236, green);
    k.front(3, 3.024, 3.649, 6.061, 1.24, 0xffffff, Fx.outing + 6);
    for (let j = 0; j < 8; j++) {
      const u = 0.487 + j * 0.717;
      k.box(u, 2.491, 2.713, 0.666, 1.051, 0.042, green);
      k.front(u, 2.102, 2.736, 0.663, 0.026, champagne);
    }
    k.box(3, 0.586, 2.786, 5.819, 1.098, 0.522, wood, Fx.deck);
    k.box(3, 1.158, 2.785, 6.116, 0.07, 0.873, rail);
    for (let i = 0; i < 10; i++) {
      k.post(1.915 + 0.346 * i, 1.195, 2.957, 0.125, 0.344, i % 2 ? green : cream, Fx.paint, 10);
      k.post(1.915 + 0.346 * i, 1.524, 2.957, 0.128, 0.041, champagne, Fx.paint, 10);
    }
    k.box(-1.682, 1.201, 3.63, 1.387, 1.947, 0.192, cedar);
    k.box(-1.682, 0.251, 3.619, 0.193, 0.519, 0.142, wood);
    notice(k, -1.681, 1.214, 3.731, 1.247, 1.781, 22);
    k.local(1.164, 0.079, 1.891, Math.PI, () => person(k, 6328, "serve"));
    k.local(4.61, 0.079, 1.972, Math.PI + 0.074, () => person(k, 33682, "serve"));
    k.local(4.512, 0.046, 3.983, 0.174, () => person(k, 77, "stand"));
    for (let i = 0; i < 9; i++) {
      const z = -13 + i * 3.778;
      k.post(25.716, -0.626, z, 0.12, 1.459, cedar);
      if (i === 8) continue;
      for (const y of [0.286, 0.773]) k.box(25.716, y, z + 1.888, 0.146, 0.109, 3.785, wood);
    }
    for (let j = 0; j < 7; j++) {
      const x = 3.11 + j * 3.743;
      k.post(x, -0.52, 17.751, 0.115, 1.531, rail);
      if (j !== 6) for (const h of [0.457, 0.936]) k.box(x + 1.87, h, 17.751, 3.741, 0.113, 0.089, wood);
    }
    for (const j of [-1, 1]) {
      k.box(14.39, 1.589, 1.461 + 12 * j, 0.312, 3.636, 0.313, wood);
      k.box(22.763, 1.589, 1.461 + 12 * j, 0.312, 3.636, 0.313, wood);
      k.box(18.557, 3.533, 1.46 + 12 * j, 9.405, 0.226, 0.338, cedar);
    }
    for (const x of [13.714, 18.771, 23.512]) k.box(x, 3.708, 1.442, 0.158, 0.292, 26.392, cedar);
    for (let j = 0; j < 27; j++) k.box(18.552, 3.956, -11.53 + j, 0.976 * 10, 0.241, 0.262, j % 2 ? cedar : wood);
  });
  s.city.solid(cx + 3, cz - 5, 14.251, 10.471, 8.41);
  s.city.solid(cx + 3, cz + 1.602, 12.044, 3.173, 3.411);
  s.city.solid(cx + 3, cz + 3.91, 5.87, 1.268, 2.546);
  s.city.solid(cx + 25.717, cz + 2.094, 0.29, 30.427, 0.931);
  s.city.solid(cx + 14.345, cz + 17.751, 22.622, 0.218, 0.991);
  s.city.footprints.push({ x: cx + 3, z: cz - 5, w: 14, d: 11 });
  for (const side of [-1, 1]) {
    for (const v of [14.39, 22.763]) s.city.solid(cx + v, cz + 1.461 + 12 * side, 0.332, 0.335, 4.174);
    bench(k, cx + 8.911, deck + 0.057, cz + side * 12.4, side > 0 ? Math.PI : 0);
    s.city.solid(cx + 8.911, cz + side * 12.4, 2.383, 0.796, 1.219);
    for (let i = 0; i < 3; i++) {
      const x = cx + 8.954 + i * 6.94,
        z = cz + (side > 0 ? 20.317 : -16.33);
      foliage(k, x, deck, z, 7.46 + i * 0.577, 7312 + i + side, i === 1, side === 1 ? 0xea6a2d : 0x89ad38);
      s.city.solid(x, z, 0.587, 0.59, 7.368);
    }
  }
  for (let j = 0; j < 4; j++) {
    const z = teaSeat.z - 11.386 + j * 5.693;
    const angle = teaSeat.yaw;
    table(s, mist, teaSeat.x + Math.sin(angle), z - Math.cos(angle), -angle);
    if (j !== 2) {
      k.post(teaSeat.x + 1, deck, z + 1.526, 0.061, 2.421, cedar);
      k.post(teaSeat.x + 1, deck + 2.424, z + 1.526, 1.539, 0.608, 0xc64232, Fx.paint, 15, 0.108);
      k.post(teaSeat.x + 1, deck + 3.011, z + 1.526, 0.1, 0.174, champagne);
      s.city.solid(teaSeat.x + 1, z + 1.526, 0.234, 0.232, 3.21);
    }
  }
  s.view.lamps.lamp(cx + 4, cz + 4, 16, 0xffbc71, 0.923);
  s.view.lamps.lamp(teaSeat.x, teaSeat.z, 21, 0xffac4a, 0.641);
  s.flush(446);
  mist.finish(s);
}
export function teaValley(s: Scenery) {
  pavilion(s);
  const fans: T.Mesh[] = [];
  for (const [x, z] of [
    [565, -1410],
    [556, -1449],
    [588, -1451],
    [599, -1409],
    [619, -1391],
    [568, -1502],
    [461, -1471],
    [414, -1486],
    [433, -1369],
    [527, -1356],
    [522, -1527],
    [510, -1573],
    [594, -1545],
    [533, -1312],
    [383, -1466],
  ]) {
    if (open(s, { x, z })) fans.push(fan(s, x, z, x * z * 0.391));
  }
  s.flush(253);
  terraces(s);
  pickers(s);
  return (time: number) => {
    for (const f of fans) {
      f.visible = s.view.camera.position.distanceToSquared(f.position) < 342 ** 2;
      f.rotation.z = time * 3.619 + f.position.x;
    }
  };
}
