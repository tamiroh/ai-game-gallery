import * as T from "three";
import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { merry, TAU, type Point } from "./map";
import { cream, type Scenery } from "./scenery";
import { badge } from "./signs";

const { sin, cos, PI } = Math;
const crimson = 0xc52d42,
  scarlet = 0xf14053,
  gold = 0xeeaa40,
  peach = 0xffdda1;
const plum = 0x5c263b,
  teal = 0x118b90,
  indigo = 0x193453,
  lamp = 0xffc464;
const radius = 7.19,
  horses = 12;
const speed = TAU / 24;
const canter = (i: number, t: number) => 1.17 + 0.294 * sin(t * PI * 0.667 + (i * PI) / 2);
const position = (i: number, t: number) => speed * t + (i * TAU) / horses;
export function saddle(p: Point, t: number) {
  const bearing = Math.atan2(p.x - merry.x, p.z - merry.z);
  return ((Math.round(((bearing - speed * t) * horses) / TAU) % horses) + horses) % horses;
}
export function pony(i: number, t: number) {
  const a = position(i, t);
  return {
    x: merry.x + sin(a) * radius,
    z: merry.z + cos(a) * radius,
    y: canter(i, t) + 2.438,
    yaw: PI / 2 - a,
  };
}

export function steed(k: Kit, coat: number, mane: number, velvet: number) {
  const muzzle = tone(coat, 0.841);
  k.oval(0, 0.989, 0, 1.652, 0.672, 0.598, coat, Fx.paint, 13, 7, 0, 0, 0.053);
  k.oval(-0.506, 1.004, 0, 0.772, 0.718, 0.659, coat, Fx.paint, 10, 6);
  k.oval(0.532, 1.051, 0, 0.599, 0.676, 0.582, coat, Fx.paint, 11, 6);
  k.rod([0.512, 1.118, 0], [0.782, 1.864, 0], 0.311, coat, Fx.paint, 10, 0.19);
  k.oval(0.834, 1.883, 0, 0.595, 0.516, 0.457, coat, Fx.paint, 11, 7, 0, 0, -0.32);
  k.rod([0.926, 1.888, 0], [1.249, 1.583, 0], 0.183, coat, Fx.paint, 10, 0.135);
  k.oval(1.226, 1.609, 0, 0.344, 0.28, 0.34, muzzle, Fx.paint, 10, 6, 0, 0, -0.55);
  k.rod([1.11, 1.722, 0], [1.181, 1.656, 0], 0.186, velvet, Fx.paint, 11, 0.181);
  k.rod([0.441, 1.045, 0], [0.563, 1.206, 0], 0.36, velvet, Fx.paint, 11, 0.347);
  k.rod([0.54, 1.21, 0], [0.585, 1.28, 0], 0.356, gold, Fx.chrome, 11, 0.348);
  k.oval(-0.063, 1.148, 0, 0.93, 0.451, 0.704, gold, Fx.chrome, 10, 6);
  k.oval(-0.073, 1.137, 0, 0.834, 0.397, 0.744, velvet, Fx.paint, 10, 6);
  k.oval(-0.08, 1.34, 0, 0.787, 0.19, 0.589, plum, Fx.paint, 10, 5, 0, 0, 0.038, 0.621);
  k.oval(-0.427, 1.346, 0, 0.232, 0.29, 0.512, plum, Fx.paint, 9, 5, 0, 0, 0.304);
  for (const d of [-1, 1]) {
    k.oval(0.925, 1.918, d * 0.209, 0.111, 0.104, 0.06, indigo, Fx.paint, 8, 5);
    k.oval(0.95, 1.931, d * 0.235, 0.041, 0.049, 0.025, cream, Fx.white, 6, 4);
    k.oval(1.309, 1.642, d * 0.116, 0.049, 0.061, 0.044, plum, Fx.paint, 7, 4);
    k.rod([0.773, 2.001, 0.139 * d], [0.692, 2.298, 0.193 * d], 0.091, coat, Fx.paint, 8, 0.016);
    k.oval(0.819, 2.053, 0.171 * d, 0.163, 0.166, 0.107, velvet, Fx.paint, 8, 4);
    k.rod([0.776, 2.042, 0.201 * d], [0.813, 1.723, 0.239 * d], 0.027, gold, Fx.chrome, 6);
    k.rod([0.813, 1.723, 0.239 * d], [1.146, 1.676, 0.181 * d], 0.022, velvet, Fx.paint, 6);
    k.rod([1.146, 1.676, 0.181 * d], [0.279, 1.403, 0.289 * d], 0.024, plum, Fx.paint, 6);
    k.oval(0.824, 1.738, 0.24 * d, 0.102, 0.114, 0.047, gold, Fx.chrome, 7, 4);
    k.oval(0.435, 1.122, d * 0.341, 0.161, 0.162, 0.068, peach, Fx.chrome, 7, 4);
    k.oval(-0.215, 1.094, d * 0.369, 0.219, 0.256, 0.06, gold, Fx.chrome, 8, 4);
    k.oval(-0.215, 1.094, d * 0.392, 0.128, 0.165, 0.054, cream, Fx.paint, 8, 4);
    k.rod([0.073, 1.32, 0.294 * d], [0.136, 0.686, 0.412 * d], 0.024, plum, Fx.paint, 6);
    k.box(0.135, 0.688, 0.398 * d, 0.238, 0.068, 0.141, gold, Fx.chrome);
    for (const front of [1, -1]) {
      const hip: V = [front * 0.514, 0.998, d * 0.164];
      const knee: V =
        front > 0
          ? [d > 0 ? 0.897 : 0.654, d > 0 ? 0.764 : 0.524, d * 0.186]
          : [d > 0 ? -0.693 : -0.501, 0.552, d * 0.219];
      const ankle: V =
        front > 0
          ? [d > 0 ? 1.122 : 0.484, d > 0 ? 0.374 : 0.188, d * 0.213]
          : [d > 0 ? -1.127 : -0.793, d > 0 ? 0.291 : 0.136, d * 0.218];
      k.rod(hip, knee, 0.165, coat, Fx.paint, 8, 0.093);
      k.oval(...knee, 0.232, 0.22, 0.203, coat, Fx.paint, 7, 4);
      k.rod(knee, ankle, 0.088, coat, Fx.paint, 8, 0.069);
      k.post(ankle[0], ankle[1] - 0.044, ankle[2], 0.104, 0.162, cream, Fx.paint, 7, 0.091);
      k.post(ankle[0], ankle[1] - 0.14, ankle[2], 0.121, 0.133, indigo, Fx.paint, 8, 0.114);
    }
  }
  for (let j = 0; j < 7; j++) {
    const y = j * 0.134;
    k.oval(0.633 - y * 0.591, 2.035 - y, 0, 0.434, 0.293, 0.332, mane, Fx.paint, 8, 5, 0, 0, 0.459);
  }
  for (let j = 0; j < 6; j++) {
    k.oval(
      -0.849 - j * 0.102,
      1.126 - j * 0.076 - 0.087 * sin(j * 1.298),
      0,
      0.39 - j * 0.017,
      0.294 - j * 0.016,
      0.24 - j * 0.023,
      mane,
      Fx.paint,
      8,
      4,
      0,
      0,
      cos(j) * 0.547,
    );
  }
}

function chariot(k: Kit, c: number, id: number) {
  k.oval(0, 0.638, 0, 3.151, 1.152, 1.73, c, Fx.paint, 14, 7, 0, 0, 0, 0.669);
  k.oval(0, 0.25, 0, 2.644, 0.498, 1.38, gold, Fx.chrome, 12, 5);
  k.oval(0, 1.114, 0, 2.8, 0.268, 1.63, gold, Fx.chrome, 16, 4);
  k.box(-0.021, 1.122, 0, 2.024, 0.234, 1.193, plum);
  k.oval(-0.972, 1.321, 0, 0.609, 1.504, 1.47, crimson, Fx.paint, 12, 6, 0, 0, 0.217);
  for (const d of [-1, 1]) {
    k.rod([-0.893, 1.878, 0.571 * d], [0.594, 1.099, 0.693 * d], 0.137, c, Fx.paint, 9);
    k.rod([-0.893, 2.015, 0.571 * d], [0.632, 1.197, 0.693 * d], 0.067, gold, Fx.chrome, 8);
    k.oval(-0.944, 1.963, d * 0.559, 0.251, 0.282, 0.255, gold, Fx.chrome);
    k.oval(-0.21, 0.838, d * 0.849, 0.473, 0.367, 0.117, gold, Fx.chrome, 9, 4);
    k.local(-0.399, 0.446, d * 0.272, -PI / 2, () => person(k, id * 413 + 541 * d, "seated"));
  }
  k.rod([0.92, 1.013, 0], [1.118, 1.794, 0], 0.233, cream, Fx.paint, 10, 0.117);
  k.oval(1.248, 1.819, 0, 0.534, 0.347, 0.346, cream, Fx.paint, 10, 7);
  k.rod([1.453, 1.859, 0], [1.785, 1.776, 0], 0.107, gold, Fx.paint, 7, 0.044);
  for (const d of [-1, 1]) k.oval(1.346, 1.891, 0.143 * d, 0.077, 0.068, 0.05, indigo, Fx.paint, 6, 4);
}

function medallion(k: Kit) {
  k.oval(0, 0.063, 0, 2.221, 1.319, 0.259, gold, Fx.chrome, 16, 7);
  k.oval(0, 0.068, 0.088, 1.914, 1.094, 0.218, teal, Fx.paint, 16, 6);
  for (let j = 0; j < 10; j++) {
    const p = (i: number): V => {
      const a = (i * PI) / 5,
        r = i % 2 ? 0.221 : 0.46;
      return [sin(a) * r, 0.067 + cos(a) * r, 0.22];
    };
    k.tri(p(j + 1), p(j), [0, 0.067, 0.271], j % 2 ? lamp : peach, Fx.lamp);
  }
  for (const d of [-1, 1]) k.oval(d * 0.694, 0.08, 0.172, 0.159, 0.161, 0.131, lamp, Fx.lamp, 7, 4);
}

function crown(k: Kit) {
  k.post(0, 5.66, 0, 9.903, 0.467, crimson, Fx.paint, 48);
  k.post(0, 5.371, 0, 9.913, 0.305, gold, Fx.chrome, 48, 9.926);
  k.post(0, 5.51, 0, 9.959, 0.088, lamp, Fx.lamp, 48);
  k.post(0, 5.676, 0, 9.968, 1.322, crimson, Fx.paint, 48, 10.242);
  k.post(0, 6.918, 0, 10.23, 0.224, gold, Fx.chrome, 48, 10.457);
  for (let j = 0; j < 32; j++) {
    const arc = TAU / 32;
    const a = j * arc,
      b = a + arc;
    const p = (a: number, r: number, y: number): V => [r * sin(a), y, r * cos(a)];
    const color = j % 2 === 0 ? scarlet : cream;
    k.quad(p(a, 10.61, 7.149), p(b, 10.61, 7.149), p(b, 5.264, 8.651), p(a, 5.264, 8.651), color, Fx.paint);
    k.quad(p(a, 5.264, 8.651), p(b, 5.264, 8.651), p(b, 0.877, 10.769), p(a, 0.877, 10.769), color, Fx.paint);
    k.rod(p(a, 10.624, 7.144), p(a, 5.264, 8.663), 0.051, gold, Fx.chrome, 6);
    k.rod(p(a, 5.264, 8.663), p(a, 0.847, 10.762), 0.045, gold, Fx.chrome, 6);
    k.rod(p(a, 10.621, 7.148), p(b, 10.621, 7.148), 0.131, gold, Fx.chrome, 8);
    for (let i = 0; i < 3; i++) {
      const t = a + (i * arc) / 3;
      k.oval(...p(t, 10.599, 7.142), 0.227, 0.257, 0.227, peach, Fx.lamp, 7, 4);
    }
    if (j % 2) continue;
    k.local(0, 0, 0, a, () => {
      k.box(0, 5.329, 5.808, 0.224, 0.248, 7.979, cream);
      k.box(0, 5.197, 5.782, 0.126, 0.071, 7.766, lamp, Fx.lamp);
      k.oval(0, 5.493, 9.809, 3.98, 1.153, 0.278, crimson, Fx.paint, 14, 6);
      k.oval(0, 5.619, 9.794, 3.993, 1.316, 0.238, gold, Fx.chrome, 14, 6);
      k.local(0, 6.373, 10.168, 0, () => medallion(k));
      for (let t = 1; t <= 6; t++)
        k.oval(
          ...p((t * arc * 2) / 7, 10.122, 6.453 + 0.241 * sin(t * 0.901)),
          0.169,
          0.179,
          0.193,
          lamp,
          Fx.lamp,
          7,
          4,
        );
      k.box(0, 3.122, 2.036, 0.729, 3.254, 0.177, 0x60a3a5, Fx.glass);
      k.post(0.389, 0.62, 1.965, 0.111, 4.84, gold, Fx.chrome, 7);
      k.box(0, 1.23, 1.972, 0.69, 0.927, 0.144, crimson, Fx.paint);
      k.oval(0, 1.253, 2.068, 0.319, 0.367, 0.119, peach, Fx.chrome, 9, 5);
    });
  }
  k.post(0, 0.518, 0, 2.035, 5.381, teal, Fx.panel, 32);
  for (const y of [0.661, 1.619, 4.677, 5.114]) k.post(0, y, 0, 2.236, 0.154, gold, Fx.chrome, 32);
  k.post(0, 10.742, 0, 1.2, 0.323, gold, Fx.chrome, 20, 0.724);
  k.oval(0, 11.218, 0, 0.832, 0.852, 0.832, teal, Fx.paint, 12, 6);
  k.post(0, 11.407, 0, 0.094, 2.391, gold, Fx.chrome, 10, 0.048);
  k.oval(0, 13.847, 0, 0.292, 0.311, 0.29, lamp, Fx.lamp);
  for (const d of [-1, 1])
    k.tri([0.064, 13.013 + d * 0.63, 0], [0.064, 13.013 - d * 0.63, 0], [3.061, 13.107, 0], scarlet, Fx.flag);
}

export function carousel(s: Scenery) {
  const g = new Grounds(s, merry.x, merry.z);
  g.draw((k) => {
    k.post(0, 0.013, 0, 9.532, 0.483, crimson, Fx.panel, 48, 9.529);
    k.post(0, 0.446, 0, 9.614, 0.124, gold, Fx.chrome, 48);
    k.post(0, 0.173, 0, 9.573, 0.097, peach, Fx.lamp, 48);
    k.post(0, 0.554, 0, 9.516, 0.088, 0xb97d48, Fx.deck, 48);
    crown(k);
  });
  for (let j = 0; j < 10; j++) {
    const z = j - 4.5;
    g.solid(0, z * 1.9, 2 * Math.sqrt(90.2 - (z * 1.9) ** 2), 1.958, 6.152);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    g.lamp(8.04 * sin(a), 8.04 * cos(a), 10.152, 0xffb46d, 0.619);
  }
  g.lamp(0, 0, 9.514, 0xffba70, 0.726);
  g.finish(486);
  const root = new T.Group();
  root.position.set(merry.x, 0, merry.z);
  s.view.scene.add(root);
  const k = new Kit();
  for (let i = 0; i < horses; i++)
    k.local(0, 0, 0, position(i, 0), () => {
      k.post(-0.608, 0.612, radius, 0.057, 4.879, gold, Fx.chrome, 10);
      for (const y of [0.639, 4.961]) {
        k.post(-0.608, y, radius, 0.142, 0.426, gold, Fx.chrome, 8, y === 0.639 ? 0.069 : 0.213);
        k.oval(-0.608, y + 0.122, radius, 0.264, 0.253, 0.264, scarlet, Fx.paint, 8, 5);
      }
      k.box(0, 0.652, 8.878, 4.324, 0.023, 0.069, gold, Fx.chrome, 0, 0, 0);
    });
  for (let i = 0; i < 6; i++) {
    k.local(0, 0, 0, (i * TAU) / 6, () => k.local(0, 0.629, 4.254, 0, () => chariot(k, i % 2 ? teal : crimson, i + 4)));
  }
  s.view.mesh(k, root);
  const groups: T.Mesh[] = [];
  for (let j = 0; j < 4; j++) {
    const coats = [0xffecbd, 0xd47246, 0xf7f6f7, 0x483757];
    for (let i = j; i < horses; i += 4) {
      const trim = [crimson, teal, 0x784195][Math.floor(i / 4)];
      k.local(0, 0, 0, position(i, 0), () =>
        k.local(0, 0, radius, 0, () =>
          steed(k, coats[j], j === 0 ? gold : j === 1 ? plum : j === 2 ? 0xe85b59 : 0xecb465, trim),
        ),
      );
    }
    groups.push(s.view.mesh(k, root));
  }
  const signs = new Grounds(s, merry.x, merry.z);
  for (const d of [-1, 1]) {
    const z = d * 11.487;
    signs.draw((k) =>
      k.local(0, 0, z, d === 1 ? 0 : PI, () => {
        k.box(0, 4.107, 0, 5.894, 2.448, 0.296, plum);
        for (const a of [-1, 1]) {
          k.post(2.768 * a, 0, 0, 0.119, 5.518, crimson, Fx.paint, 8);
          k.post(2.768 * a, 0, 0, 0.234, 0.782, gold, Fx.chrome, 8, 0.154);
          k.oval(2.768 * a, 5.512, 0, 0.436, 0.494, 0.44, lamp, Fx.lamp);
          k.box(0, 4.107 + 1.236 * a, 0, 5.957, 0.112, 0.486, gold, Fx.chrome);
          k.local(0, 4.107, 0, a === 1 ? 0 : PI, () => badge(k, 0, 0, 0.161, 5.627, 2.372, "carousel"));
        }
      }),
    );
    for (const a of [-1, 1]) signs.solid(a * 2.768, z, 0.39, 0.39, 5.5);
    signs.guest(d * 11.562, 1.733 * d, d * 1.34);
    signs.guest(d * 11.285, 0.768 * d, d * 1.738);
  }
  signs.finish(274);
  return (t: number) => {
    const eye = s.view.camera.position;
    root.visible = (eye.x - merry.x) ** 2 + (eye.z - merry.z) ** 2 < 226 * 226;
    if (!root.visible) return;
    root.rotation.y = t * speed;
    for (let j = 0; j < 4; j++) groups[j].position.y = canter(j, t);
  };
}
