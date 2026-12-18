import { Grounds } from "./grounds";
import { stage, dice } from "./map";
import { Fx, Kit, type V } from "./kit";
import { person } from "./citizens";
import { cream, iron, type Scenery } from "./scenery";
import { car } from "./vehicles";
import { rooftop } from "./roofs";
import { pot, shopFrame } from "./architecture";
import { badge } from "./signs";
import { table } from "./quayside";

const { sin, cos, PI } = Math;
const indigo = 0x242041,
  lilac = 0x464080,
  charcoal = 0x191a2e,
  tin = 0x9ea5b5,
  pink = 0xff4f86,
  lagoon = 0x36dbeb,
  gold = 0xffb751,
  tomato = 0xdb3543;
function flightCase(k: Kit, x: number, z: number, y: number, base: number) {
  k.local(x, y, z, 0, () => {
    k.box(0, 0.447, 0, 1.129, 0.744, 0.712, base, Fx.panel);
    for (const a of [-1, 1]) {
      k.box(0, 0.452 + a * 0.334, 0, 1.154, 0.066, 0.756, tin, Fx.chrome);
      k.box(0, 0.634, 0, 1.147, 0.043, 0.744, tin, Fx.chrome);
      for (const d of [-1, 1]) {
        k.box(0.551 * d, 0.463, 0.324 * a, 0.059, 0.746, 0.098, tin);
        k.box(0.43 * d, 0.054, 0.289 * a, 0.107, 0.111, 0.09, iron);
        k.box(0.394 * d, 0.661, 0.371 * a, 0.1, 0.186, 0.027, tin);
      }
    }
    k.box(0, 0.421, 0.363, 0.342, 0.136, 0.041, charcoal);
    k.box(0, 0.414, 0.394, 0.231, 0.038, 0.044, tin, Fx.chrome);
    k.local(0, 0.421, -0.367, PI, () => k.front(0, 0, 0, 0.921, 0.246, 0xffffff, Fx.sign + 16));
  });
}
function receiver(k: Kit) {
  car(k, 0xf5bd43, true, false, true, 6);
  for (const d of [-1, 1]) {
    k.local(0.981 * d, 1.135, 0.569, (d * PI) / 2, () => {
      k.box(0, 0, 0, 2.411, 0.986, 0.07, indigo);
      k.front(0, 0, 0.041, 2.377, 0.947, 0xffffff, Fx.sign + 24);
      for (const j of [-1, 1]) k.box(0, j * 0.5, 0, 2.493, 0.058, 0.08, j > 0 ? cream : tomato);
    });
    k.post(d * 0.582, 2.089, 0.79, 0.03, 0.266, tin);
  }
  k.box(0, 2.243, 0.727, 1.422, 0.167, 1.771, indigo, Fx.panel);
  k.post(0, 2.26, 1, 0.082, 1.473, iron);
  k.rod([0, 3.216, 1.193], [0, 3.52, 0.922], 0.271, tin, Fx.chrome, 14, 0.812);
  k.rod([0, 3.52, 0.922], [0, 3.531, 0.908], 0.814, cream, Fx.paint, 18);
  for (const d of [-1, 1]) k.rod([d * 0.699, 3.52, 0.909], [0, 4.021, 0.492], 0.023, iron, Fx.chrome, 6);
  k.oval(0, 4.023, 0.489, 0.187, 0.146, 0.213, tomato);
  for (const d of [-1, 1]) k.rod([d * 0.571, 2.297, 0.102], [d * 0.591, 4.181, 0.331], 0.022, iron, Fx.chrome, 5);
}
function mixingDesk(k: Kit, tint: number) {
  k.box(0, 0.554, 0, 3.872, 1.051, 1.159, indigo, Fx.panel);
  k.box(0, 1.129, 0, 4.156, 0.159, 1.421, charcoal);
  k.box(0, 0.988, 0.583, 3.967, 0.078, 0.131, tint, Fx.neon);
  k.box(0, 0.158, 0.589, 3.911, 0.059, 0.11, gold, Fx.lamp);
  k.front(0, 0.568, 0.591, 2.468, 0.671, 0xffffff, Fx.sign + 24);
  for (const d of [-1, 1]) {
    k.post(d * 1.289, 1.208, 0, 0.517, 0.068, tin, Fx.chrome, 24);
    k.post(d * 1.289, 1.267, 0, 0.471, 0.043, charcoal, Fx.paint, 24);
    k.post(d * 1.289, 1.304, 0, 0.182, 0.017, d < 0 ? pink : lagoon, Fx.paint, 16);
    k.rod([d * 1.777, 1.248, 0.464], [d * 1.553, 1.361, 0.132], 0.021, tin, Fx.chrome, 6);
    k.box(d * 1.555, 1.341, 0.135, 0.066, 0.068, 0.136, cream);
    k.box(d * 0.651, 1.433, 0.543, 0.701, 0.421, 0.086, iron, Fx.panel);
    k.front(d * 0.651, 1.438, 0.593, 0.628, 0.319, 0x14142b, Fx.spectrum);
  }
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 0.141;
    k.flat(x, 1.22, -0.206, 0.041, 0.395, tin);
    k.box(x, 1.243, -0.24 + 0.11 * sin(3.67 * i), 0.102, 0.061, 0.079, i % 3 ? cream : pink);
    for (let j = 0; j < 3; j++) k.post(x, 1.201, 0.056 + j * 0.111, 0.039, 0.078, j === 2 ? gold : tint, Fx.lamp, 6);
  }
  k.post(-0.966, 1.2, -0.493, 0.019, 0.607, tin, Fx.chrome, 6);
  k.rod([-0.969, 1.806, -0.497], [-0.197, 1.843, -0.66], 0.014, tin, Fx.chrome, 6);
  k.oval(-0.178, 1.792, -0.682, 0.096, 0.202, 0.096, iron, Fx.panel, 10, 7, -0.351);
}
function vinyl(k: Kit) {
  k.rod([0, 0, -0.143], [0, 0, 0.12], 2.094, charcoal, Fx.paint, 56);
  k.ring(0, 0, 0.129, 2.046, 0.041, lagoon, Fx.neon, 44);
  for (let i = 0; i < 5; i++) k.ring(0, 0, 0.124, 0.85 + 0.223 * i, 0.012, i % 2 ? lilac : 0x334169, Fx.paint, 40);
  for (const d of [-1, 1])
    for (let j = 0; j < 3; j++) {
      const point = (r: number, a: number): V => [d * r * sin(a), d * r * cos(a), 0.143];
      const a = 0.712 + j * 0.173;
      k.quad(
        point(0.836, a),
        point(0.836, a + 0.112),
        point(1.962, a + 0.112),
        point(1.962, a),
        j === 1 ? 0x9a9db9 : 0x514f78,
      );
    }
  k.rod([0, 0, 0.117], [0, 0, 0.148], 0.718, pink, Fx.lamp, 24);
  k.front(0, 0.291, 0.161, 0.747, 0.24, 0xffffff, Fx.sign + 4);
  k.rod([0, 0, 0.15], [0, 0, 0.196], 0.114, cream, Fx.chrome, 12);
}

function studioWindow(g: Grounds) {
  g.draw((k) =>
    k.local(0, 0, -4.751, PI, () => {
      k.box(0, 4.712, -0.327, 19.353, 8.968, 0.693, indigo, Fx.panel);
      k.box(0, 0.032, 3.784, 19.391, 0.063, 7.64, 0x85736a, Fx.deck);
      k.box(0, 4.698, 3.317, 20.024, 0.332, 7.774, indigo, Fx.panel);
      k.box(0, 4.703, 7.223, 20.128, 0.163, 0.256, pink, Fx.neon);
      k.box(0, 4.394, 6.893, 19.923, 0.141, 0.227, lagoon, Fx.neon);
      k.box(0, 3.981, 6.802, 6.488, 1.543, 0.245, indigo);
      k.front(0, 3.981, 6.946, 6.214, 1.366, 0xffffff, Fx.sign + 24);
      k.front(0, 2.184, 0.039, 5.615, 3.12, 0x151326, Fx.spectrum);
      for (const d of [-1, 1]) {
        const c = d > 0 ? lagoon : pink;
        k.box(9.639 * d, 2.357, 1.883, 0.341, 4.648, 4.226, lilac, Fx.panel);
        k.box(9.527 * d, 2.361, 6.319, 0.247, 4.759, 0.269, iron);
        k.box(9.528 * d, 2.817, 6.452, 0.131, 3.371, 0.047, c, Fx.neon);
        k.box(3.376 * d, 2.33, 1.681, 0.26, 4.607, 3.683, lilac, Fx.panel);
        k.box(3.376 * d, 2.273, 3.584, 0.156, 4.342, 0.134, c, Fx.neon);
        k.box(d * 6.451, 1.647, 2.057, 5.898, 3.211, 4.075, charcoal, Fx.brick);
        k.box(d * 6.451, 3.694, 2.061, 5.963, 1.612, 4.089, indigo, Fx.panel);
        k.front(d * 6.451, 3.619, 4.117, 5.226, 1.101, cream, Fx.sign + (d > 0 ? 16 : 4));
        k.box(6.472 * d, 1.586, 4.129, 5.461, 2.694, 0.123, lilac);
        k.front(d * 6.472, 1.586, 4.218, 5.242, 2.46, 0xffffff, Fx.shop + (d === 1 ? 2 : 5), 1, 1, 0, d > 0 ? 17 : 5);
        k.box(6.461 * d, 4.49, 5.344, 5.348, 0.097, 0.334, 0xffcf96, Fx.lamp);
        k.box(5.971 * d, 6.824, 0.032, 6.939, 3.693, 0.341, charcoal);
        k.front(5.971 * d, 6.826, 0.223, 6.533, 3.342, 0x19142c, Fx.spectrum);
        k.box(6.033 * d, 8.769, 0.121, 6.936, 0.113, 0.287, c, Fx.neon);
        for (let i = 0; i < 6; i++) {
          const x = d * (3.966 + i * 0.942);
          k.box(x, 1.603, 4.255, 0.087, 2.533, 0.078, tin, Fx.chrome);
        }
      }
    }),
  );
  for (const d of [-1, 1]) {
    g.solid(-6.468 * d, -6.866, 6.589, 4.281, 4.514);
    g.solid(-9.535 * d, -11.074, 0.294, 0.301, 4.748);
    g.lamp(-6.7 * d, -11.2, 7.88, d < 0 ? pink : lagoon, 0.548);
  }
  g.solid(0, -7.554, 6.698, 5.672, 3.224);
  g.lamp(0, -9.461, 7.196, 0xffe6b6, 0.867);
  g.detail(
    0,
    -9.137,
    146,
    (k) => {
      mixingDesk(k, pink);
      k.local(0, 0.064, -0.914, PI, () => person(k, 51409, "dj"));
      for (const d of [-1, 1]) {
        k.box(2.624 * d, 0.578, -0.388, 0.613, 1.058, 1.938, tin, Fx.panel);
        k.box(2.604 * d, 1.249, -0.269, 0.783, 1.349, 0.986, iron);
        for (const y of [0.937, 1.545]) {
          k.rod([2.614 * d, y, 0.229], [2.614 * d, y, 0.287], 0.264, charcoal, Fx.paint, 14);
          k.ring(2.614 * d, y, 0.299, 0.248, 0.023, d > 0 ? pink : lagoon, Fx.neon, 12);
          k.rod([2.614 * d, y, 0.276], [2.614 * d, y, 0.317], 0.113, lilac, Fx.paint, 12);
        }
        for (const a of [-1, 1]) k.box(2.619 * d, 1.725, a * 0.673, 0.583, 0.749, 0.099, charcoal);
        k.box(0, 4.081, d * 0.904, 4.917, 0.089, 0.277, cream, Fx.lamp);
      }
    },
    PI,
  );
  for (const d of [-1, 1]) g.guest(-3.341 + d * 0.449, -11.659 + d * 0.307, -2.287 + d * 0.227);
  g.solid(-7.396, -14.863, 4.762, 2.147, 3.426);
  g.detail(-7.396, -14.863, 188, receiver, -PI / 2);
  g.solid(-10.761, -13.942, 1.246, 2.753, 1.628);
  g.detail(-10.761, -13.942, 124, (k) => {
    flightCase(k, 0, 0, 0.038, indigo);
    flightCase(k, 0, 0, 0.902, lilac);
    flightCase(k, 0, -0.816, 0.038, iron);
    flightCase(k, 0.149, 0.858, 0.038, tomato);
  });
  g.seat(6.791, -13.987, PI);
  g.sitter(6.22, -13.987, PI);
  g.planter(6.711, -13.363, 6.228, 0.896, lilac, true);
  for (const x of [4.137, 9.29]) {
    g.detail(x, -14.33, 102, (k) => pot(k, 0, 0.023, 0, 1.06, 14, true));
    g.solid(x, -14.33, 0.547, 0.564, 1.077);
  }
  const k = new Kit();
  vinyl(k);
  const disc = g.s.view.mesh(k);
  disc.position.set(g.x, 6.956, g.z - 5.384);
  disc.rotation.y = PI;
  return (time: number, close: boolean) => {
    disc.visible = close;
    disc.rotation.z = -time * 0.594;
  };
}

function wings(g: Grounds, d: number) {
  const x = d * 20.041,
    brand = d > 0 ? 2 : 4,
    trim = d > 0 ? 0x70404a : indigo,
    c = d > 0 ? gold : pink;
  g.shop(x, -15.014, 11.58, brand, PI, trim, brand);
  for (const a of [-1, 1])
    g.shop(x + 5.866 * d, -4 + a * 5.394, 10.475, a === 1 ? brand : d < 0 ? 16 : 6, (d * PI) / 2, trim);
  g.detail(x, 7.066, 136, (k) => shopFrame(k, 11.373, 2, brand, d + 7814, false));
  g.draw((k) => {
    k.local(x, 0, -4, 0, () => {
      rooftop(k, 12.249, 22.418, 15.241, 5, 2812 + d);
      for (const u of [-1, 1]) {
        k.box(u * 5.869, 7.277, 0, 0.174, 0.137, 21.914, c, Fx.lamp);
        k.box(u * 5.823, 11.896, 0, 0.331, 0.621, 22.154, trim);
        for (const face of [-1, 1]) k.box(5.831 * face, 7.498, 10.899 * u, 0.21, 14.978, 0.417, trim);
      }
      k.local(0, 0, -11.029, PI, () => {
        k.front(0, 9.639, 0, 11.324, 9.721, cream, Fx.window + (d < 0 ? 16 : 10), 3, 3);
        k.box(0, 11.823, 0.087, 11.946, 0.353, 0.278, trim);
        for (const q of [-1, 1]) k.box(q * 3.914, 9.571, 0.098, 0.178, 9.568, 0.292, trim);
        k.box(0, 13.662, 0.192, 7.631, 2.492, 0.391, trim);
        badge(k, 0, 13.639, 0.399, 7.432, 2.329, brand);
      });
      k.local(5.869 * d, 0, 0, (d * PI) / 2, () => {
        k.front(0, 9.537, 0, 21.854, 9.536, cream, Fx.window + (d < 0 ? 18 : 21), 6, 3);
        for (let j = -2; j <= 2; j++) k.box(3.573 * j, 9.681, 0.119, 0.37, 9.912, 0.414, trim);
        for (const side of [-1, 1]) {
          k.box(5.454 * side, 9.184, 0.357, 2.376, 7.72, 0.143, trim);
          k.front(5.454 * side, 9.183, 0.446, 2.187, 7.561, 0xffffff, Fx.poster + (d === 1 ? 6 : 14) + side);
        }
      });
      k.local(-5.929 * d, 0, 0, (-d * PI) / 2, () => {
        k.box(0, 3.958, 0.076, 21.732, 0.286, 0.284, trim);
        for (let j = -2; j <= 2; j++) {
          k.box(4.33 * j, 1.911, 0.043, 2.71, 3.137, 0.139, indigo);
          k.front(4.33 * j, 1.92, 0.132, 2.541, 2.96, 0xffffff, Fx.poster + 10 + j * 2 + d);
          k.box(4.33 * j, 3.801, 0.143, 2.472, 0.096, 0.175, c, Fx.lamp);
        }
      });
      k.box(0, 4.22, 12.274, 11.712, 0.832, 0.314, trim);
      k.box(0, 4.292, 12.397, 6.901, 2.064, 0.284, trim);
      k.front(0, 4.336, 12.557, 6.711, 1.88, 0xffffff, Fx.sign + brand);
      for (const a of [-1, 1]) {
        k.box(a * 5.687, 9.4, 10.99, 0.288, 10.577, 0.433, trim);
        k.box(a * 5.692, 9.259, 11.21, 0.12, 9.763, 0.063, c, Fx.lamp);
      }
    });
  });
  g.sitter(x - d * 2.412, 12, (-d * PI) / 2);
  g.sitter(x - d * 2.412, 22.722, (-d * PI) / 2);
  if (d === 1) {
    for (const u of [13.82, 19.923]) table(g, x + 4.11, u, tomato, 0, false);
  } else {
    for (const z of [13.942, 18.836]) {
      g.solid(x - 3.553, z, 1.017, 3.068, 1.12);
      g.detail(
        x - 3.553,
        z,
        82,
        (k) => {
          k.box(0, 0.522, 0, 2.991, 1.069, 0.918, trim, Fx.deck);
          const r = dice(z * 5426);
          for (let j = -3; j <= 3; j++) {
            k.box(0.423 * j, 1.163, 0, 0.062, 0.213, 0.864, iron);
            for (let n = 0; n < 9; n++) {
              const u = j * 0.423 + 0.207;
              if (j === 3) continue;
              k.box(
                u,
                1.172,
                0.377 - n * 0.093,
                0.359,
                0.364,
                0.062,
                [pink, lagoon, lilac, cream, gold][Math.floor(r() * 5)],
                Fx.paint,
                -0.261,
              );
              if (!n) k.front(u, 1.173, 0.474, 0.295, 0.314, 0xffffff, Fx.poster + 7 + j * 2);
            }
          }
        },
        PI / 2,
      );
      g.guest(x - 2.367, z + 0.226, PI / 2);
    }
  }
}

export function radioCourt(s: Scenery) {
  const g = new Grounds(s, stage.x, stage.z);
  for (const d of [-1, 1]) wings(g, d);
  const spinner = studioWindow(g);
  g.draw((k) => {
    k.box(0, 1.296, 4.716, 21.972, 0.076, 0.076, pink, Fx.neon);
    k.box(0, 0.431, 4.742, 21.939, 0.127, 0.122, indigo);
    k.front(0, 0.727, 4.768, 5.814, 0.821, 0x161128, Fx.spectrum);
    for (const d of [-1, 1]) {
      const c = d < 0 ? pink : lagoon;
      for (const a of [-1, 1]) k.box(d * 10.121, 5.229, 4.129 + a * 0.091, 0.154, 7.623, 0.089, c, Fx.neon);
      for (let j = 0; j < 6; j++) {
        const x = d * (0.894 + j * 1.591);
        k.rod([x, 8.58, 3.311], [x, 8.18, 3.724], 0.198, indigo, Fx.paint, 9, 0.331);
        k.rod([x, 8.18, 3.724], [x, 8.151, 3.75], 0.277, j % 2 ? c : gold, Fx.neon, 10);
      }
      k.box(d * 9.813, 5.196, 0, 0.097, 7.982, 7.897, indigo, Fx.panel);
      k.local(d * 9.883, 5.073, 0, (d * PI) / 2, () => k.front(0, 0, 0, 6.42, 5.258, 0xffffff, Fx.sign + 24));
      k.rod([d * 10.901, 1.952, 4.612], [d * 10.901, 8.879, 4.612], 0.077, tin, Fx.chrome, 7);
      for (let j = 0; j < 9; j++) {
        const u = d * (2.533 + j * 0.98);
        k.flat(u, 0.041, 20.626, 0.674, 0.138, c, Fx.lamp);
      }
    }
  });
  g.detail(0, 2.212, 132, (k) => {
    for (const d of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        const x = d * (1.193 + 0.122 * i);
        k.box(x, 2.421, 0.077, 0.08, 0.059, 0.301, charcoal);
        k.box(x, 2.472, sin(i * 6.623) * 0.111, 0.094, 0.047, 0.071, i % 2 ? lagoon : pink, Fx.lamp);
      }
      k.box(0.823 * d, 2.731, 0.412, 0.897, 0.451, 0.117, tin);
      k.front(0.823 * d, 2.738, 0.492, 0.792, 0.372, indigo, Fx.spectrum);
      k.post(0.828 * d, 2.333, 0.404, 0.073, 0.421, iron);
      k.box(d * 4.102, 1.771, 1.582, 2.116, 0.791, 1.079, iron, Fx.panel, -0.34);
      for (let j = -1; j < 2; j++) k.front(d * 4.102 + j * 0.649, 1.617, 2.193, 0.421, 0.144, 0x171a26);
    }
  });
  for (const d of [-1, 1]) {
    g.lamp(d * 5.137, 5.128, 12, d > 0 ? lagoon : pink, 0.64);
    g.lamp(d * 11.846, -3, 7.198, d > 0 ? pink : lagoon, 0.829);
  }
  g.finish(594);
  return spinner;
}
