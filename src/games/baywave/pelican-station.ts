import type { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { pelican, cycle, trainTime, runTime } from "./pelican-line";
import { gate, stationHalf } from "./pelican-fence";
import { colors } from "./pelican-rail";
import { crest, mascot } from "./pelican-sign";
import { numberPlate } from "./speedway";
import { raisedLetters } from "./raised-letters";
import { star } from "./postcard";
import { person } from "./citizens";
import { smooth } from "./map";

const { cream, white, navy, teal, lagoon, gold, coral, red, deep, copper, lemon, silver, ink } = colors;
const { PI, abs } = Math;
const { station, pitch } = pelican;
const half = 7.189,
  length = 10.171;
const ceiling = (x: number) => 6.053 - 1.597 * (x / half) ** 2;
function canopy(k: Kit) {
  const shape = (u: number, z: number, h: number): V => {
    const x = (2 * u - 1) * half;
    return [x, ceiling(x) + h, z];
  };
  for (let i = 0; i < 14; i++) {
    const color = i % 2 ? coral : cream;
    const a = (i / 7 - 1) * length,
      b = ((i + 1) / 7 - 1) * length;
    k.sheet(
      22,
      1,
      (u, v) => shape(u, v ? a : b, 0.374),
      () => color,
      Fx.lacquer,
      1,
    );
    k.sheet(
      22,
      1,
      (u, v) => shape(u, v ? b : a, 0.153),
      () => (i % 2 ? deep : navy),
      Fx.panel,
      1,
    );
  }
  for (let j = 0; j < 15; j++) {
    const z = (j / 7 - 1) * length;
    for (let i = 0; i < 22; i++) {
      const top = j % 14 ? 0.392 : 0.27;
      k.rod(
        shape(i / 22, z, top),
        shape((i + 1) / 22, z, top),
        j % 14 ? 0.042 : 0.197,
        j % 14 ? gold : teal,
        Fx.lacquer,
        7,
      );
      if (j % 2 === 0) {
        k.rod(shape(i / 22, z, 0.084), shape((i + 1) / 22, z, 0.084), 0.106, teal, Fx.lacquer, 7);
        k.rod(shape(i / 22, z, -0.019), shape((i + 1) / 22, z, -0.019), 0.029, cream, Fx.lamp, 5);
      }
    }
  }
  for (const d of [-1, 1]) {
    for (const x of [2.363, 4.891, 6.954]) {
      k.box(d * x, ceiling(x) - 0.097, 0, 0.206, 0.341, length * 2, deep, Fx.lacquer);
      k.box(d * x, ceiling(x) - 0.256, 0, 0.137, 0.063, length * 2, cream, Fx.lamp);
    }
    for (let j = 0; j < 14; j++) {
      const z = (j / 7 - 1 + 1 / 14) * length;
      k.oval(
        half * d,
        4.546,
        z,
        0.398,
        0.791,
        length / 7 + 0.018,
        j % 2 ? coral : cream,
        Fx.lacquer,
        12,
        6,
        0,
        0,
        0,
        0.469,
      );
    }
    k.box(d * half, 4.548, 0, 0.49, 0.462, length * 2, teal, Fx.lacquer);
    k.box(d * half, 4.773, 0, 0.522, 0.101, length * 2, gold, Fx.chrome);
    k.box(d * half, 4.327, 0, 0.503, 0.071, length * 2, cream, Fx.lamp);
    k.local(d * half, 4.637, 0, (PI / 2) * d, () => crest(k));
    k.local(0, 0, d * 10.213, d > 0 ? 0 : PI, () => {
      k.box(0, 4.322, 0, 6.173, 0.416, 0.298, navy, Fx.lacquer);
      k.box(0, 4.124, 0, 6.052, 0.084, 0.311, gold, Fx.chrome);
      k.box(0, 4.643, 0, 5.217, 0.871, 0.315, teal, Fx.lacquer);
      raisedLetters(k, d < 0 ? "LIFT HILL" : "PELICAN RUN", 0, 4.659, 0.189, 0.434, cream, 0.919, Fx.lamp);
      k.local(0, 0, 0, PI, () =>
        raisedLetters(k, d < 0 ? "FLY HIGH" : "WELCOME", 0, 4.659, 0.193, 0.416, lemon, 0.96, Fx.lamp),
      );
      for (const j of [-1, 1]) {
        k.rod([2.436 * j, 4.251, 0], [2.436 * j, 5.983, 0], 0.072, gold, Fx.chrome, 7);
        k.rod([2.429 * j, 4.953, 0], [4.673 * j, 5.432, 0], 0.144, teal, Fx.lacquer, 8);
        k.rod([2.429 * j, 4.587, 0], [4.816 * j, 5.388, 0], 0.068, gold, Fx.chrome, 7);
      }
    });
  }
  k.oval(0, 6.493, 0, 3.883, 0.486, 5.374, navy, Fx.lacquer, 20, 8);
  k.oval(0, 6.649, 0, 3.564, 0.496, 5.143, gold, Fx.chrome, 20, 8);
  k.oval(0, 6.778, 0, 3.052, 0.435, 4.892, lagoon, Fx.lacquer, 20, 8);
  k.local(0, 6.908, 0, -PI * 0.5, () => k.scale(2.161, () => mascot(k, coral)));
}

function column(k: Kit, d: number, z: number, atEnd: boolean) {
  const x = gate * d,
    h = ceiling(x);
  k.post(x, 0.034, z, 0.304, 0.263, navy, Fx.concrete, 10);
  k.post(x, 0.236, z, 0.244, h - 0.214, teal, Fx.lacquer, 10, 0.159);
  k.post(x, 0.381, z, 0.249, 0.584, deep, Fx.lacquer, 12);
  for (const level of [0.314, 0.866, 1.125, 3.218, h - 0.237]) {
    k.post(x, level, z, 0.25, 0.096, gold, Fx.chrome, 12);
    k.post(x, level - 0.037, z, 0.247, 0.041, cream, Fx.lamp, 12);
  }
  const q: V = [x, 3.131, z];
  k.rod(q, [d * 6.407, ceiling(6.407), z], 0.126, teal, Fx.lacquer, 9);
  k.rod([x, 3.571, z], [d * 4.887, ceiling(4.887), z], 0.064, copper, Fx.chrome);
  if (atEnd) k.rod([x, 3.183, z], [d * 2.383, 4.319, z < 0 ? -length : length], 0.122, teal, Fx.lacquer);
  for (let j = 0; j < 5; j++) {
    const v = j / 4;
    k.rod(
      [d * (2.276 + 3.616 * v), 3.238 + 1.326 * v, z],
      [d * (2.471 + 3.454 * v), ceiling(2.471 + 3.454 * v), z],
      0.042,
      teal,
      Fx.lacquer,
      7,
    );
  }
}
function deck(k: Kit) {
  k.box(0, 0.078, 0, 4.453, 0.135, 18.732, 0x6f655c, Fx.concrete);
  for (const d of [-1, 1]) {
    const width = 4.925;
    const x = d * (gate + width * 0.5);
    k.flat(x, 0.071, 0, width, 20.398, 0xeec795, Fx.tile);
    k.flat(d * (gate + 0.414), 0.077, 0, 0.883, 18.571, 0x274661, Fx.porcelain);
    k.flat(d * (gate + 0.964), 0.082, 0, 0.139, 18.533, gold, Fx.porcelain);
    for (const i of [-1, 1]) {
      k.flat(x, 0.085, i * 9.561, width, 0.48, teal, Fx.porcelain);
      k.flat(x, 0.085, i * 9.881, width, 0.071, navy, Fx.porcelain);
    }
    k.flat(d * 6.864, 0.085, 0, 0.321, 19.426, teal, Fx.porcelain);
    k.box(d * 1.774, 0.504, 0, 0.886, 0.982, 18.704, navy, Fx.panel);
    k.box(d * 1.762, 0.911, 0, 0.954, 0.216, 18.711, teal, Fx.lacquer);
    k.box(d * 1.715, 1.036, 0, 0.931, 0.082, 18.696, cream, Fx.concrete);
    k.box(d * 1.722, 1.084, 0, 0.161, 0.018, 18.664, gold, Fx.lacquer);
    k.box(d * 1.286, 0.969, 0, 0.118, 0.067, 18.759, gold, Fx.lamp);
    for (let i = -3; i <= 3; i++) {
      const z = pitch * i;
      column(k, d, z, abs(i) === 3);
      if (abs(i) === 3) continue;
      if (i === 2) continue;
      const u = (i + 0.5) * pitch;
      k.local(d * gate, 0, u, (PI / 2) * d, () => {
        k.box(0, 2.914, 0, 1.116, 0.817, 0.164, navy, Fx.lacquer);
        k.box(0, 2.915, 0.038, 1.012, 0.746, 0.156, coral, Fx.lacquer);
        k.box(0, 2.914, 0.05, 0.899, 0.63, 0.164, red, Fx.lacquer);
        k.rod([-0.319, 3.134, 0], [-0.319, 4.127, 0], 0.032, gold, Fx.chrome, 6);
        k.rod([0.319, 3.134, 0], [0.319, 4.127, 0], 0.032, gold, Fx.chrome, 6);
        k.box(0, 4.162, 0.02, 3.141, 0.118, 0.183, teal, Fx.lacquer);
        numberPlate(k, i + 3, 0, 2.914, 0.153, 0.453, white, Fx.lamp);
      });
    }
    for (const dir of [-1, 1]) {
      k.local(d * gate, 0, dir * 2.5 * pitch, (PI / 2) * d, () => {
        k.box(0, 1.284, 0, pitch, 0.493, 0.096, lagoon, Fx.lacquer);
        k.rod([-pitch / 2, 1.572, 0], [pitch / 2, 1.572, 0], 0.062, copper, Fx.chrome, 8);
        for (let j = -2; j <= 2; j++) star(k, j * 0.487, 1.274, 0.062, 0.203 - 0.031 * abs(j), cream, Fx.lamp, 5);
      });
    }
  }
}
function waiting(k: Kit) {
  for (const d of [-1, 1]) {
    for (let i = -2; i <= 1; i++) {
      const z = (i + 0.5) * pitch;
      k.local(d * 3.919, 0.086, z, (d * PI) / 2, () => {
        for (const j of [-1, 1]) {
          k.flat(0.98 * j, 0.001, -0.486, 0.067, 1.524, white, Fx.marking);
          k.flat(0.781 * j, 0.001, 0.283, 0.464, 0.067, white, Fx.marking);
          k.local(0.127 * j, 0.002, -0.712, j * -0.649, () => k.flat(0, 0, 0, 0.467, 0.146, teal, Fx.marking));
        }
      });
    }
    for (let j = -9; j <= 9; j++)
      k.local(d * 5.932, 0.083, j * 0.979, PI / 4, () => {
        k.flat(0, 0.001, 0, 0.551, 0.551, j % 2 ? teal : coral, Fx.porcelain);
        k.flat(0, 0.004, 0, 0.254, 0.254, cream, Fx.porcelain);
      });
  }
}

function gates(k: Kit) {
  for (const d of [-1, 1]) {
    for (let i = -2; i <= 1; i++) {
      k.local(d * gate, 0, (i + 0.5) * pitch, (d * PI) / 2, () => {
        k.box(0, 1.443, 0, pitch - 0.24, 0.157, 0.102, teal, Fx.lacquer);
        k.box(0, 1.517, 0, pitch - 0.236, 0.061, 0.129, gold, Fx.chrome);
        for (let j = -4; j <= 4; j++) k.post(0.278 * j, 0.797, 0, 0.032, 0.644, silver, Fx.chrome, 6);
        k.box(0, 1.234, 0.054, 0.591, 0.429, 0.097, navy, Fx.lacquer);
        star(k, 0, 1.227, 0.118, 0.174, lemon, Fx.lamp, 5);
      });
    }
  }
}
function operator(k: Kit) {
  k.box(0, 0.759, 0, 1.691, 1.377, 0.791, teal, Fx.panel);
  k.box(0, 0.87, 0, 1.723, 0.588, 0.806, navy, Fx.lacquer);
  k.box(0, 1.397, 0, 1.829, 0.087, 0.837, gold, Fx.chrome);
  k.box(0, 1.343, 0, 1.836, 0.037, 0.871, cream, Fx.lamp);
  k.box(0, 1.467, 0, 1.81, 0.084, 0.861, deep);
  k.box(0, 1.613, 0.019, 1.514, 0.432, 0.424, navy, Fx.lacquer, -0.422);
  raisedLetters(k, "CREW", 0, 0.878, 0.426, 0.284, cream, 0.956, Fx.lamp);
  k.local(0, 1.641, 0.016, PI, () =>
    k.pitch(0, -0.68, () => {
      k.box(-0.211, 0, 0.256, 0.777, 0.344, 0.055, ink, Fx.lacquer);
      for (let j = 0; j < 4; j++) {
        k.oval(
          0.371 + 0.109 * (j % 2),
          0.077 * (j < 2 ? -1 : 1),
          0.259,
          0.089,
          0.083,
          0.141,
          [gold, white, coral, lagoon][j],
          Fx.lamp,
          8,
          5,
        );
        k.box(-0.489 + j * 0.186, 0.013, 0.288, 0.121, 0.208, 0.018, lagoon, Fx.lamp);
      }
    }),
  );
  k.local(0, 0.069, -0.891, 0.782, () => person(k, 81368, "stand", false, "agent"));
}
export function stationHouse(g: Grounds) {
  g.draw((k) =>
    k.local(station, 0, 0, 0, () => {
      deck(k);
      canopy(k);
    }),
  );
  g.solid(station, 0, gate * 2 + 0.137, stationHalf * 2, 1.582);
  g.solid(station, 0, half * 2, length * 2, 2.712, 4.131);
  g.detail(station, 0, 95, waiting);
  for (const d of [-1, 1]) {
    const x = station + d * 3.819,
      z = 7.62 * d;
    g.solid(x, z, 1.893, 1.213, 1.951);
    g.detail(x, z, 102, operator, d > 0 ? PI : 0);
    for (let j = -3; j <= 3; j++) g.solid(station + d * gate, j * pitch, 0.527, 0.527, 5.816);
    for (let j = -1; j <= 1; j++) g.lamp(station + d * 4.324, j * 6.4, 9.385, 0xffc791, 0.377);
    g.guest(station + d * 3.129, -d * 4.281, PI * 0.512 * d, 0.081);
    g.guest(station + d * 3.516, -d * 5.194, PI * 0.389 * d, 0.081, "camera");
  }
  const k = new Kit();
  gates(k);
  const sliding = g.s.view.mesh(k);
  sliding.position.set(g.x + station, 0, g.z);
  return (t: number) => {
    const now = Math.max(trainTime(t, 0), trainTime(t, 1), trainTime(t, 2));
    const open = smooth(runTime + 0.305, runTime + 1.578, now) * smooth(cycle - 0.449, cycle - 1.661, now);
    sliding.position.y = -0.658 * open;
  };
}
