import { Fx, Kit } from "./kit";
import { cream, iron } from "./scenery";
import { raisedLetters } from "./raised-letters";
import type { Grounds } from "./grounds";
import { smooth } from "./map";
const { PI, sin } = Math;
const green = 0x184737,
  red = 0xd53c2b,
  gold = 0xe99c29,
  shade = 0x132738,
  oak = 0x995624;
function lever(k: Kit, i: number) {
  const a = (((i * 11) % 8) - 3.5) * 0.147;
  const c = [red, green, 0x1952a1, red, gold, iron, cream, red][i % 8];
  const x = (i - 6.5) * 0.451;
  k.box(x, 0.471, 0, 0.342, 0.127, 1.217, shade, Fx.panel);
  k.rod([x, 0.528, 0.058], [x, 1.357, 0.058 - 0.791 * sin(a)], 0.091, c, Fx.lacquer, 7, 0.04);
  k.rod([x, 1.268, 0.058 - 0.693 * sin(a)], [x, 1.571, 0.058 - 1.006 * sin(a)], 0.042, iron, Fx.chrome, 8);
  k.rod([x, 1.455, 0.058 - 0.886 * sin(a)], [x, 1.626, 0.058 - 1.047 * sin(a)], 0.064, c, Fx.lacquer, 9);
  k.box(x, 0.761, 0.061 - 0.171 * sin(a), 0.224, 0.241, 0.081, cream, Fx.panel, a);
  k.box(x, 0.793, 0.137 - 0.171 * sin(a), 0.082, 0.122, 0.086, shade, Fx.panel, a);
}
function posts(g: Grounds, x: number, z: number, d: number) {
  g.draw((k) => {
    k.box(x, 0.397, z, 1.631, 0.802, 1.557, 0x868283, Fx.concrete);
    k.post(x, 0.727, z, 0.303, 5.857, green, Fx.panel, 9, 0.189);
    k.post(x, 0.743, z, 0.523, 0.429, iron, Fx.chrome, 11, 0.307);
    for (let i = 0; i < 4; i++) k.post(x, 1.168 + i * 0.574, z, 0.327 - i * 0.013, 0.276, cream, Fx.lacquer, 8);
    for (const n of [-1, 1]) k.post(x + 0.309 * n, 0.55, z + 0.439, 0.041, 5.119, iron, Fx.chrome, 7);
    for (let i = 0; i < 14; i++) k.box(x, 0.881 + 0.326 * i, z + 0.441, 0.691, 0.044, 0.056, iron);
    k.box(x, 5.191, z + 0.376, 1.282, 0.142, 0.974, green, Fx.panel);
    k.rod([x, 6.312, z - 0.396], [x, 6.312, z + 0.337], 0.404, shade, Fx.panel, 11);
    k.rod([x, 6.312, z - 0.44], [x, 6.312, z + 0.367], 0.274, gold, Fx.chrome, 12);
    k.post(x, 6.651, z, 0.229, 0.486, cream, Fx.lamp, 12);
    k.post(x, 7.099, z, 0.239, 0.231, shade, Fx.panel, 11, 0.072);
  });
  g.solid(x, z, 1.642, 1.6, 6.897);
  const k = new Kit();
  k.box(1.884 * d, 0, 0, 3.88, 0.58, 0.153, red, Fx.lacquer);
  k.box(3.034 * d, 0, 0, 0.608, 0.588, 0.173, cream, Fx.white);
  k.rod([0, 0, -0.123], [0, 0, 0.129], 0.393, shade, Fx.panel, 11);
  k.rod([0, 0, -0.166], [0, 0, 0.176], 0.214, gold, Fx.chrome, 11);
  k.rod([0, 0, 0], [-0.747 * d, 0, 0], 0.11, shade, Fx.panel, 7);
  k.box(-0.836 * d, 0, 0, 0.481, 0.884, 0.184, shade, Fx.panel);
  for (const n of [-1, 1]) {
    k.rod(
      [-0.857 * d, 0.214 * n, -0.132],
      [-0.857 * d, 0.214 * n, 0.132],
      0.172,
      n === 1 ? 0x612417 : 0x163e34,
      Fx.glass,
      12,
    );
  }
  const arm = g.s.view.mesh(k);
  arm.position.set(g.x + x, 6.311, g.z + z - 0.639);
  const lights = [1, -1].map((n) => {
    k.rod(
      [-0.857 * d, 0.214 * n, -0.161],
      [-0.857 * d, 0.214 * n, 0.172],
      0.158,
      n === 1 ? red : 0x32bc74,
      Fx.neon,
      12,
    );
    const lens = g.s.view.mesh(k);
    arm.add(lens);
    return lens;
  });
  return (t: number) => {
    const turn = (t + (d > 0 ? 8 : 0)) % 16;
    arm.rotation.z = d * (smooth(1.71, 2.82, turn) - smooth(9.711, 10.821, turn)) * 0.69;
    lights[0].visible = Math.abs(arm.rotation.z) < 0.19;
    lights[1].visible = Math.abs(arm.rotation.z) > 0.466;
  };
}
function consoleBox(k: Kit) {
  k.box(0, 0.237, 0, 6.712, 0.427, 1.333, green, Fx.panel);
  for (let i = 0; i < 14; i++) lever(k, i);
  k.box(0, 2.068, -0.941, 7.079, 1.899, 0.328, oak, Fx.woodgrain);
  k.front(0, 2.132, -0.765, 6.802, 1.551, cream, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(d * 3.261, 0.659, -0.927, 0.214, 1.297, 0.228, green);
    k.box(0, 2.171 + d * 0.41, -0.739, 6.236, 0.061, 0.054, shade);
    for (let j = -2; j <= 2; j++) {
      const u = 1.127 * j;
      k.box(u + 0.328 * d, 2.157 + 0.217 * d, -0.721, 0.826, 0.082, 0.047, shade, Fx.paint, 0, 0, 0.533);
      k.box(u + 0.018, 2.14, -0.717, 0.33, 0.119, 0.061, j % 2 === 0 ? red : green);
    }
  }
  k.box(0, 3.387, -0.936, 5.584, 0.927, 0.328, shade, Fx.panel);
  raisedLetters(k, "SIGNAL BOX", 0, 3.353, -0.742, 0.411, cream, 1.163, Fx.lamp);
}
export function signalBox(g: Grounds) {
  const x = 12.115,
    z = 14.152;
  const arms = [-1, 1].map((d) => posts(g, x + 5.311 * d, z - 3.114, -d));
  g.draw((k) => {
    k.flat(x, 0.026, z, 14.617, 16.819, 0xaa6a44, Fx.deck);
    k.local(x, 0, z + 4.013, PI, () => consoleBox(k));
    for (const d of [-1, 1]) {
      k.box(x + 2.65 * d, 0.251, z - 1.742, 1.341, 0.408, 8.537, green, Fx.panel);
      k.box(x + 2.65 * d, 0.469, z - 1.742, 1.394, 0.061, 8.596, gold, Fx.chrome);
      for (let i = -5; i <= 5; i++)
        k.box(x + 2.65 * d, 0.524, z - 1.742 + i * 0.729, 1.284, 0.109, 0.258, oak, Fx.woodgrain);
      for (const n of [-1, 1]) k.box(x + 2.65 * d + n * 0.419, 0.635, z - 1.742, 0.092, 0.174, 8.335, iron, Fx.chrome);
    }
  });
  g.solid(x, z + 4.39, 7.117, 2.366, 3.817);
  for (const d of [-1, 1]) {
    g.solid(x + 2.649 * d, z - 1.741, 1.397, 8.609, 0.722);
    g.lamp(x + 4.641 * d, z, 10.691, 0xffd487, 0.605);
  }
  g.guest(x - 0.768, z + 2.417, -3.013);
  g.guest(x + 6.813, z + 3.178, 1.011, 0.042, "admire");
  return (t: number) => {
    for (const move of arms) move(t);
  };
}
