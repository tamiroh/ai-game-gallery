import { Fx, Kit, type V } from "./kit";
import { smooth, TAU } from "./map";
import { cream, iron, type Scenery } from "./scenery";
import { person, reader } from "./citizens";
import { numberPlate } from "./speedway";
import { badge } from "./signs";

const brass = 0xe8b965,
  pine = 0x106467,
  aqua = 0x218783,
  steel = 0x99afb1,
  dark = 0x162939,
  coral = 0xe25e42,
  honey = 0xffbc41;
const unit = 12.26,
  entry = 3.833,
  span = 1.361;
const sides = [-1, 1];

function leaf(k: Kit, side: number, inside: boolean) {
  k.box(0, 1.031, 0, 0.677, 1.041, 0.061, inside ? cream : pine);
  k.box(0, 1.297, 0, 0.674, 0.139, 0.079, inside ? steel : honey);
  k.box(0, 2.918, 0, 0.678, 0.317, 0.063, cream);
  if (!inside) {
    k.box(0, 2.142, 0, 0.681, 1.294, 0.029, dark);
    k.front(0, 2.142, 0.017, 0.53, 1.122, 0xffe2a6, Fx.window + 2);
  }
  for (const d of sides) k.box(0.294 * d, 1.841, 0, 0.068, 2.487, 0.073, steel, Fx.chrome);
  k.box(-side * 0.324, 1.812, 0, 0.037, 2.566, 0.097, dark);
  k.front(-side * 0.198, 1.42, 0.044, 0.049, 0.071, coral);
  k.box(0, 0.573, 0, 0.676, 0.083, 0.095, steel);
  if (inside) {
    k.front(0, 1.317, 0.048, 0.136, 0.083, coral);
  }
}

function body(k: Kit, i: number) {
  k.box(0, 0.444, 0, 11.882, 0.237, 3.557, pine);
  k.box(0, 1.892, 0, 11.983, 2.66, 3.252, 0xffe5ac);
  k.box(0, 3.151, 0, 11.998, 0.332, 3.624, cream);
  k.box(0, 3.299, 0, 12.056, 0.196, 3.686, pine);
  k.oval(0, 3.367, 0, 12.064, 0.449, 3.676, 0x468083, Fx.paint, 18, 9, 0, 0, 0, 0.34);
  for (const d of sides) {
    k.box(d * 4.091, 0.364, 0, 2.697, 0.363, 2.426, iron);
    for (const a of sides) {
      const px = d * 4.099 + a * 0.879;
      k.rod([px, 0.364, -1.442], [px, 0.364, 1.442], 0.366, dark, Fx.rubber, 10);
      k.box(px, 0.348, d * 1.426, 0.31, 0.278, 0.145, steel);
    }
    k.local(0, 0, 0, d > 0 ? 0 : Math.PI, () => {
      k.box(0, 3.097, 1.83, 11.996, 0.126, 0.078, honey);
      k.box(0, 3.033, 1.867, 11.978, 0.057, 0.049, coral);
      for (const part of [-1, 0, 1]) {
        const x = part * 5.246,
          w = part ? 1.471 : entry * 2 - span;
        k.box(x, 1.799, 1.691, w, 2.533, 0.312, cream);
        k.box(x, 0.957, 1.735, w, 0.887, 0.271, aqua);
        k.box(x, 1.262, 1.872, w, 0.135, 0.056, honey);
        k.box(x, 0.574, 1.878, w, 0.111, 0.051, pine);
        k.box(x, 2.087, 1.859, w - 0.132, 1.383, 0.064, dark);
        const cols = part ? 1 : 5;
        const dx = (w - 0.151) / cols;
        for (let j = 0; j < cols; j++) {
          const u = x + (j - (cols - 1) * 0.5) * dx;
          k.front(u, 2.103, 1.904, dx - 0.046, 1.234, 0xffe3ab, Fx.window + ((i + 3 + j) % 4));
          k.front(u, 2.563, 1.918, dx - 0.026, 0.037, steel);
        }
        k.box(x, 2.819, 1.859, w - 0.041, 0.063, 0.111, steel, Fx.chrome);
        k.box(x, 1.393, 1.859, w - 0.044, 0.073, 0.116, pine);
      }
      for (const a of sides) {
        const x = entry * a;
        k.box(x, 1.83, 1.658, span + 0.029, 2.552, 0.072, dark);
        k.box(x, 0.527, 1.68, span + 0.189, 0.096, 0.382, steel, Fx.chrome);
        k.front(x, 1.731, 1.705, span, 2.184, 0xd1b280, Fx.shop + 4);
        if (d > 0) for (const j of sides) k.local(x + j * span * 0.25, 0, 1.793, 0, () => leaf(k, j, false));
        k.box(x, 2.931, 1.831, span + 0.159, 0.106, 0.063, iron);
        k.front(x, 2.951, 1.872, 0.747, 0.063, 0xffd97e, Fx.lamp);
        numberPlate(k, (i + 2) * 100 + 7, 5.278 * a, 0.92, 1.9, 0.279, cream);
      }
      k.front(0, 0.914, 1.891, 2.826, 0.566, 0xffffff, Fx.sign + 32);
      for (const x of [-2.31, 2.31]) k.front(x, 0.869, 1.89, 0.747, 0.047, cream);
    });
    k.box(0.094, 0.303, d * 1.17, 4.961, 0.389, 0.478, iron, Fx.panel);
  }
  if (i === 0) {
    for (const d of sides) {
      k.box(d * 6.132, 1.748, 0, 0.378, 2.392, 2.79, dark, Fx.panel);
      k.box(d * 4.339, 3.64, 0, 2.193, 0.27, 2.066, steel, Fx.panel);
      for (const side of sides) {
        const x = d * 4.319,
          z = side * 0.32;
        k.rod([x - 0.931, 3.692, z], [x + 0.412, 4.214, z], 0.041, iron, Fx.paint, 6);
        k.rod([x + 0.412, 4.214, z], [x - 0.27, 4.684, z], 0.029, iron, Fx.paint, 6);
      }
      k.box(d * 4.319 - 0.27, 4.671, 0, 0.167, 0.059, 1.973, iron);
    }
  } else
    k.local(6 * i, 0, 0, (i * Math.PI) / 2, () => {
      k.box(0, 1.69, -0.094, 3.666, 2.367, 0.154, cream);
      k.box(0, 1.081, -0.049, 3.592, 1.231, 0.251, aqua);
      k.box(0, 1.279, 0.089, 3.656, 0.117, 0.093, honey);
      k.box(0, 2.203, 0.046, 3.467, 1.573, 0.212, dark);
      k.front(0, 2.164, 0.159, 3.305, 1.314, 0x123956, Fx.glass);
      k.front(0, 2.672, 0.193, 1.628, 0.417, 0xffffff, Fx.sign + 32);
      k.box(0, 0.531, 0.027, 3.093, 0.261, 0.193, steel, Fx.chrome);
      k.box(0, 0.423, 0.133, 0.769, 0.312, 0.381, dark);
      for (const d of sides) {
        k.box(0.922 * d, 2.179, 0.176, 0.073, 1.331, 0.069, dark);
        k.rod([d * 0.494, 1.571, 0.199], [d * 0.283, 2.233, 0.199], 0.023, dark, Fx.paint, 5);
        k.rod([d * 1.313, 0.984, 0.077], [d * 1.313, 0.984, 0.224], 0.225, dark, Fx.paint, 12);
        k.rod([d * 0.941, 0.964, 0.093], [d * 0.941, 0.964, 0.224], 0.107, dark, Fx.paint, 10);
        k.rod([d * 0.941, 0.964, 0.224], [d * 0.941, 0.964, 0.241], 0.084, 0xf93831, Fx.lamp, 10);
      }
    });
  k.box(0, 3.749, 0, 5.247, 0.399, 2.129, steel, Fx.panel);
  for (const d of sides) {
    k.box(d * 1.268, 3.956, 0, 1.411, 0.049, 1.712, dark);
    for (let j = -3; j <= 3; j++) k.box(d * 1.268 + 0.175 * j, 3.995, 0, 0.071, 0.063, 1.671, steel);
  }
}

function seat(k: Kit, x: number) {
  k.box(x, 0.787, 1.376, 0.623, 0.416, 0.446, pine, Fx.panel);
  k.oval(x, 1.009, 1.308, 0.643, 0.148, 0.698, 0x2e9289, Fx.paint, 9, 6, 0, 0, 0, 0.443);
  k.oval(x, 1.261, 1.564, 0.642, 0.624, 0.177, pine, Fx.paint, 9, 6, 0.149, 0, 0, 0.41);
  k.box(x, 1.306, 1.468, 0.597, 0.062, 0.019, brass);
}
function interior(k: Kit) {
  k.box(0, 0.488, 0, 12.091, 0.154, 3.611, 0x746a61, Fx.deck);
  k.box(0, 3.178, 0, 12.075, 0.169, 3.616, cream, Fx.panel);
  k.box(0, 3.047, 0, 11.99, 0.114, 0.601, steel, Fx.panel);
  for (const d of sides) {
    k.local(0, 0, 0, d > 0 ? 0 : Math.PI, () => {
      k.box(0, 3.071, 0.731, 11.991, 0.081, 0.279, whiteLight, Fx.lamp);
      k.box(0, 2.967, 1.665, 11.996, 0.376, 0.121, cream, Fx.panel);
      k.box(0, 2.814, 1.543, 11.969, 0.093, 0.257, pine);
      k.box(0, 2.729, 1.556, 11.966, 0.061, 0.157, brass, Fx.chrome);
      k.box(0, 2.789, 1.133, 11.872, 0.062, 0.581, steel, Fx.chrome);
      k.rod([-5.891, 2.707, 0.822], [5.891, 2.707, 0.822], 0.041, brass, Fx.chrome, 8);
      for (const side of sides) {
        const u = side * entry;
        k.flat(u, 0.58, 1.563, 1.537, 0.311, honey, Fx.dots);
        k.local(u, 2.942, 1.594, Math.PI, () => k.front(0, 0, 0, 1.551, 0.184, 0xffffff, Fx.sign + 32));
        if (d > 0) for (const a of sides) k.local(u + a * 0.34, 0, 1.671, Math.PI, () => leaf(k, -a, true));
        for (const a of sides) {
          const x = u + a * 0.745;
          k.box(x, 1.72, 1.731, 0.153, 2.306, 0.236, cream);
          k.box(x, 1.751, 1.609, 0.059, 2.288, 0.038, pine);
          k.post(x, 0.557, 0.834, 0.039, 2.259, brass, Fx.chrome, 9);
          k.rod([x, 1.472, 0.834], [x, 1.472, 1.626], 0.032, brass, Fx.chrome, 7);
          k.rod([x, 2.731, 0.858], [x, 3.058, 1.572], 0.043, steel, Fx.chrome, 7);
        }
      }
      for (const j of [-1, 0, 1]) {
        const x = 5.286 * j,
          w = j ? 1.462 : 6.183;
        k.box(x, 0.998, 1.717, w, 0.905, 0.227, 0xacbcaf, Fx.panel);
        k.box(x, 1.397, 1.638, w, 0.117, 0.184, dark);
        k.box(x, 1.403, 1.527, w, 0.086, 0.104, brass, Fx.chrome);
        for (const u of j ? [0] : [-2.013, 2.013]) {
          k.box(x + u, 2.07, 1.714, 0.114, 1.426, 0.228, dark);
          k.box(x + u, 2.07, 1.6, 0.074, 1.429, 0.153, steel, Fx.chrome);
        }
        if (j) for (const a of sides) seat(k, x + a * 0.32);
        else for (let m = -4; m < 5; m++) seat(k, m * 0.637);
      }
      for (const x of [-5.472, -2.493, -1.764, 1.764, 2.493, 5.472]) {
        k.post(x, 2.357, 0.836, 0.022, 0.357, 0x935135, Fx.paint, 6);
        k.box(x, 2.443, 0.833, 0.112, 0.139, 0.063, steel);
        const pt = (n: number): V => [
          x + 0.118 * Math.sin((n * TAU) / 10),
          2.255 + 0.114 * Math.cos((n * TAU) / 10),
          0.834,
        ];
        for (let n = 0; n < 10; n++) k.rod(pt(n), pt(n + 1), 0.021, cream, Fx.paint, 6);
      }
      for (const x of [-2.564, 1.878]) {
        k.local(x, 0.287, 1.216, x > 0 ? -0.092 : 0.034, () => reader(k, Math.floor((x + 5) * 12171 + d)));
      }
      k.local(-4.822, 0.572, 0.687, 0.932, () => person(k, d > 0 ? 4913 : 12, "stand"));
    });
    k.local(5.959 * d, 0, 0, (-d * Math.PI) / 2, () => {
      k.box(0, 1.812, 0, 3.597, 2.612, 0.182, cream, Fx.panel);
      k.box(0, 1.733, 0.117, 1.448, 2.383, 0.077, pine);
      k.front(0, 1.904, 0.164, 1.123, 1.503, 0x41556a, Fx.glass);
      for (const a of sides) k.front(1.135 * a, 2.144, 0.118, 0.709, 0.976, 0xffffff, Fx.poster + (a === 1 ? 4 : 17));
      badge(k, 0, 2.919, 0.162, 1.164, 0.285, "city");
    });
  }
}
const whiteLight = 0xffe9a7;
export function coastalTrain(s: Scenery) {
  const k = new Kit();
  for (const i of [-1, 0, 1]) k.local(i * unit, 0, 0, 0, () => body(k, i));
  const shell = s.view.mesh(k);
  interior(k);
  const cabin = s.view.mesh(k);
  const headlights = sides.map((d) => {
    k.local(d * (6 + unit), 0, 0, (d * Math.PI) / 2, () => {
      for (const a of sides)
        k.rod([1.313 * a, 0.984, 0.211], [1.313 * a, 0.984, 0.232], 0.171, whiteLight, Fx.neon, 10);
    });
    return s.view.mesh(k, shell);
  });
  const doors = sides.map((d) => {
    for (const i of [-1, 0, 1])
      for (const a of sides) {
        k.local(i * unit + a * entry + d * 0.34, 0, -1.784, Math.PI, () => leaf(k, -d, false));
      }
    const paint = s.view.mesh(k, shell);
    for (const a of sides) k.local(a * entry + d * 0.34, 0, -1.711, 0, () => leaf(k, d, true));
    const trim = s.view.mesh(k, cabin);
    return { d, paint, trim };
  });
  return (
    x: number,
    y: number,
    z: number,
    direction: number,
    phase: number,
    inside: boolean,
    t: number,
    speed: number,
  ) => {
    shell.visible = !inside;
    cabin.visible = inside;
    if (inside) {
      cabin.position.set(x, y, z);
      cabin.rotation.x = (0.0084 * Math.sin(t * 5.271) * speed) / 23;
    } else {
      shell.position.set(x, y, z);
      headlights[0].visible = direction < 0;
      headlights[1].visible = direction > 0;
    }
    const open = smooth(0.11, 0.78, phase) * smooth(3.874, 3.14, phase);
    for (const { d, paint, trim } of doors) {
      trim.position.x = paint.position.x = d * open * 0.675;
      paint.position.z = open * 0.086;
      trim.position.z = -open * 0.061;
    }
  };
}
