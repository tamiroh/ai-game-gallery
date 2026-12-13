import type { Matrix4 } from "three";
import { type Stage, pose, Ink, cable } from "./stage";
import { ink, ivory, butter } from "./relics";

const { PI } = Math;
const iron = 0x342238,
  red = 0xe73a28,
  blue = 0x1f3d5c,
  signal = 0xff6626;

function crossings(s: Stage) {
  const anodes: Matrix4[] = [];
  const k = s.k;
  for (const z of [38.572, 94.491]) {
    for (const d of [-1, 1]) {
      const x = 2.637 * d;
      k.local(x, 0, z, d < 0 ? PI : 0, () => {
        k.post(0, -0.12, 0, 0.088, 4.645, ink, Ink.lacquer);
        for (let i = 0; i < 5; i++) k.post(0, 0.486 + 0.434 * i, 0, 0.101, 0.187, butter, Ink.lacquer);
        k.box(0, 2.719, 0, 1.196, 0.533, 0.329, iron);
        k.box(0, 1.178, 0, 0.522, 0.688, 0.569, 0x455370, Ink.grille);
        k.box(0, 1.54, 0, 0.612, 0.076, 0.633, iron, Ink.shine);
        k.oval(0, 4.428, 0, 0.618, 0.357, 0.589, iron, Ink.lacquer);
        for (const j of [-1, 1]) {
          k.box(0, 3.627, 0.061, 1.755, 0.237, 0.179, butter, Ink.luminous, 0, 0, j * 0.776);
          k.box(0, 3.612, 0.178, 1.357, 0.108, 0.083, iron, 0, 0, 0, j * 0.776);
          k.rod([0.326 * j, 2.719, -0.261], [0.326 * j, 2.719, 0.245], 0.249, ink, Ink.lacquer, 12);
        }
      });
      s.post(x, z, 0.23);
      anodes.push(pose(x, 2.719, z, 0));
    }
    const ring = s.hum(2.637, z, 14.762, 64, "bell", 0.314);
    let beat = -1;
    s.each((a) => {
      const now = Math.floor(1.526 * a.t);
      if (beat !== now && Math.hypot(a.p.x, a.p.z - z) < 14.323) {
        beat = now;
        a.sound("bell", now % 2 ? 2.637 : -2.637, z, now % 2 ? 1.361 : 1.51, 0.228);
      }
      ring.gain = 0.174 + 0.251 * a.focus;
    });
  }
  const blink = s.copies((k) => {
    for (const d of [-1, 1]) k.oval(0, 0, d * 0.247, 0.388, 0.391, 0.146, signal, Ink.neon, 10, 6);
  }, anodes);
  s.each(({ t }) => {
    blink.position.x = Math.floor(t * 1.526) % 2 === 0 ? 0.326 : -0.326;
  });
}
function wires(s: Stage) {
  const k = s.k;
  const poles: Matrix4[] = [];
  const lamps: Matrix4[] = [];
  for (const d of [-1, 1]) {
    const x = 5.891 * d;
    const line = [135, 116, 99, 80, 57, 41.5];
    line.forEach((z, i) => {
      const yaw = d > 0 ? PI : 0;
      const xt = x + (i % 2 ? 0.233 : 0) * d;
      poles.push(pose(xt, 0, z, yaw));
      s.post(xt, z, 0.171);
      lamps.push(pose(xt, 0, z, yaw));
      s.light(xt - 1.57 * d, 4.732, z, 9.273, d > 0 ? 0x88fff2 : 0xffae67, 2.117);
      if (i) {
        const q = x + ((i - 1) % 2 ? 0.233 : 0) * d;
        for (let j = -1; j < 3; j++) {
          const y = j === 2 ? 6.606 : 8.636;
          const u = j === 2 ? 0.219 : j * 0.788;
          cable(k, [xt + u, y, z], [q + u, y, line[i - 1]], 1.282 + j * 0.073, j === 2 ? 0.039 : 0.022, iron, 0, 8);
        }
      }
    });
    for (const z of [20, 3, -14, -31, -48, -65]) {
      const x = 2.282 * d;
      lamps.push(pose(x, 0, z, d > 0 ? PI : 0, 0.816));
      s.post(x, z, 0.124);
      s.light(x - 1.18 * d, 3.813, z, 8.51, d > 0 ? 0xff984f : 0xa5faf5, 2.986);
    }
  }
  s.copies((k) => {
    k.post(0, 0, 0, 0.163, 9.026, 0x857173, Ink.wall, 9, 0.107);
    k.post(0, 0.112, 0, 0.188, 1.118, iron, Ink.lacquer);
    for (const y of [1.231, 4.716, 6.387, 8.264]) k.post(0, y, 0, 0.169, 0.112, iron, Ink.shine);
    k.post(-0.337, 6.543, 0, 0.322, 1.086, blue, Ink.grille, 10);
    for (const y of [6.517, 7.616]) k.post(-0.337, y, 0, 0.381, 0.096, ink, Ink.shine, 10);
    k.box(0, 8.216, 0, 2.177, 0.138, 0.14, iron);
    for (let i = -1; i <= 1; i++) {
      k.post(0.788 * i, 8.269, 0, 0.07, 0.431, ivory, Ink.porcelain, 6);
      for (let j = 0; j < 3; j++) k.post(i * 0.788, 8.394 + j * 0.108, 0, 0.129, 0.058, ivory, Ink.porcelain, 7);
    }
  }, poles);
  s.copies((k) => {
    k.post(0, -0.116, 0, 0.109, 5.507, iron, Ink.lacquer, 8, 0.086);
    k.post(0, 0, 0, 0.146, 1.083, blue, Ink.lacquer);
    k.rod([0, 4.051, 0], [1.473, 5.188, 0], 0.041, iron, 0, 6);
    k.box(0.908, 5.209, 0, 2.007, 0.122, 0.129, iron);
    k.box(1.553, 5.133, 0, 1.272, 0.186, 0.484, iron);
    k.box(1.583, 5.025, 0, 1.168, 0.128, 0.367, 0xffd895, Ink.neon);
  }, lamps).layers.set(1);
  s.flush()?.layers.set(1);
}
export function sleepers(s: Stage) {
  const k = s.k;
  const ties: Matrix4[] = [];
  for (let i = 0; i < 215; i++) ties.push(pose(0, 0.128, -66.5 + i * 0.94));
  s.copies((k) => {
    k.box(0, 0, 0, 2.353, 0.073, 0.256, 0x603337, Ink.bark);
    for (const d of [-1, 1]) k.box(0.767 * d, 0.051, 0, 0.331, 0.064, 0.211, iron, Ink.shine);
  }, ties).layers.set(1);
  for (const d of [-1, 1]) {
    k.box(d * 0.764, 0.184, 34, 0.091, 0.187, 203, iron, Ink.shine);
    k.box(d * 0.764, 0.243, 34, 0.131, 0.051, 203, 0xedc791, Ink.shine);
    k.flat(d * 0.777, 0.271, 34, 0.016, 203, 0xffb152, Ink.luminous);
    for (let i = 0; i < 39; i++) {
      const z = 18.623 - i * 2.219;
      k.box(d * 2.627, 0.087, z, 0.178, 0.223, 1.849, i % 2 ? ivory : red, Ink.lacquer);
    }
  }
  s.hum(0, -8.897, 77, 48, "hiss", 0.543);
  s.hum(0, 46.73, 51, 57, "tube", 0.531);
  wires(s);
  crossings(s);
  s.flush();
}
