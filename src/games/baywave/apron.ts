import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx, tone, type Kit } from "./kit";
import { cream, iron, railColor, type Scenery } from "./scenery";
import { standX, stands } from "./runway";

const salt = 0xf6f2de,
  ink = 0x1d3154,
  mango = 0xff9128,
  tire = 0x241e27;
const { PI } = Math;

function wheel(k: Kit, x: number, y: number, z: number, r: number, d: number) {
  const axle = (u: number, v: number, radius: number, c: number, fx: number) => {
    k.rod([x + u * d, y, z], [x + v * d, y, z], radius, c, fx, 10);
  };
  axle(-0.138, 0.101, r, tire, Fx.rubber);
  axle(0.072, 0.114, r * 0.603, railColor, Fx.panel);
  axle(0.096, 0.146, r * 0.326, ink, Fx.panel);
}
function steps(g: Grounds, d: number) {
  const x = -11.314;
  g.draw((k) =>
    k.local(x, 0, 1.663 * d, d < 0 ? PI : 0, () => {
      k.box(0, 2.483, 0.752, 2.016, 0.181, 1.539, iron, Fx.panel);
      k.box(0, 1.323, 3.658, 1.931, 0.219, 5.051, 0xb6bdc2, Fx.panel, 0.471);
      k.box(0, 0.566, 2.844, 1.742, 0.449, 4.532, cream, Fx.panel);
      for (const side of [-1, 1]) {
        k.box(side * 0.849, 1.523, 0.774, 0.123, 2.051, 0.153, iron);
        k.box(side * 0.982, 2.878, 0.755, 0.109, 0.686, 1.499, salt, Fx.panel);
        k.box(side * 0.973, 1.756, 3.728, 0.123, 0.831, 5.043, salt, Fx.panel, 0.471);
        k.box(side * 0.981, 1.796, 3.74, 0.129, 0.183, 5.047, mango, Fx.white, 0.471);
      }
    }),
  );
  g.solid(x, d * 4.683, 2.17, 6.32, 3.457);
  g.detail(
    x,
    1.663 * d,
    149,
    (k) => {
      for (let j = 0; j < 15; j++) {
        const z = 1.654 + j * 0.297,
          y = 2.413 - j * 0.151;
        k.box(0, y - 0.081, z, 1.891, 0.152, 0.313, 0xb6bdc2, Fx.panel);
        k.box(0, y, z + 0.139, 1.896, 0.039, 0.051, mango);
      }
      for (const side of [-1, 1]) {
        const x = 0.982 * side;
        for (const z of [1.087, 4.432]) wheel(k, side * 0.816, 0.365, z, 0.349, side);
        for (let j = -1; j <= 5; j++) {
          const z = j < 0 ? 0.179 : 1.486 + j * 0.878;
          const y = 3.514 - Math.max(j, 0) * 0.447;
          k.box(x, y - 0.357, z, 0.079, 0.736, 0.082, iron, Fx.paint);
        }
        k.rod([x, 3.531, 0.114], [x, 3.531, 1.494], 0.054, ink, Fx.panel, 6);
        k.rod([x, 3.531, 1.49], [x, 1.207, 6.047], 0.054, ink, Fx.panel, 6);
        k.box(x, 0.768, 5.968, 0.143, 0.456, 0.134, 0xfda22b, Fx.lamp);
        k.rod([x, 0.519, 3.316], [x, 2.496, 0.794], 0.063, iron, Fx.chrome, 5);
        k.rod([x, 0.519, 0.861], [x, 1.74, 3.316], 0.063, iron, Fx.chrome, 5);
      }
    },
    d < 0 ? PI : 0,
  );
}
export function valise(k: Kit, x: number, y: number, z: number, n: number) {
  const c = [0xc84b39, 0x296974, 0xf4bb53, 0x3e4068, 0x78aabb, 0x994e74, 0x85583c][n % 7];
  const w = 0.531 + 0.067 * (n % 3),
    h = 0.271 + 0.034 * (n % 2);
  const edge = tone(c, 0.62);
  k.box(x, y + h / 2, z, w, h, 0.442, c, Fx.panel);
  k.box(x, y + h * 0.622, z, w + 0.017, 0.022, 0.459, edge);
  for (const d of [-1, 1]) k.box(x + d * w * 0.314, y + h * 0.5, z, 0.044, h + 0.038, 0.478, n % 4 ? ink : 0xffecb7);
  k.box(x, y + h * 0.496, z + 0.24, 0.202, 0.057, 0.063, ink, Fx.panel);
  k.box(x + 0.087, y + h + 0.011, z + 0.102, 0.108, 0.028, 0.171, cream, Fx.paint, 0, 0.316);
}
export function tractor(k: Kit, detail: boolean) {
  if (!detail) {
    k.box(0, 0.518, 0, 1.553, 0.522, 3.245, mango, Fx.panel);
    k.box(0, 0.919, -1.18, 1.517, 0.389, 0.883, salt, Fx.panel);
    k.box(0, 1.42, -0.241, 1.442, 1.156, 1.528, 0x3e6480, Fx.glass);
    k.box(0, 2.07, -0.248, 1.618, 0.177, 1.633, salt);
    k.box(0, 0.823, 1.101, 1.519, 0.239, 0.936, ink, Fx.panel);
    return;
  }
  for (const d of [-1, 1]) {
    wheel(k, d * 0.734, 0.345, -1.038, 0.329, d);
    wheel(k, d * 0.734, 0.345, 1.113, 0.329, d);
    for (const u of [-1, 1]) k.box(d * 0.711, 1.471, -0.24 + u * 0.723, 0.105, 1.179, 0.121, salt);
    k.box(d * 0.74, 1.008, -0.247, 0.099, 0.446, 1.495, salt);
    k.box(d * 0.736, 1.654, -0.952, 0.423, 0.053, 0.062, ink);
    k.box(d * 0.937, 1.651, -0.952, 0.103, 0.204, 0.122, iron);
    k.box(d * 0.549, 0.915, -1.642, 0.226, 0.205, 0.082, 0xffefaa, Fx.lamp);
    k.box(d * 0.584, 0.581, 1.641, 0.224, 0.168, 0.084, 0xff3522, Fx.lamp);
  }
  k.box(0, 0.743, -1.635, 0.771, 0.338, 0.091, iron);
  for (let i = 0; i < 4; i++) k.box(0, 0.623 + i * 0.074, -1.688, 0.725, 0.024, 0.029, railColor);
  k.post(-0.541, 2.158, 0.132, 0.091, 0.147, mango, Fx.neon, 7);
}
export function dolly(k: Kit, id: number, i: number, detail: boolean) {
  if (!detail) {
    k.box(0, 0.52, 0, 1.417, 0.231, 2.435, ink, Fx.panel);
    k.box(0, 0.31, -1.649, 0.188, 0.108, 1.23, iron, Fx.chrome);
    for (const d of [-1, 1]) k.box(0, 1.029, d * 1.2, 1.448, 0.932, 0.076, cream, Fx.panel);
    if (id !== 1 || !i) k.box(0, 1.625, 0, 1.47, 0.123, 2.483, cream, Fx.panel);
    return;
  }
  for (const u of [-1, 1]) {
    for (const d of [-1, 1]) {
      wheel(k, d * 0.622, 0.284, u * 0.771, 0.267, d);
      k.box(d * 0.658, 1.019, u * 1.16, 0.058, 1.081, 0.058, iron);
    }
    k.box(u * 0.695, 0.813, 0, 0.066, 0.119, 2.418, mango);
    for (let j = 0; j < 4; j++) {
      const p = (j - 1.5) * 0.531;
      const n = id * 19 + i * 7 + j + Number(u > 0) * 3;
      valise(k, u * 0.327, 0.649, p, n);
      if (n % 4) valise(k, u * 0.328, 0.983, p, n + 4);
    }
  }
}
export function tug(k: Kit, id: number, detail: boolean) {
  tractor(k, detail);
  for (let i = 0; i < 2; i++) k.local(0, 0, 3.56 + i * 3.257, 0, () => dolly(k, id, i, detail));
}

export function cone(g: Grounds, x: number, z: number) {
  g.detail(x, z, 137, (k) => {
    k.box(0, 0.073, 0, 0.531, 0.104, 0.539, iron, Fx.rubber);
    for (let j = 0; j < 3; j++)
      k.post(
        0,
        0.122 + 0.225 * j,
        0,
        0.214 - j * 0.054,
        0.226,
        j === 1 ? salt : 0xfc461b,
        Fx.white,
        10,
        0.16 - j * 0.054,
      );
  });
}
export function apron(s: Scenery) {
  for (const [i, z] of stands.entries()) {
    const g = new Grounds(s, standX, z);
    const d = i === 2 ? 1 : -1;
    steps(g, d);
    const a = d > 0 ? PI : 0;
    g.draw((k) => {
      k.local(-7.084, 0, -7.774 * d, a, () => tug(k, i, false));
      for (const x of [-10.794, 2.023])
        for (const v of x < 0 ? [0] : [-3.344, 3.344])
          for (const u of [-1, 1])
            k.box(x + 0.553 * u, 0.142, v, 0.287, 0.211, 0.806, 0xf5be38, Fx.rubber, 0, 0, -u * 0.321);
    });
    g.solid(-7.084, -d * 10.948, 1.715, 9.743, 2.13);
    g.detail(-7.084, -7.774 * d, 122, (k) => tug(k, i, true), a);
    for (const [x, v, a] of [
      [-8.872, -d * 7.178, -1.312],
      [-12.984, d * 7.154, -1.347],
    ]) {
      g.solid(x, v, 0.56, 0.556, 1.835);
      g.detail(x, v, 91, (k) => person(k, Math.round((i + 3) * (614 + x) * 236), "stand", false, "crew"), a);
    }
    for (const side of [-1, 1]) {
      for (const x of [-15.562, -4.171, 14.717]) cone(g, x, side * (x === -4.171 ? 8.872 : 4.783));
      cone(g, 8.614, side * 18.907);
    }
    g.lamp(-10.331, -d * 10.368, 16.4, 0xffdb96, 0.584);
    g.lamp(-9.119, d * 4.682, 13.49, 0xffd182, 0.748);
    g.finish(534);
  }
}
