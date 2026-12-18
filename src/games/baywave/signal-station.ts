import * as T from "three";
import { clockFace, timepiece } from "./carillon";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { radarEchoes, signalHouse, TAU } from "./map";
import { type Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { lookouts } from "./signal-lookout";

const { sin, cos, PI } = Math;
const { x, z, height, back, lip } = signalHouse;
const center = (lip + back) * 0.5;
const pearl = 0xffedbd,
  red = 0xc0492b,
  brass = 0xc48136,
  deep = 0x173656,
  black = 0x132435,
  green = 0x226868;
const aqua = 0x65e3ac,
  amber = 0xffad46;
const pane = 1.968;
const receiver = height + 2.141;
const mast = height + 15.88;
const bell = height + 9.542;
function indicator(k: Kit, m: number) {
  const ring = (radius: number, y: number, c: number, fx: Fx) => k.rod([0, 0, y - 0.036], [0, 0, y], radius, c, fx, 24);
  ring(0.314, 0.054, brass, Fx.chrome);
  ring(0.273, 0.077, pearl, Fx.marble);
  const p = (t: number, r: number, h = 0.087): V => [r * sin(t), r * cos(t), h];
  for (let i = -5; i <= 5; i++) {
    const a = (i * PI) / 8;
    k.rod(p(a, 0.191), p(a, 0.226), 0.013, i > 3 ? red : deep, Fx.panel, 5);
  }
  k.rod([0, 0, 0.099], p(m, 0.192, 0.099), 0.02, red, Fx.paint, 5, 0.012);
  k.oval(0, 0, 0.107, 0.093, 0.093, 0.042, black, Fx.chrome, 7, 5);
}
function radar(k: Kit) {
  k.box(0, 0, 0, 8.467, 3.937, 0.196, deep, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0, 1.933 * d, 0.103, 8.73, 0.144, 0.211, brass, Fx.chrome);
    k.box(4.232 * d, 0, 0.114, 0.136, 3.995, 0.208, brass, Fx.chrome);
    const a = d * 2.924;
    k.box(a, 0, 0.121, 2.272, 3.521, 0.119, black, Fx.panel);
    for (const m of [-1, 0, 1]) {
      const u = a + m * 0.696;
      k.local(u, 0.932, 0.183, 0, () => indicator(k, sin(3.04 * m + d) * 1.568));
      for (let i = 0; i < 7; i++) {
        k.box(u - 0.236, 0.226 - 0.105 * i, 0.219, 0.155, 0.054, 0.038, (i + m + 3) % 4 === 1 ? red : amber, Fx.lamp);
        k.box(u + 0.058, 0.226 - 0.105 * i, 0.211, 0.292, 0.041, 0.036, i % 2 ? pearl : brass);
      }
    }
    raisedLetters(k, d === 1 ? "CURRENT" : "WIND", a, 1.506, 0.198, 0.176, pearl, 1.057, Fx.lamp);
    k.box(a, -0.962, 0.184, 1.999, 0.714, 0.063, 0x213943, Fx.panel);
    for (let i = 0; i < 28; i++) {
      const h = 0.149 + 0.333 * (0.47 + 0.51 * sin(i * 2.749 + sin(i + d) * 2));
      k.box(a + (i - 13.5) * 0.065, -1.224 + h / 2, 0.225, 0.042, h, 0.036, i % 7 === 2 ? amber : aqua, Fx.lamp);
    }
    for (let j = -3; j <= 3; j++) {
      const u = a + 0.276 * j;
      k.rod([u, -1.546, 0.172], [u, -1.546, 0.267], 0.074, brass, Fx.chrome, 9);
      k.box(u, -1.553, 0.277, 0.027, 0.124, 0.026, pearl, Fx.lamp, 0, 0, j * 0.426);
    }
  }
  k.rod([0, 0, 0.079], [0, 0, 0.226], 1.686, brass, Fx.chrome, 44);
  k.rod([0, 0, 0.224], [0, 0, 0.258], 1.59, 0x0a3038, Fx.lacquer, 44);
  for (let j = 1; j <= 4; j++) k.ring(0, 0, 0.268, 0.369 * j, 0.012, 0x46b984, Fx.lamp, 48);
  for (let i = 0; i < 36; i++) {
    const a = (i * TAU) / 36;
    const p = (r: number): V => [sin(a) * r, cos(a) * r, 0.274];
    k.rod(p(i % 3 ? 1.401 : 0), p(1.494), 0.013, i % 3 ? green : 0x227663, Fx.lamp, 5);
  }
  for (const q of radarEchoes) k.oval(q.x, q.y, 0.305, 0.092, 0.064, 0.049, q.amber ? amber : 0x87ea8a, Fx.lamp, 9, 6);
  for (const d of [-1, 1]) k.box(d * 2.84, -1.852, 0.257, 2.571, 0.114, 0.577, green, Fx.panel);
}
function pavilion(k: Kit) {
  for (const d of [-1, 1]) {
    for (const u of [-1, 1]) {
      const x = d * 7.621,
        z = center + u * 4.31;
      k.post(x, height, z, 0.412, 0.746, deep, Fx.panel, 8, 0.353);
      k.post(x, height + 0.744, z, 0.261, 3.788, red, Fx.panel, 9, 0.226);
      k.post(x, height + 0.732, z, 0.391, 0.207, brass, Fx.bronze, 9);
      k.post(x, height + 3.832, z, 0.334, 0.571, pearl, Fx.lamp, 9);
      k.post(x, height + 4.351, z, 0.485, 0.329, deep, Fx.panel, 9, 0.623);
      k.rod([x, height + 2.631, z], [x - 2.055 * d, height + 4.411, z], 0.12, red, Fx.panel, 7);
      k.rod([x, height + 2.631, z], [x, height + 4.411, z - 1.984 * u], 0.12, red, Fx.panel, 7);
    }
    k.box(d * 7.621, height + 4.546, center, 0.376, 0.291, 10.67, deep, Fx.panel);
    k.box(0, height + 4.504, center + 4.31 * d, 18.081, 0.352, 0.415, red, Fx.panel);
    k.box(0, height + 4.441, center + 4.306 * d, 17.969, 0.079, 0.459, pearl, Fx.lamp);
    k.local(0, height + 4.913, center + 5.294 * d, d === 1 ? 0 : PI, () => {
      k.box(0, 0, 0.116, 9.784, 1.123, 0.441, deep, Fx.panel);
      raisedLetters(k, "SIGNAL HOUSE", 0, 0, 0.373, 0.646, pearl, 1.132, Fx.lamp);
      for (const side of [-1, 1]) k.box(0, side * 0.556, 0.231, 10.016, 0.083, 0.308, brass, Fx.bronze);
    });
  }
  k.box(0, height + 4.679, center, 18.473, 0.227, 10.237, 0xaf7351, Fx.deck);
  k.box(0, height + 4.903, center, 18.933, 0.411, 10.635, green, Fx.panel);
  for (let j = -5; j <= 5; j++) {
    k.box(1.593 * j, height + 4.529, center, 0.173, 0.197, 10.104, deep, Fx.panel);
    if (j % 2 === 0) k.box(1.593 * j, height + 4.399, center, 0.082, 0.086, 7.484, 0xffca88, Fx.lamp);
  }
  k.box(0, height + 5.159, center, 19.32, 0.116, 10.842, brass, Fx.bronze);
  k.box(0, height + 5.325, center, 18.494, 0.293, 10.249, red, Fx.pantile);
  k.box(0, height + 5.631, center, 17.503, 0.349, 9.081, red, Fx.pantile);
  k.box(0, height + 5.968, center, 16.419, 0.38, 8.049, green, Fx.panel);
  k.box(0, height + 6.227, center, 15.917, 0.166, 7.589, deep, Fx.panel);
  k.box(0, height + 2.347, lip - 0.387, 9.276, 4.539, 0.707, 0x1a4669, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(4.587 * d, height + 2.348, lip - 0.359, 0.213, 4.614, 0.966, pearl, Fx.panel);
    k.box(4.587 * d, height + 2.024, lip + 0.137, 0.148, 3.811, 0.164, 0xffb444, Fx.lamp);
  }
  k.box(0, height + 4.321, lip - 0.319, 9.43, 0.153, 0.979, brass, Fx.chrome);
  k.box(0, height + 2.168, lip + 0.036, 8.62, 3.738, 0.191, 0x0e5874, Fx.panel);
  for (const d of [-1, 1]) {
    k.local(d * 2.531, height + 2.129, lip + 0.194, 0, () => {
      k.ring(0, 0, 0, 1.206, 0.079, brass, Fx.bronze, 32);
      k.ring(0, 0, 0, 0.983, 0.046, pearl, Fx.lamp, 32);
      for (let i = -4; i <= 4; i++) {
        const x = i * 0.163;
        k.box(x, 0, 0.121, 0.089, 0.095 + 0.837 * cos(i * 0.603) ** 2, 0.183, amber, Fx.lamp);
      }
    });
  }
}
function turret(k: Kit) {
  k.post(0, height + 6.294, 0, 3.697, 0.716, pearl, Fx.limestone, 8, 3.023);
  k.box(0, bell, 0, pane * 2, 5.132, pane * 2, deep, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0, bell + d * 2.175, 0, pane * 2 + 0.32, 0.232, pane * 2 + 0.32, pearl, Fx.limestone);
    for (const u of [-1, 1]) {
      k.post(pane * d, bell - 2.601, pane * u, 0.292, 5.296, red, Fx.panel, 8);
      k.oval(pane * d, bell + 2.599, pane * u, 0.484, 0.594, 0.484, amber, Fx.lamp, 8, 7);
    }
    k.box(0, bell + d * 2.523, 0, pane * 2 + 0.99, 0.198, pane * 2 + 0.99, brass, Fx.bronze);
  }
  for (let i = 0; i < 4; i++)
    k.local(0, bell, 0, (i * PI) / 2, () => k.local(0, 0, pane, 0, () => clockFace(k, 1.596)));
  k.post(0, bell + 2.661, 0, 3.088, 1.473, green, Fx.panel, 8, 1.063);
  k.post(0, bell + 4.077, 0, 1.107, 0.118, pearl, Fx.lamp, 12);
  k.post(0, bell + 4.186, 0, 0.911, 1.641, red, Fx.chrome, 12, 0.573);
  k.post(0, mast - 0.586, 0, 0.694, 0.599, deep, Fx.chrome, 12);
  for (const d of [-1, 1]) {
    const x = d * 6.693;
    k.post(x, height + 6.271, 0, 0.124, 6.157, pearl, Fx.panel, 7, 0.063);
    for (let j = 0; j < 4; j++) {
      const h = height + 8.764 + 0.906 * j;
      k.box(x, h, 0, 2.486 - 0.362 * j, 0.083, 0.12, brass, Fx.chrome);
      for (const u of [-1, 1]) k.post(x + u * (1.177 - 0.176 * j), h, 0, 0.047, 0.323, red, Fx.panel, 7);
    }
    k.oval(x, height + 12.387, 0, 0.348, 0.453, 0.348, 0xff4d22, Fx.lamp);
    k.rod([x, height + 9.114, 0], [0, bell - 1.331, 0], 0.032, black, Fx.chrome, 5);
  }
}
function sweep(k: Kit) {
  k.post(0, -0.051, 0, 0.567, 1.183, deep, Fx.panel, 10);
  k.post(0, 0.544, 0, 0.348, 4.234, red, Fx.panel, 8, 0.077);
  k.oval(0, 4.816, 0, 0.335, 0.467, 0.335, 0xff4138, Fx.lamp);
  k.box(0, 0.771, 0, 11.22, 0.213, 0.464, red, Fx.panel);
  for (const d of [-1, 1]) {
    k.rod([0, 0.784, 0], [d * 5.377, 1.746, 0], 0.091, brass, Fx.chrome, 6);
    k.box(0, 1.656, 0.046 * d, 11.27, 1.667, 0.061, pearl, Fx.mesh);
    k.box(d * 5.493, 1.592, 0, 0.43, 2.017, 0.376, red, Fx.panel);
    k.oval(d * 5.51, 2.682, 0, 0.231, 0.336, 0.226, amber, Fx.lamp, 8, 6);
  }
  k.box(0, 2.511, 0, 11.371, 0.151, 0.338, red);
  for (const d of [-1, 1]) k.box(0, 2.478, 0.176 * d, 10.891, 0.061, 0.042, 0xc5381c, Fx.lamp);
  for (let i = -5; i <= 5; i++) k.box(i * 1.016, 1.694, 0, 0.076, 1.692, 0.321, deep, Fx.panel);
}
function scope(s: Scenery) {
  const k = new Kit();
  k.rod([0, 0, 0.015], [0, 1.483, 0.015], 0.026, 0xaeffbd, Fx.lamp, 6);
  k.oval(0, 0, 0, 0.165, 0.165, 0.119, pearl, Fx.lamp, 8, 5);
  const track = s.view.mesh(k);
  track.rotation.order = "YXZ";
  track.rotation.y = PI;
  track.position.set(x, receiver, z + lip - 1.134);
  sweep(k);
  const scanner = s.view.mesh(k);
  scanner.position.set(x, mast, z + center);
  k.ring(0, 0, 0, 0.126, 0.017, 0x8effd6, Fx.lamp, 14);
  const marks = k.build();
  const flashes = radarEchoes.map((q) => {
    const flash = new T.Mesh(marks, s.view.material);
    flash.position.set(x - q.x, receiver + q.y, z + lip - 1.173);
    s.view.scene.add(flash);
    return flash;
  });
  return (t: number) => {
    const camera = s.view.camera.position;
    const r2 = (camera.x - x) ** 2 + (camera.z - z) ** 2;
    const period = signalHouse.sweep;
    const angle = (t * TAU) / period;
    scanner.visible = r2 < 581 ** 2;
    scanner.rotation.y = angle;
    track.visible = r2 < 84 ** 2;
    track.rotation.z = angle;
    for (const [i, flash] of flashes.entries()) {
      const dt = (t + period - radarEchoes[i].delay) % period;
      flash.visible = track.visible && dt < 0.398;
      if (flash.visible) flash.scale.setScalar(0.147 + 1.18 * sin((PI * dt) / 0.398));
    }
  };
}
export function signalStation(s: Scenery) {
  const g = new Grounds(s, x, z);
  lookouts(g);
  g.draw((k) => {
    pavilion(k);
    k.local(0, 0, center, 0, () => turret(k));
  });
  g.solid(0, lip - 0.316, 9.474, 1.214, height + 4.534);
  for (const d of [-1, 1]) {
    g.solid(d * 7.621, center + 4.31, 0.746, 0.746, height + 4.644);
    g.solid(d * 7.621, center - 4.31, 0.746, 0.746, height + 4.644);
    g.lamp(6.482 * d, center, 11.911, 0xffca72, 0.529);
  }
  g.solid(0, center, 18.926, 10.636, 1.447, height + 4.273);
  g.detail(0, lip - 0.768, 97, (k) => k.local(0, receiver, 0, 0, () => radar(k)), PI);
  g.finish(586);
  const point = { x, z: z + center };
  const clock = timepiece(s, bell, 1.596, pane, point);
  const scan = scope(s);
  return (t: number, hour: number) => {
    clock(hour);
    scan(t);
  };
}
