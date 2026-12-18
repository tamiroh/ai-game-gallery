import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { sunfin, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron, railColor, type Scenery } from "./scenery";

const scarlet = 0xe12f1e,
  vermilion = 0xff5228,
  honey = 0xffb81b,
  blue = 0x144965,
  indigo = 0x202843,
  glow = 0xffdb87;
const { PI, sin, cos, sqrt } = Math;
function foil(k: Kit, d: number, upper: boolean) {
  const span = upper ? 11.315 : 9.743;
  const point = (u: number, t: number, lift = 0): V => {
    const tip = sqrt(1 - 0.9998 * Math.max(0, (u - 0.872) / 0.128) ** 2);
    const size = (3.078 - u * 0.48 + (upper ? 0.08 : 0)) * tip;
    return [
      d * u * span,
      (upper ? 6.413 : 3.282) + 0.389 * u + tip * 0.051 + size * (0.057 * cos(t) + 0.019 * sin(t) + lift),
      (upper ? -1.827 : -0.798) + u * 0.64 - 0.5 * size * sin(t),
    ];
  };
  k.sheet(
    14,
    32,
    (a, b) => point(b, -d * a * TAU),
    (_, u) =>
      u > 0.992
        ? scarlet
        : u > 0.85
          ? honey
          : u > 0.808 || (u > 0.715 && u < 0.773)
            ? cream
            : upper
              ? scarlet
              : vermilion,
    Fx.lacquer,
    1,
  );
  const leading = (i: number) => point(i / 24, PI / 2);
  for (let i = 0; i < 24; i++)
    k.rod(leading(i), leading(i + 1), 0.046, i < 19 ? honey : scarlet, Fx.chrome, 6, 0.046, false);
  for (let i = 2; i < 14; i++) {
    const p = (j: number) => point(i / 14, (TAU * j) / 12);
    for (let j = 0; j < 12; j++) k.rod(p(j), p(j + 1), 0.024, i % 2 ? 0xe7b47c : honey, Fx.chrome, 5, 0.024, false);
  }
  for (let j = 9; j < 18; j++) {
    const p = (i: number) => point(i / 20, -0.683, 0.001);
    k.rod(p(j), p(j + 1), 0.023, indigo, Fx.panel, 5);
  }
  k.oval(
    d * (span - 0.117),
    upper ? 6.841 : 3.715,
    upper ? -1.187 : -0.159,
    0.325,
    0.166,
    0.327,
    d > 0 ? 0x59ffbb : 0xff3321,
    Fx.neon,
    8,
    5,
  );
}
function rig(k: Kit, d: number) {
  const brace = (a: V, b: V, r = 0.087) => {
    k.rod(a, b, r, indigo, Fx.panel, 8, r * 0.916);
    for (const t of [0, 1]) {
      const p: V = t ? a : b,
        u: V = t ? b : a;
      k.rod(
        p,
        [p[0] * 0.927 + u[0] * 0.073, p[1] * 0.927 + u[1] * 0.073, p[2] * 0.927 + u[2] * 0.073],
        r * 1.284,
        honey,
        Fx.chrome,
        8,
      );
    }
  };
  for (const v of [-1, 1]) {
    const low = (x: number): V => [x * d, 3.308 + x * 0.039, -0.798 + v * 0.918 + x * 0.066];
    const high = (x: number): V => [x * d, 6.46 + x * 0.032, -1.827 + v * 0.898 + x * 0.055];
    const anchor: V = [0.86 * d, 4.741, v * 0.85 - 1.8];
    brace(low(4.068), high(4.441));
    brace(low(8.143), high(8.583));
    brace(anchor, high(1.84), 0.069);
    k.rod(low(4.068), high(8.583), 0.026, railColor, Fx.wire, 6);
    k.rod(high(4.441), low(8.143), 0.026, railColor, Fx.wire, 6);
    k.rod(high(4.441), low(0.761), 0.026, railColor, Fx.wire, 6);
    k.rod(anchor, low(4.068), 0.026, railColor, Fx.wire, 6);
  }
  for (const r of [4.067, 8.143])
    k.rod(
      [d * r, 3.484, 0.12 + r * 0.066],
      [d * (r + 0.381), 6.457 + r * 0.032, -2.726 + r * 0.055],
      0.047,
      blue,
      Fx.chrome,
      6,
    );
}
function pontoon(k: Kit, d: number) {
  const x = 2.096 * d;
  k.local(x, 0, -0.484, 0, () => {
    k.sheet(
      16,
      28,
      (t, u) => {
        const a = TAU * t;
        const r = sqrt(1 - 0.999 * Math.max(0, 1 - u * 4, (u - 0.85) / 0.15) ** 2);
        return [-0.777 * r * sin(a), 0.799 + 0.477 * r * cos(a) + 0.339 * (1 - u) ** 4, 9.861 * (u - 0.5)];
      },
      (t, u) => (u < 0.119 || u > 0.898 ? scarlet : cos(t * TAU) < -0.18 ? blue : cream),
      Fx.lacquer,
      1,
    );
    for (const e of [-1, 1]) {
      k.rod([0.765 * e, 0.886, -2.778], [0.765 * e, 0.849, 3.473], 0.072, scarlet, Fx.lacquer, 8);
      k.rod([0, 1.216, 1.594 * e], [d * -0.741, 3.534, 1.245 * e - 0.16], 0.123, blue, Fx.panel, 8, 0.109);
      k.rod([0, 1.216, 1.594 * e], [d * -0.701, 3.534, -1.245 * e - 0.16], 0.029, railColor, Fx.wire, 6);
      k.rod([0, 1.216, 1.594 * e], [d * 1.552, 3.438, 0.902 * e - 0.054], 0.104, scarlet, Fx.lacquer, 8);
      k.rod([d * -0.178, 1.236, 1.594 * e], [-x, 1.236, 1.594 * e], 0.081, railColor, Fx.chrome, 7);
      k.box(0, 1.252, 1.594 * e, 0.89, 0.093, 0.49, indigo, Fx.rubber, 0.024);
    }
    k.rod([0, 1.219, 3.669], [0, 0.928, 5.228], 0.078, iron, Fx.chrome, 8);
    k.box(0, 0.897, 5.046, 0.083, 0.687, 0.584, scarlet, Fx.lacquer, -0.261);
  });
}
function body(k: Kit) {
  const z0 = -4.43;
  const y = 4.132;
  k.sheet(
    28,
    36,
    (s, t) => {
      const r = Math.max(0.05, 1.017 - 0.894 * t ** 1.825),
        a = s * TAU;
      return [-1.136 * r * sin(a), y + 1.273 * r * cos(a) + 0.357 * t * t, z0 + t * 11.937];
    },
    (s, t) =>
      t > 0.944 || (t > 0.878 && t < 0.919)
        ? honey
        : cos(s * TAU) > 0.357
          ? scarlet
          : cos(s * TAU) > -0.165
            ? cream
            : scarlet,
    Fx.lacquer,
    1,
  );
  k.oval(0, 5.083, 0.726, 1.875, 1.868, 3.297, 0x996341, Fx.chrome, 20, 10, -0.051, 0, 0, 0.719);
  k.oval(0, 5.14, 0.708, 1.824, 1.918, 3.214, 0x40718a, Fx.windshield, 20, 10, -0.051, 0, 0, 0.734);
  for (const z of [-0.326, 0.841, 1.909])
    k.oval(
      0,
      5.13,
      z,
      1.872 - Math.max(0, Math.abs(z - 0.724) - 0.26) * 0.153,
      2.053,
      0.159,
      honey,
      Fx.chrome,
      14,
      8,
      0,
      0,
      0,
      0.863,
    );
  k.rod([0, 5.663, -0.668], [0, 6.081, -0.125], 0.057, iron, Fx.panel, 8);
  k.rod([0, 6.081, -0.125], [0, 6.123, 1.718], 0.056, iron, Fx.panel, 8);
  k.oval(0, 4.417, 6.738, 7.938, 0.257, 2.448, vermilion, Fx.lacquer, 24, 8, 0, 0, 0, 0.683);
  k.oval(0, 5.371, 6.993, 0.337, 4.193, 2.678, honey, Fx.lacquer, 20, 16, 0.256, 0, 0, 0.678);
  k.oval(0, 5.11, 7.878, 0.171, 3.887, 1.017, scarlet, Fx.lacquer, 14, 12, 0.256, 0, 0, 0.691);
  for (const d of [-1, 1]) {
    k.local(d * 0.171, 5.825, 6.915, (d * PI) / 2, () => {
      k.rod([0, 0, -0.036], [0, 0, 0.015], 0.771, blue, Fx.lacquer, 22);
      k.rod([0, 0, 0.01], [0, 0, 0.046], 0.631, cream, Fx.lacquer, 22);
      raisedLetters(k, "12", 0, 0, 0.053, 0.59, blue, 0.936, Fx.panel);
    });
    k.rod([d * 2.936, 4.436, 6.717], [0, 3.655, 7.295], 0.052, blue, Fx.panel, 7);
    k.rod([d * 2.938, 4.421, 6.713], [0, 6.861, 7.074], 0.024, iron, Fx.wire, 6);
    k.local(0.878 * d, 4.442, 1.494, Math.atan2(d, 0.105), () => {
      k.box(0, 0, 0, 2.608, 0.658, 0.071, cream, Fx.lacquer);
      raisedLetters(k, "SUNFIN", 0, 0, 0.057, 0.402, blue, 0.949, Fx.panel);
    });
    k.rod([0.893 * d, 3.488, -3.695], [1.434 * d, 3.134, -2.421], 0.152, 0x71402e, Fx.chrome, 9);
    k.rod([1.431 * d, 3.133, -2.425], [1.459 * d, 3.119, -2.394], 0.117, indigo, Fx.rubber, 9);
  }
}
function motor(k: Kit) {
  const y = 4.132;
  const shell = (a: number, b: number, r: number, t: number, c: number) => {
    k.rod([0, y, a], [0, y, b], r, c, Fx.lacquer, 32, t);
  };
  shell(-3.426, -3.611, 1.191, 1.247, honey);
  shell(-3.619, -4.593, 1.236, 1.244, scarlet);
  shell(-4.593, -4.748, 1.242, 1.179, honey);
  shell(-4.748, -4.831, 1.176, 1.091, cream);
  shell(-4.829, -4.857, 1.024, 1.012, indigo);
  shell(-4.851, -5.147, 0.431, 0.337, iron);
  for (let i = 0; i < 9; i++) {
    const a = (i * TAU) / 9;
    const p = (r: number, d = 0, z = 0): V => [r * sin(a) + d * cos(a), y + r * cos(a) - d * sin(a), -4.89 - z];
    k.rod(p(0.29), p(0.831), 0.177, railColor, Fx.chrome, 8, 0.198);
    for (let j = 0; j < 5; j++)
      k.rod(p(0.551 + 0.081 * j), p(0.581 + 0.081 * j), 0.224, j === 4 ? honey : iron, Fx.chrome, 8);
    for (const v of [-1, 1]) k.rod(p(0.378, 0.057 * v, 0.139), p(0.87, 0.141 * v, 0.177), 0.027, cream, Fx.chrome, 6);
    k.rod(p(1.231, 0, -0.272), p(1.231, 0, -0.956), 0.049, 0x970f12, Fx.chrome, 6);
  }
}
function propeller(g: Grounds) {
  const k = new Kit();
  for (let j = 0; j < 3; j++) {
    const a = (j * TAU) / 3;
    k.oval(1.237 * sin(a), 1.237 * cos(a), 0, 0.46, 2.403, 0.166, 0x955338, Fx.woodgrain, 10, 9, 0, 0, -a, 0.742);
    k.oval(2.127 * sin(a), 2.127 * cos(a), 0, 0.393, 0.318, 0.151, honey, Fx.lacquer, 10, 7, 0, 0, -a, 0.51);
    k.oval(1.926 * sin(a), 1.926 * cos(a), 0, 0.429, 0.101, 0.163, cream, Fx.lacquer, 10, 7, 0, 0, -a, 0.446);
    k.rod([0, 0, 0], [0.742 * sin(a), 0.742 * cos(a), 0], 0.186, railColor, Fx.chrome, 9, 0.142);
  }
  k.oval(0, 0, -0.187, 0.814, 0.812, 1.053, honey, Fx.chrome, 20, 10);
  const prop = g.s.view.mesh(k);
  prop.position.set(g.x, 4.132, g.z - 5.315);
  return (t: number) => {
    prop.visible = prop.position.distanceToSquared(g.s.view.camera.position) < 245 ** 2;
    if (prop.visible) prop.rotation.z = t * 1.71 - 0.731 * sin(1.04 * t);
  };
}
function water(g: Grounds) {
  g.draw((k) => {
    k.box(0, 0.294, 0, 11.583, 0.592, 18.244, blue, Fx.azulejo);
    k.flat(0, 0.609, 0, 11.084, 17.977, 0x14909b, Fx.pond);
    for (let i = 0; i < 4; i++) {
      const side = i % 2 !== 0,
        w = side ? 18.091 : 11.753;
      k.local(0, 0, 0, PI * 0.5 * i, () => {
        const z = side ? 5.617 : 8.935;
        k.box(0, 0.411, z, w, 0.806, 0.411, blue, Fx.azulejo);
        k.box(0, 0.749, z, w + 0.027, 0.072, 0.44, glow, Fx.lamp);
        k.box(0, 0.847, z, w + 0.057, 0.136, 0.513, cream, Fx.marble);
        for (let j = -2; j <= 2; j++) {
          k.box(w * j * 0.188, 0.341, z + 0.203, 0.434, 0.689, 0.101, scarlet, Fx.panel);
          k.box(w * j * 0.188, 0.456, z + 0.26, 0.327, 0.098, 0.091, honey, Fx.lamp);
        }
        if (!side) {
          k.box(0, 0.917, z, 6.081, 1.218, 0.522, blue, Fx.lacquer);
          k.box(0, 0.917, z + 0.259, 6.129, 0.886, 0.154, indigo);
          raisedLetters(k, "SUNFIN 12", 0, 0.947, z + 0.364, 0.549, cream, 1.046, Fx.lamp);
          for (const v of [-1, 1]) k.box(0, 0.917 + v * 0.527, z + 0.267, 6.13, 0.126, 0.102, honey, Fx.chrome);
        }
      });
    }
    for (const d of [-1, 1])
      for (const v of [-1, 1]) {
        const x = d * 5.618,
          z = v * 8.925;
        k.post(x, 0.846, z, 0.475, 0.274, indigo, Fx.panel, 12, 0.39);
        k.oval(x, 1.324, z, 0.603, 0.667, 0.602, glow, Fx.lamp, 10, 6);
        k.post(x, 1.514, z, 0.442, 0.225, blue, Fx.lacquer, 12, 0.071);
        k.rod([d * 2.096, 1.111, v * 3.979 - 0.484], [x, 1.071, z], 0.058, 0xa66d42, Fx.wicker, 6);
        g.lamp(x, z, 10.671, glow, 0.435);
      }
  });
  g.detail(0, 0, 124, (k) => {
    for (const d of [-1, 1]) {
      for (let j = 0; j <= 18; j++) {
        const a = j * 1.089;
        k.oval(
          2.096 * d + 0.754 * cos(a),
          0.602,
          -4.802 + 0.47 * j,
          0.333 + 0.089 * sin(a),
          0.145,
          0.811,
          0x8bd2ca,
          Fx.whitewater,
          8,
          4,
        );
      }
    }
  });
  g.solid(0, 0, 11.693, 18.379, 0.925);
  for (const d of [-1, 1]) g.solid(0, 8.938 * d, 6.113, 0.599, 1.477);
  g.lamp(0, -3.078, 16.621, 0xffc555, 0.955);
  g.lamp(0, 4.891, 13.111, 0x65ffe9, 0.594);
}
export function floatplane(s: Scenery) {
  const g = new Grounds(s, sunfin.x, sunfin.z);
  water(g);
  g.draw((k) => {
    body(k);
    motor(k);
    for (const d of [-1, 1]) {
      foil(k, d, false);
      foil(k, d, true);
      rig(k, d);
      pontoon(k, d);
    }
  });
  g.finish(624);
  return propeller(g);
}
