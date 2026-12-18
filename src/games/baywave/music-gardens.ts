import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { height } from "./map";
import type { Scenery } from "./scenery";
import { seat, lily } from "./hillside-furniture";
import { raisedLetters } from "./raised-letters";
import { stream } from "./back-lanes";

const { PI, sin } = Math;
const blue = 0x214065,
  honey = 0xffc360,
  yellow = 0xffe4a4,
  bronze = 0xa84929,
  red = 0xec435e;
function notes(k: Kit) {
  for (const d of [-1, 1]) {
    k.rod([d * 0.387, 0.24, 0], [d * 0.387, 1.606 + 0.105 * d, 0], 0.059, blue, Fx.chrome, 8);
    k.oval(d * 0.387 - 0.187, 0.077, 0, 0.629, 0.451, 0.443, honey, Fx.lamp, 12, 8, 0, 0, 0.359);
    k.rod([d * 0.387 - 0.195, 0.071, -0.245], [d * 0.387 - 0.195, 0.071, 0.245], 0.083, bronze, Fx.chrome, 9);
  }
  k.box(0, 1.574, 0, 0.913, 0.16, 0.063, blue, Fx.chrome, 0, 0, 0.263);
  k.box(0, 1.32, 0, 0.913, 0.082, 0.061, blue, Fx.chrome, 0, 0, 0.263);
}
function musicLight(g: Grounds, x: number, z: number, id: number) {
  const h = height(x, z) + 0.748;
  g.draw((k) => {
    k.post(x, h - 0.983, z, 0.113, 4.264, blue, Fx.chrome, 8, 0.081);
    k.post(x, h - 0.914, z, 0.206, 1.527, blue, Fx.panel, 10, 0.179);
    k.post(x, h + 0.519, z, 0.217, 0.102, bronze, Fx.chrome, 10);
    k.post(x, h + 2.665, z, 0.209, 0.398, bronze, Fx.chrome, 10, 0.124);
    k.post(x, h + 3, z, 0.142, 0.181, honey, Fx.lamp);
    k.box(x, h + 3.192, z, 1.455, 0.174, 0.299, blue, Fx.chrome);
  });
  g.detail(x, z, 131, (k) => {
    k.local(0.173, h + 3.409, 0, 0, () => notes(k));
    for (const d of [-1, 1]) {
      const c = id % 2 ? 0xff909c : 0x579ecb;
      k.box(0.309 * d, h + 2.112, 0, 0.474, 1.361, 0.057, c, Fx.panel);
      k.box(0.321 * d, h + 2.136, 0, 0.197, 0.455, 0.081, yellow, Fx.lamp, 0, 0, -0.416);
    }
  });
  g.solid(x, z, 0.355, 0.355, 5.632, h - 1.001);
  g.lamp(x, z, 9.541, id % 2 ? 0xff9b70 : 0xffd587, 0.625);
}
function hiFi(g: Grounds) {
  const y = height(-336.764, 378.229);
  g.detail(-336.766, 378.227, 148, (k) => {
    k.box(0, y + 5.436, 0.269, 15.448, 1.847, 0.533, blue, Fx.panel);
    for (const d of [-1, 1]) {
      k.box(0, y + 5.436 + d * 0.861, 0.366, 15.537, 0.108, 0.5, honey, Fx.chrome);
      k.box(6.599 * d, y + 5.413, 0.539, 1.517, 1.423, 0.221, red, Fx.panel);
      k.local(6.599 * d, y + 5.388, 0.614, 0, () => {
        k.rod([0, 0, 0], [0, 0, 0.134], 0.611, 0x111627, Fx.lacquer, 24);
        k.rod([0, 0, 0.131], [0, 0, 0.166], 0.218, honey, Fx.lamp, 14);
        k.ring(0, 0, 0.133, 0.466, 0.017, 0xa9abbd, Fx.chrome, 24);
      });
    }
    raisedLetters(k, "HIBIKI HI FI", 0, y + 5.43, 0.592, 0.945, yellow, 0.963, Fx.lamp);
    for (let j = 0; j < 4; j++) {
      const u = (j - 1.5) * 4.558 + 2.214;
      k.box(u, y + 4.098, 0.812, 3.689, 0.152, 1.492, bronze, Fx.lacquer, 0.209);
      k.box(u, y + 3.93, 1.489, 3.71, 0.324, 0.121, red, Fx.silk);
      k.box(u, y + 3.749, 1.473, 3.718, 0.068, 0.138, yellow, Fx.lamp);
      for (let i = -3; i <= 3; i++) {
        k.box(u + i * 0.512, y + 4.176, 0.839, 0.116, 0.018, 1.511, yellow, Fx.silk, 0.209);
        k.box(u + i * 0.512, y + 3.93, 1.554, 0.116, 0.324, 0.019, yellow, Fx.silk);
      }
    }
  });
  g.lamp(-336.766, 380.831, 11.84, 0xffab59, 0.697);
}
export function musicGardens(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  const shades = [
    [-363, 343],
    [-362.833, 354],
    [-362.489, 362.475],
    [-362.7, 372],
    [-364, 383.214],
    [-363.882, 418.84],
    [-363, 428.217],
    [-348.11, 341],
    [-352, 343.116],
    [-344.558, 355.384],
    [-329.142, 354.891],
    [-326.448, 341.716],
    [-311, 342],
    [-311, 356],
    [-310.772, 366.55],
    [-310.641, 378.211],
    [-321.62, 367.621],
    [-321.786, 373.635],
    [-350.011, 387.773],
    [-325.55, 389.419],
    [-349.324, 402.939],
    [-329.755, 403.153],
    [-363.443, 403.045],
    [-347.371, 414.376],
    [-347.591, 422.529],
    [-338.281, 424.278],
    [-339.215, 430.032],
    [-310.557, 412.189],
    [-310.741, 421.732],
    [-310.524, 428.238],
  ];
  for (const [i, [x, z]] of shades.entries())
    g.tree(x, z, 5.517 + 1.746 * (0.5 + 0.5 * sin(i * 1.93)), i % 8 < 2 ? 4 : i % 5 === 0 ? 5 : 2);
  hiFi(g);
  for (const [i, x] of [-362.33, -349.266, -339.042, -322.026, -310.715].entries()) {
    if (i !== 1) musicLight(g, x, 389.866, i);
    if (i !== 2 && i !== 4) musicLight(g, x, 401.718, i + 1);
  }
  for (const [i, [x, z]] of [
    [-340.067, 381.3],
    [-333.817, 381.265],
    [-330.117, 381.088],
    [-349.484, 355.276],
    [-328.291, 345.081],
    [-332.273, 403.14],
    [-345.895, 402.46],
    [-338.156, 419.336],
    [-341.949, 354.576],
  ].entries()) {
    const orientation = i === 5 || i === 6 || i === 7 ? PI : 0;
    seat(g, x, z, orientation, i % 3 === 0 || i === 5);
  }
  for (const [i, [x, z, width]] of [
    [-342.021, 379.88, 3.498],
    [-337, 379.832, 5.861],
    [-330.349, 379.801, 5.992],
    [-343.723, 344.061, 5.214],
    [-330.127, 340.134, 4.632],
    [-323.834, 402.917, 4.239],
    [-344.889, 404.326, 4.284],
    [-351.78, 401.986, 2.458],
    [-347.326, 389.232, 3.024],
  ].entries())
    lily(g, x, z, width, 1.327, i);
  musicLight(g, -334.054, 401.718, 5);
  for (const [u, v, z] of [
    [-362.33, -339.042, 389.866],
    [-322.026, -310.715, 389.866],
    [-362.33, -349.266, 401.718],
    [-349.266, -334.054, 401.718],
    [-334.054, -322.026, 401.718],
  ]) {
    g.detail((u + v) / 2, z, 132, (k) =>
      stream(k, [(u - v) / 2, height(u, z) + 3.885, 0], [(v - u) / 2, height(v, z) + 3.885, 0], yellow, 0.527, false),
    );
  }
  g.finish(381);
}
