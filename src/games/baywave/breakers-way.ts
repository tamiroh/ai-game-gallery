import { Grounds } from "./grounds";
import { Fx, type V, type Kit } from "./kit";
import { walkway } from "./landscape";
import { ballpark, TAU } from "./map";
import { cream, iron, type Scenery } from "./scenery";
import { kiosk, strings, table } from "./quayside";
import { leatherBall } from "./baseball";
import { person } from "./citizens";

const navy = 0x244068;
const gold = 0xffbf41;
const blue = 0x256598;
const red = 0xe64536;
const amber = 0xffd788;
const sand = 0xf6e0ae;
const axis = 6.487;

function star(k: Kit, x: number, y: number, z: number, r: number, c: number) {
  const pt = (j: number): V => [
    x + r * (j % 2 ? 0.473 : 1) * Math.sin((TAU * j) / 10),
    y,
    z + r * (j % 2 ? 0.473 : 1) * Math.cos((TAU * j) / 10),
  ];
  for (let j = 0; j < 10; j++) k.tri([x, y, z], pt(j), pt(j + 1), c, Fx.marking);
}
function badge(g: Grounds, x: number, z: number, d: number, c: number) {
  g.solid(x, z, 0.321, 0.321, 7.53);
  g.lamp(x, z, 11.613, c === blue ? 0xa4dbff : 0xffb677, 0.817);
  g.draw((k) => {
    k.post(x, 0.041, z, 0.116, 7.492, navy, Fx.paint, 7, 0.076);
    k.post(x, 0.031, z, 0.248, 0.629, c, Fx.paint, 9, 0.204);
    k.post(x, 0.624, z, 0.205, 0.127, gold, Fx.chrome, 9, 0.131);
    k.box(x - 0.988 * d, 6.79, z, 2.146, 0.077, 0.123, amber, Fx.lamp);
    k.oval(x, 7.536, z, 0.674, 0.674, 0.674, cream, Fx.lamp, 10, 6);
    for (const a of [0, Math.PI])
      k.local(x - 1.043 * d, 5.12, z, a, () => {
        k.front(0, 0, 0, 1.804, 3.331, c);
        k.front(0, 0.841, 0.012, 1.734, 0.902, cream, Fx.island + 14);
        k.front(0, -1.086, 0.014, 1.803, 0.264, sand);
        k.front(0, -1.376, 0.014, 1.804, 0.146, gold, Fx.lamp);
        k.pitch(0, Math.PI * 0.5, () => star(k, 0, 0.028, 0.26, -0.624, cream));
      });
  });
}
function colonnade(g: Grounds) {
  const { x, z } = g;
  walkway(
    g.s,
    [
      [x, z - 38.719],
      [x, z],
      [x, z + 38.951],
    ],
    6.762,
    Fx.cobble,
    0xe3b289,
    0.062,
  );
  walkway(
    g.s,
    [
      [404.259, 1063.537],
      [434.369, 1063.537],
      [480, 1063.156],
      [526, 1062.664],
      [537.384, 1062.664],
    ],
    2.213,
    Fx.cobble,
    0xd69e79,
    0.048,
  );
  walkway(
    g.s,
    [
      [436.54, 1098.119],
      [x, 1098.119],
      [505.781, 1098.119],
    ],
    3.493,
    Fx.cobble,
    0xd69e79,
    0.048,
  );
  for (const [cx, cz, to] of [
    [436.54, 1088.291, 404.259],
    [505.781, 1091.781, 537.384],
  ]) {
    walkway(
      g.s,
      [
        [cx, 1098.119],
        [cx, cz],
      ],
      3.52,
      Fx.cobble,
      0xd69e79,
      0.056,
    );
    walkway(
      g.s,
      [
        [cx, cz],
        [to, cz],
      ],
      3.466,
      Fx.cobble,
      0xd69e79,
      0.067,
    );
    for (const az of [cz, 1098.119]) g.s.kit.post(cx, 0.018, az, 2.076, 0.055, 0xdca573, Fx.cobble, 16);
  }
  g.draw((k) => {
    k.flat(0, 0.029, 0, 15.117, 76.962, 0xb14b33, Fx.brick);
    for (const d of [-1, 1]) {
      for (const [i, c] of [sand, navy, gold].entries())
        k.flat(d * (3.398 + i * 0.26), 0.071, 0, 0.257, 76.914, c, Fx.marking);
      k.flat(d * 7.413, 0.034, 0, 0.192, 76.881, sand);
      k.flat(d * 5.141, 0.037, 0, 1.771, 76.881, navy, Fx.tile);
      for (let i = -7; i <= 7; i++) {
        const x = d * 5.138,
          z = i * 5.087;
        k.local(x, 0, z, Math.PI / 4, () => {
          k.flat(0, 0.052, 0, 1.532, 1.532, 0xe7ad52);
          k.flat(0, 0.056, 0, 1.408, 1.408, navy);
        });
        star(k, x, 0.061, z, 0.729, gold);
      }
      for (const p of [-33, -24.276, -12.964, -5.86, 6.571, 13.476, 24.134, 33.211]) {
        k.flat(d * 8.542, 0.026, p, 2.532, 3.802, 0xebb383, Fx.stone);
      }
    }
  });
  for (const d of [-1, 1]) {
    for (const [i, p] of [-33, -24.276, -12.964, -5.86, 6.571, 13.476, 24.134, 33.211].entries()) {
      g.tree(d * 8.433, p, 6.649 + 1.481 * Math.sin(3.411 * i), i % 3);
      if (i % 2 === 0 || i === 7) g.planter(d * 8.159, p + 1.097, 1.334, 1.117, 0xa65c40, true);
    }
    for (const [i, p] of [-34.148, -24.181, -13.852, -5.386, 5.386, 13.852, 24.181, 34.148].entries())
      badge(g, d * axis, p, d, (i + (d > 0 ? 0 : 1)) % 2 ? blue : red);
    g.draw((k) => {
      strings(k, { x: -axis, z: d * 24.181 }, { x: axis, z: d * 24.181 }, 7.367, 0.639, d > 0 ? blue : red, true);
      strings(k, { x: d * axis, z: -13.852 }, { x: d * axis, z: 13.852 }, 7.267, 0.536, red, true);
    });
  }
}
function trophy(g: Grounds, x: number, z: number) {
  const bronze = 0xc98943;
  g.solid(x, z, 4.091, 4.091, 7.74);
  g.draw((k) =>
    k.local(x, 0, z, 0.823, () => {
      k.post(0, 0.018, 0, 3.551, 0.068, 0xbf865a, Fx.cobble, 32);
      k.post(0, 0.075, 0, 2.182, 0.187, navy, Fx.stone, 20);
      k.post(0, 0.262, 0, 2.019, 0.111, gold, Fx.lamp, 20);
      k.post(0, 0.373, 0, 1.917, 1.192, navy, Fx.stone, 16, 1.709);
      k.post(0, 1.562, 0, 1.793, 0.127, bronze, Fx.chrome, 16);
      k.post(0, 1.69, 0, 1.697, 0.194, blue, Fx.stone, 16);
      k.post(0, 1.882, 0, 0.491, 1.872, bronze, Fx.chrome, 12, 0.661);
      for (const d of [-1, 1]) {
        k.rod([-1.31 * d, 1.881, 0], [2.711 * d, 6.542, 0], 0.151, bronze, Fx.bronze, 10, 0.268);
        k.rod([1.071 * d, 4.639, 0], [2.932 * d, 6.804, 0], 0.253, bronze, Fx.bronze, 12, 0.363);
        k.rod([1.287 * d, 4.893, 0], [1.586 * d, 5.239, 0], 0.301, navy, Fx.bronze, 12, 0.322);
        k.oval(2.911 * d, 6.79, 0, 0.711, 0.718, 0.708, bronze, Fx.bronze, 12, 7);
        k.local(0, 0.966, d * 1.912, d > 0 ? 0 : Math.PI, () => {
          k.box(0, 0, 0, 1.962, 0.966, 0.119, gold, Fx.chrome);
          k.front(0, 0, 0.071, 1.771, 0.801, cream, Fx.island + 14);
        });
      }
      leatherBall(k, 0, 4.492, 0.386, 1.53, true);
    }),
  );
  g.lamp(x, z, 13.142, 0xffac4e, 1.113);
}
function supporters(g: Grounds, x: number, z: number, angle: number, seed: number) {
  g.solid(x, z, 0.589, 0.558, 1.849);
  g.detail(
    x,
    z,
    87,
    (k) => {
      k.local(0, 0.037, 0, 0, () => person(k, seed, "stand"));
      k.rod([0.246, 0.877, -0.174], [0.421, 2.472, -0.213], 0.018, iron, Fx.chrome, 6);
      for (const d of [-1, 1])
        k.local(0.771, 2.238, -0.213, d > 0 ? 0 : Math.PI, () => {
          k.front(0, 0, 0, 0.724, 0.455, cream, Fx.island + 14);
        });
    },
    angle,
  );
}
export function breakersWay(s: Scenery) {
  const g = new Grounds(s, ballpark.x, 1079);
  colonnade(g);
  trophy(g, -17.242, -27.324);
  for (const [x, z, c] of [
    [-25.943, -23.662, 4],
    [-24.112, -32.064, 2],
    [-23.417, -13.232, 2],
    [-26.817, 14.763, 0],
    [-15.631, 29.82, 4],
    [19.912, 23.664, 4],
    [14.241, 31.112, 2],
    [21.07, -32.53, 0],
    [20.48, -22.381, 4],
    [19.827, -12.398, 2],
    [13.627, -12.871, 4],
  ])
    g.tree(x, z, 6.757, c);
  for (const d of [-1, 1]) {
    g.seat(-17.242 + d * 3.87, -33.018);
    g.seat(15.366 + d * 2.306, -11.364, 0);
    g.planter(-23.724, -27.797 + d * 2.443, 1.182, 4.303, 0xa77568, true);
    g.seat(-22.231, -27.541 + d * 2.376, Math.PI / 2);
    g.planter(d * 16.484, 33.63, 7.41, 1.037, 0x917471, true);
    g.seat(d * 16.484, 34.868);
    g.seat(22.404, 10.186 + d * 2.537, -Math.PI / 2);
    g.post(d * 20.187, 32.108);
    g.post(d * 14.907, -34.226);
    g.post(d * 16.683, 22.886);
    supporters(g, d * 5.996, 28.61 + d * 1.21, -3.013 * d, 73 + d);
    g.guest(6.893 * d, 30.114 + d * 1.332, d * 2.819);
    g.guest(-14.193, -24.143 + d * 0.731, 0.814, 0.031, d > 0 ? "camera" : "admire");
  }
  kiosk(g, 14.518, -32.166, 0, 209, red, 14);
  table(g, 13.094, -25.418, blue, Math.PI * 0.5);
  table(g, 18.311, -26.735, red);
  g.guest(15.938, -29.181, 0.337);
  g.sitter(-21.113, -33.018, 0.092);
  g.sitter(22.404, 7.649, -Math.PI / 2);
  g.guest(21.189, 10.223, 1.622);
  g.guest(21.148, 14.576, 1.107);
  g.guest(13.425, 16.614, -0.117);
  g.guest(8.372, 11.519, -1.606);
  g.guest(-11.443, 4.042, 1.415);
  g.guest(-11.177, -4.742, 1.782);
  g.guest(-18.312, 25.151, -1.127);
  g.seat(-20.235, 24.012, Math.PI * 0.5);
  g.seat(-20.235, 28.327, Math.PI * 0.5);
  g.planter(-21.737, 26.238, 1.209, 8.456, 0x99706b, true);
  g.finish(482);
}
