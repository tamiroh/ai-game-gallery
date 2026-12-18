import { gardenTrain, loopRadius, modelGauge, railHeight } from "./garden-train";
import { miniatureLine } from "./model-line";
import type { Grounds } from "./grounds";
import { Kit, Fx, type V } from "./kit";
import { TAU, dice } from "./map";
import { cream, iron } from "./scenery";
import { raisedLetters } from "./raised-letters";

const { sin, cos, PI } = Math;
const gold = 0xe9a442,
  oak = 0x9f492d,
  teal = 0x14565c,
  red = 0xe74321,
  navy = 0x253851;
const rim = 8.319;
const lake = 0.923,
  land = 1.054;
const ferris = { x: 2.965, y: 2.424, z: -0.126 };
const colors = [0xffb820, 0xd33723, 0x276ab8, 0x169b81, 0xf56278];
function tracks(k: Kit) {
  for (let j = 0; j < 103; j++) {
    k.local(0, 0, 0, (j * TAU) / 103, () => {
      k.box(0, 0.919, loopRadius, 0.165, 0.093, 1.239, oak, Fx.woodgrain);
      for (const n of [-1, 1]) k.box(0, 0.954, loopRadius + n * 0.351, 0.083, 0.091, 0.058, iron, Fx.chrome);
    });
  }
  for (const n of [-1, 1]) {
    const point = (j: number): V => {
      const a = (j * TAU) / 96,
        r = loopRadius + n * modelGauge * 0.5;
      return [r * sin(a), railHeight - 0.033, r * cos(a)];
    };
    for (let j = 0; j < 96; j++) k.rod(point(j), point(j + 1), 0.042, iron, Fx.chrome, 7, 0.042, false);
  }
}
function pier(k: Kit) {
  const center = 1.479;
  k.box(0, center, 1.414, 8.132, 0.185, 0.831, red, Fx.lacquer);
  k.flat(0, center + 0.096, 1.414, 8.066, 0.617, iron, Fx.panel);
  for (let i = -11; i <= 11; i++) k.flat(i * 0.343, center + 0.106, 1.413, 0.169, 0.022, cream);
  for (const side of [-1, 1]) {
    const x = 1.761 * side;
    k.box(x, 1.134, 1.414, 0.439, 0.631, 1.19, cream, Fx.cutStone);
    for (const n of [-1, 1]) {
      const z = 1.415 + n * 0.424;
      k.box(x, 2.071, z, 0.203, 1.98, 0.217, red, Fx.lacquer);
      k.box(x, 2.643, z, 0.208, 0.149, 0.221, cream);
      k.post(x, 3.046, z, 0.052, 0.097, 0xff2922, Fx.red, 6);
      const p = (j: number): V => {
        const t = j / 8;
        return [t * x, 1.917 + 1.044 * t * t, z];
      };
      for (let i = 0; i < 8; i++) {
        k.rod(p(i), p(i + 1), 0.028, red, Fx.lacquer, 5);
        k.rod(p(i), [(x * i) / 8, 1.529, z], 0.013, gold, Fx.chrome, 4);
      }
      k.rod(p(8), [3.981 * side, 1.581, z], 0.038, red, Fx.lacquer, 6);
    }
    for (const h of [2.118, 2.873]) k.box(x, h, 1.414, 0.162, 0.107, 0.839, red, Fx.lacquer);
    k.box(x * 0.424, 1.661, 1.415 + side * 0.173, 0.364, 0.177, 0.17, side < 0 ? cream : gold, Fx.lacquer);
    k.post(4.194 * side, lake - 0.019, 1.411, 0.672, 0.562, 0x58a142, Fx.grass, 12, 0.466);
  }
}
function blocks(k: Kit) {
  const roll = dice(1321);
  for (let j = 0; j < 5; j++) {
    for (let i = -5; i <= 5; i++) {
      const x = 0.766 * i,
        z = -0.243 - 0.793 * j;
      if (
        Math.hypot(x, z + 1.606) > 3.705 ||
        i === 0 ||
        i === -2 ||
        j === 2 ||
        (i >= 2 && j === 0) ||
        (i === 2 && j === 3)
      )
        continue;
      const height = 0.446 + roll() * (i < 0 ? 0.243 : 1.278),
        width = 0.41 + roll() * 0.173;
      const paint = [0xc64326, 0x9b5531, 0x397b73, 0x2b679e, 0xcc9238][Math.floor(roll() * 5)];
      k.box(x, land + height * 0.5, z, width, height, 0.556, 0xf4d295, Fx.lacquer);
      k.box(x, land + height, z, width + 0.036, 0.095, 0.59, paint, Fx.roof);
      if (i < 0) {
        for (const n of [-1, 1])
          k.box(x, land + height + 0.088, z + n * 0.146, width + 0.085, 0.07, 0.399, paint, Fx.roof, 0.422 * n);
      } else k.box(x, land + height + 0.114, z, 0.192, 0.162, 0.311, cream, Fx.panel);
      for (const d of [-1, 1]) {
        for (let b = 0.194; b < height - 0.078; b += 0.194) {
          k.box(
            x,
            land + b,
            z + d * 0.272,
            width * 0.8,
            0.099,
            0.037,
            roll() > 0.5 ? 0xffcf7c : navy,
            roll() > 0.781 ? Fx.lamp : Fx.motorGlass,
          );
        }
      }
    }
  }
  const tx = 1.501,
    tz = -2.627;
  k.post(tx, land, tz, 0.358, 2.723, cream, Fx.porcelain, 12, 0.168);
  for (const [i, y] of [3.258, 3.921].entries()) {
    const r = i === 1 ? 0.326 : 0.479;
    k.post(tx, y, tz, r, 0.278, 0x318698, Fx.motorGlass, 12);
    for (const n of [0, 0.273]) k.post(tx, y + n, tz, r + 0.036, 0.052, red, Fx.lacquer, 12);
  }
  k.post(tx, 3.539, tz, 0.183, 0.447, cream, Fx.porcelain, 9, 0.154);
  k.post(tx, 4.216, tz, 0.124, 0.859, red, Fx.lacquer, 8, 0.047);
  for (const y of [4.472, 4.797]) k.post(tx, y, tz, 0.119, 0.146, cream, Fx.lamp, 8, 0.098);
  k.oval(tx, 5.09, tz, 0.143, 0.161, 0.148, red, Fx.neon, 6, 4);
  for (let i = 0; i < 14; i++) {
    const a = (i * TAU) / 14,
      x = 3.815 * sin(a),
      z = -1.606 + 3.815 * cos(a);
    if (z > 0.34) continue;
    k.post(x, land - 0.009, z, 0.047, 0.337, oak, Fx.woodgrain, 6);
    k.oval(x, 1.384, z, 0.32, 0.517, 0.334, i % 4 === 0 ? 0xf98a87 : 0x659531, Fx.leaf, 7, 5);
  }
}
function ship(k: Kit) {
  k.local(-1.477, lake, 3.585, 0.146, () => {
    k.oval(0, 0.143, 0, 3.827, 0.43, 0.867, 0xb83723, Fx.lacquer, 18, 8, 0, 0, 0, 0.671);
    k.oval(0, 0.258, 0, 3.932, 0.269, 0.906, navy, Fx.lacquer, 18, 6, 0, 0, 0, 0.661);
    k.box(-0.264, 0.474, 0, 2.463, 0.318, 0.718, cream, Fx.lacquer);
    k.box(-0.264, 0.484, 0, 2.271, 0.116, 0.749, 0x1e5684, Fx.motorGlass);
    k.box(-0.264, 0.659, 0, 2.512, 0.073, 0.818, cream);
    for (let i = -1; i <= 1; i++) {
      const x = -0.671 + i * 0.449;
      k.post(x, 0.67, 0, 0.148, 0.473, red, Fx.lacquer, 10);
      k.post(x, 1.098, 0, 0.155, 0.137, navy, Fx.panel, 10);
    }
    k.box(0.629, 0.782, 0, 0.492, 0.411, 0.619, cream);
    k.box(0.676, 0.863, 0, 0.433, 0.128, 0.679, teal, Fx.motorGlass);
    k.post(1.329, 0.27, 0, 0.027, 1.029, gold, Fx.chrome, 6);
    k.box(1.183, 1.176, 0, 0.293, 0.146, 0.049, red);
  });
}
function wheel(g: Grounds, x: number, z: number) {
  const k = new Kit();
  const point = (j: number, r: number, h: number): V => [r * cos((j * TAU) / 24), r * sin((j * TAU) / 24), h];
  for (const n of [-1, 1]) {
    for (let i = 0; i < 24; i++) {
      k.rod(point(i, 1.147, 0.126 * n), point(i + 1, 1.147, 0.126 * n), 0.033, red, Fx.lamp, 5);
      if (i % 2 === 0) k.rod(point(i, 1.147, 0.126 * n), [0, 0, 0], 0.019, cream, Fx.chrome, 5);
    }
  }
  k.rod([0, 0, -0.26], [0, 0, 0.26], 0.136, gold, Fx.lacquer, 11);
  const body = g.s.view.mesh(k);
  body.position.set(g.x + x + ferris.x, ferris.y, g.z + z + ferris.z);
  const cabins = Array.from({ length: 12 }, (_, i) => {
    const c = colors[i % 5];
    k.box(0, -0.127, 0, 0.256, 0.167, 0.341, c, Fx.lacquer);
    k.box(0, 0.011, 0, 0.232, 0.16, 0.321, 0x42708a, Fx.motorGlass);
    k.box(0, 0.115, 0, 0.266, 0.067, 0.353, c, Fx.lamp);
    const car = g.s.view.mesh(k, body);
    car.position.set(...point(i * 2, 1.087, 0));
    return car;
  });
  return (t: number) => {
    body.visible = body.position.distanceToSquared(g.s.view.camera.position) < 104 ** 2;
    if (!body.visible) return;
    body.rotation.z = 0.241 * t;
    for (const car of cabins) car.rotation.z = -body.rotation.z;
  };
}
export function modelPort(g: Grounds) {
  const x = miniatureLine.x - g.x,
    z = miniatureLine.z - g.z;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.post(0, 0, 0, rim, 0.824, oak, Fx.brick, 48);
      k.post(0, 0.591, 0, rim + 0.021, 0.132, teal, Fx.panel, 48);
      k.post(0, 0.779, 0, rim + 0.037, 0.082, gold, Fx.chrome, 48);
      k.post(0, 0.848, 0, rim - 0.061, 0.047, 0x978976, Fx.cutStone, 48);
      k.post(0, 0.881, 0, 5.998, 0.042, 0x2cacbb, Fx.lacquer, 48);
      k.post(0, 0.883, -1.606, 4.28, land - 0.883, 0x8fb347, Fx.grass, 33, 4.207);
      k.box(0, 1.037, -1.739, 0.629, 0.058, 7.434, 0x559eaf, Fx.lacquer);
      k.box(-1.516, 1.041, -1.861, 0.508, 0.061, 6.667, iron);
      k.box(0, 1.065, -1.781, 7.791, 0.059, 0.413, iron);
      blocks(k);
      pier(k);
      ship(k);
      for (const d of [-1, 1]) {
        for (const n of [-1, 1])
          k.rod(
            [ferris.x + d * 0.649, 0.926, ferris.z + n * 0.294],
            [ferris.x, ferris.y, ferris.z + n * 0.219],
            0.066,
            red,
            Fx.lacquer,
            7,
          );
      }
      for (let i = 0; i < 24; i++) {
        const a = (i * TAU) / 24;
        k.local(0, 0, 0, a, () => {
          k.box(0, 0.841, 7.941, 0.168, 0.143, 0.456, teal, Fx.lacquer);
          k.oval(0, 0.924, 7.947, 0.133, 0.088, 0.229, 0xffd298, Fx.lamp, 6, 4);
        });
      }
      for (const n of [-1, 1]) {
        k.local(0, 0, 0, PI * 0.5 * n, () => {
          k.box(0, 0.477, rim - 0.051, 2.853, 0.653, 0.197, teal, Fx.panel);
          raisedLetters(k, "HIBIKI", 0, 0.482, rim + 0.077, 0.339, cream, 1.143, Fx.lamp);
        });
      }
    }),
  );
  g.detail(x, z, 136, tracks);
  const step = (rim * 2) / 33;
  for (let j = -16; j <= 16; j++) {
    const offset = step * j;
    g.solid(x, z + offset, 2 * Math.sqrt(rim * rim - offset ** 2), step + 0.004, 2.036);
  }
  g.lamp(x + 2.17, z - 2.19, 10.256, 0xffca75, 0.82);
  g.lamp(x - 3.179, z + 2.718, 10.286, 0xffd066, 0.83);
  const ferrisWheel = wheel(g, x, z);
  const train = gardenTrain(g.s, g.x + x, g.z + z);
  return (t: number) => {
    train(t);
    ferrisWheel(t);
  };
}
