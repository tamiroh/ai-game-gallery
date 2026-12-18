import { pot } from "./architecture";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { lawn, walkway } from "./landscape";
import { height, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";

const red = 0xc73935,
  roof = 0x28796a,
  yellow = 0xffbd38,
  blue = 0x3764aa;
const chalk = 0xffedcc,
  pine = 0x1b554f,
  metal = 0x657184,
  wood = 0x90482f,
  maple = 0xd29054;
const cream = 0xf4d8b1,
  plinth = 0xb87c56,
  amber = 0xffdc88,
  dark = 0x243a4d;
const { PI, cos, sin } = Math;

function chalkboard(k: Kit) {
  const trace = (cx: number, cy: number, r: number, tint: number) => {
    for (let j = 0; j < 24; j++) {
      const p = (i: number): V => [cx + r * cos((TAU * i) / 24), cy + r * sin((TAU * i) / 24), 0.195];
      k.rod(p(j), p(j + 1), 0.011, tint, Fx.paint, 4, 0.011, false);
    }
  };
  k.box(0, 1.863, 0, 7.388, 2.069, 0.25, maple, Fx.woodgrain);
  k.front(0, 1.865, 0.136, 7.198, 1.839, pine);
  k.box(0, 0.961, 0.166, 7.196, 0.099, 0.35, maple, Fx.woodgrain);
  raisedLetters(k, "HIBIKI", 1.537, 2.293, 0.172, 0.344, chalk, 1.194, Fx.paint);
  for (let i = 0; i < 4; i++) {
    const y = 1.91 - 0.174 * i;
    for (let j = 0; j < 8; j++) {
      const x = 0.276 + j * 0.338 + i * 0.061;
      k.rod(
        [x, y, 0.167],
        [x + 0.227 + 0.042 * sin(j * 11), y + 0.039 * cos(i + j), 0.167],
        0.016,
        j === 0 ? yellow : chalk,
        Fx.paint,
        4,
      );
    }
  }
  k.box(2.71, 1.077, 0.223, 0.37, 0.121, 0.144, dark);
  for (const j of [-1, 0, 1])
    k.rod([j * 0.191, 1.038, 0.214], [j * 0.191 + 0.123, 1.04, 0.228], 0.018, j ? chalk : yellow);
  trace(-2.884, 1.877, 0.431, yellow);
  trace(-2.884, 1.877, 0.396, yellow);
  for (let i = 1; i < 5; i++) {
    const x = -2.762 + i * 0.491,
      y = 1.419 + i * 0.214;
    trace(x, y, 0.071 + 0.031 * i, [cream, red, blue, chalk][i - 1]);
    if (i === 3) trace(x + 0.233, y + 0.209, 0.047, chalk);
    for (let j = 0; j < 4; j++) {
      const z = 1.063 + j * 0.431;
      const u = x + 0.084 * (z - 1.88) ** 2;
      k.rod([u, z, 0.17], [u + 0.018 * (z - 1.88), z + 0.116, 0.17], 0.008, cream, Fx.paint, 4);
    }
  }
}
function desk(k: Kit, i: number) {
  k.box(0, 0.823, -0.146, 1.044, 0.087, 0.696, maple, Fx.woodgrain);
  k.box(0, 0.708, -0.146, 0.938, 0.148, 0.636, wood, Fx.woodgrain);
  k.box(0, 0.501, 0.539, 0.515, 0.071, 0.442, plinth, Fx.deck);
  k.box(0, 0.89, 0.729, 0.484, 0.213, 0.066, maple, Fx.woodgrain);
  for (const d of [-1, 1]) {
    k.box(d * 0.399, 0.366, -0.168, 0.054, 0.674, 0.069, metal, Fx.chrome);
    k.box(d * 0.399, 0.077, -0.154, 0.067, 0.076, 0.625, metal, Fx.chrome);
    k.box(d * 0.216, 0.451, 0.724, 0.037, 0.889, 0.039, metal, Fx.chrome);
    k.box(d * 0.216, 0.254, 0.373, 0.038, 0.477, 0.039, metal, Fx.chrome);
    k.box(d * 0.215, 0.114, 0.541, 0.038, 0.038, 0.386, metal);
  }
  if (i % 4 === 0) return;
  k.local(0.124 * cos(i), 0.898, -0.144, i * 0.434, () => {
    k.box(0, 0, 0, 0.252, 0.046, 0.329, chalk);
    k.box(0, 0.024, 0, 0.264, 0.014, 0.332, [yellow, red, roof, blue][i % 4]);
    k.front(0, 0.032, 0.161, 0.127, 0.044, chalk);
    k.rod([-0.174, 0.006, -0.132], [-0.191, 0.006, 0.148], 0.011, red, Fx.paint, 5);
  });
}
function picture(k: Kit, j: number) {
  const sky = [0xffbd64, 0x57c6e3, 0x17356e, 0x62b9fa, 0xf59a72][j],
    sun = j === 2 ? chalk : 0xffdb34;
  const line = (x: number, y: number, x2: number, y2: number, c: number, stroke = 0.014) => {
    k.rod([x, y, 0.084], [x2, y2, 0.084], stroke, c, Fx.paint, 4);
  };
  const disk = (x: number, y: number, r: number, c: number) => {
    k.rod([x, y, 0.068], [x, y, 0.074], r, c, Fx.paint, 12);
  };
  k.front(0, 0, 0.046, 1.216, 1.796, 0xffedd1);
  k.front(0, 0, 0.052, 1.073, 1.642, sky);
  const sx = j % 2 ? -0.279 : 0.282;
  disk(sx, 0.501, 0.147, sun);
  for (let i = 0; i < 9; i++) {
    const a = (i * TAU) / 9;
    const r = 0.196 + 0.034 * sin(i * 3.744);
    line(sx + 0.16 * sin(a), 0.501 + 0.16 * cos(a), sx + r * sin(a), 0.501 + r * cos(a), sun, 0.01);
  }
  if (j === 2) {
    for (let i = 0; i < 27; i++) disk(0.435 * sin(i * 6.77), 0.737 * cos(i * 18.411), 0.009 + (i % 3) * 0.004, chalk);
    k.front(0, 0.089, 0.077, 0.229, 0.56, chalk);
    k.tri([-0.147, 0.344, 0.079], [0.147, 0.344, 0.079], [-0.013, 0.602, 0.079], red);
    k.front(0, 0.201, 0.082, 0.108, 0.116, blue);
    for (const d of [-1, 1]) {
      k.quad(
        [d * 0.101, 0.061, 0.078],
        [d * 0.234, -0.12, 0.078],
        [d * 0.234, -0.253, 0.078],
        [d * 0.101, -0.165, 0.078],
        red,
      );
      line(d * 0.064, -0.219, d * 0.112, -0.486, yellow, 0.027);
    }
    line(0, -0.218, -0.018, -0.663, 0xff8646, 0.043);
  } else {
    const sea = j === 1 || j === 4;
    k.front(0, -0.49, 0.063, 1.069, 0.652, sea ? 0x278ebf : 0x6bb357);
    if (sea) {
      k.quad(
        [-0.306, -0.211, 0.074],
        [0.238, -0.211, 0.074],
        [0.397, -0.052, 0.074],
        [-0.414, -0.049, 0.074],
        j === 1 ? red : pine,
      );
      k.tri([-0.054, -0.014, 0.076], [0.284, 0.015, 0.076], [-0.062, 0.4, 0.076], chalk);
      k.tri([-0.341, 0.024, 0.077], [-0.098, -0.015, 0.077], [-0.101, 0.311, 0.077], j === 1 ? yellow : 0xf96c4b);
      for (let i = 0; i < 12; i++) {
        const u = 0.352 * sin(i * 9.156),
          v = -0.269 - i * 0.044;
        line(u, v, u + 0.151, v + 0.013, chalk, 0.009);
      }
    } else {
      k.tri([-0.529, -0.285, 0.067], [0.517, -0.216, 0.067], [0.113, 0.465, 0.067], j === 0 ? 0x625c9a : pine);
      k.tri([-0.052, 0.271, 0.072], [0.244, 0.244, 0.072], [0.113, 0.469, 0.072], chalk);
      for (let i = 0; i < 8; i++) {
        const u = -0.448 + i * 0.123,
          v = -0.41 + 0.113 * cos(i * 7.27);
        line(u, v, u + 0.007, v - 0.233, pine);
        disk(u, v, 0.049, [chalk, red, yellow, 0xf379a2][(j + i) % 4]);
      }
    }
  }
  k.rod([0, 0.85, 0.055], [0, 0.85, 0.096], 0.036, [yellow, red, blue][j % 3], Fx.lacquer, 7);
}
function classRoom(g: Grounds) {
  const x = 9.45;
  const rows = [-2.361, 1.652, 3.47];
  g.draw((k) => {
    k.flat(x, 0.033, 0.513, 11.973, 10.841, 0xb97848, Fx.deck);
    k.box(x, 1.993, -4.847, 12.117, 3.989, 0.212, cream, Fx.panel);
    k.box(x, 0.481, -4.696, 12.117, 0.962, 0.166, plinth, Fx.deck);
    k.box(15.278, 2.033, 0.093, 0.347, 4.11, 9.842, cream, Fx.panel);
    k.box(15.251, 0.443, 0.073, 0.436, 0.876, 9.87, wood, Fx.deck);
    for (const d of [-1, 1]) {
      k.box(x + d * 3.839, 0.631, 4.82, 4.172, 1.221, 0.313, wood, Fx.deck);
      k.box(x + d * 3.839, 1.251, 4.82, 4.275, 0.079, 0.538, maple, Fx.woodgrain);
      k.box(x + d * 3.822, 3.691, 4.82, 4.251, 0.711, 0.347, cream);
      for (const a of [1.874, 4.137, 5.686]) {
        k.box(x + d * a, 2.271, 4.82, 0.138, 2.437, 0.221, wood);
      }
      k.box(3.592, 1.989, 3.713 * d, 0.287, 4.056, 2.475, cream);
      k.box(x + d * 2.761, 3.913, -0.37, 0.349, 0.099, 5.614, amber, Fx.lamp);
    }
    k.box(x, 3.551, 4.852, 3.782, 0.986, 0.384, pine);
    raisedLetters(k, "CLASS", x, 3.57, 5.064, 0.373, chalk, 1.237, Fx.lamp);
  });
  g.structure(x, -4.847, 12.117, 0.233, 9.045);
  g.structure(15.278, 0.093, 0.347, 9.842, 9.045);
  for (const d of [-1, 1]) {
    g.structure(x + d * 3.839, 4.82, 4.179, 0.313, 8.849);
    g.structure(3.592, 3.713 * d, 0.287, 2.475, 8.849);
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 3; j++) {
        const u = x + d * (2.673 + i * 1.853),
          z = rows[j];
        g.solid(u, z, 1.068, 1.446, 1.057);
      }
  }
  g.detail(x, 0, 79, (k) => {
    k.local(0, 0, -4.668, 0, () => chalkboard(k));
    for (const d of [-1, 1]) {
      for (let i = 0; i < 2; i++)
        for (let j = 0; j < 3; j++) {
          k.local(d * (2.673 + i * 1.853), 0.046, rows[j], 0, () => desk(k, 11 + 3 * i + j + 6 * d));
        }
      pot(k, d * 4.861, 1.289, 4.81, 0.779, 458 + d);
    }
    for (let j = 0; j < 5; j++) {
      const z = -3.374 + j * 1.486;
      k.local(5.608, 2.198, z, -PI / 2, () => {
        k.box(0, 0, 0, 1.305, 1.927, 0.07, maple, Fx.deck);
        picture(k, j);
      });
    }
  });
  g.lamp(x, 0, 10.513, amber, 0.723);
}
function bellTower(g: Grounds) {
  const y = 9.1,
    z = 5.851;
  g.draw((k) => {
    k.box(0, 6.987, 4.766, 6.697, 7.981, 1.53, cream, Fx.limestone);
    k.box(0, 6.02, 5.553, 5.159, 5.713, 0.261, red, Fx.brick);
    k.box(0, 5.991, 5.717, 4.641, 3.353, 0.128, cream);
    for (const d of [-1, 1]) {
      k.box(d * 2.89, 6.574, 5.582, 0.507, 8.337, 0.298, chalk);
      k.box(d * 2.81, 4.233, 5.682, 0.866, 0.507, 0.492, plinth, Fx.brick);
    }
    k.box(0, 7.601, 5.759, 5.267, 1.44, 0.273, red, Fx.brick);
    k.box(0, 10.976, 4.278, 7.213, 0.28, 3.681, pine, Fx.panel);
    k.box(0, 11.239, 4.278, 6.771, 0.232, 3.381, roof, Fx.panel);
    k.box(0, 7.103, 5.969, 5.794, 0.223, 0.387, plinth);
    k.box(0, 5.194, 5.847, 5.272, 1.664, 0.286, pine);
    raisedLetters(k, "CEDAR", 0, 5.583, 6.017, 0.503, chalk, 1.273, Fx.lamp);
    raisedLetters(k, "SCHOOL", 0, 4.902, 6.017, 0.407, chalk, 1.373, Fx.lamp);
    k.rod([0, y, z - 0.463], [0, y, z + 0.087], 1.768, roof, Fx.lacquer, 32);
    k.rod([0, y, z + 0.087], [0, y, z + 0.129], 1.606, yellow, Fx.chrome, 32);
    k.rod([0, y, z + 0.129], [0, y, z + 0.172], 1.531, 0xffedcc, Fx.lamp, 32);
    for (let i = 0; i < 60; i++) {
      const a = (i * TAU) / 60;
      k.box(
        1.36 * sin(a),
        y + 1.36 * cos(a),
        z + 0.188,
        i % 5 ? 0.031 : 0.111,
        i % 5 ? 0.088 : 0.224,
        0.038,
        pine,
        Fx.paint,
        0,
        0,
        -a,
      );
    }
    k.rod([0, y, z + 0.172], [0, y, z + 0.411], 0.126, red, Fx.lacquer, 12);
  });
  const hands = [0, 1].map((i) => {
    const k = new Kit();
    const h = i ? 1.185 : 0.783;
    k.box(0, h * 0.413, 0, i ? 0.08 : 0.142, h * 1.129, 0.053, dark);
    k.oval(0, h, 0.002, i ? 0.108 : 0.171, 0.222, 0.067, dark, Fx.paint, 8, 5);
    const mesh = g.s.view.mesh(k);
    mesh.position.set(g.x, g.base + y, g.z + z + 0.241 + 0.067 * i);
    return mesh;
  });
  return (hour: number) => {
    for (const [i, hand] of hands.entries()) {
      hand.visible = hand.position.distanceTo(g.s.view.camera.position) < 312;
      hand.rotation.z = (-TAU * hour) / (i ? 1 : 12);
    }
  };
}
function school(s: Scenery) {
  const g = new Grounds(s, -441.796, -290, 28);
  const base = 4.083;
  const width = 31.009;
  g.draw((k) => {
    k.box(0, base + 2.06, 0, width, 4.148, 10.011, cream, Fx.panel);
    k.box(-9.439, 2.092, 0, 12.124, 4.184, 10.011, cream, Fx.siding);
    k.box(-9.439, 0.457, 0, 12.144, 0.914, 10.181, plinth, Fx.brick);
    k.box(0, base + 0.197, 0, width + 0.223, 0.406, 10.421, pine, Fx.panel);
    k.box(0, 8.021, 0, width + 0.972, 0.257, 10.951, wood, Fx.panel);
    k.flat(0, 0.037, 0, 7.716, 14.632, plinth, Fx.cobble);
    for (const d of [-1, 1]) {
      k.box(0, 8.832, d * 2.828, 32.756, 0.32, 5.907, roof, Fx.roof, 0.271 * d);
      k.box(0, 7.982, d * 5.622, 32.862, 0.186, 0.213, pine, Fx.lacquer);
      k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
        k.box(0, 3.427, 5.128, 31.101, 1.048, 0.492, cream, Fx.siding);
        k.box(0, 3.992, 5.411, 32.008, 0.149, 1.674, roof, Fx.roof, 0.109);
        for (const side of [-1, 1]) {
          k.box(3.617 * side, 1.976, 5.117, 0.744, 3.89, 0.766, pine, Fx.panel);
          k.box(3.617 * side, 0.546, 5.117, 0.974, 1.091, 0.892, plinth, Fx.brick);
          k.box(3.617 * side, 3.649, 5.117, 0.923, 0.366, 0.882, wood);
          k.box(3.617 * side, 2.788, 5.618, 0.233, 0.459, 0.193, amber, Fx.lamp);
          const x = side * 9.583;
          for (const q of [0, 1]) {
            if (!q && (d < 0 || side === 1)) continue;
            const y = q ? 6.107 : 2.071;
            k.box(x, y, 5.057, 10.862, 2.084, 0.143, pine);
            k.front(x, y, 5.143, 10.681, 1.838, 0x52777d, Fx.glass);
            for (let j = -6; j <= 6; j++)
              k.box(x + j * 0.891, y, 5.166, j % 3 === 0 ? 0.107 : 0.068, 1.968, 0.126, wood);
            k.box(x, y + 0.395, 5.182, 10.751, 0.062, 0.112, wood);
            k.box(x, y - 1.07, 5.182, 11.113, 0.139, 0.466, maple, Fx.woodgrain);
          }
        }
      });
      k.local(d * 15.533, 0, 0, d * PI * 0.5, () => {
        k.tri([-5.631, 8.033, 0], [5.631, 8.033, 0], [0, 9.57, 0], cream, Fx.siding);
        for (const h of [2.253, 6.191]) k.front(0, h, 0.039, 9.623, 2.921, cream, Fx.window + 3, 3);
      });
    }
    k.box(0, 9.589, 0, 32.919, 0.272, 0.481, pine);
    k.box(-3.341, 1.889, -0.832, 0.151, 1.993, 5.473, wood, Fx.woodgrain);
    k.local(-3.25, 1.941, -0.832, PI * 0.5, () => {
      for (let j = -2; j <= 2; j++) {
        const x = j * 0.967,
          c = [red, blue, pine, roof, red][j + 2];
        k.front(x, 0, 0.011, 0.863, 1.582, 0xffecbd);
        k.front(x, 0.562, 0.016, 0.719, 0.18, c);
        for (let i = 0; i < 7; i++) {
          const y = 0.35 - i * 0.149;
          k.front(x - 0.267, y, 0.019, 0.141, 0.076, i % 2 ? c : maple);
          k.front(x + 0.048, y, 0.018, 0.288 + 0.112 * cos(j + i), 0.053, metal);
        }
        k.box(j * 0.967, 0.734, 0.043, 0.112, 0.112, 0.049, red, Fx.lacquer);
      }
    });
    for (let j = -1; j <= 1; j++) k.box(0, 3.913, j * 2.858, 1.821, 0.089, 0.322, 0xffec9c, Fx.lamp);
  });
  g.structure(-9.439, 0, 12.124, 10.04, 8.169);
  for (const side of [-1, 1]) for (const z of [-5.117, 5.117]) g.solid(3.617 * side, z, 0.93, 0.877, 8.95);
  g.lamp(0, 0.144, 11.821, amber, 0.721);
  g.planter(-10.172, 6.232, 8.881, 1.391, 0xa9604b, true);
  g.planter(10.273, -6.131, 8.877, 1.234, 0xb87556, true);
  classRoom(g);
  const hours = bellTower(g);
  g.finish(527);
  return hours;
}

function gardenPaths(s: Scenery) {
  lawn(s, -459.544, -309.973, -421.634, -214.738, 0x80ad45);
  const g = new Grounds(s, -441.796, -290, 28);
  g.draw((k) => {
    k.sheet(
      21,
      12,
      (u, v) => {
        const x = 35.161 * (u - 0.5),
          z = 39.837 + 55.644 * (0.5 - v);
        return [x, height(g.x + x, g.z + z) - g.base + 0.026, z];
      },
      () => 0xd5ad72,
      Fx.sand,
      1,
    );
    k.flat(-0.328, 0.027, 6.213, 32.727, 4.414, 0xb3734e, Fx.cobble);
    k.flat(-0.328, 0.027, -6.211, 32.822, 4.418, 0xb3734e, Fx.cobble);
  });
  walkway(
    s,
    [
      [-441.78, -327.322],
      [-441.796, -311.1],
      [-441.796, -296],
      [-441.796, -274.16],
      [-441.796, -261],
      [-441.796, -234.63],
      [-440.8, -216.31],
      [-440.8, -196.837],
    ],
    3.342,
    Fx.tile,
    0xd09651,
    0.05,
  );
  walkway(
    s,
    [
      [-483, -262.389],
      [-466, -262.358],
      [-441.796, -261.837],
      [-411.43, -262.027],
      [-383.371, -262.523],
    ],
    4.271,
    Fx.tile,
    0xc58653,
    0.061,
  );
  walkway(
    s,
    [
      [-483, -283.237],
      [-467.578, -282.621],
      [-458.661, -280.691],
      [-441.796, -279.71],
      [-432.374, -279.761],
      [-426.774, -280.826],
      [-423.493, -283.623],
      [-420.75, -288.477],
      [-416.737, -291.921],
      [-401.701, -292.467],
      [-384, -293.061],
    ],
    3.613,
    Fx.tile,
    0xc58b56,
    0.058,
  );
  walkway(
    s,
    [
      [-432.346, -290.09],
      [-432.346, -284.55],
      [-432.346, -279.71],
    ],
    2.671,
    Fx.deck,
    0xbe804b,
    0.066,
  );
  walkway(
    s,
    [
      [-422.011, -327.378],
      [-422.049, -312.064],
      [-421.071, -298.073],
      [-420.464, -284.82],
      [-419.966, -262.386],
      [-420.82, -238.1],
      [-421.765, -222.929],
      [-422.943, -212.17],
      [-422.943, -196.416],
    ],
    3.337,
    Fx.tile,
    0xe7b574,
    0.046,
  );
  s.flush(429);
  for (const d of [-1, 1]) {
    g.post(17.791 * d, d > 0 ? -4.433 : 1.744, dark);
    g.post(d * 11.511, 13.971, pine);
    g.post(d * 7.737, -9.488, pine);
    g.tree(14.052 * d, -10.13, 8.437, 4);
    g.tree(8.114 * d, -16.863, 7.837, 4);
    g.tree(14.513 * d, -16.667, 7.785, 2);
    g.tree(14.721 * d, 15.984, 8.124, 4);
    g.tree(6.337 * d, 15.631, 7.979, 4);
    g.seat(8.916 * d, 14.832);
    g.sitter(8.916 * d, 14.832);
    g.post(10.492 * d, 24.516, dark);
    g.guest(4.004 * d, 13.63, 0.714 * d);
  }
  for (const z of [21, 35, 48, 61, 72.15]) {
    g.tree(-18.56, z, 8.671, 1);
    g.tree(z > 70 ? 16.433 : 18.286, z, 8.681, 2);
    if (z < 27) continue;
    g.seat(16.946, z - 1.431, -PI / 2);
    g.seat(-16.869, z + 1.366, PI / 2);
    if (z !== 61) g.sitter(16.946, z - 1.433, -PI / 2);
    g.sitter(-16.869, z + 1.358, PI / 2);
  }
  for (const x of [-12.918, -6.671, 6.821, 12.39]) g.tree(x, 71.774, 8.791, 4);
  g.finish(383);
}
export function schoolyard(s: Scenery) {
  gardenPaths(s);
  return school(s);
}
