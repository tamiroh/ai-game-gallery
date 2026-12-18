import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { person } from "./citizens";
import { cone } from "./apron";
import { groundCrew } from "./ground-crew";
import { iron, cream, railColor } from "./scenery";

const { PI, cos, sin } = Math;
const pearl = 0xeae5d5,
  brass = 0xf4a82a,
  ink = 0x22273c,
  powder = 0x427491,
  red = 0xc94832,
  steel = 0x8d9bac,
  tire = 0x181923,
  cold = 0xadd5e8;

export function turbine(k: Kit, x: number, y: number, z: number) {
  const edge = 0.993;
  k.rod([x, y, z + 0.031], [x, y, z + 0.095], edge + 0.043, tire, Fx.rubber, 24);
  k.rod([x, y, z - 0.053], [x, y, z + 0.043], edge + 0.049, iron, Fx.chrome, 24, edge + 0.099, false);
  k.rod([x, y, z + 0.03], [x, y, z - 0.052], edge + 0.003, steel, Fx.chrome, 24, edge + 0.022, false);
  k.rod([x, y, z - 0.052], [x, y, z - 0.09], edge + 0.023, steel, Fx.chrome, 24, edge + 0.051, false);
  for (let i = 0; i < 25; i++) {
    const a = (i * TAU) / 25;
    const p = (r: number, angle: number, rise: number): V => [x + r * cos(a + angle), y + r * sin(a + angle), z + rise];
    const shade = i % 2 ? 0x718197 : 0x909eb2;
    const segment = (r: number, u: number, w: number, s: number, v: number, b: number) => {
      const a = p(r, u, -0.091),
        d = p(r, u + w, -0.001),
        c = p(s, v + b, -0.001),
        f = p(s, v, -0.113);
      k.quad(a, d, c, f, shade, Fx.chrome);
      k.quad(a, f, p(s, v - 0.024, -0.134), p(r, u - 0.034, -0.124), 0xc4d3d9, Fx.chrome);
    };
    segment(0.307, 0, 0.25, 0.676, 0.216, 0.184);
    segment(0.676, 0.216, 0.184, 0.989, 0.323, 0.156);
  }
  k.rod([x, y, z - 0.114], [x, y, z + 0.041], 0.334, iron, Fx.chrome, 18, 0.412);
  k.rod([x, y, z - 0.477], [x, y, z - 0.115], 0.081, ink, Fx.panel, 18, 0.338);
  k.oval(x, y, z - 0.471, 0.164, 0.166, 0.128, cream, Fx.chrome, 9, 5);
  const spiral = (i: number): V => {
    const a = i * 0.326,
      r = 0.067 + i * 0.0176;
    return [x + r * cos(a), y + r * sin(a), z - 0.514 + i * 0.0246];
  };
  for (let j = 0; j < 14; j++) k.rod(spiral(j), spiral(j + 1), 0.018, cream, Fx.white, 5, 0.023, false);
}
function catwalk(g: Grounds, x: number, z: number, y: number, d: number) {
  g.solid(x, z, 4.319, 1.92, y + 1.16);
  g.draw((k) => {
    k.box(x, 0.356, z, 4.188, 0.282, 1.801, red, Fx.panel);
    k.box(x, y - 0.297, z, 4.233, 0.289, 1.807, brass, Fx.panel);
    k.box(x, y - 0.101, z, 4.297, 0.147, 1.892, ink, Fx.panel);
    for (const side of [-1, 1]) {
      const u = x + 1.971 * side;
      k.box(u, y + 0.531, z, 0.094, 1.123, 0.112, red);
      for (const v of [-1, 1]) {
        const a = z + v * 0.746;
        k.rod([u, 0.42, a], [x - 1.878 * side, y - 0.314, a], 0.092, iron, Fx.panel, 6);
        k.post(u, 0.453, a, 0.084, y - 0.727, red, Fx.panel, 7);
      }
      k.box(u, y + 1.083, z, 0.111, 0.109, 1.711, red);
    }
    k.box(x, y + 1.083, z + d * 0.811, 4.087, 0.104, 0.103, red);
  });
  g.detail(
    x,
    z,
    124,
    (k) => {
      for (const side of [-1, 1]) {
        for (const sign of [-1, 1]) {
          const z = sign * 0.823;
          k.rod([side * 1.873, 0.307, z - 0.14], [side * 1.873, 0.307, z + 0.14], 0.237, tire, Fx.rubber, 9);
          k.rod([side * 1.873, 0.307, z - 0.16], [side * 1.873, 0.307, z + 0.16], 0.127, steel, Fx.chrome, 8);
          k.box(side * 1.973, y + 0.531, z, 0.103, 1.112, 0.103, red);
        }
        k.box(side * 0.757, y + 0.539, d * 0.815, 0.095, 1.087, 0.086, red);
      }
      k.box(0, y + 0.49, d * 0.813, 4.201, 0.081, 0.077, brass);
      for (const u of [-0.279, 0.279]) k.box(u, 0.539 * y, 0.913 * d, 0.069, 1.085 * y, 0.069, railColor);
      for (let i = 0; i < y / 0.287; i++) k.box(0, i * 0.269 + 0.233, 0.948 * d, 0.587, 0.059, 0.113, steel, Fx.panel);
      k.local(-0.518, y - 0.023, 0, d === 1 ? 0.074 : PI, () =>
        person(k, 432 + Math.round(x * 128) + 1001, "stand", false, "crew"),
      );
      chest(k, 0.836, y, 0.114, 0);
    },
    0,
  );
  g.lamp(x, z, 9.67, 0xffddaa, 0.638);
}
function chest(k: Kit, x: number, y: number, z: number, angle: number) {
  k.local(x, y, z, angle, () => {
    k.box(0, 0.434, 0, 1.081, 0.787, 0.641, red, Fx.panel);
    k.box(0, 0.843, 0, 1.122, 0.057, 0.677, iron, Fx.chrome);
    for (let j = 0; j < 5; j++) {
      k.box(0, 0.135 + j * 0.14, 0.329, 0.973, 0.11, 0.063, 0xaf3624);
      k.box(0, 0.165 + j * 0.14, 0.374, 0.824, 0.023, 0.067, railColor, Fx.chrome);
    }
    k.box(0.229, 0.918, 0.146, 0.371, 0.126, 0.211, brass, Fx.panel);
    k.rod([-0.39, 0.898, 0.174], [-0.216, 0.898, -0.126], 0.034, steel, Fx.chrome, 6);
    for (const d of [-1, 1]) {
      k.rod([d * 0.369, 0.048, -0.233], [d * 0.369, 0.048, -0.142], 0.079, tire, Fx.rubber, 6);
      k.rod([d * 0.369, 0.048, 0.233], [d * 0.369, 0.048, 0.142], 0.079, tire, Fx.rubber, 6);
    }
  });
}
function workshop(g: Grounds, d: number) {
  const a = d === 1 ? PI : 0,
    z = d * 22.661;
  g.solid(0, z, 21.857, 1.572, 2.517);
  for (const i of [-1, 0, 1]) {
    const x = i * 7.269;
    g.draw((k) =>
      k.local(x, 0, z, a, () => {
        k.box(0, 0.641, 0, 7.188, 1.143, 1.54, steel, Fx.panel);
        k.box(0, 1.236, 0, 7.244, 0.168, 1.557, ink, Fx.panel);
        k.box(0, 2.267, -0.625, 7.189, 2.017, 0.25, powder, Fx.panel);
        k.box(0, 3.38, -0.371, 7.223, 0.24, 0.9, iron, Fx.panel);
        k.box(0, 3.244, -0.25, 6.665, 0.149, 0.429, cold, Fx.lamp);
      }),
    );
    g.lamp(x, z - d * 1.573, 8.376, cold, 0.513);
    g.detail(
      x,
      z,
      76,
      (k) => {
        for (let j = -3; j <= 3; j++) {
          const u = j * 1.018;
          k.box(u, 0.642, 0.789, 0.971, 1.032, 0.09, j % 2 ? red : powder, Fx.panel);
          k.box(u + 0.202, 0.991, 0.839, 0.391, 0.059, 0.059, cream);
          if ((j + i * d) % 3 === 0) {
            chest(k, u, 1.343, 0.201, 0.057);
          } else {
            k.post(u, 1.303, 0.32, 0.153, 0.419, j === 1 ? brass : railColor, Fx.chrome);
            for (let p = -1; p <= 1; p++) {
              const dx = u + p * 0.228,
                y = 2.401 - 0.061 * p - 0.101 * cos(j * i);
              k.box(dx, y, -0.421, 0.097, 0.668, 0.134, railColor, Fx.chrome);
              k.oval(dx, y + 0.349, -0.432, 0.181, 0.202, 0.13, cream, Fx.chrome, 6, 3);
              k.box(dx, y - 0.251, -0.409, 0.129, 0.294, 0.144, j % 2 ? brass : red, Fx.paint);
            }
          }
        }
      },
      a,
    );
  }
}
function rotorStand(g: Grounds) {
  const x = 6.409,
    z = 16.838;
  g.solid(x, z, 3.842, 3.647, 3.153);
  g.draw((k) =>
    k.local(x, 1.878, z, 0, () => {
      k.box(0, -1.42, 0, 3.862, 0.444, 3.641, powder, Fx.panel);
      k.box(0, -1.731, 0, 3.477, 0.211, 3.208, ink, Fx.panel);
      k.rod([0, 0, 1.464], [0, 0, 1.867], 0.977, steel, Fx.chrome, 20, 0.787);
      k.rod([0, 0, 1.769], [0, 0, 1.88], 0.647, ink, Fx.panel, 20, 0.62);
      k.rod([0, 0, -1.615], [0, 0, 0.296], 1.231, pearl, Fx.white, 24, 1.103);
      for (const d of [-1, 1]) {
        k.box(d * 1.27, -0.563, 0, 0.249, 1.588, 2.773, brass, Fx.panel);
        k.box(d * 1.276, 0.296, 0, 0.294, 0.132, 2.861, ink);
      }
      for (let i = 0; i < 6; i++) {
        const z = 0.246 + i * 0.221;
        k.rod([0, 0, z], [0, 0, z + 0.276], i % 2 ? 0.926 : 1.036, i % 2 ? iron : railColor, Fx.chrome, 16);
      }
      k.rod([0, 0, -1.674], [0, 0, -1.343], 1.26, steel, Fx.chrome, 24, 1.238);
      turbine(k, 0, 0, -1.721);
    }),
  );
  g.lamp(x, z - 2.217, 10.931, 0xffdca2, 0.812);
}
export function jetWorks(g: Grounds) {
  catwalk(g, 13.056, 3.148, 2.719, 1);
  catwalk(g, -6.071, -3.131, 2.849, -1);
  groundCrew(g, 7.048, -7.616, 3.031);
  groundCrew(g, -3.131, 4.227, 0.634);
  groundCrew(g, 2.234, -20.369, 0.327);
  for (const d of [-1, 1]) {
    workshop(g, d);
    for (const x of [-13.802, 8.583, 14.813]) cone(g, x, 6.631 * d);
    g.detail(d * 9.692, -6.007 * d, 87, (k) => chest(k, 0, 0.102, 0, 0), 0.242);
    g.solid(d * 9.692, -6.007 * d, 1.162, 0.768, 1.097);
    g.draw((k) => {
      for (const sign of [-1, 1]) {
        for (const x of [0.418, 13.235]) {
          if (x > 5 && d < 0) continue;
          k.box(
            x + sign * 0.585,
            0.182,
            x < 5 ? d * 3.344 : 0,
            0.272,
            0.201,
            0.832,
            brass,
            Fx.rubber,
            0,
            0,
            -0.294 * sign,
          );
        }
      }
      for (const x of [-10.961, 11.962]) k.flat(x, 0.081, 16.117 * d, 4.621, 0.14, cream);
    });
  }
  rotorStand(g);
}
