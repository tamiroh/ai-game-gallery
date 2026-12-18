import { surf } from "./cross-street";
import { type Grounds } from "./grounds";
import { ship } from "./harbor";
import { Fx, type Kit, type V } from "./kit";
import { cream, iron } from "./scenery";
import { car } from "./vehicles";
import { cabinet, piano } from "./venues";
import {
  aisles,
  brass,
  ebony,
  steel,
  timber,
  teal,
  coral,
  blue,
  lemon,
  inks,
  PI,
  sin,
  cos,
  desk,
  rail,
  hanging,
  register,
} from "./workshop-floor";
import type { Workshop } from "./workshops";

function motor(k: Kit, i: number) {
  if (i === 1 || i === 2) {
    const level = i === 1 ? 1.582 : 0.258;
    for (const d of [-1, 1]) {
      k.box(0, level - 0.101, d * 0.823, 5.187, 0.186, 0.595, steel, Fx.panel);
      k.box(0, level - 0.101, d * 1.124, 5.187, 0.096, 0.049, lemon);
      k.box(0, 1.839, d * 1.431, 0.432, 3.704, 0.396, blue, Fx.panel);
      k.box(0, 1.849, d * 1.226, 0.224, 3.574, 0.128, ebony);
      k.box(0, level, d * 1.363, 0.544, 0.451, 0.587, blue);
      k.box(0, 0.129, d * 1.433, 0.771, 0.244, 0.781, iron);
      k.box(0, 2.669, d * 1.642, 0.197, 1.169, 0.047, cream, Fx.lamp);
      if (d === 1 && level > 0.43) k.box(0, level - 0.302, 0, 2.062, 0.255, 2.66, iron);
      k.box(-0.191, 1.862, d * 1.589, 0.277, 0.593, 0.263, coral);
    }
    k.local(0, level, 0, i === 1 ? PI * 0.5 : -PI * 0.5, () =>
      car(k, i === 1 ? coral : lemon, false, false, true, i === 1 ? 2 : 7),
    );
    k.box(0, 3.774, 0, 0.458, 0.213, 3.373, blue, Fx.panel);
    k.box(0, 3.632, 0, 0.289, 0.071, 2.518, 0xeeffff, Fx.lamp);
  } else {
    for (let j = 0; j < 2; j++) {
      const x = -1.996 + j * 0.94;
      for (let q = 0; q < 5; q++) {
        k.post(x, 0.061 + 0.321 * q, -0.678, 0.454, 0.313, ebony, Fx.rubber, 14);
        k.post(x, 0.138 + 0.321 * q, -0.678, 0.465, 0.018, steel, Fx.paint, 14);
      }
      k.post(x, 1.671, -0.678, 0.278, 0.025, steel, Fx.chrome, 12);
    }
    desk(k, 1.013, -0.811, 2.677, 1.061, 0.974, blue);
    k.box(1.013, 1.847, -1.261, 2.617, 1.912, 0.211, iron, Fx.panel);
    k.front(1.013, 1.844, -1.126, 2.396, 1.728, 0x38526e, Fx.mesh, 11, 9);
    for (let j = 0; j < 8; j++) {
      const x = 0.021 + j * 0.284;
      k.box(x, 1.928, -1.043, 0.046, 0.622 + 0.146 * (j % 3), 0.054, steel, Fx.chrome);
      k.box(x, 1.683, -1.043, 0.117, 0.309, 0.098, j % 2 ? lemon : coral);
      k.rod([x, 2.294, -1.117], [x, 2.294, -0.997], 0.082, steel, Fx.chrome, 6);
    }
    desk(k, -0.498, 0.954, 2.643, 1.041, 1.083, coral);
    for (let j = 0; j < 4; j++) {
      k.box(-0.521, 0.261 + j * 0.176, 1.431, 2.349, 0.163, 0.182, coral);
      k.box(-0.521, 0.283 + j * 0.176, 1.551, 1.324, 0.037, 0.059, steel, Fx.chrome);
    }
    if (i === 3) register(k, 0.128, 1.092, 1.02);
    else k.post(-0.724, 1.094, 0.921, 0.339, 0.183, steel, Fx.chrome, 13);
    k.post(1.921, 0, 0.993, 0.431, 1.291, 0x356f83, Fx.panel, 12);
    for (const y of [0.119, 0.677, 1.257]) k.post(1.921, y, 0.993, 0.446, 0.063, cream, Fx.chrome, 12);
    hanging(k, blue, 0, 0, 3.836);
  }
}
function sails(k: Kit, i: number) {
  if (i % 2 === 1) {
    k.local(0, 0, -1.313, 0, () => surf(k, 0, i));
    for (const d of [-1, 1]) {
      k.box(d * 1.63, 1.69, -1.174, 0.136, 3.572, 0.128, teal, Fx.woodgrain);
      k.post(d * 1.63, 3.411, -1.174, 0.096, 0.467, brass, Fx.chrome, 8);
      rail(k, [d * 1.863, 1, 0.667], 0.484, 0.14, coral, 14);
      k.rod([d * 1.881, 0.077, 0.742], [d * 1.786, 2.284, 0.919], 0.044, timber, Fx.paint, 6);
      k.oval(d * 1.814, 2.342, 0.86, 0.329, 0.901, 0.156, teal, Fx.paint, 6, 4);
    }
    k.box(0, 3.327, -1.18, 3.468, 0.136, 0.141, timber);
    for (let j = 0; j < 3; j++) {
      k.oval(0, 0.257 + j * 0.258, 1.071, 3.161, 0.277, 0.798, inks[(i + j) % 8], Fx.paint, 14, 6, 0, 0, 0, 0.864);
      k.box(0.493, 0.264 + j * 0.258, 1.059, 0.191, 0.262, 0.811, cream);
    }
  } else {
    k.local(0, 0.183, -0.569, 0.336, () => {
      k.post(0, 0.038, 0, 0.067, 4.34, steel, Fx.chrome, 7);
      k.box(0, 0.276, 0, 4.151, 0.073, 0.072, timber);
      for (const d of [-1, 1]) {
        k.sheet(
          9,
          5,
          (u, v): V => [
            d * (0.064 + u * (1.823 - 1.807 * v)),
            0.318 + v * (d > 0 ? 3.99 : 3.142),
            0.114 + 0.41 * (1 - v) * sin(u * PI),
          ],
          (_, v) => (v < 0.731 ? (d > 0 ? lemon : cream) : teal),
          Fx.sail,
        );
      }
    });
    desk(k, 0, 0.921, 3.642, 0.918, 1.039, teal);
    if (!i) register(k, -0.948, 1.06, 1.022);
    for (const x of i ? [1, 0, -1] : [1]) {
      k.rod([x, 1.268, 0.668], [x, 1.268, 1.194], 0.193, i ? blue : coral, Fx.paint, 9);
      k.rod([x, 1.268, 1.201], [x, 1.268, 1.257], 0.112, cream, Fx.paint, 9);
    }
  }
}
function guitar(k: Kit, c: number) {
  k.oval(0, 0.643, 0, 0.702, 0.941, 0.239, c, Fx.lacquer, 12, 9);
  k.oval(0, 0.959, 0, 0.537, 0.517, 0.223, c, Fx.lacquer, 11, 7);
  k.oval(0, 0.829, 0.118, 0.41, 0.505, 0.059, cream, Fx.paint, 9, 6);
  k.box(0, 1.587, 0.039, 0.168, 1.517, 0.086, ebony);
  k.box(0, 2.464, 0.028, 0.207, 0.464, 0.131, timber, Fx.woodgrain, 0, 0, -0.061);
  for (let j = -1; j <= 1; j++) k.box(0, 2.464 + j * 0.147, 0.016, 0.344, 0.061, 0.057, steel, Fx.chrome);
  for (let j = 0; j < 15; j++) k.box(0, 0.961 + j * 0.089, 0.088, 0.166, 0.015, 0.023, brass);
  for (let j = -2; j <= 2; j++) k.rod([j * 0.029, 0.525, 0.16], [j * 0.029, 2.426, 0.13], 0.006, cream, Fx.paint, 3);
  k.box(0, 0.528, 0.126, 0.336, 0.074, 0.106, iron);
}
function studio(k: Kit, i: number) {
  if (i === 3) {
    k.local(0, 0.051, 0.341, 0, () => piano(k, 1));
  } else if (i === 1) {
    const c = 0x9c3043;
    k.rod([0, 0.572, 0.035], [0, 0.572, 1.186], 0.557, c, Fx.lacquer, 19);
    k.rod([0, 0.572, 1.194], [0, 0.572, 1.242], 0.55, ebony, Fx.paint, 19);
    rail(k, [0, 0.572, 1.263], 0.541, 0.032, steel, 18, Fx.chrome);
    for (const d of [-1, 1]) {
      for (let j = 0; j < 2; j++) {
        const x = d * (j ? 0.853 : 0.367),
          y = j ? 0.877 : 1.389,
          z = j ? 0.07 : 0.711,
          r = j ? 0.381 : 0.341;
        k.post(x, 0.007, z, 0.049, y - 0.145, iron, Fx.chrome, 6);
        k.post(x, y - 0.325, z, r, 0.381, c, Fx.lacquer, 12);
        for (const f of [-0.319, 0.045]) k.post(x, y + f, z, r + 0.009, 0.041, cream, Fx.chrome, 12);
      }
      k.post(d * 1.246, 0.023, 0.401, 0.036, 1.867, steel, Fx.chrome, 7);
      k.post(d * 1.246, 1.741, 0.401, 0.553, 0.077, brass, Fx.chrome, 16, 0.083);
    }
    k.post(0, 0.031, -0.844, 0.084, 0.574, steel, Fx.chrome, 6);
    k.post(0, 0.602, -0.844, 0.349, 0.172, ebony, Fx.rubber, 10);
  } else {
    k.box(0, 1.367, -1.249, 4.249, 2.74, 0.191, ebony, Fx.panel);
    for (let j = -1; j <= 1; j++) k.local(j * 1.299, 0, -0.918, -j * 0.245, () => guitar(k, inks[(i + j + 3) % 8]));
    for (const d of [-1, 1]) {
      k.box(d * 1.083, 0.512, 0.942, 1.202, 1.053, 0.613, iron);
      k.front(d * 1.083, 0.444, 1.265, 1.081, 0.682, 0x37283b, Fx.mesh, 11, 7);
      k.front(d * 1.083, 0.929, 1.265, 1.078, 0.146, brass, Fx.chrome);
      for (let t = -3; t <= 3; t++)
        k.rod([d * 1.083 + t * 0.119, 0.939, 1.253], [d * 1.083 + t * 0.119, 0.939, 1.323], 0.039, ebony, Fx.paint, 6);
    }
    k.post(0, 0.015, 1.347, 0.036, 1.874, ebony, Fx.paint, 7);
    k.post(0, 0.014, 1.347, 0.278, 0.064, iron, Fx.chrome, 9);
    k.rod([0, 1.875, 1.32], [0.279, 1.928, 1.341], 0.044, ebony, Fx.paint, 9);
    k.oval(0.341, 1.93, 1.343, 0.147, 0.149, 0.147, steel, Fx.chrome, 7, 5);
  }
  for (const d of [-1, 1]) hanging(k, iron, d * 1.781, -0.033, 3.732);
}
function consoles(k: Kit, i: number) {
  if (i === 1 || i === 2) {
    for (let j = -1; j <= 1; j++) {
      k.local(j * 1.626, 0.017, -0.19, 0, () => cabinet(k, i * 4 + j));
      k.post(j * 1.626, 0.026, 1.046, 0.104, 0.476, iron, Fx.chrome, 6);
      k.post(j * 1.626, 0.49, 1.046, 0.291, 0.137, coral, Fx.lacquer, 10);
    }
  } else {
    const neon = i ? 0xff4fa2 : 0x32ebeb;
    k.box(0, 0.697, 0, 3.61, 1.274, 1.961, ebony);
    k.box(0, 1.417, 0, 3.881, 0.226, 2.143, neon, Fx.neon);
    k.flat(0, 1.542, 0, 3.692, 2.057, cream, Fx.marquee);
    for (const d of [-1, 1]) {
      k.box(d * 1.707, 0.922, 0, 0.114, 0.071, 1.967, neon, Fx.neon);
      k.box(d * 1.813, 1.618, 0, 0.136, 0.281, 2.185, ebony);
      k.post(d * 1.433, 1.542, 0.239 * d, 0.167, 0.177, coral, Fx.lacquer, 9);
      k.post(d * 1.951, 0, -1.126, 0.077, 3.784, steel, Fx.chrome, 7);
    }
    k.box(0, 3.426, -1.141, 4.093, 0.743, 0.487, ebony);
    k.front(0, 3.437, -0.878, 3.912, 0.631, 0xffffff, Fx.spectrum);
    k.box(0, 3.024, -1.141, 4.169, 0.085, 0.494, neon, Fx.lamp);
  }
}
function skiffs(k: Kit, i: number) {
  if (i === 2) {
    desk(k, 0, 0.364, 4.029, 1.302, 1.08, blue);
    register(k, -1.057, 1.098, 0.339);
    for (const d of [-1, 1])
      for (let j = 0; j < 3; j++) {
        k.post(d * (1.36 + j * 0.481), 0.054, -1.266, 0.072, 2.744, brass, Fx.chrome, 6);
        k.oval(d * (1.36 + j * 0.481), 2.644, -1.266, 0.362, 1.135, 0.132, inks[j + 1], Fx.paint, 7, 6);
      }
    return;
  }
  const sail = i === 1;
  const length = sail ? 3.829 : 5.062;
  k.local(0, 0.917, -0.213, sail ? 0.238 : 0, () => ship(k, length, inks[i + 1], sail));
  for (const d of [-1, 1]) {
    k.box(d * 0.874, 0.152, -0.196, 0.177, 0.302, 1.842, timber, Fx.woodgrain);
    for (const s of [-1, 1])
      k.box(d * 0.874, 0.447, s * 0.546 - 0.196, 0.167, 0.827, 0.223, timber, Fx.woodgrain, s * 0.351);
  }
  for (let j = -2; j <= 2; j++) k.box(j * 0.984, 0.17, 1.412, 0.296, 0.369, 0.355, timber, Fx.woodgrain);
  k.box(0, 0.278, 1.411, 4.894, 0.099, 0.403, timber, Fx.deck);
  if (i === 0) rail(k, [0, 0.831, 1.431], 0.431, 0.096, coral, 17);
}
const exhibits = { motor, kite: sails, band: studio, arcade: consoles, boat: skiffs };
export function eastWorks(g: Grounds, id: Workshop, c: number) {
  if (!(id in exhibits)) return;
  aisles(g, id, c, exhibits[id as keyof typeof exhibits], (k) => {
    if (id === "band" || id === "arcade") {
      for (const y of [4.792, 5.601]) {
        k.post(0, y, 0, 2.23, 0.126, ebony, Fx.panel, 16);
        for (let j = 0; j < 16; j++) {
          const a = (j * PI) / 8;
          k.local(2.202 * sin(a), y + 0.049, 2.202 * cos(a), a, () => k.box(0, 0, 0, 0.861, 0.066, 0.042, c, Fx.lamp));
        }
        if (y < 5) k.post(0, y + 0.119, 0, 2.036, 0.745, ebony, Fx.panel, 16);
      }
      for (let j = 0; j < 8; j++) {
        const t = (j * PI) / 4;
        k.local(1.921 * sin(t), 5.249, 1.921 * cos(t), t, () =>
          k.front(0, 0, 0.157, 1.643, 0.577, 0xffffff, Fx.spectrum),
        );
        k.post(1.486 * sin(t), 5.699, 1.486 * cos(t), 0.034, 1.739, iron, Fx.paint, 6);
      }
    } else if (id === "motor") {
      for (let j = -1; j <= 1; j++) {
        k.box(0, 5.419, j * 2.467, 4.671, 0.192, 0.351, steel);
        k.box(0, 5.261, j * 2.467, 4.511, 0.137, 0.205, 0xceebff, Fx.lamp);
        for (const d of [-1, 1]) k.post(d * 2.018, 5.392, j * 2.468, 0.021, 2.23, iron, Fx.paint, 5);
      }
    } else
      for (let j = -3; j <= 3; j++) {
        const x = 1.172 * j;
        const y = 5.55 + 0.53 * cos(j);
        k.post(x, y, 0, 0.016, 7.591 - y, iron, Fx.paint, 5);
        k.local(x, y, 0, j * 0.27, () => {
          k.tri([-0.471, 0, 0], [0, -1.196, 0], [0.471, 0, 0], inks[3 + j]);
          k.tri([0.471, 0, 0], [0, -1.196, 0], [-0.471, 0, 0], inks[3 + j]);
          k.box(0, 0.021, 0, 1.02, 0.053, 0.069, cream);
        });
      }
  });
}
