import { Grounds } from "./grounds";
import { Kit, Fx, type V, tone } from "./kit";
import { glazing } from "./glasshouse";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";
import { person } from "./citizens";
import { TAU } from "./map";

const { PI, sin, cos } = Math;
const wine = 0x9a3643,
  leather = 0x206769,
  green = 0x124953,
  champagne = 0xf9c059,
  walnut = 0x793829,
  brass = 0xb7732d,
  ivory = 0xffedc6,
  opal = 0xffd887;
const near = 5.602,
  end = 12.546,
  pitch = end / 4;
function doors(g: Grounds) {
  for (const d of [-1, 1]) {
    const z = d * end;
    g.draw((k) =>
      k.local(0, 0, z, d === 1 ? 0 : PI, () => {
        for (const v of [-1, 1]) {
          const x = v * 3.859;
          k.box(x, 2.286, 0, 3.697, 4.49, 0.244, ivory, Fx.panel);
          k.box(x, 0.797, -0.134, 3.689, 1.43, 0.086, walnut, Fx.woodgrain);
          for (const side of [-1, 1]) {
            k.rod([x, 2.415, 0], [x, 2.415, side * 0.197], 0.855, brass, Fx.chrome, 22);
            k.rod([x, 2.415, 0.173 * side], [x, 2.415, 0.217 * side], 0.693, green, Fx.glass, 22);
            for (let i = 0; i < 12; i++) {
              const a = (TAU * i) / 12;
              k.oval(
                x + 0.774 * cos(a),
                2.415 + 0.774 * sin(a),
                side * 0.213,
                0.067,
                0.066,
                0.056,
                champagne,
                Fx.chrome,
                6,
                3,
              );
            }
          }
          k.box(2.026 * v, 1.856, 0, 0.244, 3.697, 0.578, walnut, Fx.woodgrain);
          k.box(1.894 * v, 1.856, 0.103, 0.074, 3.723, 0.423, brass, Fx.chrome);
          k.box(2.322 * v, 2.422, 0.191, 0.317, 0.911, 0.291, opal, Fx.lamp);
          for (const y of [1.919, 2.911]) k.box(2.321 * v, y, 0.203, 0.413, 0.142, 0.376, brass, Fx.chrome);
          k.box(2.959 * v, 0.819, 0.159, 1.542, 1.409, 0.093, walnut, Fx.woodgrain);
          k.box(2.958 * v, 0.831, 0.223, 1.327, 1.199, 0.057, green, Fx.panel);
          k.box(3.654 * v, 0.874, 0.289, 0.064, 0.422, 0.113, champagne, Fx.chrome);
          k.box(v * 4.773, 3.877, 0, 1.873, 0.157, 0.285, brass);
          k.rod([v * 1.856, 3.071, 0], [v * 1.416, 3.521, 0], 0.113, walnut, Fx.woodgrain, 7);
        }
        k.box(0, 3.994, 0, 5.43, 1.041, 0.568, green, Fx.panel);
        k.box(0, 3.996, 0.181, 7.718, 1.046, 0.254, green, Fx.panel);
        for (const v of [-1, 1]) {
          k.box(0, 3.991 + v * 0.476, 0.302, 7.767, 0.059, 0.146, champagne, Fx.chrome);
          for (let j = 0; j < 3; j++)
            k.box(v * (3.017 + j * 0.29), 3.994, 0.372, 0.136, 0.61 - 0.116 * j, 0.09, champagne, Fx.chrome);
        }
        raisedLetters(k, "OCEAN SALON", 0, 3.994, 0.431, 0.478, ivory, 1.063, Fx.lamp);
        k.local(0, 3.994, -0.327, PI, () =>
          raisedLetters(k, d === 1 ? "BRIDGE" : "SUN DECK", 0, 0, 0, 0.376, cream, 0.986, Fx.lamp),
        );
      }),
    );
    for (const a of [-1, 1]) g.solid(3.791 * a, z, 3.834, 0.522, 4.612);
    g.lamp(0, z, 9.44, opal, 0.661);
  }
}
function windows(g: Grounds) {
  const panes = new Kit();
  for (const d of [-1, 1]) {
    g.solid(near * d, 0, 0.295, 2 * end, 4.512);
    g.draw((k) => {
      k.box(near * d, 0.511, 0, 0.281, 0.98, 2 * end, ivory, Fx.panel);
      k.box(near * d, 4.017, 0, 0.292, 0.843, 2 * end, ivory, Fx.panel);
      k.box((near - 0.17) * d, 0.526, 0, 0.094, 0.968, 2 * end, walnut, Fx.woodgrain);
      k.box((near - 0.171) * d, 3.978, 0, 0.084, 0.816, 2 * end, green, Fx.panel);
      k.box(d * near, 1.031, 0, 0.481, 0.126, 2 * end, champagne, Fx.chrome);
      k.box(d * near, 3.632, 0, 0.413, 0.123, 2 * end, brass, Fx.chrome);
      k.box(d * near, 3.126, 0, 0.231, 0.094, 2 * end, brass, Fx.chrome);
      for (let j = -4; j <= 4; j++) {
        const z = j * pitch;
        k.box(near * d, 2.293, z, 0.421, 4.471, 0.227, ivory, Fx.panel);
        for (const y of [0.321, 1.006, 3.577, 4.134]) k.box(near * d, y, z, 0.496, 0.115, 0.311, brass, Fx.chrome);
        if (j === 4) break;
        const u = z + pitch * 0.5;
        panes.quad(
          [d * near, 1.097, z],
          [d * near, 1.097, z + pitch],
          [d * near, 3.521, z + pitch],
          [d * near, 3.521, z],
          0xffffff,
          Fx.glass,
          2,
          1,
        );
        k.box(d * near, 2.291, u, 0.147, 2.542, 0.056, walnut);
        for (const s of [-1, 1]) {
          k.box(d * near, 3.364, u + s * 0.591, 0.102, 0.247, 1.271, green, Fx.washi);
          k.box(d * near, 3.364, u + s * 0.63, 0.162, 0.24, 0.24, champagne, Fx.lamp, PI * 0.25);
          k.rod(
            [d * near, 2.689, z + (s > 0 ? pitch : 0)],
            [d * near, 3.153, z + (s > 0 ? pitch - 0.541 : 0.541)],
            0.057,
            brass,
            Fx.chrome,
            6,
          );
          const px = d * (near - 0.316),
            pz = u + s * 1.314;
          for (const v of [-1, 1])
            k.oval(px, 2.483, pz + 0.099 * v, 0.331, 2.951, 0.232, wine, Fx.brocade, 8, 7, 0, 0, 0, 0.514);
          k.oval(px, 1.924, pz, 0.361, 0.136, 0.524, champagne, Fx.chrome, 8, 5, 0, 0, 0, 0.661);
        }
      }
    });
  }
  glazing(g, panes);
}

function furniture(k: Kit, c: number) {
  k.post(0, 0.097, 0, 0.431, 0.069, brass, Fx.chrome, 12);
  k.post(0, 0.158, 0, 0.094, 0.734, green, Fx.paint, 9);
  k.post(0, 0.817, 0, 0.779, 0.134, walnut, Fx.woodgrain, 18);
  k.post(0, 0.946, 0, 0.78, 0.032, champagne, Fx.chrome, 18);
  k.post(0, 0.972, 0, 0.781, 0.043, ivory, Fx.marble, 18);
  for (const sign of [-1, 1]) {
    const z = 1.179 * sign;
    k.box(0, 0.324, z, 2.214, 0.477, 0.657, walnut, Fx.woodgrain);
    k.box(0, 0.207, z, 2.234, 0.068, 0.678, brass, Fx.chrome);
    k.oval(0, 0.569, z, 2.269, 0.288, 0.837, c, Fx.brocade, 12, 7, 0, 0, 0, 0.327);
    k.box(0, 0.981, z + 0.394 * sign, 2.24, 0.991, 0.194, walnut, Fx.woodgrain);
    k.box(0, 1.475, z + 0.394 * sign, 2.294, 0.054, 0.208, champagne, Fx.chrome);
    for (let j = -3; j <= 3; j++)
      k.oval(
        j * 0.319,
        0.953,
        z + 0.291 * sign,
        0.349,
        0.936,
        0.226,
        tone(c, 1.204),
        Fx.brocade,
        8,
        6,
        -sign * 0.107,
        0,
        0,
        0.436,
      );
    k.post(-0.185, 1.017, 0.483 * sign, 0.193, 0.024, brass, Fx.chrome, 12);
    k.post(-0.185, 1.043, 0.483 * sign, 0.132, 0.122, c, Fx.porcelain, 9, 0.148);
    k.post(-0.185, 1.166, 0.483 * sign, 0.125, 0.005, 0x5a2c1a, Fx.paint, 11);
    k.oval(-0.327, 1.122, 0.483 * sign, 0.113, 0.116, 0.049, ivory, Fx.porcelain, 9, 5);
    k.post(0.216, 1.019, 0.383 * sign, 0.211, 0.028, ivory, Fx.porcelain, 10);
    for (const a of [-1, 1])
      k.oval(0.219 + a * 0.091, 1.091, 0.389 * sign, 0.162, 0.111, 0.166, 0xcd7d3c, Fx.paint, 7, 4);
  }
  k.post(0, 1.018, 0, 0.145, 0.083, green, Fx.lacquer, 10);
  k.post(0, 1.095, 0, 0.043, 0.489, brass, Fx.chrome, 9);
  k.post(0, 1.448, 0, 0.235, 0.273, opal, Fx.lamp, 9, 0.138);
  k.post(0, 1.462, 0, 0.241, 0.029, champagne, Fx.chrome, 9);
  k.oval(0, 1.748, 0, 0.126, 0.113, 0.126, brass, Fx.chrome, 9, 4);
}
function booths(g: Grounds) {
  for (const d of [-1, 1]) {
    for (let j = -1; j <= 1; j++) {
      if ((d === 1 && j === 0) || (j === 1 && d === -1)) continue;
      const x = d * 3.839,
        z = j * 7.859;
      const c = (j + d) % 2 === 0 ? leather : wine;
      g.solid(x, z, 2.228, 3.42, 1.469);
      g.detail(x, z, 114, (k) => furniture(k, c));
      for (const a of [-1, 1]) if (a !== j || d === 1) g.sitter(x + 0.159 * a, z + 1.103 * a, a > 0 ? PI : 0, 0.681);
    }
  }
}
function ceiling(k: Kit) {
  k.box(0, 4.593, 0, 15.88, 0.346, 28.771, ivory, Fx.panel);
  k.flat(0, 0.071, 0, 5.327, 25.36, 0xb23839, Fx.brocade);
  for (const d of [-1, 1]) {
    k.box(0, 4.391, 14.336 * d, 15.911, 0.163, 0.316, brass, Fx.chrome);
    k.box(d * 7.846, 4.381, 0, 0.188, 0.16, 28.77, brass, Fx.chrome);
    k.box(d * 7.782, 4.312, 0, 0.07, 0.065, 28.618, 0xffc364, Fx.lamp);
    k.flat(2.476 * d, 0.076, 0, 0.194, 25.312, champagne, Fx.brocade);
    k.flat(2.237 * d, 0.077, 0, 0.063, 25.299, cream, Fx.washi);
    k.box(d * 2.45, 4.317, 0, 0.271, 0.321, 25.218, walnut, Fx.woodgrain);
    k.box(d * 2.43, 4.129, 0, 0.188, 0.074, 25.076, champagne, Fx.chrome);
  }
  for (let i = -3; i <= 3; i++) {
    const z = i * pitch;
    k.box(0, 4.338, z, 11.079, 0.139, 0.219, walnut, Fx.woodgrain);
    if (i % 2 !== 0) continue;
    k.post(0, 4.069, z, 1.519, 0.207, walnut, Fx.woodgrain, 16, 1.699);
    k.post(0, 3.857, z, 1.341, 0.226, cream, Fx.lamp, 16, 1.474);
    k.post(0, 3.751, z, 1.311, 0.12, champagne, Fx.chrome, 16);
    k.oval(0, 3.764, z, 2.451, 0.81, 2.451, opal, Fx.lamp, 16, 6);
    for (let j = 0; j < 16; j++) {
      const a = (j * PI) / 8;
      k.box(1.403 * sin(a), 3.981, z + 1.403 * cos(a), 0.083, 0.376, 0.132, brass, Fx.chrome, 0, a);
    }
  }
}
function bar(g: Grounds) {
  const x = 3.937;
  g.solid(x, 0, 3.328, 7.761, 1.458);
  g.draw((k) =>
    k.local(x, 0.08, 0, -PI / 2, () => {
      k.box(0, 0.64, 1.151, 7.469, 1.282, 0.728, walnut, Fx.woodgrain);
      k.box(0, 1.265, 1.192, 7.704, 0.121, 1.016, ivory, Fx.marble);
      k.box(0, 1.219, 1.218, 7.683, 0.068, 1.031, champagne, Fx.chrome);
      k.box(0, 0.511, -1.143, 7.431, 1.019, 0.674, green, Fx.panel);
      k.box(0, 0.991, -1.139, 7.503, 0.147, 0.738, walnut, Fx.woodgrain);
      k.box(0, 3.834, 0.734, 7.373, 0.821, 0.182, leather, Fx.panel);
      raisedLetters(k, "SUNSET BAR", 0, 3.843, 0.892, 0.453, ivory, 1.186, Fx.lamp);
      for (const d of [-1, 1]) {
        k.box(0, 3.839 + d * 0.418, 0.763, 7.453, 0.051, 0.271, champagne, Fx.chrome);
        k.box(d * 2.929, 3.811, 0.849, 0.287, 0.294, 0.054, champagne, Fx.chrome, 0, 0, PI / 4);
        k.post(d * 2.472, 2.384, 1.128, 0.033, 1.996, brass, Fx.chrome, 6);
        k.post(d * 2.472, 2.544, 1.128, 0.233, 0.231, green, Fx.chrome, 10, 0.043);
        k.oval(d * 2.472, 2.373, 1.128, 0.642, 0.689, 0.642, opal, Fx.lamp, 10, 8);
      }
    }),
  );
  g.detail(
    x,
    0,
    79,
    (k) =>
      k.local(0, 0.077, 0, 0, () => {
        const inks = [0x236747, 0x772638, 0xd68121, 0x154b69, 0x752329];
        for (let j = -3; j <= 3; j++) {
          k.box(j * 0.983, 0.683, 1.52, 0.888, 0.911, 0.081, leather);
          k.box(j * 0.983, 0.681, 1.564, 0.536, 0.55, 0.059, green, Fx.panel, 0, 0, PI / 4);
          k.box(j * 0.983, 0.681, 1.616, 0.234, 0.24, 0.047, brass, Fx.chrome, 0, 0, PI / 4);
        }
        k.rod([-3.786, 0.233, 1.626], [3.786, 0.233, 1.626], 0.033, champagne, Fx.chrome, 6);
        k.box(0, 1.789, -1.231, 7.278, 0.086, 0.397, walnut, Fx.woodgrain);
        for (const d of [-1, 1])
          for (let r = 0; r < 2; r++) {
            for (let j = 0; j < 10; j++) {
              const u = (0.379 + 0.317 * j) * d,
                v = r ? 1.828 : 1.072;
              const c = inks[(j + 3 * d + r + 8) % inks.length];
              const h = 0.347 + 0.117 * sin(j * 2.171 + r);
              k.post(u, v, -1.143, 0.108, h, c, Fx.lacquer, 8);
              k.post(u, v + 0.107, -1.143, 0.11, 0.151, ivory, Fx.paint, 8);
              k.post(u, v + h, -1.143, 0.107, 0.102, c, Fx.lacquer, 8, 0.041);
              k.post(u, v + h + 0.089, -1.143, 0.043, 0.114, brass, Fx.chrome, 7);
            }
          }
        for (const z of [-1.718, -0.377, 2.387]) {
          k.post(z, 1.333, 1.304, 0.133, 0.021, champagne, Fx.chrome, 10);
          k.post(z, 1.354, 1.304, 0.019, 0.152, ivory, Fx.chrome, 6);
          k.post(z, 1.501, 1.304, 0.046, 0.157, wine, Fx.lacquer, 12, 0.166);
          k.post(z, 1.661, 1.304, 0.164, 0.011, champagne, Fx.chrome, 12);
          k.oval(z + 0.104, 1.708, 1.328, 0.139, 0.154, 0.023, 0xffaf33, Fx.paint, 9, 5);
        }
        k.local(0.714, 0, 0.172, PI, () => person(k, 179109, "stand", false, "agent"));
      }),
    -PI / 2,
  );
  g.lamp(3.003, 0, 5.84, 0xffc091, 0.421);
}
function phonograph(k: Kit) {
  k.box(0, 0.629, 0, 2.441, 1.166, 1.698, walnut, Fx.woodgrain);
  k.box(0, 0.566, 0, 2.527, 0.719, 1.731, green, Fx.panel);
  k.box(0, 1.263, 0, 2.689, 0.127, 1.851, brass, Fx.chrome);
  k.box(0, 1.358, 0, 2.776, 0.096, 1.918, walnut, Fx.woodgrain);
  for (let i = -4; i <= 4; i++) k.box(0.232 * i, 0.571, 0.886, 0.08, 0.768, 0.083, champagne, Fx.chrome);
  k.box(0, 1.604, 0, 1.712, 0.382, 1.271, green, Fx.lacquer);
  k.box(0, 1.811, 0, 1.776, 0.066, 1.341, champagne, Fx.chrome);
  k.post(0, 1.839, 0, 0.592, 0.056, iron, Fx.chrome, 24);
  k.post(0.719, 1.855, -0.319, 0.066, 0.306, brass, Fx.chrome, 9);
  k.rod([0.719, 2.141, -0.319], [0.401, 1.967, 0.271], 0.059, champagne, Fx.chrome, 8);
  k.oval(0.401, 1.978, 0.271, 0.15, 0.128, 0.157, iron, Fx.chrome);
  const p = (t: number, a: number): V => {
    const arc = t * PI * 0.41;
    const r = (0.099 + 0.847 * t ** 3.25) * (1 + 0.044 * cos(10 * a));
    return [
      -0.629 + 0.387 * t + r * cos(a),
      1.747 + 1.267 * sin(arc) - r * sin(a) * sin(arc),
      -0.382 + 0.951 * (1 - cos(arc)) + r * sin(a) * cos(arc),
    ];
  };
  k.sheet(
    40,
    16,
    (u, v) => p(v, TAU * u),
    (u, v) => tone(v < 0.521 ? brass : champagne, 0.881 + 0.123 * cos(10 * TAU * u)),
    Fx.bronze,
    2,
  );
  for (let i = 0; i < 40; i++) {
    const a = (TAU * i) / 40;
    k.rod(p(1, a), p(1, a + TAU / 40), 0.029, champagne, Fx.chrome, 6, 0.029, false);
    if (i % 4) continue;
    for (let j = 0; j < 7; j++) k.rod(p(j / 7, a), p((j + 1) / 7, a), 0.016, brass, Fx.chrome, 5, 0.016, false);
  }
}
function record(g: Grounds) {
  const x = -3.832,
    z = 7.619;
  g.solid(x, z, 1.978, 2.778, 2.717);
  g.detail(x, z, 147, phonograph, PI / 2);
  g.lamp(x, z, 5.802, 0xffb24c, 0.416);
  const k = new Kit();
  k.post(0, 0, 0, 0.581, 0.036, 0x141620, Fx.chrome, 32);
  k.post(0, 0.036, 0, 0.22, 0.003, wine, Fx.lacquer, 23);
  k.post(0, 0.038, 0, 0.047, 0.057, champagne, Fx.chrome, 8);
  for (let i = 0; i < 5; i++) k.flat(0, 0.049, 0.091 + 0.017 * i, 0.221 - i * 0.027, 0.01, cream);
  k.flat(0.361, 0.043, 0, 0.266, 0.073, 0x584742);
  const disc = k.mesh(g.s.view.material);
  disc.position.set(g.x + x, 1.892, g.z + z);
  g.s.view.scene.add(disc);
  return (time: number) => {
    disc.visible = g.s.view.camera.position.distanceToSquared(disc.position) < 76 ** 2;
    if (disc.visible) disc.rotation.y = (-time * TAU * 78) / 60;
  };
}

export function oceanSalon(g: Grounds) {
  g.draw(ceiling);
  doors(g);
  windows(g);
  booths(g);
  bar(g);
  for (const z of [-8, 0, 8]) g.lamp(0, z, 10.78, opal, 0.388);
  return record(g);
}
