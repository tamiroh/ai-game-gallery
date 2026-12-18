import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
import { badge } from "./signs";

const body = 0xac3030,
  burgundy = 0x632533,
  cream = 0xffefc7,
  copper = 0xd69649,
  chrome = 0xbbada0;
const steel = 0x263443,
  green = 0x155650,
  wood = 0x934930,
  warm = 0xffd17f,
  teak = 0xd29254;
const { PI, sin, cos } = Math;

function cab(k: Kit) {
  const x = 11.131;
  k.local(x, 0, 0, PI * 0.5, () => {
    k.oval(0, 1.894, 0, 4.753, 3.751, 2.738, cream, Fx.panel, 22, 12, 0, 0, 0, 0.317);
    k.oval(0, 0.867, 0, 4.818, 1.444, 2.817, body, Fx.lacquer, 22, 10, 0, 0, 0, 0.289);
    k.box(0, 1.914, 0.924, 3.888, 2.887, 0.717, body, Fx.panel);
    k.box(0, 2.383, 1.244, 3.816, 1.772, 0.211, cream);
    k.box(0, 1.481, 1.314, 3.953, 0.094, 0.188, copper, Fx.chrome);
    for (let j = -1; j <= 1; j++) {
      k.box(j * 1.214, 2.349, 1.35, 1.121, 1.38, 0.117, steel);
      k.front(j * 1.214, 2.358, 1.422, 0.946, 1.231, 0x305471, Fx.glass);
      k.rod([j * 1.213 - 0.288, 1.736, 1.426], [j * 1.218 + 0.359, 2.568, 1.433], 0.021, chrome, Fx.chrome, 5);
      k.rod([j * 1.213 - 0.124, 2.212, 1.431], [j * 1.218 + 0.412, 2.643, 1.447], 0.028, steel, Fx.paint, 5);
    }
    k.box(0, 3.491, 1.262, 2.977, 0.807, 0.231, steel);
    badge(k, 0, 3.49, 1.398, 2.713, 0.671, "loop");
    k.rod([0, 1.001, 1.368], [0, 1.001, 1.583], 0.364, copper, Fx.chrome, 18);
    k.rod([0, 1.001, 1.582], [0, 1.001, 1.644], 0.276, warm, Fx.lamp, 18, 0.25);
    k.box(0, 0.347, 1.411, 4.187, 0.303, 0.284, steel);
    k.box(0, 0.412, 1.565, 4.064, 0.083, 0.058, chrome, Fx.chrome);
    for (const d of [-1, 1]) {
      k.rod([d * 1.449, 0.873, 1.341], [d * 1.449, 0.873, 1.437], 0.127, steel, Fx.chrome, 10);
      k.rod([d * 1.449, 0.873, 1.436], [d * 1.449, 0.873, 1.49], 0.097, 0xff7f34, Fx.lamp, 10);
      k.rod([d * 1.44, 1.311, 1.451], [d * 1.447, 1.121, 1.726], 0.044, copper, Fx.chrome);
      k.box(d * 1.489, 2.706, 1.432, 0.073, 0.721, 0.133, copper, Fx.chrome);
      k.rod([d * 1.503, 2.938, 1.423], [d * 2.473, 2.818, 1.257], 0.051, copper);
      k.box(d * 2.473, 2.629, 1.257, 0.296, 0.476, 0.155, steel, Fx.chrome);
    }
    k.box(0, 1.799, -1.177, 4.064, 3.433, 0.352, wood, Fx.woodgrain);
    k.box(0, 2.398, -1.386, 3.351, 1.771, 0.196, steel);
    for (let j = -1; j <= 1; j++)
      k.local(j * 1.061, 2.397, -1.503, PI, () => k.front(0, 0, 0, 0.932, 1.566, 0x335172, Fx.glass));
    k.box(0, 0.684, -1.513, 3.781, 1.231, 0.919, green, Fx.panel);
    k.box(0, 1.296, -1.552, 3.928, 0.136, 1.112, teak, Fx.woodgrain);
    for (let i = -2; i <= 2; i++) {
      k.post(0.536 * i, 1.362, -1.41, 0.18, 0.109, copper, Fx.chrome, 11);
      k.post(0.536 * i, 1.47, -1.41, 0.142, 0.008, cream, Fx.paint, 11);
      k.box(0.536 * i, 1.489, -1.41, 0.019, 0.027, 0.217, body, Fx.paint, 0, i * 0.791, 0);
    }
    k.post(-0.892, 1.311, -1.852, 0.051, 0.483, steel, Fx.chrome);
    k.rod([-0.892, 1.791, -1.852], [-0.61, 1.842, -1.852], 0.053, copper, Fx.chrome);
    k.oval(-0.611, 1.832, -1.852, 0.141, 0.241, 0.141, body, Fx.lacquer);
    for (const u of [0.24, 0.436, 0.676]) k.post(u, 1.383, -1.868, 0.066, 0.089, u < 0.5 ? warm : body, Fx.lamp, 9);
  });
}

function windows(k: Kit) {
  const z = 2.341;
  k.box(0, 0.712, z, 12.217, 1.347, 0.159, body, Fx.panel);
  k.box(0, 0.243, z, 12.474, 0.392, 0.233, burgundy, Fx.panel);
  k.box(0, 1.124, z, 12.495, 0.133, 0.246, cream);
  k.box(0, 1.408, z, 12.426, 0.127, 0.443, teak, Fx.woodgrain);
  k.box(0, 3.497, z, 22.666, 0.626, 0.314, cream, Fx.panel);
  k.box(0, 3.804, z, 22.761, 0.153, 0.352, burgundy, Fx.lacquer);
  k.box(0, 3.327, z, 22.681, 0.089, 0.357, copper, Fx.chrome);
  k.box(0, 2.861, z, 12.267, 0.113, 0.172, wood);
  for (let i = -4; i <= 4; i++) {
    const x = i * 1.518;
    k.box(x, 2.267, z, 0.163, 2.37, 0.188, wood);
    k.box(x, 2.265, z + 0.073, 0.114, 2.013, 0.117, cream);
    if (i !== 4) k.front(x + 0.759, 3.052, z, 1.392, 0.314, 0x427578, Fx.glass);
  }
  for (const d of [-1, 1]) {
    k.box(d * 10.161, 0.714, z, 2.281, 1.341, 0.184, body);
    k.box(d * 10.161, 1.124, z, 2.217, 0.129, 0.244, cream);
    k.box(d * 9.931, 2.349, z, 1.501, 1.741, 0.264, cream);
    k.box(d * 9.931, 2.349, z, 1.296, 1.499, 0.29, steel, Fx.glass);
    k.box(d * 10.781, 1.991, z, 0.256, 3.311, 0.267, body);
    k.box(d * 7.55, 3.427, z + 0.16, 2.543, 0.336, 0.136, green);
    k.front(d * 7.55, 3.427, z + 0.237, 2.174, 0.115, warm, Fx.lamp);
    for (const j of [6.094, 9.013]) {
      k.box(d * j, 1.672, z, 0.162, 3.208, 0.313, burgundy);
      k.rod([d * j, 0.713, z + 0.264], [d * j, 2.711, z + 0.264], 0.048, copper, Fx.chrome);
      for (const y of [0.737, 2.683]) k.box(d * j, y, z + 0.101, 0.113, 0.118, 0.337, copper);
    }
    for (let i = 0; i < 2; i++)
      k.front(d * (2.932 + i * 1.621), 0.714, z + 0.087, 1.474, 0.579, 0xffffff, Fx.sign + (i ? 26 : 32));
  }
  k.box(0, 1.231, z + 0.413, 12.211, 0.077, 0.952, cream, Fx.panel, 0, 0, 0);
  k.box(0, 3.801, z + 0.72, 12.617, 0.114, 2.161, green, Fx.panel, 0.159);
  for (let j = -9; j <= 9; j++) {
    const tint = j % 2 === 0 ? cream : green;
    k.box(j * 0.653, 3.882, z + 0.799, 0.639, 0.037, 2.125, tint, Fx.panel, 0.158);
    k.box(j * 0.653, 3.552, z + 1.814, 0.641, 0.318, 0.072, tint);
  }
  k.box(0, 4.576, z, 8.676, 1.384, 0.326, green, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0, 4.576 + 0.68 * d, z, 8.801, 0.074, 0.393, copper, Fx.chrome);
    k.box(d * 4.331, 4.576, z, 0.074, 1.414, 0.398, copper, Fx.chrome);
  }
  raisedLetters(k, "TRAM CAFE", 0, 4.563, z + 0.211, 0.719, cream, 1.137, Fx.lamp);
}
function rail(k: Kit) {
  k.flat(0, 0.032, 0, 40.113, 3.983, 0x938583, Fx.cobble);
  for (let j = -23; j <= 23; j++) k.flat(j * 0.832, 0.043, 0, 0.333, 3.517, 0x694333, Fx.deck);
  for (const d of [-1, 1]) {
    k.box(0, 0.052, d * 1.116, 40.042, 0.068, 0.179, steel, Fx.chrome);
    k.box(0, 0.083, d * 1.116, 40.084, 0.019, 0.117, chrome, Fx.chrome);
    k.post(d * 17.154, 0, -3.118, 0.122, 7.426, green, Fx.panel, 8, 0.088);
    k.post(d * 17.154, 0.123, -3.118, 0.219, 0.831, steel, Fx.chrome);
    k.box(d * 17.154, 6.853, -1.362, 0.098, 0.134, 4.234, green);
    k.rod([d * 17.154, 6.074, -3.118], [d * 17.154, 6.853, -0.93], 0.051, green);
  }
  k.rod([-17.154, 6.768, 0], [17.154, 6.768, 0], 0.039, steel, Fx.paint, 5);
}

function roof(k: Kit) {
  k.box(0, 3.724, 0, 22.983, 0.174, 4.832, wood, Fx.woodgrain);
  k.oval(0, 3.886, 0, 25.196, 0.729, 5.255, steel, Fx.panel, 24, 10, 0, 0, 0, 0.271);
  k.box(0, 4.096, 0, 20.014, 0.477, 3.047, green, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0, 4.413, d * 1.357, 19.488, 0.211, 0.156, chrome, Fx.chrome);
    k.rod([-8.746, 3.147, d * 1.135], [8.746, 3.147, d * 1.135], 0.049, copper, Fx.chrome, 6);
    for (let i = -3; i <= 3; i++) {
      k.post(i * 2.673, 3.12, d * 1.135, 0.037, 0.662, copper, Fx.chrome);
      if (d === 1) k.box(i * 2.673, 3.561, 0, 1.274, 0.129, 0.328, warm, Fx.lamp);
      if (Math.abs(i) === 3) continue;
      const x = i * 2.562 + 1;
      k.box(x, 3.014, d * 1.135, 0.073, 0.264, 0.074, cream);
      for (let j = 0; j < 10; j++) {
        const a = j * PI * 0.2,
          b = a + PI * 0.2;
        k.rod(
          [x + 0.109 * cos(a), 2.795 + 0.109 * sin(a), d * 1.135],
          [x + 0.109 * cos(b), 2.795 + 0.109 * sin(b), d * 1.135],
          0.024,
          cream,
          Fx.paint,
          5,
          0.024,
          false,
        );
      }
    }
    for (const side of [-1, 1]) {
      k.rod([d * 1.712, 4.383, side * 0.431], [d * 3.245, 5.433, side * 0.431], 0.074, burgundy, Fx.chrome, 7);
      k.rod([d * 3.245, 5.433, side * 0.431], [0, 6.692, side * 0.431], 0.067, steel, Fx.chrome, 7);
    }
    k.box(d * 7.113, 4.518, 0, 4.163, 0.473, 2.21, chrome, Fx.panel);
    for (let i = -5; i <= 5; i++) k.box(d * 7.113 + i * 0.331, 4.764, 0, 0.173, 0.071, 1.691, steel);
  }
  k.box(0, 6.692, 0, 0.31, 0.125, 2.134, copper, Fx.chrome);
}

export function cup(k: Kit, x: number, y: number, z: number) {
  k.post(x, y, z, 0.146, 0.021, cream, Fx.porcelain, 10);
  k.post(x, y + 0.016, z, 0.079, 0.164, cream, Fx.porcelain, 11, 0.099);
  k.oval(x + 0.093, y + 0.117, z, 0.113, 0.108, 0.051, cream, Fx.porcelain);
  k.post(x, y + 0.181, z, 0.079, 0.004, wood, Fx.paint, 9);
  k.post(x + 0.016, y + 0.184, z, 0.053, 0.006, cream, Fx.paint, 8);
}
export function espresso(k: Kit) {
  k.box(-2.634, 0.578, -0.93, 6.063, 1.091, 0.739, wood, Fx.woodgrain);
  k.box(-2.634, 1.196, -0.929, 6.184, 0.124, 0.822, teak, Fx.woodgrain);
  k.box(-2.634, 0.998, -0.513, 6.147, 0.059, 0.09, copper, Fx.chrome);
  badge(k, -2.61, 0.691, -0.557, 1.373, 0.536, 2);
  espressoMachine(k);
  for (let i = -3; i <= 0; i++) cup(k, i - 0.27, 1.264, -0.728);
}
export function espressoMachine(k: Kit) {
  k.box(-4.792, 1.658, -0.961, 1.09, 0.781, 0.669, body, Fx.lacquer);
  k.box(-4.792, 1.624, -0.647, 0.912, 0.442, 0.077, steel);
  k.box(-4.792, 1.858, -0.557, 0.927, 0.123, 0.251, chrome, Fx.chrome);
  for (const u of [-1, 1]) {
    k.post(-4.792 + u * 0.211, 1.624, -0.546, 0.041, 0.22, copper, Fx.chrome, 8);
    k.post(-4.792 + u * 0.211, 2.026, -0.946, 0.173, 0.304, steel, Fx.glass, 9, 0.222);
    k.post(-4.792 + u * 0.211, 2.307, -0.946, 0.223, 0.048, copper);
    cup(k, -4.792 + u * 0.211, 1.343, -0.54);
  }
}

export function tramCafe(s: Scenery) {
  const g = new Grounds(s, 261, -629);
  g.draw((k) => {
    rail(k);
    k.flat(0, 0.097, 0, 22.493, 4.861, teak, Fx.deck);
    for (const d of [-1, 1]) {
      k.local(0, 0, 0, d < 0 ? PI : 0, () => {
        windows(k);
        cab(k);
      });
    }
    roof(k);
    k.box(2.876, 0.344, -1.874, 5.067, 0.592, 0.798, green);
    k.box(2.876, 0.967, -2.143, 5.067, 0.836, 0.227, green);
    k.box(2.876, 0.651, -1.856, 5.114, 0.142, 0.871, burgundy, Fx.lacquer);
  });
  for (const d of [-1, 1]) {
    g.structure(0, d * 2.341, 12.377, 0.283, 3.944);
    g.structure(10.812 * d, 0, 3.702, 4.723, 4.08);
    g.solid(d * 17.154, -3.118, 0.379, 0.381, 7.413);
    g.lamp(d * 8.214, 0, 9.052, 0xffcd7a, 0.638);
    g.lamp(d * 12.672, 0, 7.626, 0xffd78c, 0.554);
    g.sitter(2.946 + d * 1.233, -1.808, 0, 0.695);
  }
  g.guest(-2.188, -1.854, PI, 0.097);
  g.solid(-2.634, -1.143, 6.183, 0.816, 1.383);
  g.solid(2.876, -1.853, 5.19, 0.837, 1.35);
  g.lamp(-1.967, 0, 8.854, 0xffddae, 0.782);
  g.detail(0, -0.216, 87, espresso);
  g.detail(0, 0, 92, (k) => {
    for (const d of [-1, 1]) {
      for (let j = 0; j < 4; j++) cup(k, (j - 1.5) * 2.761, 1.271, d * 2.792);
    }
  });
  g.finish(343);
}
