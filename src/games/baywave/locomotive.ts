import { Kit, Fx } from "./kit";
import type { Grounds } from "./grounds";
import { engineAngle, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";
import type { Vapour } from "./steam";

const { sin, cos, PI, sqrt } = Math;
const green = 0x165148,
  red = 0xbf2919,
  brass = 0xf4ac39,
  coal = 0x202431,
  steel = 0x7d8e99,
  warm = 0xffcb6f,
  cedar = 0x934923;
const rx = -12.147,
  rz = 14.528,
  axle = 1.439;
function boiler(k: Kit) {
  const h = 3.472;
  k.rod([0, h, -6.313], [0, h, 3.738], 1.331, green, Fx.lacquer, 24);
  k.rod([0, h, -6.434], [0, h, -4.472], 1.404, coal, Fx.panel, 24);
  for (const z of [-6.298, -4.514, -2.846, -1.093, 0.624, 2.276]) {
    const r = z < -4 ? 1.461 : 1.371;
    k.rod([0, h, z - 0.076], [0, h, z + 0.076], r, brass, Fx.chrome, 26);
  }
  k.rod([0, h, -6.447], [0, h, -6.68], 1.244, iron, Fx.lacquer, 27, 1.133);
  k.rod([0, h, -6.676], [0, h, -6.795], 1.099, coal, Fx.chrome, 27, 1.012);
  k.ring(0, h, -6.796, 1.043, 0.057, brass, Fx.chrome, 24);
  for (let i = 0; i < 12; i++) {
    const a = (i * TAU) / 12;
    k.rod(
      [0.961 * sin(a), h + 0.961 * cos(a), -6.687],
      [0.961 * sin(a), h + 0.961 * cos(a), -6.894],
      0.071,
      steel,
      Fx.chrome,
      6,
    );
  }
  k.box(0, h, -6.852, 1.539, 0.792, 0.151, brass, Fx.chrome);
  k.box(0, h, -6.939, 1.459, 0.711, 0.072, red, Fx.lacquer);
  k.local(0, h, -6.989, PI, () => raisedLetters(k, "512", 0, 0, 0, 0.533, cream, 0.996, Fx.lamp));
  k.box(0, 4.912, -6.191, 0.317, 0.531, 0.271, iron);
  k.rod([0, 5.226, -6.117], [0, 5.226, -6.862], 0.409, brass, Fx.chrome, 16);
  k.rod([0, 5.226, -6.819], [0, 5.226, -6.955], 0.347, coal, Fx.paint, 16);
  k.oval(0, 5.226, -6.979, 0.618, 0.619, 0.241, warm, Fx.lamp, 14, 7);
  k.post(0, 4.739, -5.148, 0.651, 0.441, coal, Fx.panel, 15, 0.472);
  k.post(0, 5.146, -5.148, 0.473, 1.223, coal, Fx.chrome, 16, 0.684);
  k.post(0, 6.312, -5.148, 0.799, 0.197, brass, Fx.chrome, 16);
  k.post(0, 6.489, -5.148, 0.691, 0.062, coal, Fx.rubber, 16);
  for (const z of [-1.883, 1.519]) {
    k.post(0, 4.299, z, 0.684, 0.991, green, Fx.lacquer, 16);
    k.oval(0, 5.283, z, 1.367, 0.703, 1.377, green, Fx.lacquer, 16, 7);
    k.post(0, 4.897, z, 0.731, 0.119, brass, Fx.chrome, 18);
  }
  k.post(0, 4.736, -0.197, 0.13, 0.849, brass, Fx.chrome, 8);
  k.post(0, 5.581, -0.197, 0.346, 0.379, brass, Fx.chrome, 13, 0.122);
  k.box(0, 1.647, -0.087, 1.664, 0.986, 13.348, iron, Fx.panel);
  k.box(0, 2.086, -0.142, 1.73, 0.308, 13.78, green, Fx.panel);
  k.box(0, 2.604, -0.131, 3.473, 0.097, 13.844, brass, Fx.chrome);
  for (const d of [-1, 1]) {
    const x = 1.584 * d;
    k.box(x, 2.726, -0.321, 0.491, 0.154, 13.579, coal, Fx.panel);
    k.rod([x, 3.436, -5.494], [x, 3.434, 3.199], 0.061, brass, Fx.chrome, 8);
    for (const z of [-5.409, -3.763, -1.469, 0.349, 2.233])
      k.rod([x, 3.435, z], [0, 3.433, z], 0.052, steel, Fx.chrome, 7);
    k.rod([d * 1.432, 1.413, -5.391], [d * 1.439, 1.413, -4.173], 0.558, coal, Fx.lacquer, 13);
    for (const z of [-5.368, -4.264])
      k.rod([d * 1.431, 1.413, z - 0.089], [d * 1.436, 1.413, z + 0.09], 0.576, brass, Fx.chrome, 14);
    k.rod([x, 2.725, -3.891], [d * 1.132, 4.141, -3.891], 0.119, brass, Fx.chrome, 9);
    k.rod([d * 1.132, 4.141, -3.891], [d * 0.414, 5.018, -1.863], 0.119, brass, Fx.chrome, 9);
    for (const z of [-5.679, 4.891, 6.256]) {
      const r = z < 0 ? 0.892 : 0.611;
      k.rod([0.832 * d, 0.309 + r, z], [1.207 * d, 0.309 + r, z], r, coal, Fx.rubber, 14);
      k.rod([1.211 * d, 0.309 + r, z], [1.231 * d, 0.309 + r, z], r * 0.749, red, Fx.lacquer, 14);
      k.rod([1.211 * d, 0.309 + r, z], [1.261 * d, 0.309 + r, z], r * 0.287, brass, Fx.chrome, 11);
    }
  }
  k.box(0, 1.992, -6.991, 3.784, 0.487, 0.531, red, Fx.lacquer);
  k.box(0, 1.992, -7.272, 3.812, 0.066, 0.089, brass, Fx.chrome);
  for (let j = -6; j <= 6; j++)
    k.rod([j * 0.283, 1.711, -6.944], [j * 0.314, 0.616, -8.313 + 0.136 * Math.abs(j)], 0.081, coal, Fx.paint, 7);
  for (const d of [-1, 1]) {
    k.rod([0, 0.615, -8.314], [1.896 * d, 0.621, -7.499], 0.122, red, Fx.lacquer, 7);
    k.rod([1.114 * d, 1.989, -7.126], [1.114 * d, 1.989, -7.778], 0.183, coal, Fx.chrome, 10);
    k.rod([1.114 * d, 1.989, -7.633], [1.114 * d, 1.989, -7.831], 0.438, iron, Fx.chrome, 13);
    k.post(d * 1.577, 2.231, -7.031, 0.182, 0.593, coal, Fx.chrome, 9, 0.121);
    k.post(d * 1.577, 2.807, -7.031, 0.218, 0.337, red, Fx.lamp, 10);
    k.post(d * 1.577, 3.125, -7.031, 0.239, 0.137, brass, Fx.chrome, 10);
  }
}
function cab(k: Kit) {
  k.box(0, 2.442, 5.258, 3.776, 0.407, 4.537, green);
  k.box(0, 2.671, 5.261, 3.754, 0.116, 4.611, cedar, Fx.woodgrain);
  k.box(0, 4.283, 3.222, 3.764, 3.371, 0.137, green, Fx.panel);
  k.box(0, 3.801, 7.416, 3.731, 2.428, 0.171, green, Fx.panel);
  for (const d of [-1, 1]) {
    const x = d * 1.819;
    k.box(x, 3.372, 5.192, 0.223, 1.496, 4.077, green, Fx.lacquer);
    k.box(x, 4.121, 5.172, 0.286, 0.15, 4.126, brass, Fx.chrome);
    k.box(x, 2.847, 5.18, 0.314, 0.137, 4.183, brass, Fx.chrome);
    for (const z of [3.32, 5.192, 7.211]) {
      k.box(x, 4.932, z, 0.218, 2.034, 0.163, green, Fx.lacquer);
      k.box(x, 5.768, z, 0.339, 0.343, 0.381, brass, Fx.chrome);
    }
    k.box(d * 1.071, 5.143, 3.197, 1.143, 1.173, 0.234, brass, Fx.chrome);
    k.box(d * 1.071, 5.143, 3.167, 1.033, 1.056, 0.297, 0x345578, Fx.glass);
    k.local(1.959 * d, 3.487, 5.266, (d * PI) / 2, () => {
      k.box(0, 0, 0, 2.968, 0.796, 0.089, coal, Fx.panel);
      raisedLetters(k, "HIBIKI", 0, 0, 0.052, 0.403, brass, 1.097);
    });
    k.box(1.209 * d, 3.093, 5.564, 0.634, 0.793, 0.706, cedar, Fx.woodgrain);
    k.box(d * 1.206, 3.523, 5.562, 0.696, 0.14, 0.663, red, Fx.lacquer);
    for (let j = 0; j < 3; j++) k.box(1.839 * d, 1.014 + 0.434 * j, 6.27, 0.261, 0.127, 0.943, brass, Fx.panel);
    for (const n of [-1, 1]) k.post(1.836 * d, 0.899, 6.261 + 0.394 * n, 0.053, 1.686, coal, Fx.panel, 6);
  }
  for (let i = 0; i < 10; i++) {
    const t = (i - 4.5) * 0.094;
    k.box(4.694 * sin(t), 1.721 + 4.694 * cos(t), 5.286, 0.458, 0.197, 4.857, coal, Fx.roof, 0, 0, -t);
    for (const d of [-1, 1])
      k.box(4.649 * sin(t), 1.721 + 4.649 * cos(t), 5.286 + 2.374 * d, 0.461, 0.227, 0.137, brass, Fx.chrome, 0, 0, -t);
  }
  k.box(0, 6.632, 5.432, 1.813, 0.393, 1.811, green, Fx.panel);
  k.box(0, 6.871, 5.422, 2.187, 0.113, 2.143, coal, Fx.lacquer);
  k.box(0, 3.651, 3.471, 1.792, 1.913, 0.412, iron);
  k.rod([0, 3.374, 3.691], [0, 3.374, 3.811], 0.481, brass, Fx.chrome, 16);
  k.rod([0, 3.374, 3.814], [0, 3.374, 3.828], 0.377, 0xff6d19, Fx.lamp, 14);
  for (const d of [-1, 1]) {
    k.ring(0.654 * d, 4.276, 3.757, 0.312, 0.034, red, Fx.chrome, 11);
    for (const u of [-1, 1])
      k.rod([d * 0.654 + 0.22, 4.276 + 0.22 * u, 3.757], [d * 0.654 - 0.22, 4.276 - 0.22 * u, 3.757], 0.027, red);
  }
}
const pitch = 2.372,
  r = 0.571,
  reach = 3.446;
function driveWheel(k: Kit, d: number) {
  k.local(d * 1.084, 0, 0, (d * PI) / 2, () => {
    k.ring(0, 0, 0, 0.991, 0.133, steel, Fx.chrome, 24);
    k.ring(0, 0, 0.058, 0.887, 0.081, red, Fx.lacquer, 22);
    k.ring(0, 0, 0.079, 1.02, 0.056, cream, Fx.lacquer, 22);
    for (let j = 0; j < 14; j++) {
      const a = (TAU * j) / 14;
      k.rod([0, 0, 0], [0.898 * sin(a), 0.898 * cos(a), 0], 0.066, red, Fx.lacquer, 6, 0.051);
    }
    k.rod([0, 0, -0.133], [0, 0, 0.14], 0.346, red, Fx.lacquer, 14);
    k.rod([0, 0, 0.121], [0, 0, 0.169], 0.219, brass, Fx.chrome, 12);
    k.rod([0, 0, 0.07], [0, r, 0.07], 0.137, red, Fx.panel, 7);
    k.rod([0, r, 0.061], [0, r, 0.39], 0.133, brass, Fx.chrome, 10);
  });
}
function mechanism(g: Grounds, d: number) {
  const view = g.s.view;
  const k = new Kit();
  driveWheel(k, d);
  const first = view.mesh(k);
  const wheels = [first, first.clone(), first.clone()];
  view.scene.add(wheels[1], wheels[2]);
  wheels.forEach((o, i) => o.position.set(g.x + rx, axle, g.z + rz + (i - 1) * pitch));
  k.box(d * 1.406, 0, 0, 0.147, 0.183, 4.914, steel, Fx.chrome);
  k.box(d * 1.487, 0, 0, 0.024, 0.061, 4.404, red);
  for (const z of [-pitch, 0, pitch]) {
    k.rod([1.288 * d, 0, z], [1.589 * d, 0, z], 0.186, iron, Fx.chrome, 12);
    k.rod([1.577 * d, 0, z], [(z === 0 ? 1.85 : 1.663) * d, 0, z], 0.123, brass, Fx.chrome, 10);
  }
  const link = view.mesh(k);
  k.box(1.704 * d, 0, 0, 0.141, 0.217, reach, steel, Fx.chrome);
  k.box(1.788 * d, 0, 0, 0.031, 0.085, reach - 0.287, green);
  for (const u of [-1, 1]) {
    k.rod([1.559 * d, 0, (u * reach) / 2], [1.812 * d, 0, (u * reach) / 2], 0.214, brass, Fx.lacquer, 12);
    k.rod([1.81 * d, 0, (u * reach) / 2], [1.851 * d, 0, (u * reach) / 2], 0.094, coal, Fx.chrome, 10);
  }
  const rod = view.mesh(k);
  k.box(1.647 * d, 0, 0, 0.279, 0.46, 0.531, coal, Fx.lacquer);
  k.rod([1.606 * d, 0, 0], [1.606 * d, 0, -1.401], 0.087, steel, Fx.chrome, 9);
  const piston = view.mesh(k);
  return (a: number, near: boolean) => {
    for (const wheel of wheels) wheel.visible = near;
    link.visible = rod.visible = piston.visible = near;
    if (!near) return;
    const phase = a + (d * PI) / 4;
    const v = r * cos(phase),
      u = r * sin(phase);
    const len = sqrt(reach * reach - v * v);
    const x = g.x + rx,
      z = g.z + rz;
    for (const wheel of wheels) wheel.rotation.x = phase;
    link.position.set(x, axle + v, z + u);
    rod.rotation.x = -Math.asin(v / reach);
    rod.position.set(x, axle + v * 0.5, z + u - len * 0.5);
    piston.position.set(x, axle, z + u - len);
  };
}
function bed(k: Kit) {
  k.flat(0, 0.029, 0, 5.064, 18.067, 0x454552, Fx.concrete);
  for (const n of [-1, 1]) {
    k.flat(n * 2.373, 0.044, 0, 0.126, 17.93, brass);
    for (const z of [-6.381, 5.348]) {
      k.box(n * 1.066, 0.163, z, 0.163, 0.294, z < 0 ? 4.986 : 3.412, coal, Fx.panel);
      k.box(n * 1.066, 0.267, z, 0.247, 0.089, z < 0 ? 4.981 : 3.408, steel, Fx.chrome);
    }
    for (let j = -1; j <= 1; j++) {
      const z = j * pitch;
      k.box(n * 1.084, 0.103, z, 0.896, 0.192, 1.876, green, Fx.panel);
      for (const v of [-1, 1]) {
        k.rod([n * 0.716, 0.223, z + v * 0.477], [n * 1.561, 0.223, z + v * 0.477], 0.192, steel, Fx.chrome, 12);
        k.rod([n * 1.521, 0.223, z + v * 0.477], [n * 1.628, 0.223, z + v * 0.477], 0.126, brass, Fx.chrome, 11);
      }
    }
    for (let j = 0; j < 6; j++) {
      const z = -8.363 + j * 3.21;
      k.post(n * 2.541, 0.028, z, 0.079, 1.164, iron, Fx.chrome, 8);
      k.post(n * 2.541, 1.043, z, 0.106, 0.211, brass, Fx.chrome, 8);
    }
    for (const y of [0.583, 1.089]) k.box(n * 2.541, y, -0.337, 0.076, 0.069, 16.136, green, Fx.lacquer);
  }
  for (let i = 0; i < 4; i++) {
    k.post((i - 1.5) * 1.694, 0.039, -8.68, 0.081, 1.056, green, Fx.panel, 8);
    k.post((i - 1.5) * 1.694, 1.044, -8.68, 0.119, 0.139, brass, Fx.chrome, 9);
  }
  for (const y of [0.612, 1.077]) k.box(0, y, -8.668, 5.134, 0.078, 0.067, green);
}
export function locomotive(g: Grounds, mist: Vapour) {
  g.draw((k) =>
    k.local(rx, 0, rz, 0, () => {
      bed(k);
      boiler(k);
      cab(k);
    }),
  );
  g.solid(rx, rz - 0.434, 5.146, 16.396, 1.154);
  g.solid(rx, rz - 0.304, 3.923, 15.643, 4.683);
  g.lamp(rx, rz - 5.77, 12.119, warm, 0.643);
  for (const n of [-1, 1]) {
    g.lamp(rx + n * 2.419, rz, 10.714, warm, 0.587);
    mist.add(g.x + rx + n * 1.497, 1.446, g.z + rz - 5.87, 0.604, 7, 0.283, 0.581);
  }
  mist.add(g.x + rx, 6.379, g.z + rz - 5.148, 1.272, 19);
  const gears = [mechanism(g, 1), mechanism(g, -1)];
  return (t: number) => {
    const p = g.s.view.camera.position;
    const near = (p.x - g.x - rx) ** 2 + (p.z - g.z - rz) ** 2 < 166 ** 2;
    for (const animate of gears) animate(engineAngle(t), near);
  };
}
