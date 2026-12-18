import { Fx, Kit, pick, tone, type V } from "./kit";
import { dice, TAU } from "./map";
import { cream, iron } from "./scenery";
const dark = 0x292637;
function umbrella(k: Kit, shade: number) {
  k.rod([0.223, 0.985, -0.266], [0.032, 2.289, -0.044], 0.018, iron, Fx.chrome, 6);
  k.rod([0.213, 1.08, -0.256], [0.223, 0.985, -0.266], 0.035, dark, Fx.rubber, 7);
  const vertex = (i: number, r: number, y: number): V => {
    const a = (TAU * i) / 10;
    return [0.032 + r * Math.cos(a), y + r * Math.sin(a) * 0.114, r * Math.sin(a) - 0.044];
  };
  const center: V = [0.032, 2.22, -0.044];
  for (let j = 0; j < 10; j++) {
    const c = j % 2 === 0 ? shade : tone(shade, 0.865);
    const a = vertex(j, 0.397, 2.157),
      b = vertex(j + 1, 0.397, 2.157);
    const u = vertex(j, 0.676, 1.941),
      v = vertex(j + 1, 0.676, 1.941);
    k.tri(center, b, a, c);
    k.quad(a, b, v, u, c);
    k.tri(center, a, b, tone(c, 0.74));
    k.quad(a, u, v, b, tone(c, 0.74));
    k.quad(u, v, vertex(j + 1, 0.676, 1.913), vertex(j, 0.676, 1.913), cream);
  }
}

export function reader(k: Kit, seed: number, onGrass = false) {
  person(k, seed, onGrass ? "picnic" : "seated");
  const tint = [0x93624a, 0x344560, 0xc44141, 0x217c72, 0x294982][seed % 5];
  if (seed % 3 === 0) {
    k.box(0, 1.173, -0.459, 0.409, 0.264, 0.029, dark, Fx.rubber, -0.496);
    k.box(0, 1.185, -0.444, 0.371, 0.221, 0.007, 0x599ab7, Fx.lamp, -0.496);
    k.box(0, 1.168, -0.477, 0.326, 0.17, 0.011, tint, Fx.paint, -0.496);
    k.oval(0, 1.171, -0.485, 0.053, 0.068, 0.017, cream, Fx.paint, 6, 4, -0.496);
  } else {
    for (const d of [-1, 1]) {
      k.local(d * 0.114, 1.214, -0.463, -d * 0.322, () => {
        k.box(0, 0, 0, 0.244, 0.314, 0.037, tint, Fx.paint, -0.393);
        k.box(0, 0.012, 0.029, 0.223, 0.301, 0.031, cream, Fx.paint, -0.393);
        for (let j = -3; j <= 3; j++)
          k.box(0, j * 0.029 + 0.031, 0.041 - j * 0.012, j > 1 ? 0.118 : 0.173, 0.007, 0.013, dark, Fx.paint, -0.393);
        k.box(0, 0.06, -0.05, 0.151, 0.034, 0.005, 0xffd06a, Fx.paint, -0.393);
      });
    }
  }
}
type Pose =
  "camera" | "admire" | "parade" | "walk" | "stand" | "serve" | "dj" | "drums" | "seated" | "picnic" | "concert";

export function face(k: Kit, r: () => number, skin: number, hair: number, long: boolean, hats: boolean, pose: Pose) {
  const serving = pose === "serve";
  const style = r();
  const knit = pick(r, [0x181e37, 0xc33435, 0x3a6e6d, 0x1b3459, 0xf8b744, 0xf56760, 0xf1dfb9]);
  const glasses = !serving && r() > 0.795;
  const cheeks = r() > 0.329;
  const brow = long ? 0.029 : 0.039;
  k.post(0, 1.321, 0, 0.093, 0.157, tone(skin, 0.873), Fx.paint, 8);
  k.oval(0, 1.58, -0.009, 0.361, 0.376, 0.351, skin, Fx.paint, 12, 8, 0.061, 0, 0, 0.759);
  k.oval(0, 1.54, -0.183, 0.034, 0.041, 0.028, tone(skin, 0.93), Fx.paint, 6, 4);
  if (glasses) k.rod([-0.032, 1.591, -0.198], [0.032, 1.591, -0.198], 0.009, dark, Fx.paint, 5);
  for (const s of [-1, 1]) {
    k.oval(s * 0.168, 1.555, 0.003, 0.075, 0.093, 0.071, skin, Fx.paint, 7, 5);
    k.oval(s * 0.18, 1.542, -0.025, 0.031, 0.044, 0.022, tone(skin, 0.854), Fx.paint, 6, 4);
    if (long) k.oval(s * 0.184, 1.51, -0.019, 0.031, 0.041, 0.023, 0xffc24b, Fx.chrome, 6, 4);
    k.oval(s * 0.073, 1.577, -0.178, brow, 0.047, 0.021, dark, Fx.paint, 8, 5);
    k.oval(s * 0.073 - 0.006, 1.588, -0.188, 0.011, 0.014, 0.008, 0xffead7, Fx.paint, 5, 3);
    k.rod([s * 0.045, 1.621, -0.181], [s * 0.098, 1.625, -0.161], 0.008, hair, Fx.paint, 5, 0.005);
    if (cheeks)
      k.oval(
        s * 0.109,
        1.534,
        -0.155,
        0.042,
        0.022,
        0.011,
        (skin & 0xff0000) | ((skin & 0xfe00) >> 1) | (skin & 0xff),
        Fx.paint,
        6,
        4,
        0,
        -s * 0.49,
        0,
        0.834,
      );
    k.rod([0, 1.493, -0.172], [s * 0.022, 1.497, -0.173], 0.007, 0x5c3337, Fx.paint, 6, 0.007);
    k.rod([s * 0.022, 1.497, -0.173], [s * 0.038, 1.508, -0.17], 0.007, 0x5c3337, Fx.paint, 6, 0.004);
    if (glasses) {
      k.ring(s * 0.078, 1.576, -0.196, 0.059, 0.007, dark, Fx.paint, 11);
      k.rod([s * 0.135, 1.586, -0.194], [s * 0.18, 1.594, 0.01], 0.007, dark, Fx.paint, 4);
    }
  }
  k.oval(0, 1.697, 0.027, 0.407, 0.315, 0.395, hair, Fx.paint, 12, 7, 0.336, 0, 0, 0.792);
  for (const side of [-1, 1]) k.oval(0.157 * side, 1.637, -0.049, 0.076, 0.156, 0.18, hair, Fx.paint, 7, 5, 0.152);
  if (style < 0.318 && !hats && !serving) {
    for (let j = -3; j <= 3; j++) {
      const d = Math.abs(j);
      k.oval(
        0.046 * j,
        1.706 - 0.008 * d,
        -0.126 + 0.007 * d * d,
        0.143,
        0.159,
        0.14,
        tone(hair, 1.063 + 0.067 * (j % 2)),
        Fx.paint,
        7,
        5,
        0.328,
        0,
        0.688,
      );
    }
  } else {
    for (let j = -1; j <= 1; j++) {
      k.oval(
        -0.021 + 0.086 * j,
        1.704 + 0.015 * j,
        -0.131,
        0.188 - 0.029 * j,
        0.11,
        0.117,
        tone(hair, 1.054 + j * 0.049),
        Fx.paint,
        8,
        5,
        0.34,
        -0.246 * j,
        0.452,
      );
    }
  }
  if (long) {
    if (style > 0.682) {
      k.oval(0, 1.672, 0.179, 0.127, 0.128, 0.081, knit, Fx.paint, 7, 4);
      k.oval(0, 1.533, 0.242, 0.171, 0.337, 0.184, hair, Fx.paint, 9, 6, -0.327, 0.04);
    } else {
      k.oval(0, 1.518, 0.108, 0.373, 0.377, 0.228, hair, Fx.paint, 10, 7, -0.01, 0, 0, 0.673);
      for (const s of [-1, 1]) k.oval(s * 0.157, 1.523, 0.041, 0.098, 0.331, 0.219, hair, Fx.paint, 7, 6, -0.014);
    }
  }
  if (serving) {
    k.oval(0, 1.797, 0.013, 0.432, 0.259, 0.431, cream, Fx.paint, 10, 6, 0, 0, 0, 0.545);
    k.post(0, 1.714, 0, 0.214, 0.068, 0xcf3f36, Fx.paint, 12);
    k.oval(0, 1.714, -0.159, 0.347, 0.038, 0.304, cream, Fx.paint, 10, 4);
  } else if (pose === "dj") {
    k.box(0, 1.849, 0.029, 0.33, 0.04, 0.131, dark);
    for (const s of [-1, 1]) {
      k.oval(s * 0.199, 1.619, 0.012, 0.126, 0.207, 0.206, dark, Fx.paint, 8, 5);
      k.oval(s * 0.259, 1.62, 0.012, 0.042, 0.143, 0.146, 0x55fce8, Fx.neon, 7, 5);
      k.rod([s * 0.18, 1.66, 0.024], [s * 0.149, 1.831, 0.024], 0.023, dark);
    }
  } else if (hats) {
    k.oval(0, 1.775, 0.006, 0.432, 0.234, 0.424, knit, Fx.paint, 10, 6, -0.061, 0, 0, 0.71);
    if (style > 0.4) {
      k.oval(0, 1.73, -0.178, 0.367, 0.049, 0.329, knit, Fx.paint, 10, 4, 0.034);
      k.box(0, 1.786, -0.204, 0.093, 0.048, 0.012, cream);
      k.oval(0, 1.889, 0.018, 0.048, 0.031, 0.049, cream, Fx.paint, 6, 4);
    } else {
      k.post(0, 1.722, 0, 0.226, 0.086, tone(knit, 0.83), Fx.paint, 12, 0.219);
      k.box(-0.067, 1.751, -0.216, 0.042, 0.037, 0.014, cream);
    }
  } else if (long && style < 0.37) k.oval(0, 1.835, 0.089, 0.207, 0.191, 0.17, hair, Fx.paint, 9, 5);
}
function top(
  k: Kit,
  coat: number,
  pants: number,
  dress: boolean,
  pose: Pose,
  style: number,
  accent: number,
  bag: boolean,
) {
  const trim = tone(coat, 0.75);
  k.oval(0, 1.121, 0, 0.451, 0.589, 0.327, coat, Fx.paint, 12, 8, 0, 0, 0, 0.62);
  k.oval(0, 0.892, 0, 0.407, 0.162, 0.307, dress ? coat : pants, Fx.paint, 10, 5, 0, 0, 0, 0.543);
  k.oval(0, 1.379, -0.014, 0.284, 0.091, 0.259, cream, Fx.paint, 10, 4);
  k.oval(0, 1.411, -0.009, 0.222, 0.035, 0.224, trim, Fx.paint, 9, 4);
  if (dress) {
    k.post(0, 0.624, 0, 0.272, 0.319, pants, Fx.paint, 14, 0.196);
    k.post(0, 0.655, 0, 0.269, 0.027, accent, Fx.paint, 14, 0.261);
    k.post(0, 0.935, 0, 0.206, 0.052, trim, Fx.paint, 12);
  }
  if (pose === "serve") {
    k.box(0, 1.089, -0.165, 0.36, 0.552, 0.028, cream);
    k.box(0, 1.224, -0.185, 0.148, 0.067, 0.023, 0xce363e);
    for (const s of [-1, 1]) k.rod([s * 0.112, 1.385, 0.044], [s * 0.11, 1.332, -0.158], 0.027, cream, Fx.paint, 5);
    return;
  }
  if (style < 0.321) {
    k.oval(0, 1.253, -0.16, 0.179, 0.146, 0.026, accent, Fx.paint, 10, 6, 0.171);
    k.box(0, 1.237, -0.173, 0.109, 0.018, 0.007, cream);
    k.oval(0, 1.169, -0.167, 0.103, 0.027, 0.013, cream, Fx.paint, 8, 4);
  } else if (style < 0.733) {
    k.box(0, 1.128, -0.159, 0.021, 0.449, 0.018, trim);
    for (let j = 0; j < 4; j++) k.oval(0, 1.012 + j * 0.087, -0.175, 0.021, 0.022, 0.011, cream, Fx.paint, 5, 3);
    for (const s of [-1, 1]) {
      k.rod([s * 0.102, 1.388, -0.113], [s * 0.032, 1.276, -0.176], 0.036, cream, Fx.paint, 5, 0.012);
      k.box(s * 0.107, 1.182, -0.149, 0.103, 0.088, 0.011, tone(coat, 0.919), Fx.paint, 0, -s * 0.26);
      k.box(s * 0.107, 1.222, -0.158, 0.107, 0.021, 0.016, trim, Fx.paint, 0, -s * 0.26);
    }
  } else {
    k.oval(0, 1.297, 0.128, 0.421, 0.213, 0.221, trim, Fx.paint, 10, 5, -0.193);
    k.oval(0, 1.349, 0.121, 0.362, 0.122, 0.154, coat, Fx.paint, 9, 5, -0.204);
    for (const s of [-1, 1]) k.rod([s * 0.051, 1.351, -0.149], [s * 0.064, 1.19, -0.183], 0.009, cream, Fx.paint, 5);
    k.oval(0, 1.009, -0.142, 0.324, 0.122, 0.056, trim, Fx.paint, 10, 5, 0, 0, 0, 0.47);
  }
  if (bag) {
    const pack = style > 0.58 ? 0x8f5134 : pants;
    k.oval(0, 1.126, 0.201, 0.337, 0.438, 0.182, pack, Fx.paint, 10, 6, 0, 0, 0, 0.528);
    k.oval(0, 1.051, 0.289, 0.26, 0.169, 0.085, tone(pack, 1.249), Fx.paint, 8, 5, 0, 0, 0, 0.451);
    k.box(0, 1.104, 0.336, 0.206, 0.013, 0.016, 0xdb924e);
    k.box(0.081, 1.083, 0.351, 0.016, 0.042, 0.009, cream);
    k.box(0, 1.236, 0.293, 0.115, 0.063, 0.016, 0xe4ac66);
    for (const s of [-1, 1]) {
      k.rod([s * 0.123, 1.351, 0.126], [s * 0.14, 1.372, -0.111], 0.034, pack, Fx.paint, 6);
      k.rod([s * 0.14, 1.372, -0.111], [s * 0.177, 1.052, -0.141], 0.031, pack, Fx.paint, 6);
      k.rod([s * 0.177, 1.052, -0.141], [s * 0.206, 0.984, 0.054], 0.03, pack, Fx.paint, 6);
      k.box(s * 0.151, 1.254, -0.154, 0.047, 0.047, 0.023, accent);
    }
  } else if (style > 0.417 && style < 0.52) {
    k.rod([-0.181, 1.335, -0.124], [0.194, 0.956, -0.174], 0.035, dark, Fx.paint, 5);
    k.oval(0.18, 0.925, -0.141, 0.224, 0.187, 0.109, accent, Fx.paint, 8, 5, 0, 0.481, 0, 0.428);
  }
}
function camera(k: Kit) {
  k.box(0.035, 1.531, -0.264, 0.299, 0.184, 0.103, 0x192338, Fx.rubber);
  k.box(0.036, 1.596, -0.268, 0.301, 0.044, 0.109, 0xafe0e4, Fx.chrome);
  k.box(0.035, 1.524, -0.32, 0.279, 0.083, 0.034, 0x644739, Fx.rubber);
  k.box(0.093, 1.619, -0.261, 0.071, 0.033, 0.044, dark, Fx.panel);
  k.post(-0.068, 1.613, -0.258, 0.034, 0.037, 0xd84a32, Fx.chrome);
  for (const [z, d, r, c, fx] of [
    [-0.316, 0.069, 0.091, dark, Fx.rubber],
    [-0.38, 0.019, 0.085, cream, Fx.chrome],
    [-0.398, 0.031, 0.093, dark, Fx.rubber],
    [-0.429, 0.006, 0.071, 0x296fb9, Fx.glass],
  ]) {
    k.rod([0.06, 1.538, z], [0.06, 1.538, z - d], r, c, fx, 14);
  }
  k.oval(0.033, 1.573, -0.435, 0.043, 0.034, 0.011, 0x8cf8ff, Fx.lamp, 7, 4);
}
export function person(
  k: Kit,
  seed: number,
  pose: Pose = "walk",
  rain = false,
  uniform?: "crew" | "agent",
  arms?: Kit,
) {
  const r = dice(seed);
  const parade = pose === "parade";
  const shooting = pose === "camera";
  const tilt = shooting ? 0.491 : pose === "admire" ? 0.556 : pose === "concert" ? 0.298 : 0;
  const coat = uniform
    ? 0x27466b
    : parade
      ? 0xe3362a
      : pick(
          r,
          [
            0x375390, 0xf8b93c, 0x56ae91, 0xd92b38, 0xebd7be, 0x41415e, 0xef6793, 0x73cbcd, 0xc1ded7, 0x407c8a,
            0xf06b42, 0xe4b7b8, 0xe5e5da,
          ],
        );
  const pants =
    uniform || parade ? 0x395067 : pick(r, [0x1c3358, 0x5c5764, 0x904f45, 0x323248, 0x3e4e78, 0x6583a3, 0xc39265]);
  const skin = pick(r, [0xce8258, 0xffbc85, 0xf1b480, 0xa56d51, 0xf9cc9d]);
  const hair = pick(r, [0x382238, 0x502e2a, 0x342434, 0x915332, 0x442538, 0x252439, 0x5b3732, 0xb4764e]);
  const hats = !uniform && !parade && r() < 0.33 && !arms;
  const seated = pose === "seated" || pose === "picnic" || pose === "concert";
  const working = shooting || seated || parade || pose === "serve" || pose === "dj" || pose === "drums";
  const dress = !uniform && r() < 0.221 && !working;
  const style = r();
  const accent = parade ? 0xffbc36 : pick(r, [cream, 0xf07257, 0x80c5ba, 0xf1a33c, 0x548abb, 0x293966]);
  const bag = !uniform && !working && r() < 0.353;
  const walking = pose === "walk" || parade;
  const short = !uniform && style < 0.298 && !dress && !working;
  const long = style > 0.372;
  const shoe = r() < 0.49 ? coat : r() < 0.473 ? dark : cream;
  top(k, coat, pants, dress, pose, style, accent, bag);
  if (tilt) {
    k.pitch(1.362, tilt, () => {
      face(k, r, skin, hair, dress || r() < 0.211, hats && !shooting, pose);
      if (shooting) camera(k);
    });
  } else face(k, r, skin, hair, dress || r() < 0.211, hats, pose);
  if (uniform === "crew") {
    k.oval(0, 1.146, 0, 0.473, 0.508, 0.366, 0xff8524, Fx.paint, 12, 7, 0, 0, 0, 0.634);
    for (const y of [1.049, 1.187]) k.oval(0, y, 0, 0.481, 0.059, 0.377, 0xffec8a, Fx.white, 12, 4, 0, 0, 0, 0.334);
    k.oval(0, 1.804, 0.015, 0.467, 0.233, 0.461, 0xffc03d, Fx.paint, 12, 6, 0, 0, 0, 0.617);
    k.oval(0, 1.744, -0.044, 0.498, 0.063, 0.557, 0xffca53, Fx.paint, 12, 4);
    for (const d of [-1, 1]) k.oval(0.191 * d, 1.617, 0.021, 0.107, 0.213, 0.209, dark, Fx.rubber, 8, 5);
  } else if (uniform === "agent") {
    k.box(0.113, 1.244, -0.158, 0.113, 0.067, 0.032, cream);
    k.rod([0, 1.382, -0.157], [-0.043, 1.176, -0.19], 0.027, 0xff863b, Fx.paint, 5);
    k.oval(0, 1.392, -0.028, 0.329, 0.087, 0.292, 0xfb5836, Fx.paint, 9, 5);
  }
  if (parade) {
    k.post(0, 1.668, 0, 0.218, 0.071, 0xf44732, Fx.paint, 14, 0.21);
    k.post(0, 0.934, 0, 0.221, 0.091, 0xfcb638, Fx.paint, 12);
    k.box(-0.094, 1.558, 0.193, 0.057, 0.357, 0.047, 0xff7531, Fx.paint, 0, 0, -0.453);
    k.box(0.128, 1.557, 0.172, 0.067, 0.347, 0.046, 0xcc3423, Fx.paint, 0, 0, 0.631);
  }
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? 1 : -1;
    const holding = rain && !i;
    const thigh = walking ? Fx.thigh + i : Fx.paint,
      shin = walking ? Fx.calf + i : Fx.paint,
      foot = walking ? Fx.foot + i : Fx.paint;
    const tint = short || dress ? skin : pants;
    const x = s * 0.109;
    if (pose === "picnic") {
      const knee: V = [s * 0.307, 0.946, -0.279];
      const ankle: V = [-s * 0.073, 0.868, -0.437 - 0.051 * s];
      k.rod([s * 0.102, 0.886, 0], knee, 0.104, pants, Fx.paint, 9, 0.087);
      k.oval(...knee, 0.177, 0.183, 0.176, pants, Fx.paint, 8, 5);
      k.rod(knee, ankle, 0.083, pants, Fx.paint, 9, 0.067);
      k.oval(-s * 0.174, 0.864, ankle[2], 0.133, 0.158, 0.278, shoe, Fx.paint, 10, 6, 0, s * 1.702, 0, 0.562);
      k.oval(-s * 0.192, 0.851, ankle[2] - 0.067, 0.029, 0.173, 0.278, cream, Fx.paint, 10, 5, 0, s * 1.702, 0, 0.564);
    } else if (seated) {
      k.rod([s * 0.102, 0.885, 0], [x, 0.859, -0.402], 0.104, pants, Fx.paint, 9, 0.084);
      k.oval(x, 0.86, -0.389, 0.169, 0.162, 0.168, pants, Fx.paint, 8, 4);
      k.rod([x, 0.874, -0.402], [x, 0.416, -0.457], 0.085, pants, Fx.paint, 9, 0.064);
      k.oval(x, 0.318, -0.504, 0.177, 0.071, 0.319, cream, Fx.paint, 10, 5, 0, 0, 0, 0.527);
      k.oval(x, 0.379, -0.495, 0.167, 0.136, 0.287, shoe, Fx.paint, 10, 6, 0.159, 0, 0, 0.616);
    } else {
      k.rod(
        [s * 0.102, 0.885, 0],
        [x, short ? 0.527 : 0.482, 0],
        0.103,
        dress ? skin : pants,
        thigh,
        9,
        short ? 0.098 : 0.078,
      );
      k.oval(x, 0.501, 0, 0.166, 0.162, 0.168, tint, thigh, 8, 4);
      k.rod([x, 0.517, 0], [x, 0.117, 0], 0.078, tint, shin, 9, 0.061);
      k.rod(
        [x, 0.142, 0],
        [x, short || dress ? 0.228 : 0.188, 0],
        0.068,
        short || dress ? cream : tone(pants, 0.743),
        shin,
        8,
        0.071,
      );
      k.oval(x, 0.03, -0.043, 0.169, 0.071, 0.303, cream, foot, 10, 5, 0, 0, 0, 0.527);
      k.oval(x, 0.089, -0.037, 0.166, 0.124, 0.282, shoe, foot, 10, 6, 0.168, 0, 0, 0.563);
      k.box(x, 0.099, 0.101, 0.09, 0.05, 0.012, accent, foot);
      for (const z of [-0.076, -0.118]) k.box(x, 0.143, z, 0.095, 0.011, 0.019, cream, foot, 0.178);
      k.box(x + s * 0.078, 0.091, -0.029, 0.012, 0.023, 0.113, accent, foot, 0.293);
    }
    const limb = arms ?? k;
    const arm = walking && !holding && !parade ? Fx.arm + i : pose === "drums" ? Fx.drumLeft + i : Fx.paint;
    const shoulder: V = [s * 0.195, 1.309, 0];
    const elbow: V = shooting
      ? [0.314 * s, 1.311, -0.258]
      : [s * 0.268, working ? 1.072 : 1.041, working ? -0.169 : 0.016];
    const hand: V = shooting
      ? [0.034 + s * 0.126, 1.612, -0.179]
      : seated
        ? [s * 0.228, 1.173, -0.463]
        : parade
          ? [0.032 * s, 1.289 + 0.138 * s, -0.452]
          : holding
            ? [0.211, 1.117, -0.241]
            : working
              ? [s * 0.192, 1.161, -0.463]
              : [s * 0.265, 0.807, -0.102];
    limb.oval(...shoulder, 0.157, 0.16, 0.171, coat, arm, 8, 5);
    limb.rod(shoulder, elbow, 0.082, coat, arm, 8, 0.067);
    limb.rod(
      shooting ? [0.243 * s, 1.307, -0.119] : [s * 0.224, 1.202, working ? -0.076 : 0.006],
      shooting ? [0.263 * s, 1.307, -0.147] : [s * 0.232, 1.169, working ? -0.1 : 0.008],
      0.083,
      style < 0.356 ? cream : tone(coat, 0.9),
      arm,
      8,
      0.082,
    );
    limb.oval(...elbow, 0.143, 0.144, 0.144, long ? coat : skin, arm, 7, 4);
    if (pose === "concert") continue;
    limb.rod(elbow, hand, 0.068, long ? coat : skin, arm, 8, 0.051);
    const cuff: V = [
      hand[0] * 0.729 + elbow[0] * 0.271,
      hand[1] * 0.729 + elbow[1] * 0.271,
      hand[2] * 0.729 + elbow[2] * 0.271,
    ];
    if (long)
      limb.rod(
        cuff,
        [hand[0], hand[1] + (working || holding ? -0.032 : 0.037), hand[2]],
        0.068,
        tone(coat, 0.791),
        arm,
        7,
        0.067,
      );
    limb.oval(...hand, 0.115, 0.155, 0.12, skin, arm, 8, 5);
    limb.oval(hand[0] - s * 0.034, hand[1] + 0.014, hand[2] - 0.035, 0.054, 0.078, 0.053, skin, arm, 6, 4);
  }
  if (rain) umbrella(k, pick(r, [0xff9240, 0x249a91, 0xe5475b, 0x4162c4, 0xf4cb57, 0xe1edfd, 0x262651, 0xc05294]));
  return { skin, sleeve: long ? coat : skin, coat };
}
