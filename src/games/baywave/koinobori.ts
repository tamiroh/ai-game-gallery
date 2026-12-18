import type { Grounds } from "./grounds";
import { Fx, tone, type Kit, type V } from "./kit";
import { TAU, smooth } from "./map";
import { cream, iron } from "./scenery";

const { sin, cos, PI } = Math;
const indigo = 0x223b76,
  cinnabar = 0xe9313c,
  blue = 0x167dd9,
  jade = 0x1ab08a,
  gold = 0xf5ae2a;

function carp(k: Kit, size: number, paint: number) {
  const skin = (u: number, v: number): V => {
    const a = -v * TAU;
    const fork = smooth(0.767, 1, u);
    const taper = 0.126 - 0.081 * smooth(0.293, 0.781, u) + 0.013 * sin(u * PI);
    const x = -u + fork * 0.127 * cos(a) ** 2;
    const y = (taper + fork * 0.124) * sin(a) + 0.034 * sin(u * PI);
    const z = taper * (1 - 0.621 * fork) * cos(a);
    return [x * size, y * size, z * size];
  };
  k.sheet(27, 24, skin, () => paint, Fx.koinobori);
  for (let j = 0; j < 4; j++) {
    const u = (j + 0.5) * 0.25;
    k.rod([0.197 * size, 0, 0], skin(0, u), 0.011, cream, Fx.paint, 4, 0.012, false);
  }
  for (const side of [-1, 1]) {
    k.sheet(
      10,
      6,
      (u, v) => {
        const x = -0.284 - u * (0.135 + 0.045 * sin(PI * v));
        const y = -0.023 + v * 0.076 - u * (0.146 + 0.031 * cos(PI * v));
        const z = side * (0.092 + 0.094 * u + 0.039 * sin(PI * u));
        return [x * size, y * size, z * size];
      },
      (_, v) => tone(paint, v < 0.32 ? 0.863 : 1.137),
      Fx.koinobori,
      2,
      0.153,
      1,
      0.284,
      2,
    );
  }
}

function streamers(k: Kit, length: number) {
  const dyes = [jade, cinnabar, gold, cream, indigo];
  dyes.forEach((color, j) => {
    const a = (TAU * j) / 5;
    k.sheet(
      28,
      3,
      (u, v) => {
        const radius = 0.037 + 0.016 * sin(PI * u);
        const spin = a + u * 1.644 + v * 1.243;
        return [
          -length * u,
          length * (radius * sin(spin) + u * 0.033),
          length * (radius * cos(spin) + u * 0.018 * sin(u * 8 + a)),
        ];
      },
      () => color,
      Fx.koinobori,
      2,
      1,
      1,
      0,
      3,
    );
    k.rod([0.349, 0, 0], [0, 0.037 * length * sin(a), 0.037 * length * cos(a)], 0.011, cream, Fx.paint, 4);
  });
}

export function koinobori(g: Grounds, x: number, z: number, high: number, colors: number[], yaw: number) {
  const scale = high / 14;
  g.solid(x, z, 0.94, 0.94, high + 0.401);
  g.lamp(x, z, 12.213, 0xffd795, 0.747);
  g.draw((k) =>
    k.local(x, 0, z, yaw, () => {
      k.post(0, 0, 0, 0.559, 0.397, indigo, Fx.panel, 12, 0.379);
      k.post(0, 0.396, 0, 0.267, 0.763, jade, Fx.paint, 12, 0.194);
      k.post(0, 0.991, 0, 0.153, high - 0.931, cream, Fx.paint, 9, 0.083);
      k.post(0, 1.042, 0, 0.223, 0.171, gold, Fx.chrome, 12);
      k.oval(0, high + 0.261, 0, 0.613, 0.621, 0.61, 0xffd56a, Fx.lamp, 14, 8);
      k.rod([-0.218, 1.038, 0], [-0.218, high, 0], 0.019, iron, Fx.paint, 4);
      k.rod([0.07, high, 0], [-0.407, high, 0], 0.057, indigo, Fx.chrome, 6);
      k.local(-0.57, high - 0.303, 0, 0, () => streamers(k, 6.91 * scale));
      for (let i = 0; i < colors.length; i++) {
        const y = high - scale * (2.686 + i * 2.816);
        const size = scale * (7.822 - i * 1.34);
        k.oval(-0.218, y, 0, 0.176, 0.181, 0.177, gold, Fx.chrome, 7, 4);
        k.local(-0.218 - size * 0.197, y, 0, 0, () => carp(k, size, colors[i]));
      }
    }),
  );
  g.detail(
    x,
    z,
    74,
    (k) => {
      for (let j = 0; j < 8; j++) {
        const a = (TAU * j) / 8;
        k.post(0.313 * sin(a), 0.378, 0.313 * cos(a), 0.039, 0.074, gold, Fx.chrome, 6);
      }
      k.post(0, 0.129, 0, 0.527, 0.083, 0xffce71, Fx.lamp, 12);
      k.rod([-0.056, 1.306, 0], [-0.312, 1.306, 0], 0.046, iron, Fx.chrome);
      k.rod([-0.312, 1.124, 0], [-0.312, 1.494, 0], 0.056, iron, Fx.chrome);
      for (let j = 0; j < 6; j++)
        k.rod([-0.167, 1.201 + j * 0.032, 0], [-0.353, 1.222 + j * 0.031, 0], 0.023, 0xe3ca9e, Fx.paint, 5);
    },
    yaw,
  );
}

export function breezeCourt(g: Grounds) {
  koinobori(g, -8.84, -5.27, 12.57, [jade, gold], -0.327);
  koinobori(g, 8.84, -5.27, 15.18, [indigo, cinnabar, blue], -0.528);
  koinobori(g, 8.84, 5.27, 10.73, [cinnabar, blue], -0.314);
}
