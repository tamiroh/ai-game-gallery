import { type Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { dice } from "./map";
import { cream, iron } from "./scenery";
import { bicycle } from "./streetlife";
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
  plant,
  register,
} from "./workshop-floor";
import type { Workshop } from "./workshops";

function rim(k: Kit, x: number, y: number, z: number, r: number) {
  rail(k, [x, y, z], r, r * 0.075, ebony, 21, Fx.rubber);
  rail(k, [x, y, z], r * 0.892, r * 0.027, steel);
  k.rod([x, y, z - 0.083], [x, y, z + 0.091], r * 0.096, steel, Fx.chrome, 8);
  for (let i = 0; i < 16; i++) {
    const a = i * PI * 0.125;
    k.rod(
      [x, y, z],
      [x + r * 0.903 * sin(a), y + r * 0.903 * cos(a), z],
      r * 0.012,
      cream,
      Fx.chrome,
      3,
      r * 0.012,
      false,
    );
  }
}

function cycle(k: Kit, i: number) {
  const c = inks[i * 2];
  if (i === 2) {
    desk(k, 0, 0.975, 4.082, 0.867, 1.128, teal);
    register(k, -1.104, 1.132, 0.969);
    for (let j = 0; j < 6; j++) k.oval(-0.287 + j * 0.398, 1.273, 0.995, 0.306, 0.278, 0.381, inks[j], Fx.paint, 8, 5);
    plant(k, 1.276, -0.73, 1.439, 72);
  } else {
    for (const x of [-1.989, 1.989]) {
      k.box(x, 1.668, -1.293, 0.109, 3.322, 0.107, iron);
      k.box(x, 0.102, -0.924, 0.186, 0.146, 1.341, iron);
    }
    k.box(0, 2.288, -1.252, 4.055, 1.899, 0.16, teal, Fx.siding);
    for (const d of [-1, 1]) k.local(1.018 * d, 1.676, -0.919, PI * 0.5, () => bicycle(k, d > 0 ? c : lemon, false));
    k.box(0, 3.327, -1.231, 4.157, 0.119, 0.554, iron);
    k.box(0, 3.242, -1.041, 3.954, 0.078, 0.074, 0xffd791, Fx.lamp);
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * 0.944;
      k.local(x, 0.014, 0.472, 0.29, () => bicycle(k, inks[(j + i * 3) % 8], j % 2 === 0));
      k.box(x, 0.067, 0.182, 0.511, 0.132, 1.507, steel);
    }
  }
  hanging(k, coral, 0, 1.034, 4.023);
}

function audioRack(k: Kit, i: number) {
  const c = [timber, 0x45323b, teal, 0x2e3442][i];
  for (const d of [-1, 1]) {
    const x = 1.574 * d;
    k.box(x, 1.589, -0.853, 1.273, 3.108, 1.214, c, Fx.woodgrain);
    k.box(x, 1.594, -0.248, 1.143, 3.014, 0.109, ebony);
    for (let j = 0; j < 3; j++) {
      const y = j === 2 ? 2.617 : 0.703 + j * 1.042;
      const r = j === 2 ? 0.293 : 0.479;
      k.rod([x, y, -0.239], [x, y, -0.152], r, steel, Fx.chrome, 16);
      k.rod([x, y, -0.148], [x, y, -0.054], r * 0.889, 0x253140, Fx.rubber, 16, r * 0.956);
      k.rod([x, y, -0.051], [x, y, 0.014], r * 0.842, i % 2 ? 0xd38738 : 0x654b4b, Fx.panel, 16, r * 0.357);
      k.oval(x, y, 0.033, r * 0.772, r * 0.772, 0.248, ebony, Fx.rubber, 9, 6);
      for (let t = 0; t < 4; t++)
        k.box(
          x + r * 0.731 * sin(t * PI * 0.5 + 0.788),
          y + r * 0.729 * cos(t * PI * 0.5 + 0.788),
          -0.13,
          0.041,
          0.041,
          0.029,
          brass,
        );
    }
  }
  k.box(0, 1.1, -0.704, 1.546, 2.185, 1.052, ebony);
  for (let j = 0; j < 6; j++) {
    const y = 0.241 + j * 0.334;
    k.box(0, y, -0.191, 1.483, 0.294, 0.115, j % 3 ? iron : 0x9e9a98);
    for (const d of [-1, 1]) k.rod([d * 0.615, y, -0.147], [d * 0.615, y, -0.033], 0.077, brass, Fx.chrome, 8);
    k.front(0, y, -0.112, 0.552, 0.154, 0x3e919c, Fx.lamp);
  }
  desk(k, 0, 1.04, 3.492, 1.11, 0.877, c);
  if (i === 3) register(k, 0, 0.891, 1.154);
  else {
    for (const d of [-1, 1]) {
      const x = 1.012 * d;
      k.box(x, 0.969, 1.037, 1.268, 0.171, 0.929, iron);
      k.post(x, 1.055, 1.035, 0.431, 0.077, ebony, Fx.paint, 18);
      k.post(x, 1.133, 1.035, 0.161, 0.019, inks[i + 3], Fx.paint, 16);
      k.post(x, 1.154, 1.035, 0.024, 0.05, cream, Fx.chrome, 6);
      k.rod([x + 0.511, 1.161, 0.757], [x + 0.273, 1.169, 1.231], 0.023, steel, Fx.chrome, 6);
    }
    for (let j = -2; j <= 2; j++) {
      k.box(j * 0.132, 0.977, 1.036, 0.103, 0.209, 0.827, iron);
      k.box(j * 0.132, 1.103, 0.939, 0.064, 0.058, 0.077, coral);
      for (let l = 0; l < 4; l++)
        k.box(j * 0.132, 1.119, 1.09 + l * 0.098, 0.047, 0.027, 0.066, l < 2 ? 0x56ffb9 : lemon, Fx.lamp);
    }
  }
}
export function books(k: Kit, x: number, y: number, z: number, n: number, seed: number) {
  const random = dice(seed * 3191);
  for (let j = 0; j < n; j++) {
    const h = 0.241 + 0.195 * random(),
      a = x + (j - (n - 1) * 0.5) * 0.128;
    const c = inks[Math.floor(random() * inks.length)];
    k.box(a, y + h * 0.5, z, 0.118, h, 0.226, c, Fx.paint, 0, 0, 0.034);
    k.front(a, y + h * 0.699, z + 0.12, 0.087, 0.046, cream);
    k.front(a, y + 0.046, z + 0.121, 0.087, 0.026, 0xffdd89);
  }
}
function paper(k: Kit, i: number) {
  const c = i % 2 ? 0x693831 : timber;
  k.box(0, 1.543, -1.386, 4.311, 3.061, 0.127, c, Fx.woodgrain);
  for (let j = 0; j <= 5; j++) {
    k.box(0, 0.148 + j * 0.547, -1.117, 4.291, 0.088, 0.487, c, Fx.woodgrain);
    books(k, 0, 0.199 + j * 0.547, -1.094, 31, i * 13 + j);
  }
  for (const x of [-2.131, 0, 2.131]) k.box(x, 1.492, -1.139, 0.091, 2.93, 0.724, c);
  desk(k, 0, 0.913, 3.771, 1.189, 0.866, teal);
  if (i === 3) register(k, 1.069, 0.88, 1.059);
  for (const x of i === 3 ? [-1] : [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const y = 0.918 + 0.086 * j;
      k.box(x, y, 1.027, 0.714, 0.077, 0.992, inks[(i + j) % 8], Fx.paint, 0, j * 0.078);
      k.box(x, y, 1.03, 0.72, 0.051, 0.963, cream, Fx.paint, 0, j * 0.078);
    }
  }
  hanging(k, 0xaa472e, -1, 0.42, 3.237);
  hanging(k, 0xaa472e, 1, 0.42, 3.237);
}
function sculpture(k: Kit, i: number) {
  const bronze = 0x9c5b3d;
  k.post(0, 0.037, 0, 1.483, 0.327, 0xf4dfc6, Fx.marble, 20);
  k.post(0, 0.361, 0, 1.216, 0.049, brass, Fx.chrome, 20);
  if (i === 0) {
    for (let j = 0; j < 9; j++) {
      const a = j * PI * 0.191,
        y = 0.62 + j * 0.424;
      k.box(
        0.555 * sin(a),
        y,
        0.573 * cos(a),
        1.391,
        0.446,
        1.277,
        j % 4 === 2 ? blue : j % 3 ? coral : lemon,
        Fx.paint,
        0,
        a,
        0,
      );
    }
  } else if (i === 1) {
    k.oval(0, 2.151, 0, 1.275, 3.56, 1.714, 0x209b9a, Fx.chrome, 16, 11, 0, 0.376, 0.391);
    for (let j = 0; j < 3; j++)
      k.local(0, 1.98, 0, j * PI * 0.333, () => rail(k, [0, 0, 0], 1.556, 0.082, brass, 24, Fx.chrome));
  } else if (i === 2) {
    for (let j = 0; j < 18; j++) {
      const t = j * 0.388;
      const x = 1.087 * cos(t),
        z = 1.023 * sin(t),
        h = 1.582 + j * 0.152;
      k.post(x, 0.406, z, 0.141, h, bronze, Fx.chrome, 7, 0.047);
      k.oval(x, h + 0.347, z, 0.692, 0.951, 0.73, inks[(5 * j) % 8], Fx.artGlass, 7, 5, 0.665, t, 0.22);
    }
  } else {
    for (let j = 0; j < 5; j++) {
      const t = j * 1.76;
      k.oval(
        0.333 * sin(t),
        0.736 + j * 0.719,
        0.193 * cos(t),
        2.276 - 0.219 * j,
        0.881,
        1.472,
        j % 2 ? 0x5c6778 : cream,
        Fx.marble,
        14,
        8,
        0.04,
        t,
        0.094,
      );
    }
  }
  k.box(0, 0.816, 1.683, 0.081, 1.59, 0.098, iron);
  k.box(0, 1.367, 1.686, 0.911, 0.567, 0.106, iron, Fx.paint, -0.474);
  for (let i = 0; i < 4; i++)
    k.box(
      0,
      1.503 - 0.087 * i,
      1.689 + i * 0.046,
      i === 0 ? 0.666 : 0.474,
      0.03,
      0.086,
      i === 0 ? brass : cream,
      Fx.paint,
      -0.474,
    );
}
function hothouse(k: Kit, i: number) {
  const green = [0x215830, 0x2d813c, 0x54953e, 0x78a242];
  if (i % 2 === 0) {
    k.post(0, 0.008, -0.34, 0.963, 1.137, timber, Fx.paint, 13, 1.164);
    k.post(0, 1.086, -0.34, 1.193, 0.159, 0xd47846, Fx.paint, 13);
    k.post(0, 1.247, -0.34, 1.091, 0.034, 0x5e4437, Fx.grass, 13);
    for (let j = 0; j < 26; j++) {
      const a = j * 2.401,
        r = 0.929 + 0.671 * cos(j * 0.291);
      const y = 2.55 + 0.393 * cos(j + 4) + 1.323 * sin(j * 1.11);
      k.local(0, 1.243, -0.34, a, () => {
        k.rod([0, 0, 0], [0, y * 0.842, r * 0.632], 0.047, 0x325f27, Fx.bark, 5, 0.034);
        k.oval(0, y * 0.819, r, 0.571, 1.424, 0.153, green[j % 4], Fx.leaf, 6, 4, 0.568 + r * 0.404);
      });
    }
    return;
  }
  for (let j = 0; j < 3; j++) {
    const z = 1.007 - j * 1.126,
      y = 0.598 + j * 0.478;
    k.box(0, y * 0.5, z, 4.582, y, 0.897, 0x74543d, Fx.woodgrain);
    k.box(0, y, z, 4.713, 0.068, 1.014, 0xac7546, Fx.deck);
    for (let a = -2; a <= 2; a++) {
      const x = 0.919 * a;
      const color = [coral, lemon, cream, 0xee85a7, 0x967cc9][(a + 2 + i + j) % 5];
      k.post(x, y + 0.041, z, 0.218, 0.391, timber, Fx.paint, 8, 0.312);
      k.post(x, y + 0.379, z, 0.341, 0.097, 0xd36540, Fx.paint, 8);
      k.oval(x, y + 0.539, z, 0.69, 0.617, 0.67, green[(a + 3 + j) % 4], Fx.leaf, 6, 4);
      for (let n = 0; n < 6; n++) {
        const t = n * 2.421 + a,
          v = 0.256 * sin(n * 3.331);
        k.oval(
          x + v * sin(t),
          y + 0.783 + 0.191 * cos(n * 1.47),
          z + v * cos(t),
          0.254,
          0.231,
          0.246,
          color,
          Fx.leaf,
          6,
          3,
        );
      }
    }
  }
}
function coffee(k: Kit, i: number) {
  if (i % 2 === 0) {
    const c = 0xb5693d;
    for (const x of [-0.783, 0.783]) k.box(x, 0.691, -0.48, 0.36, 1.407, 1.894, ebony);
    k.rod([0, 1.537, -1.453], [0, 1.537, 0.448], 1.114, c, Fx.bronze, 20);
    k.rod([0, 1.537, 0.459], [0, 1.537, 0.603], 0.959, ebony, Fx.panel, 20);
    k.rod([0, 1.537, 0.608], [0, 1.537, 0.668], 0.636, 0x663c2e, Fx.glass, 16);
    rail(k, [0, 1.537, 0.736], 0.71, 0.07, brass);
    k.post(-0.26, 2.593, -0.876, 0.281, 1.112, c, Fx.bronze, 12, 0.916);
    k.post(-0.26, 3.683, -0.876, 0.973, 0.104, brass, Fx.chrome, 14);
    k.post(-0.26, 3.792, -0.876, 0.872, 0.019, 0x512d21, Fx.grass, 12);
    k.post(0.764, 2.061, -0.757, 0.18, 1.971, brass, Fx.chrome, 9);
    k.rod([0.764, 4.017, -0.757], [0.764, 4.752, -1.491], 0.184, brass, Fx.chrome, 9);
    k.post(0.764, 4.746, -1.493, 0.179, 2.563, ebony, Fx.panel, 8);
    k.post(0, 0.076, 1.035, 0.774, 0.584, ebony, Fx.paint, 14);
    k.post(0, 0.591, 1.035, 0.811, 0.156, c, Fx.chrome, 14);
    k.post(0, 0.749, 1.035, 0.746, 0.041, 0x543328, Fx.grass, 14);
    k.box(0, 0.807, 1.024, 1.383, 0.057, 0.088, brass, Fx.chrome, 0, 0.732);
    for (let j = 0; j < 4; j++) {
      k.post(-1.798, 0.149 + j * 0.432, -0.677, 0.498, 0.539, 0xc69265, Fx.wicker, 7, 0.428);
      k.oval(
        1.838,
        0.472 + j * 0.652,
        -0.816,
        0.922,
        0.821,
        1.211,
        0xe3bea2,
        Fx.wicker,
        7,
        5,
        0.211,
        j * 0.751,
        0,
        0.617,
      );
    }
  } else {
    desk(k, 0, 0.872, 4.59, 1.206, 1.067, teal);
    desk(k, 0, -1.128, 4.539, 1.103, 1.294, timber);
    k.box(-0.79, 1.819, -0.997, 2.049, 1.048, 0.914, coral, Fx.lacquer);
    k.box(-0.79, 1.732, -0.522, 1.771, 0.789, 0.216, ebony);
    for (let j = 0; j < 3; j++) k.box(-1.38 + 0.581 * j, 2.036, -0.35, 0.379, 0.181, 0.465, steel, Fx.chrome);
    for (let j = 0; j < 6; j++) {
      const x = (j - 2.5) * 0.622;
      k.post(x, 2.339, -0.794, 0.116, 0.22, cream, Fx.porcelain, 9, 0.156);
      k.post(x, 2.561, -0.794, 0.132, 0.016, 0x59483e, Fx.paint, 8);
      if (j > 2) k.box(x, 1.601, -1.043, 0.421, 0.613, 0.402, inks[j], Fx.wicker);
    }
    register(k, -1.316, 1.093, 1.12);
    for (let j = 0; j < 4; j++) {
      k.post(j * 0.473, 1.074, 1.083, 0.16, 0.041, cream, Fx.porcelain, 9);
      k.post(j * 0.473, 1.115, 1.083, 0.076, 0.152, cream, Fx.porcelain, 8, 0.104);
      k.post(j * 0.473, 1.268, 1.083, 0.091, 0.012, 0x693f2c, Fx.paint, 8);
    }
    for (const x of [-1.54, 0, 1.54]) hanging(k, coral, x, 0.661, 3.639);
  }
}
function bookFlight(k: Kit) {
  for (let j = 0; j < 15; j++) {
    const a = j * 2.4,
      r = 1.216 + 0.16 * j;
    const x = r * sin(a),
      z = r * cos(a);
    const y = 4.247 + j * 0.185;
    k.post(x, y, z, 0.012, 7.355 - y, steel, Fx.paint, 4);
    k.local(x, y, z, a, () => {
      for (const d of [-1, 1]) {
        k.box(0.381 * d, 0.136, 0, 0.831, 0.052, 1.082, inks[j % 8], Fx.paint, 0, 0, d * 0.322);
        k.box(0.381 * d, 0.189, 0, 0.795, 0.057, 1.051, 0xf5e7c4, Fx.paint, 0, 0, d * 0.322);
      }
    });
  }
}
function hangers(k: Kit, id: Workshop) {
  if (id === "paper") bookFlight(k);
  if (id === "cycle") {
    k.local(0, 5.046, 0, 0.412, () => {
      k.post(0, 1.401, 0, 0.03, 0.949, iron, Fx.paint, 6);
      rim(k, 0, 0, 0, 1.412);
    });
  }
  if (id === "sound") {
    for (let j = -8; j <= 8; j++) {
      const x = j * 0.509;
      for (const s of [-1, 1]) {
        const h = 0.653 + 0.651 * (1 + sin(j * 1.371 + s));
        k.box(x, 6.741 - h * 0.5, 0.344 * s, 0.354, h, 0.131, j % 2 === 0 ? 0x68ffd6 : 0xef5383, Fx.lamp);
        k.post(x, 6.719, 0.344 * s, 0.033, 0.694, iron, Fx.paint, 4);
      }
    }
  }
  if (id === "flora")
    for (let j = 0; j < 12; j++) {
      const a = j * 2.4;
      const x = 3.718 * sin(a),
        z = 3.668 * cos(a);
      const h = 4.288 + 0.457 * sin(j * 0.78);
      for (const d of [-1, 1]) k.rod([x, h + 2.966, z], [x + 0.314 * d, h + 0.136, z], 0.017, brass, Fx.paint, 5);
      k.post(x, h, z, 0.311, 0.247, 0xc27143, Fx.wicker, 8, 0.471);
      for (let l = 0; l < 9; l++) {
        const t = l * 2.34;
        k.oval(
          x + 0.383 * sin(t),
          h + 0.14,
          z + 0.361 * cos(t),
          0.283,
          0.392 + (l % 3) * 0.177,
          0.409,
          [0x498733, 0x86ab42, teal][l % 3],
          Fx.leaf,
          6,
          4,
          -0.493,
          t,
        );
      }
    }
  if (id === "frame")
    for (let j = 0; j < 5; j++) {
      const a = j * PI * 0.268;
      k.local(0, 5.419, 0, a, () => {
        rail(k, [0, 0, 0], 1.91, 0.067, inks[j], 24, Fx.lamp);
      });
    }
}
const display = { cycle, sound: audioRack, paper, frame: sculpture, flora: hothouse, coffee };
export function makers(g: Grounds, id: Workshop, c: number) {
  if (id in display) aisles(g, id, c, display[id as keyof typeof display], (k) => hangers(k, id));
}
