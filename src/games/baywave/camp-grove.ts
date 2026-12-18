import type { Scenery } from "./scenery";
import { Grounds } from "./grounds";
import { Fx, tone, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { wildflowers } from "./landscape";
import { campColors } from "./camp-colors";
import { campLamp, boxSeat, campFlags } from "./camp-canvas";
import { picnic } from "./clover-park";
import { table } from "./quayside";
import { Vapour } from "./steam";

const { sin, cos, PI } = Math;
const { pine, cedar, khaki, ochre, midnight, teal, steel, cherry, white, lemon, wood } = campColors;

function dome(g: Grounds, x: number, z: number, a: number, c: number, id: number) {
  const radius = 2.312;
  const at = (t: number, v: number, push = 0): V => {
    const f = sin(v * PI * 0.5);
    const r = (0.114 + (radius - 0.114) * f) * (1 - 0.073 * sin(2 * TAU * t) ** 2) + push;
    return [r * sin(t * TAU), 2.522 * cos(v * PI * 0.5) + 0.099, r * cos(t * TAU)];
  };
  g.draw((k) =>
    k.local(x, 0, z, a, () => {
      k.post(0, 0.012, 0, 2.518, 0.019, pine, Fx.rubber, 22);
      for (let j = -1; j < 7; j++) {
        const panel = j === 0 || j === -1 ? khaki : j % 2 ? tone(c, 0.937) : c;
        k.sheet(
          6,
          10,
          (u, v) => at((1 - u + j) / 8, v),
          (_, v) => (v > 0.91 ? midnight : panel),
          Fx.washi,
          1,
        );
        if (j % 2) {
          for (let i = 0; i < 10; i++)
            k.rod(at(j / 8, i / 10, 0.027), at(j / 8, (i + 1) / 10, 0.027), 0.031, steel, Fx.chrome, 7, 0.031, false);
        }
      }
      k.oval(0, 2.593, 0, 1.773, 0.281, 1.771, ochre, Fx.washi, 16, 8);
      k.oval(0, 2.669, 0, 1.071, 0.227, 1.071, c, Fx.washi, 14, 7);
      k.sheet(
        9,
        7,
        (u, v) => at((u - 0.5) * (0.066 + 0.073 * v), 0.447 + 0.483 * v, 0.016),
        () => tone(c, 0.774),
        Fx.washi,
      );
      k.sheet(
        11,
        4,
        (u, v) => at((u - 0.5) * (0.048 + 0.026 * v), 0.476 + 0.165 * v, 0.044),
        () => 0x403733,
        Fx.mesh,
      );
      for (let j = 0; j < 10; j++) {
        k.rod(
          at(0, 0.446 + 0.047 * j, 0.028),
          at(0, 0.493 + 0.047 * j, 0.028),
          0.017,
          white,
          Fx.paint,
          6,
          0.017,
          false,
        );
      }
      for (const d of [-1, 1])
        for (const e of [-1, 1]) {
          const u = d * 0.12 + (e > 0 ? 0 : 0.5);
          const [tx, , tz] = at(u, 1, 0.81);
          k.post(tx, 0, tz, 0.031, 0.252, steel, Fx.chrome, 6);
          k.rod([tx, 0.154, tz], at(u, 0.489), 0.012, ochre, Fx.paint, 5);
        }
    }),
  );
  for (const d of [-1, 1]) {
    g.solid(x + d * 1.835, z, 0.812, 2.413, 1.631);
    g.solid(x, z + d * 1.835, 2.423, 0.817, 1.631);
  }
  g.solid(x, z, 3.523, 3.532, 2.679);
  g.lamp(x, z, 5.283, 0xffb76d, 0.649);
  g.detail(
    x,
    z,
    87,
    (k) => {
      k.local(-1.572, 0.031, 2.039, -0.224, () => {
        boxSeat(k, pine);
        campLamp(k, 0.08, 0.641, 0.014, cherry);
      });
      for (let j = 0; j < 3; j++) {
        const [x, y, z] = at(0.252 + j * 0.041, 0.537, 0.094);
        k.oval(x, y, z, 0.142, 0.192, 0.161, lemon, Fx.lamp, 8, 5);
      }
      for (const d of [-1, 1]) {
        k.oval(0.236 + 0.216 * d, 0.142, 2.662, 0.172, 0.307, 0.289, cedar, Fx.paint, 9, 5, 0, -d * 0.09, 0, 0.473);
        k.oval(0.236 + 0.216 * d, 0.061, 2.662, 0.187, 0.093, 0.362, steel, Fx.rubber, 8, 4, 0, -d * 0.09, 0, 0.498);
      }
    },
    a,
  );
  g.solid(x - 1.572 * cos(a) + 2.039 * sin(a), z + 1.572 * sin(a) + 2.039 * cos(a), 0.858, 0.842, 1.346);
  wildflowers(g.s, x - 2.691 * sin(a), z - 2.691 * cos(a), 0.941, id * 465, 1.481);
}

function woodpile(k: Kit) {
  for (const d of [-1, 1]) {
    k.box(d * 1.193, 0.483, 0, 0.095, 1.083, 0.562, wood, Fx.woodgrain);
    k.box(0, 0.101, d * 0.286, 2.386, 0.166, 0.148, steel, Fx.panel);
  }
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 8 - i; j++) {
      const x = (j - (7 - i) * 0.5) * 0.275,
        y = 0.329 + i * 0.241;
      const l = 0.594 + 0.091 * sin(i + 9 * j);
      k.rod([x, y, -0.45], [x, y, l], 0.139, cedar, Fx.bark, 10);
      for (const d of [-0.449, l]) {
        k.rod([x, y, d - 0.012], [x, y, d + 0.011], 0.112, khaki, Fx.woodgrain, 10);
        k.rod([x, y, d - 0.014], [x, y, d + 0.013], 0.039, 0xb8874b, Fx.woodgrain, 9);
      }
    }
}

function griddle(k: Kit) {
  k.oval(0, 0.673, 0, 1.617, 0.789, 1.623, cherry, Fx.lacquer, 18, 10);
  k.post(0, 0.801, 0, 0.781, 0.179, steel, Fx.chrome, 20);
  k.post(0, 0.969, 0, 0.716, 0.027, 0xff7e24, Fx.lamp, 20);
  for (let i = 0; i < 3; i++) {
    const a = (i * TAU) / 3;
    k.rod([0.642 * sin(a), 0.03, 0.642 * cos(a)], [0.412 * sin(a), 0.629, 0.412 * cos(a)], 0.046, steel, Fx.chrome, 8);
  }
  for (let i = -6; i <= 6; i++) {
    const span = Math.sqrt(0.711 ** 2 - (0.107 * i) ** 2);
    k.rod([0.107 * i, 1.051, -span], [0.107 * i, 1.051, span], 0.014, steel, Fx.chrome, 5);
  }
  for (let i = -1; i <= 1; i++) {
    const z = 0.248 * i;
    k.rod([-0.62, 1.162, z], [0.981, 1.162, z], 0.017, khaki, Fx.woodgrain, 6);
    for (let j = -3; j <= 3; j++) {
      const color = [cherry, ochre, 0xa64f25, 0x6d9b2d][(j + i + 8) % 4];
      k.oval(0.157 * j, 1.167, z, 0.172, 0.187, 0.212, color, Fx.lacquer, 9, 6, sin(i + j), 0, 0, 0.63);
      for (const d of [-1, 1]) k.box(j * 0.157 + 0.028 * d, 1.251, z, 0.013, 0.011, 0.108, wood, Fx.paint);
    }
  }
}

export function campGrove(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  dome(g, 3373.871, 342.621, 1.24, teal, 1);
  dome(g, 3373.481, 350.21, 2.07, cherry, 2);
  dome(g, 3386.47, 367.439, 0.47, ochre, 3);
  dome(g, 3360.317, 374.511, 2.721, midnight, 4);
  picnic(g, 3384.209, 373.03, teal, -0.06);
  picnic(g, 3360.672, 347.967, ochre, 0.37);
  picnic(g, 3373.708, 346.42, cherry, -0.039);
  g.s.flush(391);
  const kitchen = 3364.34,
    grill = 367.15;
  for (const d of [-1, 1]) {
    const x = kitchen + d * 6.13;
    g.draw((k) => {
      k.post(x, 0.029, 363.622, 0.107, 4.621, pine, Fx.panel, 9, 0.07);
      k.oval(x, 4.601, 363.622, 0.256, 0.244, 0.251, lemon, Fx.lamp);
    });
    g.lamp(x, 363.622, 8.76, 0xffc164, 0.676);
    g.solid(x, 363.622, 0.283, 0.289, 4.65);
    g.post(x, d < 0 ? 377.869 : 375.431, pine, 0xffd881, 3.768);
    wildflowers(s, x + 0.871 * d, 364.319, 0.993, 7843 + d * 467, 1.51);
    const a = kitchen + d * 4.17;
    g.detail(a, 364.511, 101, (k) => {
      woodpile(k);
      campLamp(k, 0.126, 1.245, 0, cherry);
    });
    g.solid(a, 364.511, 2.384, 1.042, 1.35);
  }
  const wire = 363.622;
  g.draw((k) => {
    campFlags(k, [kitchen - 6.13, 4.494, wire], [kitchen + 6.13, 4.494, wire], 0.762, 1);
    k.post(kitchen, 0.018, grill, 2.714, 0.014, 0xc8aa7b, Fx.sand, 31);
    k.post(kitchen, 0.032, grill, 1.406, 0.017, 0x977761, Fx.cobble, 24);
  });
  g.detail(kitchen, grill, 128, (k) => griddle(k));
  g.solid(kitchen, grill, 1.551, 1.546, 1.268);
  g.lamp(kitchen, grill, 7.813, 0xff8c46, 0.58);
  for (const [j, [x, z]] of [
    [3364.536, 373.711],
    [3369.288, 370.517],
    [3359.421, 369.324],
  ].entries()) {
    table(g, x, z, [cherry, teal, pine][j], 0, false);
    g.sitter(x + 0.989, z, -PI * 0.5);
    if (j !== 1) g.sitter(x - 0.989, z, PI * 0.5);
    g.lamp(x, z, 5.997, 0xffcb7a, 0.513);
  }
  g.guest(3364.34, 365.924, PI);
  g.guest(3365.391, 366.227, 2.535);
  g.seat(3392.137, 352.38, 0);
  g.sitter(3392.322, 352.38);
  for (const [x, z] of [
    [3361.17, 354.452],
    [3371.448, 354.375],
    [3378.42, 338.043],
    [3393.271, 338.418],
    [3379.343, 366.21],
    [3367.473, 346.265],
    [3355.772, 368.578],
  ]) {
    wildflowers(s, x, z, 1.191, Math.round(x * 781), 1.553);
  }
  for (const [x, z] of [
    [3379.984, 333.854],
    [3392.407, 334.471],
    [3366.237, 354.609],
    [3380.275, 362.436],
    [3391.16, 365.177],
  ]) {
    g.post(x, z, pine, 0xffd589, 3.473);
  }
  const vapour = new Vapour();
  vapour.add(kitchen, 1.172, grill, 0.941, 8, 0.877, 0.511);
  const steam = vapour.finish(s);
  g.finish(436);
  return () => {
    steam.visible = Math.hypot(s.view.camera.position.x - kitchen, s.view.camera.position.z - grill) < 86;
  };
}
