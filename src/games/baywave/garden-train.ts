import * as T from "three";
import { Fx, Kit, tone } from "./kit";
import { miniatureLine, miniaturePosition } from "./model-line";
import { cream, iron, type Scenery } from "./scenery";
import { Vapour } from "./steam";

const { PI } = Math;
const teal = 0x17564f,
  black = 0x232538,
  red = 0xc22e1d,
  gold = 0xfba53b,
  bronze = 0xb35a26,
  sky = 0x29577e;
export const modelGauge = 0.492;
export const loopRadius = miniatureLine.radius;
export const railHeight = 1.014;
const { axle, hitch } = miniatureLine;
const wheel = loopRadius / miniatureLine.turns;
function chassis(k: Kit, c: number) {
  k.box(0, 0.296, 0, 0.697, 0.149, 2.377, black);
  k.box(0, 0.415, 0, 0.909, 0.117, 2.463, c, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(0, 0.254, 1.181 * d, 0.864, 0.232, 0.103, c, Fx.panel);
    k.box(0, 0.212, 1.265 * d, 0.108, 0.107, 0.241, iron, Fx.chrome);
    k.post(0, 0.157, hitch * d, 0.061, 0.102, black, Fx.rubber, 7);
    for (const n of [-1, 1]) {
      k.rod([0.317 * d, 0.258, 1.186 * n], [0.317 * d, 0.258, 1.278 * n], 0.078, black, Fx.chrome, 8);
      k.box(0.426 * d, 0.311, axle * n, 0.079, 0.119, 0.529, iron, Fx.panel);
    }
  }
}
function wheels(k: Kit) {
  k.rod([-0.364, 0, 0], [0.364, 0, 0], 0.061, black, Fx.rubber, 8);
  for (const d of [-1, 1]) {
    k.rod([d * 0.175, 0, 0], [d * 0.345, 0, 0], wheel, black, Fx.rubber, 12);
    k.rod([d * 0.34, 0, 0], [d * 0.364, 0, 0], 0.126, red, Fx.lacquer, 12);
    k.rod([d * 0.363, 0, 0], [d * 0.377, 0, 0], 0.058, gold, Fx.chrome, 9);
    for (let i = 0; i < 3; i++) k.box(0.369 * d, 0, 0, 0.019, 0.038, 0.231, gold, Fx.chrome, (i * PI) / 3);
  }
}
function engine(k: Kit) {
  chassis(k, red);
  const h = 0.837;
  k.rod([0, h, -1.032], [0, h, 0.437], 0.334, teal, Fx.lacquer, 18);
  k.rod([0, h, -1.086], [0, h, -0.733], 0.347, black, Fx.panel, 18);
  for (const z of [-1.061, -0.754, -0.327, 0.106, 0.406])
    k.rod([0, h, z], [0, h, z + 0.057], 0.362, gold, Fx.chrome, 18);
  k.rod([0, h, -1.086], [0, h, -1.136], 0.298, iron, Fx.chrome, 16, 0.269);
  k.rod([0, h, -1.123], [0, h, -1.163], 0.244, black, Fx.lacquer, 16);
  k.rod([0, h, -1.173], [0, h, -1.212], 0.114, red, Fx.lacquer, 12);
  k.rod([0, h, -1.204], [0, h, -1.223], 0.077, gold, Fx.chrome, 9);
  k.post(0, 1.119, -0.864, 0.113, 0.482, black, Fx.lacquer, 12, 0.152);
  k.post(0, 1.511, -0.864, 0.154, 0.093, gold, Fx.chrome, 12, 0.191);
  k.post(0, 1.594, -0.864, 0.192, 0.056, black, Fx.lacquer, 13);
  k.post(0, 1.647, -0.864, 0.129, 0.011, iron, Fx.rubber, 12);
  k.post(0, 1.106, -0.212, 0.143, 0.212, teal, Fx.chrome, 12);
  k.oval(0, 1.309, -0.212, 0.296, 0.184, 0.29, gold, Fx.chrome, 10, 5);
  k.post(0, 1.113, -1.111, 0.037, 0.116, bronze, Fx.chrome, 8);
  k.rod([0, 1.238, -1.043], [0, 1.238, -1.193], 0.117, gold, Fx.chrome, 10);
  k.oval(0, 1.241, -1.192, 0.177, 0.184, 0.082, 0xffdf8e, Fx.lamp, 10, 6);
  k.box(0, 0.674, 0.781, 0.822, 0.442, 0.846, teal, Fx.lacquer);
  k.box(0, 0.886, 0.781, 0.849, 0.057, 0.866, gold, Fx.chrome);
  k.box(0, 1.211, 0.399, 0.844, 0.562, 0.074, teal, Fx.lacquer);
  k.box(0, 1.556, 0.763, 1.052, 0.171, 1.089, red, Fx.lacquer);
  k.box(0, 1.469, 0.771, 1.061, 0.042, 1.115, gold, Fx.chrome);
  k.box(0, 1.663, 0.739, 0.532, 0.073, 0.495, teal);
  for (const d of [-1, 1]) {
    k.rod([d * 0.249, 1.289, 0.377], [d * 0.249, 1.289, 0.341], 0.121, gold, Fx.chrome, 10);
    k.rod([d * 0.249, 1.289, 0.352], [d * 0.249, 1.289, 0.328], 0.103, sky, Fx.motorGlass, 10);
    k.post(d * 0.372, 0.889, 1.151, 0.046, 0.619, teal);
    k.rod([d * 0.299, 0.994, -0.81], [d * 0.299, 0.994, 0.385], 0.034, gold, Fx.chrome, 7);
    k.box(d * 0.416, 0.676, 0.751, 0.022, 0.188, 0.345, red, Fx.panel);
    k.rod([d * 0.337, 0.52, -1.016], [d * 0.337, 0.52, -0.386], 0.104, bronze, Fx.chrome, 10);
  }
  k.post(-0.163, 0.884, 0.821, 0.123, 0.255, sky, Fx.panel, 8);
  k.oval(-0.163, 1.204, 0.818, 0.293, 0.263, 0.29, 0xffae74, Fx.paint, 9, 6);
  k.post(-0.163, 1.302, 0.816, 0.166, 0.089, teal, Fx.lacquer, 10);
  k.box(-0.163, 1.307, 0.687, 0.276, 0.031, 0.198, teal);
  for (const d of [-1, 1]) k.oval(-0.163 + 0.063 * d, 1.213, 0.686, 0.034, 0.053, 0.031, black, Fx.paint, 5, 3);
}
function carriage(k: Kit, id: number) {
  const c = [sky, 0x2b8262, 0xb93223][id - 1];
  chassis(k, c);
  k.box(0, 0.608, 0, 0.833, 0.343, 2.222, c, Fx.lacquer);
  k.box(0, 0.807, 0, 0.863, 0.139, 2.235, cream, Fx.lacquer);
  k.box(0, 1.117, 0, 0.772, 0.443, 2.044, 0x356276, Fx.motorGlass);
  for (const n of [-1, 1]) {
    k.box(0, 1.112, n * 1.073, 0.808, 0.479, 0.119, c, Fx.panel);
    k.box(0, 1.129, n * 1.139, 0.408, 0.247, 0.016, 0x87b4bc, Fx.motorGlass);
    for (let i = -3; i <= 3; i++) k.box(n * 0.403, 1.087, 0.337 * i, 0.064, 0.516, 0.049, gold, Fx.chrome);
    k.box(n * 0.424, 0.521, 0, 0.034, 0.037, 2.249, cream);
    for (let j = -3; j < 3; j++) {
      const v = (j + 0.5) * 0.337;
      k.box(n * 0.393, 1.275, v, 0.013, 0.036, 0.272, 0xffd879, Fx.lamp);
      if ((j + id + 7) % 4 === 1) continue;
      k.box(n * 0.392, 1.018, v, 0.024, 0.217, 0.239, (j + id + 3) % 2 ? 0x537a84 : 0xa7794c, Fx.lamp);
      k.oval(0.418 * n, 0.974, v, 0.039, 0.136, 0.163, black, Fx.panel, 6, 4);
      k.oval(0.419 * n, 1.084, v, 0.032, 0.158, 0.148, black, Fx.panel, 6, 4);
    }
    for (const d of [-1, 1])
      k.box(
        0.311 * d,
        0.622,
        n * 1.123,
        0.077,
        0.105,
        0.038,
        id === 3 ? 0xff4428 : gold,
        id === 3 ? Fx.red : Fx.chrome,
      );
  }
  k.box(0, 1.372, 0, 0.967, 0.147, 2.336, tone(c, 0.691), Fx.lacquer);
  k.box(0, 1.314, 0, 0.977, 0.037, 2.352, cream);
  for (let j = -1; j <= 1; j++) k.box(0, 1.469, j * 0.662, 0.448, 0.067, 0.431, iron, Fx.panel);
}
export function modelEngine(k: Kit) {
  engine(k);
  for (const z of [-axle, axle]) k.local(0, wheel, z, 0, () => wheels(k));
}
export function gardenTrain(s: Scenery, x: number, z: number) {
  const all = new T.Group(),
    k = new Kit();
  all.position.set(x, railHeight, z);
  s.view.scene.add(all);
  wheels(k);
  const wheelset = k.build();
  const cars = Array.from({ length: 4 }, (_, i) => {
    if (i === 0) engine(k);
    else carriage(k, i);
    const car = s.view.mesh(k, all);
    const axles = [-axle, axle].map((z) => {
      const axis = new T.Mesh(wheelset, s.view.material);
      axis.layers.enable(1);
      axis.position.set(0, wheel, z);
      car.add(axis);
      return axis;
    });
    return { car, axles };
  });
  const steam = new Vapour();
  steam.add(0, 1.643, -0.864, 0.396, 15, 0.18, 0.18);
  cars[0].car.add(steam.finish(s));
  return (t: number) => {
    const eye = s.view.camera.position;
    all.visible = (eye.x - x) ** 2 + (eye.z - z) ** 2 + eye.y ** 2 < 142 ** 2;
    if (!all.visible) return;
    for (let i = 0; i < cars.length; i++) {
      const p = miniaturePosition(t, i),
        { car, axles } = cars[i];
      car.position.set(p.x, 0, p.z);
      car.rotation.y = p.yaw;
      for (const axis of axles) axis.rotation.x = p.roll;
    }
  };
}
