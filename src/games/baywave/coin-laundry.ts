import { pot } from "./architecture";
import { Grounds } from "./grounds";
import { Fx, Kit } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";

const mint = 0x45bfa8,
  teal = 0x0b6464,
  night = 0x1c3851,
  berry = 0xeb4e58;
const white = 0xfff5d4,
  steel = 0xadbbb6,
  sky = 0x2585b4,
  amber = 0xffb738,
  pink = 0xf2a7a0;
const { cos, sin, PI } = Math;
const colors = [amber, sky, pink, 0x9166ba, berry, mint];

function hamper(k: Kit, x: number, y: number, z: number, c: number) {
  k.box(x, y + 0.071, z, 0.932, 0.141, 0.683, c, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(x, y + 0.44, z + d * 0.328, 1.072, 0.098, 0.055, c);
    k.box(x + d * 0.496, y + 0.44, z, 0.061, 0.091, 0.686, c);
    for (let i = -4; i <= 4; i++) {
      const u = i * 0.111;
      k.rod([x + u * 0.944, y + 0.12, z + d * 0.316], [x + u, y + 0.441, z + d * 0.326], 0.028, c, Fx.paint, 5);
    }
    k.box(x + d * 0.451, y + 0.272, z, 0.094, 0.367, 0.643, c, Fx.panel, 0, 0, -d * 0.214);
  }
  for (let i = 0; i < 6; i++) {
    k.oval(
      x + 0.246 * sin(2 * i),
      y + 0.191 + i * 0.058,
      z + 0.114 * cos(i * 8),
      0.543,
      0.196,
      0.411,
      colors[i],
      Fx.silk,
      8,
      5,
      0,
      i * 0.374,
      0.177,
    );
  }
}
function stack(k: Kit, x: number, y: number, z: number, seed: number) {
  for (let j = 0; j < 3; j++) {
    const c = j === 1 ? white : colors[(seed * 3 + j) % 6];
    k.oval(x, y + 0.091 + j * 0.16, z, 0.843, 0.189, 0.593, c, Fx.silk, 10, 7, 0, 0.163 * j, 0, 0.419);
    k.oval(
      x + 0.171,
      y + 0.087 + j * 0.16,
      z + 0.181,
      0.114,
      0.201,
      0.269,
      white,
      Fx.silk,
      8,
      5,
      0,
      0.162 * j,
      0,
      0.32,
    );
  }
}
function drum(k: Kit, seed: number) {
  for (let j = 0; j < 4; j++) {
    const a = (j * TAU) / 4;
    k.oval(0.203 * sin(a), 0.203 * cos(a), 0, 0.433, 0.337, 0.127, colors[(seed + j) % 6], Fx.silk, 9, 5, 0, 0, -a);
    k.oval(0.131 * sin(a + 0.483), 0.131 * cos(a + 0.483), 0.019, 0.281, 0.233, 0.088, white, Fx.silk, 7, 5);
  }
  for (let j = 0; j < 9; j++) {
    const a = (TAU * j) / 9;
    const r = j % 2 ? 0.342 : 0.396;
    k.oval(sin(a) * r, cos(a) * r, 0.062, 0.059, 0.076, 0.05, 0x9fcddd, Fx.lacquer, 6, 4);
  }
}
function machine(k: Kit, c: number, open: boolean, detail: boolean) {
  if (!detail) {
    k.box(0, 1.341, 0, 1.679, 2.639, 1.246, c, Fx.panel);
    k.box(0, 0.176, 0.342, 1.622, 0.217, 0.748, teal, Fx.panel);
    k.box(0, 2.412, 0.642, 1.566, 0.373, 0.102, night);
    for (const y of [0.754, 1.797]) {
      k.rod([0, y, 0.613], [0, y, 0.687], 0.523, sky, Fx.lacquer, 20);
      k.rod([0, y, 0.687], [0, y, 0.751], 0.488, steel, Fx.chrome, 20);
      k.rod([0, y, 0.751], [0, y, 0.78], 0.429, night, Fx.paint, 20);
    }
    return;
  }
  k.box(0, 1.264, 0.641, 1.667, 0.022, 0.084, teal);
  k.box(-0.516, 2.428, 0.712, 0.328, 0.18, 0.041, open ? mint : 0xffa240, Fx.lamp);
  k.box(-0.516, 2.423, 0.738, 0.207, 0.086, 0.024, night);
  for (const i of [-1, 0, 1]) {
    k.box(i * 0.069 - 0.514, 2.431, 0.763, 0.039, 0.074, 0.035, 0xa6f9ce, Fx.lamp);
    k.rod([i * 0.138 - 0.051, 2.438, 0.694], [i * 0.138 - 0.051, 2.438, 0.75], 0.044, i ? white : berry, Fx.lacquer);
  }
  k.rod([0.338, 2.429, 0.692], [0.338, 2.429, 0.776], 0.117, steel, Fx.chrome, 12);
  k.box(0.356, 2.468, 0.785, 0.018, 0.072, 0.017, berry);
  k.box(0.613, 2.429, 0.722, 0.129, 0.259, 0.082, steel);
  k.box(0.609, 2.429, 0.767, 0.034, 0.149, 0.019, night);
  for (const y of [0.754, 1.797]) {
    k.box(0.499, y, 0.784, 0.068, 0.273, 0.08, white, Fx.lacquer);
    for (let j = 0; j < 3; j++) k.box(-0.672, y + 0.062 * j - 0.058, 0.632, 0.146, 0.026, 0.026, teal);
    for (const d of [-1, 1])
      k.rod([0.161, d * 0.303 + y, 0.886], [0.316, d * 0.141 + y, 0.886], 0.011, white, Fx.paint, 5);
    if (!open) k.rod([0, y, 0.78], [0, y, 0.802], 0.354, 0x376584, Fx.glass, 16);
  }
}
function machines(g: Grounds) {
  const moving: { mesh: import("three").Mesh; speed: number; phase: number }[] = [];
  for (const d of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const x = d * (2.926 + i * 1.697),
        z = -4.424;
      const open = i === (d < 0 ? 0 : 2) || i === 1;
      const c = (i + (d > 0 ? 1 : 0)) % 2 ? 0x93ebce : white;
      g.draw((k) => k.local(x, 0, z, 0, () => machine(k, c, open, false)));
      g.detail(x, z, 46, (k) => machine(k, c, open, true));
      if (!open) continue;
      const row = i === 1 ? 0 : 1;
      const k = new Kit();
      drum(k, i + 2 + d);
      const mesh = g.s.view.mesh(k);
      mesh.position.set(g.x + x, g.base + (row ? 1.797 : 0.754), g.z + z + 0.812);
      moving.push({ mesh, speed: (1.778 + 0.538 * i) * d, phase: 4.541 * x });
    }
    const x = d * 5.428;
    g.solid(x, -4.326, 6.803, 1.672, 2.696);
    g.draw((k) => {
      k.box(x, 2.843, -4.328, 6.846, 0.284, 1.597, teal, Fx.panel);
      k.box(x, 3.216, -4.328, 6.817, 0.508, 1.398, d < 0 ? mint : berry);
      raisedLetters(k, d < 0 ? "WASH" : "DRY", x, 3.188, -3.601, 0.327, white, 1.261, Fx.lamp);
    });
  }
  return (time: number) => {
    for (const { mesh, speed, phase } of moving) {
      mesh.visible = mesh.position.distanceToSquared(g.s.view.camera.position) < 63 * 63;
      if (mesh.visible) mesh.rotation.z = time * speed + 1.296 * sin(time * 1.37 + phase);
    }
  };
}

function marquee(k: Kit) {
  k.box(0, 4.856, 5.516, 19.728, 0.516, 0.632, teal, Fx.panel);
  k.box(0, 5.18, 5.761, 19.704, 0.138, 0.513, white, Fx.lacquer);
  k.box(0, 5.327, 5.716, 19.766, 0.144, 0.816, berry, Fx.lacquer);
  k.box(0, 5.842, 5.813, 13.784, 1.881, 0.376, teal, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0, 5.871 + d * 0.877, 6.013, 13.796, 0.071, 0.071, white, Fx.lamp);
    k.box(6.892 * d, 5.873, 6.013, 0.074, 1.84, 0.071, white, Fx.lamp);
    k.rod([d * 5.773, 5.868, 5.934], [d * 5.773, 5.868, 6.076], 0.579, berry, Fx.lacquer, 16);
    k.rod([d * 5.773, 5.868, 6.076], [d * 5.773, 5.868, 6.127], 0.444, white, Fx.lamp, 20);
    for (let j = 0; j < 3; j++) {
      k.oval(
        d * (5.771 - 0.196 * sin(j * 4.62)),
        5.746 + 0.154 * j,
        6.144,
        0.182 + 0.072 * j,
        0.169 + 0.077 * j,
        0.062,
        mint,
        Fx.lacquer,
        10,
        6,
      );
    }
  }
  raisedLetters(k, "COIN LAUNDRY", 0, 5.83, 6.04, 0.813, white, 1.004, Fx.lamp);
  for (let j = -15; j <= 15; j++) {
    const c = j % 2 ? mint : white;
    k.box(0.623 * j, 4.302, 6.196, 0.618, 0.127, 1.778, c, Fx.panel, 0.187);
    k.box(0.623 * j, 4.041, 7.041, 0.616, 0.319, 0.071, c);
  }
}
function shell(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.034, 0, 19.32, 11.113, 0xbcd3c2, Fx.tile);
    k.box(0, 4.721, 0, 19.832, 0.418, 11.337, white, Fx.panel);
    k.box(0, 4.969, 0, 19.876, 0.197, 11.432, mint, Fx.panel);
    k.box(0, 5.064, 0, 19.444, 0.132, 11.166, teal, Fx.roof);
    k.box(0, 3.964, -5.262, 19.173, 1.222, 0.342, teal);
    for (const d of [-1, 1]) {
      const x = 5.794 * d;
      k.box(x, 2.041, -5.291, 7.693, 4.168, 0.461, mint, Fx.panel);
      k.box(x, 0.721, -5.514, 7.732, 1.352, 0.171, teal, Fx.brick);
      k.box(x, 4.096, 5.291, 7.757, 1.253, 0.349, mint, Fx.panel);
      k.box(x, 0.456, 5.262, 7.818, 0.882, 0.267, teal, Fx.brick);
      k.box(x, 0.981, 5.269, 7.859, 0.213, 0.557, white);
      k.box(x, 3.511, 5.277, 7.75, 0.185, 0.213, teal, Fx.panel);
      for (let j = -2; j <= 2; j++) k.box(x + j * 1.821, 2.217, 5.336, 0.104, 2.916, 0.132, white, Fx.chrome);
      for (const q of [-1, 1]) {
        k.box(9.437 * d, 1.98, q * 3.531, 0.371, 3.912, 3.422, mint, Fx.panel);
        k.box(9.437 * d, 0.561, q * 3.531, 0.476, 1.123, 3.462, teal, Fx.brick);
        k.box(d * 1.991, 1.924, 5.301 * q, 0.27, 3.889, 0.482, teal);
        k.box(d * 2.009, 2.387, 5.443 * q, 0.103, 1.739, 0.312, white, Fx.chrome);
        k.box(d * 8.253, 2.138, q * 5.114, 0.138, 4.292, 0.191, teal);
      }
      k.box(d * 9.447, 4.002, 0, 0.411, 1.142, 10.779, teal, Fx.panel);
      k.box(d * 9.449, 3.548, 0, 0.679, 0.14, 4.178, white);
      k.box(x, 4.466, -0.533, 0.412, 0.119, 7.528, white, Fx.lamp);
      k.local(d * 9.693, 3.981, 0, d * PI * 0.5, () => {
        raisedLetters(k, "SOAP", 0, 0, 0, 0.342, white, 1.182, Fx.lamp);
        for (let j = 0; j < 3; j++) k.oval(-1.322 + 0.659 * j, 0.363, 0, 0.431, 0.431, 0.118, white, Fx.chrome);
      });
    }
    k.box(0, 3.947, 5.271, 4.221, 0.942, 0.418, berry);
    raisedLetters(k, "OPEN", 0, 3.727, 5.589, 0.354, white, 1.14, Fx.lamp);
    k.box(0, 4.436, 0, 0.403, 0.106, 9.842, white, Fx.lamp);
    k.box(0, 3.421, -5.247, 4.003, 0.132, 0.989, teal);
    k.box(0, 3.894, -5.513, 6.331, 0.884, 0.183, teal, Fx.panel);
    k.local(0, 3.873, -5.653, PI, () => {
      raisedLetters(k, "LAUNDRY", 0, 0, 0, 0.566, white, 1.212, Fx.lamp);
      k.box(0, 0.633, 0.113, 19.718, 0.177, 0.622, berry, Fx.lacquer);
    });
    marquee(k);
  });
  for (const d of [-1, 1]) {
    const x = 5.803 * d;
    for (const q of [-1, 1]) {
      g.structure(x, q * 5.281, 7.882, 0.39, 4.937);
      g.structure(d * 9.437, q * 3.531, 0.396, 3.492, 4.927);
    }
    g.lamp(d * 5.437, -2.733, 9.131, 0xffe4b5, 0.526);
  }
  g.lamp(0, 5.976, 12.647, 0x97f8de, 0.803);
}

function coinBox(k: Kit) {
  k.box(0, 1.361, 0, 1.731, 2.621, 0.83, berry, Fx.lacquer);
  k.box(0, 1.081, 0.416, 1.546, 1.838, 0.092, white, Fx.panel);
  k.box(0, 1.63, 0.482, 1.182, 0.386, 0.101, night);
  k.box(-0.263, 1.63, 0.543, 0.478, 0.157, 0.077, teal, Fx.lamp);
  k.box(0.301, 1.621, 0.533, 0.418, 0.091, 0.064, steel);
  k.box(0, 0.686, 0.529, 0.976, 0.431, 0.229, teal);
  k.box(0, 0.659, 0.609, 0.821, 0.148, 0.092, night);
  raisedLetters(k, "CHANGE", 0, 2.293, 0.437, 0.202, white, 1.173, Fx.lamp);
  for (let j = -2; j <= 2; j++)
    k.rod([j * 0.234, 1.24, 0.474], [j * 0.234, 1.24, 0.549], 0.068, j === 1 ? amber : mint, Fx.lamp);
}
function laundryRoom(g: Grounds) {
  g.detail(0, 0, 61, (k) => {
    k.local(-8.529, 0, 3.18, PI * 0.5, () => coinBox(k));
    k.box(5.872, 0.99, 3.684, 4.717, 0.154, 1.304, 0xeaa66f, Fx.woodgrain);
    for (const d of [-1, 1]) {
      k.box(5.872 + d * 2.103, 0.484, 3.684, 0.236, 0.929, 1.254, teal, Fx.panel);
      k.box(8.174 * d, 5.701, -1.402, 1.883, 1.102, 1.626, steel, Fx.panel);
      k.post(8.174 * d, 6.252, -1.402, 0.641, 0.078, night, Fx.mesh, 16);
      for (let j = -3; j <= 3; j++) {
        k.box(d * 8.174 + j * 0.176, 5.794, -0.586, 0.088, 0.61, 0.052, teal);
      }
      pot(k, d * 2.986, 1.094, 5.261, 0.871, d + 18);
      k.local(0, 0, 0, d < 0 ? PI : 0, () => {
        for (const q of [-1, 1]) {
          const x = 9.644 * q;
          k.box(x, 2.216, 3.831, 0.048, 1.942, 1.741, white);
          k.local(x + q * 0.046, 2.181, 3.831, (q * PI) / 2, () => {
            k.front(0, 0, 0, 1.588, 1.798, sky);
            for (let j = 0; j < 5; j++)
              k.oval(
                0.419 * sin(4 * j),
                0.304 * (j - 2),
                0.036,
                0.343,
                0.342,
                0.077,
                j % 2 === 1 ? white : mint,
                Fx.lacquer,
              );
          });
        }
      });
    }
    stack(k, 7.362, 1.062, 3.418, 2);
    hamper(k, 4.564, 1.063, 3.639, berry);
    hamper(k, -2.78, 0.026, -2.755, sky);
    stack(k, 6.263, 1.062, 3.829, 4);
    for (let j = 0; j < 4; j++) {
      const x = 8.742,
        z = -2.394 - j * 0.555;
      k.box(x, 1.063, z, 0.551, 2.037, 0.559, teal, Fx.panel);
      for (let i = 0; i < 3; i++) {
        k.box(x - 0.087, 0.503 + i * 0.596, z, 0.462, 0.487, 0.469, white, Fx.panel);
        k.box(x - 0.324, 0.514 + i * 0.596, z, 0.056, 0.146, 0.171, berry);
      }
    }
  });
  g.seat(-5.731, 4.181, PI);
  g.sitter(-5.771, 4.164, PI, 0.58);
  g.guest(5.869, 2.344, PI);
  g.solid(-8.529, 3.18, 0.922, 1.731, 2.643);
  g.solid(5.872, 3.684, 4.719, 1.336, 1.389);
  g.solid(-2.78, -2.755, 0.932, 0.686, 0.548);
  g.solid(8.742, -3.285, 0.578, 2.231, 2.073);
}

export function coinLaundry(s: Scenery) {
  const g = new Grounds(s, -440, -126.191, 28);
  shell(g);
  const rotate = machines(g);
  laundryRoom(g);
  g.finish(387);
  return rotate;
}
