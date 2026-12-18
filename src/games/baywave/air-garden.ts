import { cloudCabin } from "./cloud-cabin";
import { Grounds } from "./grounds";
import { airfoils, fuselage } from "./cloudliner";
import { raisedLetters } from "./raised-letters";
import { Fx, type Kit } from "./kit";
import { cream, iron, type Scenery } from "./scenery";
import { walkway, bordersRoute, type Track } from "./landscape";
import { cloudliner } from "./map";

const gold = 0xffb434;

const navy = 0x153b56,
  blue = 0x185f87,
  aqua = 0x169b9b,
  maroon = 0xb64832;
function model(k: Kit) {
  k.oval(0, 0, 0, 4.613, 0.469, 0.496, cream, Fx.lacquer, 17, 8);
  k.box(0, 0.11, 0, 0.721, 0.074, 4.161, aqua, Fx.lacquer);
  k.box(1.76, 0.22, 0, 0.57, 0.755, 0.059, blue, Fx.panel, 0, 0, -0.44);
  k.box(1.71, 0.11, 0, 0.409, 0.064, 1.702, gold, Fx.chrome);
  k.oval(-1.849, 0.103, 0, 0.659, 0.118, 0.32, navy, Fx.glass, 8, 6);
  for (const d of [-1, 1]) {
    k.box(0, 0.108, 1.769 * d, 0.712, 0.089, 0.267, gold);
    k.oval(-0.251, 0.046, 0.741 * d, 0.938, 0.247, 0.238, cream, Fx.lacquer, 8, 5);
    k.oval(-0.737, 0.049, 0.741 * d, 0.117, 0.471, 0.078, navy, Fx.chrome, 6, 4, 0.571 * d);
    for (let j = -5; j <= 4; j++) k.oval(j * 0.237, 0.043, 0.217 * d, 0.078, 0.086, 0.067, blue, Fx.glass, 7, 4);
  }
}
function monolith(g: Grounds, x: number, z: number, a: number) {
  g.draw((k) =>
    k.local(x, 0, z, a, () => {
      k.box(0, 0.219, 0, 6.581, 0.429, 1.609, 0xb4775e, Fx.brick);
      k.box(0, 0.473, 0, 6.728, 0.137, 1.712, cream, Fx.cutStone);
      k.box(0, 1.251, 0, 5.897, 1.432, 0.697, navy, Fx.panel);
      k.box(0, 1.964, 0, 6.117, 0.174, 0.876, aqua, Fx.lacquer);
      k.box(0, 1.934, 0, 5.944, 0.069, 0.954, gold, Fx.lamp);
      for (const d of [-1, 1])
        k.local(0, 0, 0, d > 0 ? 0 : Math.PI, () => {
          raisedLetters(k, "CLOUDLINER", 0, 1.413, 0.407, 0.527, cream, 1.019, Fx.lamp);
          k.front(0, 0.846, 0.368, 2.884, 0.418, 0xffffff, Fx.directory + 12);
          for (const sign of [-1, 1]) {
            k.box(sign * 2.16, 0.816, 0.396, 0.981, 0.037, 0.121, gold, Fx.chrome);
            k.box(sign * 2.16, 0.932, 0.396, 1.289, 0.053, 0.117, aqua, Fx.lacquer);
          }
        });
      k.rod([0, 2.027, 0], [-0.251, 2.992, 0], 0.124, blue, Fx.panel, 9);
      k.rod([0.656, 2.026, 0], [0.177, 3.124, 0], 0.077, gold, Fx.chrome, 7);
    }),
  );
  g.detail(x, z, 127, (k) => k.local(0, 3.118, 0, 0.172, () => model(k)), a);
  g.solid(x, z, 6.603, 1.717, 2.289);
  g.lamp(x, z, 11.678, 0xffcf79, 0.681);
}
function exhibition(g: Grounds) {
  const { PI } = Math;
  monolith(g, 0, 29.115, 0);
  monolith(g, 0, -21.935, PI);
  for (const d of [-1, 1]) {
    g.lamp(-5.671, 8.441 * d, 12.492, 0xffc46d, 0.527);
    g.lamp(1.046, 17.349 * d, 10.447, 0xffbb70, 0.689);
    g.guest(-6.875, 5.751 * d, 1.591);
    g.planter(-0.248, 4.278 * d, 12.651, 1.216, blue, true);
    g.planter(2.718, d * 14.189, 1.556, 8.241, maroon, true);
    for (let i = -1; i <= 1; i++) {
      const u = i * 3.047;
      g.seat(1.271, d * 14.182 + u, -PI / 2);
      if (i === d || i === 0) g.sitter(1.201, d * 14.182 + u - 0.239, -PI / 2);
    }
    g.draw((k) => {
      k.flat(-5.731, 0.068, 8.424 * d, 1.491, 5.715, navy, Fx.rubber);
      for (const p of [-1, 1]) {
        const x = -5.731 + 0.794 * p;
        for (const side of [-1, 1]) {
          const z = 8.424 * d + 2.819 * side;
          k.post(x, 0.02, z, 0.13, 1.115, blue, Fx.panel, 7, 0.083);
          k.post(x, 0.116, z, 0.202, 0.22, maroon, Fx.lacquer, 7, 0.172);
          k.oval(x, 1.123, z, 0.285, 0.287, 0.292, gold, Fx.lamp, 8, 5);
        }
        k.box(x, 0.886, 8.424 * d, 0.079, 0.081, 5.652, cream, Fx.chrome);
        k.box(x, 0.39, 8.424 * d, 0.069, 0.076, 5.629, aqua, Fx.paint);
        k.box(-5.731, 0.89, 8.424 * d + p * 2.819, 1.659, 0.071, 0.094, gold, Fx.chrome);
        k.box(-5.731, 0.393, 8.424 * d + p * 2.819, 1.659, 0.077, 0.068, aqua, Fx.paint);
        k.post(0.174 + 1.131 * p, 0.061, d * 6.361, 0.191, 4.473, blue, Fx.panel, 9);
        k.rod([0.174 + 1.131 * p, 0.089, d * 6.361], [0.174 - 1.131 * p, 4.566, d * 6.361], 0.106, iron, Fx.chrome, 7);
        k.post(0.174 + 1.131 * p, 0.061, d * 6.361, 0.424, 0.368, maroon, Fx.brick, 10);
      }
      k.box(-5.731, 0.247, 8.424 * d, 1.293, 0.459, 5.354, 0x9c7a6e, Fx.brick);
      for (let j = -2; j <= 2; j++) {
        const z = 8.424 * d + 1.04 * j;
        k.post(-5.731, 0.497, z, 0.152, 0.116, gold, Fx.lamp, 9);
      }
      k.box(18.538, 0.356, d * 4.495, 3.143, 0.614, 1.45, maroon, Fx.brick);
      k.box(18.538, 0.691, d * 4.495, 3.251, 0.081, 1.521, cream);
      k.rod([17.411, 0.721, 4.481 * d], [19.763, 3.931, 4.483 * d], 0.129, blue, Fx.panel);
      k.rod([19.763, 0.721, 4.481 * d], [18.109, 3.931, 4.483 * d], 0.136, blue, Fx.panel);
    });
    g.solid(-5.731, 8.421 * d, 1.771, 5.952, 1.166);
    g.solid(0.174, 6.361 * d, 2.994, 0.73, 4.577);
    g.solid(18.538, d * 4.489, 3.241, 1.549, 4.081);
    g.post(13.565, d * 6.211, blue, 0xffcf88);
    g.post(-13.438, d * 6.23, blue, 0xffcf88);
    g.post(-21.951, d * 4.267, navy, 0xffbe73, 3.481);
    g.seat(-17.416, d * 6.768, d > 0 ? PI : 0);
    if (d === -1) g.sitter(-17.383, d * 6.732, 0);
    g.seat(18.018, d * 7.521, d === 1 ? 0 : PI);
    g.seat(d * 5.262, 28.148, 0);
  }
  g.planter(-22.387, 0, 1.114, 5.771, maroon, true);
  g.lamp(-19.589, 0, 12.121, 0xffbd71, 0.519);
}
function flanks(g: Grounds, paths: Track[]) {
  for (const [x, z, n] of [
    [12.39, -29.571, 3],
    [17.161, -27.581, 1],
    [20.81, -29.12, 6],
    [23.494, -23.695, 2],
    [-17.117, -28.079, 0],
    [-19.874, -26.64, 3],
    [-21.931, -27.479, 4],
    [17.489, -12.84, 1],
    [21.253, -10.284, 2],
    [23.872, -12.611, 6],
    [-14.24, -14.572, 3],
    [-17.436, -17.115, 1],
    [-19.913, -11.715, 4],
    [15.783, 10.359, 1],
    [18.391, 10.771, 2],
    [22.349, 9.927, 5],
    [-23.412, 6.815, 0],
    [-20.632, 10.974, 3],
    [-17.512, 12.742, 6],
    [-16.478, 16.112, 2],
    [-6.171, 24.291, 1],
    [-5.992, 32.582, 4],
    [-4.596, 35.111, 2],
    [-1.22, 36.811, 4],
    [4.143, 35.473, 0],
    [8.475, 32.184, 3],
    [10.247, 35.123, 1],
    [11.591, 25.419, 6],
    [16.738, 22.684, 4],
    [20.146, 24.411, 1],
    [23.323, 21.524, 4],
    [19.813, 28.216, 2],
    [6.362, 43.779, 1],
    [2.384, 41.122, 3],
    [-3.693, 44.973, 2],
  ]) {
    if (paths.some((t) => bordersRoute(t, g.x + x, g.z + z, 1.391))) continue;
    g.tree(x, z, 5.919 + Math.abs(Math.sin(x * 2.176)) * 3.401, n);
  }
  for (const d of [-1, 1]) {
    g.post(7.743 * d, 31.719, navy, 0xffc983);
    g.seat(d * 5.641, -21.916, Math.PI);
    g.post(7.311 * d, -21.711, blue, 0xffbb72);
  }
}
function forecourt(g: Grounds, paths: Track[]) {
  const link = (p: number[][], w: number, h: number, c: number, fx = Fx.tile) => {
    paths.push(walkway(g.s, p, w, fx, c, h));
  };
  for (const [a, b, p, q] of [
    [825.6, -641.244, 818, -591.621],
    [846.4, -643.09, 861.997, -568.748],
  ]) {
    link(
      [
        [a, b],
        [a, -634.279],
        [a, -619.421],
        [a, -605.348],
        [a, -599.671],
      ],
      3.412,
      0.052,
      0xeac7a1,
    );
    link(
      [
        [a, -599.671],
        ...(a < 836
          ? [[824.687, -596.713]]
          : [
              [847.923, -584.731],
              [852.369, -574.711],
            ]),
        [p, q],
      ],
      3.412,
      0.056,
      0xe6bc8f,
    );
  }
  link(
    [
      [800.198, -616.563],
      [808.726, -624.343],
      [825.6, -633.211],
    ],
    3.65,
    0.059,
    0x9bbb9d,
  );
  link(
    [
      [846.4, -633.313],
      [856.438, -626.644],
      [864.295, -619.866],
    ],
    3.594,
    0.059,
    0x9bbb9d,
  );
  link(
    [
      [825.6, -636.631],
      [835.493, -637.066],
      [846.4, -636.631],
    ],
    3.563,
    0.064,
    0xc6825c,
    Fx.cobble,
  );
  link(
    [
      [825.6, -599.671],
      [834.671, -586.839],
      [846.829, -590.69],
    ],
    3.231,
    0.061,
    0xc9875c,
    Fx.cobble,
  );
  link(
    [
      [846.639, -591.173],
      [854.373, -595.195],
      [865.213, -598.413],
    ],
    3.251,
    0.068,
    0x9bbb9d,
  );
  link(
    [
      [825.6, -612],
      [846.4, -612],
    ],
    2.679,
    0.084,
    0x1e5e73,
    Fx.rubber,
  );
  g.draw((k) => {
    k.flat(0, 0.031, 0, 46.419, 16.126, 0xe5cfa5, Fx.tile);
    k.flat(0, 0.039, 0, 45.523, 15.992, 0xbb9e83, Fx.cobble);
    k.flat(-2.996, 0.074, 0, 31.612, 5.979, 0xbf8746, Fx.deck);
    for (const d of [-1, 1]) {
      k.flat(-0.073, 0.032, d * 14.319, 15.21, 14.047, 0xe4c496, Fx.tile);
      k.flat(-0.073, 0.047, d * 14.503, 14.675, 14.006, 0xad886d, Fx.cobble);
      k.flat(0, 0.09, d * 1.279, 19.731, 0.071, gold);
    }
  });
}
export function airGarden(s: Scenery, paths: Track[]) {
  const g = new Grounds(s, cloudliner.x, cloudliner.z);
  forecourt(g, paths);
  g.draw((k) => {
    fuselage(k);
    airfoils(k);
  });
  g.structure(-18.967, 0, 3.348, 4.526, 3.671);
  g.structure(-20.963, 0, 0.806, 2.173, 2.762);
  g.structure(14.331, 0, 3.622, 5.949, 4.726);
  g.solid(16.664, 0, 1.786, 4.191, 4.071);
  g.solid(20.106, 0, 5.628, 2.792, 3.759, 2.121);
  g.solid(-1.988, 0, 30.137, 5.861, 2.231, 3.989);
  for (const d of [-1, 1]) {
    g.structure(0, d * 3.177, 16.531, 0.469, 4.214);
    g.structure(-14.873, d * 2.965, 4.703, 0.709, 4.394);
    g.solid(-5.731, d * 8.421, 1.417, 5.304, 5.977);
    g.solid(-1.862, d * 8.421, 6.72, 2.469, 2.974, 2.172);
    g.solid(0.13, d * 11.742, 6.666, 20.13, 2.214, 4.109);
    g.solid(18.479, d * 5.436, 5.711, 7.491, 2.049, 3.401);
    for (const a of [-1, 1]) {
      g.solid(10.4 * a, d * 2.673, 4.323, 1.361, 2.021, 3.11);
      g.lamp(a * 10.4, d * 3.819, 9.471, 0xffd387, 0.611);
    }
  }
  g.lamp(0, 0, 11.213, 0xffce92, 0.841);
  exhibition(g);
  flanks(g, paths);
  cloudCabin(g);
  g.finish(686);
}
