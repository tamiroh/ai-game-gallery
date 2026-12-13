import { type Stage, Ink, pose, fade } from "./stage";
import { type Kit } from "../kit";
import { ink, ivory, butter, label } from "./relics";
import { type Matrix4 } from "three";
const { PI, abs, sin, round } = Math;
const colors = [0x86fbec, 0xff6993, 0xfbc667];
const steel = 0x33324a,
  plum = 0x5d2350;

function game(k: Kit, tint: number, art: number) {
  k.box(0, 1.542, -0.152, 1.766, 2.791, 1.378, steel, Ink.grille);
  k.box(0, 1.653, 0.492, 1.684, 2.601, 0.127, ink, Ink.lacquer);
  k.box(0, 2.913, 0.421, 1.818, 0.484, 0.687, steel, Ink.lacquer);
  k.front(0, 2.924, 0.769, 1.653, 0.388, 0xffffff, art);
  for (const d of [-1, 1]) {
    k.box(d * 0.856, 1.634, 0.299, 0.114, 3.036, 0.942, plum, Ink.lacquer);
    k.box(d * 0.863, 1.791, 0.771, 0.071, 2.671, 0.081, tint, Ink.neon);
    k.box(d * 0.871, 1.127, 0.968, 0.124, 0.341, 0.705, steel, Ink.shine, -0.236);
  }
  k.box(0, 0.659, 0.624, 1.731, 0.976, 0.393, plum, Ink.lacquer);
  k.box(0, 0.613, 0.847, 0.677, 0.621, 0.074, steel, Ink.grille);
  for (const d of [-1, 1]) {
    k.box(0.153 * d, 0.787, 0.897, 0.192, 0.153, 0.071, tint, Ink.luminous);
    k.box(0.153 * d, 0.789, 0.939, 0.092, 0.036, 0.032, ink);
  }
  k.box(0, 0.447, 0.914, 0.526, 0.109, 0.077, ink, Ink.shine);
  k.box(0, 1.911, 0.58, 1.61, 1.336, 0.177, ink, Ink.lacquer);
  k.front(0, 1.937, 0.677, 1.424, 1.074, tint, Ink.arcade);
  k.box(0, 1.146, 0.927, 1.749, 0.18, 0.807, steel, Ink.lacquer);
  k.box(0, 1.148, 1.334, 1.707, 0.073, 0.049, tint, Ink.luminous);
  k.post(-0.477, 1.201, 0.953, 0.119, 0.073, ink, Ink.shine, 8);
  k.post(-0.477, 1.231, 0.953, 0.033, 0.261, ivory, Ink.shine, 6);
  k.oval(-0.477, 1.503, 0.953, 0.211, 0.203, 0.217, tint, Ink.lacquer, 8, 5);
  for (let i = 0; i < 3; i++)
    k.post(0.064 + i * 0.217, 1.237, 0.96 - 0.047 * i, 0.079, 0.066, i === 0 ? tint : butter, Ink.luminous, 8);
  k.box(0, 0.257, 0, 1.761, 0.187, 1.911, ink);
}
export function moonLoop(s: Stage, x: number, z: number) {
  const k = s.k;
  const games: Matrix4[][] = [[], [], []];
  const info = ["SEA GHOST", "LOW MOON", "NIGHT SHIFT"];
  for (const dir of [-1, 1]) {
    const u = x + 4.551 * dir;
    const yaw = (-PI * dir) / 2;
    for (const end of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        const v = z + (3.374 + i * 1.876) * end;
        games[(i + 2 + dir + end) % 3].push(pose(u, 0, v, yaw));
        k.local(u, 0, v, yaw, () => {
          k.box(0, 3.812, -0.514, 1.831, 1.312, 0.143, plum, Ink.grille);
          k.box(0, 3.852, -0.388, 1.56, 0.078, 0.154, colors[i % 3], Ink.neon);
          k.box(0, 3.642, -0.388, 1.56, 0.046, 0.154, colors[i % 3], Ink.neon);
        });
      }
      k.local(u, 0, z + 8.06 * end, yaw, () => {
        k.box(0, 2.354, -0.891, 11.371, 4.313, 0.226, plum, Ink.bricks);
        k.local(0, 2.431, -1.019, PI, () => {
          k.front(0, 0.317, 0, 7.147, 1.359, 0xffffff, label(s, "MOON LOOP", "", ink, colors[1], 5, true));
          k.box(0, -0.512, 0.081, 10.879, 0.079, 0.11, colors[0], Ink.luminous);
        });
      });
      s.wall(u - 0.163 * dir, z + 8.061 * end, 2.407, 11.374);
      s.light(x + 2.461 * dir, 1.932, z + 8.061 * end, 7.36, dir === end ? colors[0] : colors[1], 2.71);
    }
  }
  s.flush();
  games.forEach((set, i) => {
    const mark = label(s, info[i], "", ink, colors[i], 4, true);
    s.copies((k) => game(k, colors[i], mark), set).layers.set(1);
  });
  s.hum(x + 2.771, z + 6.773, 15.33, 53, "pulse", 0.291);
  s.hum(x - 2.772, z - 6.773, 15.33, 31, "motor", 0.398);
  let at = -4;
  s.each((a) => {
    const dx = a.p.x - x,
      dz = a.p.z - z;
    const near = fade(6.272, 2.63, abs(dx)) * fade(17, 12, abs(dz));
    if (!near || a.t - at < 0.508) return;
    at = a.t;
    const row = round((abs(dz) - 3.374) / 1.876);
    if (row < 0 || row > 5) return;
    const dir = sin(a.t * 2.877) > 0 ? 1 : -1;
    const note = [0, 7, 12, 16, 14, 7][row] + (dz < 0 ? -5 : 0);
    a.sound("wire", x + dir * 3.521, z + dz, 2 ** (note / 12), 0.237 * near);
  });
}
