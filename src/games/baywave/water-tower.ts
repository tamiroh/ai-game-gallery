import { type Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { TAU } from "./map";
import { iron, cream } from "./scenery";
import { raisedLetters } from "./raised-letters";

const { sin, cos, PI } = Math;
const cedar = 0x974c25,
  pine = 0xb8642f,
  roof = 0x1e6658,
  copper = 0xb86831,
  brass = 0xe39a3f,
  red = 0xc13125,
  stone = 0xc8ae8b;
const radius = 3.341,
  height = 7.705;
function vat(k: Kit) {
  k.post(0, height - 0.121, 0, radius, 4.833, cedar, Fx.woodgrain, 42);
  for (let i = 0; i < 42; i++) {
    k.local(0, 0, 0, (i * TAU) / 42, () => {
      k.box(0, height + 2.228, radius, 0.462, 4.679, 0.196, [pine, cedar, 0x9d4720, 0xb76026][i % 4], Fx.woodgrain);
      k.rod([0, height + 4.764, 3.714], [0, height + 6.224, 0.445], 0.069, brass, Fx.chrome, 6);
    });
  }
  for (const y of [0, 0.443, 1.311, 3.656, 4.317, 4.61])
    k.post(0, height + y, 0, radius + 0.174, 0.154, iron, Fx.chrome, 42);
  for (const d of [-1, 1]) {
    k.local(0, height + 2.582, 3.418 * d, d === 1 ? 0 : PI, () => {
      k.box(0, 0, 0, 4.226, 1.683, 0.246, roof, Fx.lacquer);
      for (const n of [-1, 1]) {
        k.box(0, 0.836 * n, 0, 4.397, 0.091, 0.326, brass, Fx.chrome);
        k.box(n * 1.933, 0, -0.514, 0.157, 1.671, 1.001, cedar, Fx.woodgrain);
      }
      raisedLetters(k, "PORT", 0, 0.281, 0.137, 0.665, cream, 1.349, Fx.lamp);
      raisedLetters(k, "WATER", 0, -0.474, 0.131, 0.347, brass, 1.419);
    });
  }
  k.post(0, height + 4.528, 0, 3.834, 0.261, brass, Fx.chrome, 42);
  k.post(0, height + 4.776, 0, 3.827, 1.679, roof, Fx.roof, 42, 0.111);
  k.post(0, height + 6.318, 0, 0.288, 1.133, copper, Fx.chrome, 9);
  k.post(0, height + 6.873, 0, 0.375, 0.597, roof, Fx.lacquer, 10, 0.057);
  k.oval(0, height + 7.485, 0, 0.283, 0.372, 0.277, 0xff361c, Fx.red, 9, 5);
}
function legs(k: Kit) {
  for (let j = 0; j < 4; j++) {
    k.local(0, 0, 0, (PI * j) / 2, () => {
      const a = 2.429;
      k.box(a, 0.29, a, 1.412, 0.578, 1.452, stone, Fx.cutStone);
      k.box(a, 0.622, a, 1.185, 0.176, 1.234, iron, Fx.panel);
      k.box(a, 4.127, a, 0.571, 7.175, 0.571, cedar, Fx.woodgrain);
      for (const h of [0.92, 3.738, 7.027]) {
        k.box(a, h, a, 0.648, 0.274, 0.648, iron, Fx.chrome);
        k.box(0, h, a, 4.476, 0.297, 0.277, pine, Fx.woodgrain);
        k.box(a, h, a + 0.377, 0.336, 0.12, 0.166, brass, Fx.chrome);
      }
      for (const h of [0.924, 3.746]) {
        for (const d of [-1, 1]) {
          const z = a + d * 0.124;
          k.rod([-a * d, h, z], [a * d, h + (h < 1 ? 2.827 : 3.27), z], 0.143, cedar, Fx.woodgrain, 5);
        }
      }
      k.box(0, 7.368, a, 6.693, 0.409, 0.739, pine, Fx.woodgrain);
    });
  }
  k.post(0, 0, 0, 0.529, 8.212, iron, Fx.panel, 12);
  for (const y of [0.334, 2.67, 4.824, 7.008]) k.post(0, y, 0, 0.651, 0.189, copper, Fx.chrome, 12);
}
function pipes(k: Kit) {
  for (const d of [-1, 1]) k.post(-3.736, 0, 0.426 * d, 0.068, 12.7, iron, Fx.chrome, 7);
  for (let i = 1; i <= 31; i++) {
    const y = 0.404 * i;
    k.rod([-3.731, y, -0.421], [-3.731, y, 0.421], 0.051, brass, Fx.chrome, 7);
    if (i % 5 === 1)
      for (const n of [-1, 1])
        k.rod(
          [-3.731, y, 0.429 * n],
          [i > 18 ? -3.192 : -2.399, y, i > 18 ? 0.429 * n : 2.467 * n],
          0.071,
          iron,
          Fx.chrome,
          7,
        );
  }
  k.rod([2.681, height + 0.373, 0], [4.238, height + 0.373, 0], 0.417, copper, Fx.chrome, 12);
  k.rod([4.221, height + 0.373, 0], [7.688, height - 1.218, 0], 0.369, iron, Fx.chrome, 12);
  k.post(7.658, 4.884, 0, 0.423, 1.622, iron, Fx.chrome, 12);
  for (const y of [4.838, 5.327, 6.171]) k.post(7.661, y, 0, 0.498, 0.125, brass, Fx.chrome, 12);
  k.oval(7.595, 6.379, 0, 0.887, 0.834, 0.911, copper, Fx.chrome, 12, 8);
  k.oval(4.209, height + 0.381, 0, 1.038, 0.993, 1.071, brass, Fx.chrome, 13, 7);
  k.rod([3.433, height + 4.339, 0], [7.633, height - 1.176, 0], 0.056, iron, Fx.wire, 6);
  k.ring(3.716, 1.572, 1.136, 0.643, 0.076, red, Fx.lacquer, 16);
  for (let i = 0; i < 6; i++)
    k.rod(
      [3.716, 1.572, 1.137],
      [3.716 + 0.628 * cos((i * PI) / 3), 1.572 + 0.628 * sin((i * PI) / 3), 1.137],
      0.06,
      red,
      Fx.lacquer,
      6,
    );
  k.rod([3.716, 1.572, 0], [3.716, 1.572, 1.3], 0.15, copper, Fx.chrome, 10);
  k.post(3.716, 0, 0, 0.222, height + 0.366, iron, Fx.chrome, 11);
  for (const y of [0.138, 1.276, 3.053, 5.096, 7.028]) k.post(3.716, y, 0, 0.28, 0.184, brass, Fx.chrome, 10);
}
export function waterTower(g: Grounds, x: number, z: number) {
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.flat(1.794, 0.044, 0, 14.353, 9.662, 0xac7954, Fx.cobble);
      legs(k);
      vat(k);
    }),
  );
  g.detail(x, z, 316, pipes);
  g.solid(x, z, 5.741, 5.729, 12.55);
  g.solid(x - 3.373, z, 1.071, 1.197, 12.75);
  g.solid(x + 3.491, z + 0.373, 1.822, 1.968, 6.237);
  for (const d of [-1, 1]) g.lamp(x, z + 3.42 * d, 13.227, 0xffd484, 0.871);
}
