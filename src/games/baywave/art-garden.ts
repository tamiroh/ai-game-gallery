import * as T from "three";
import { palmRow } from "./breakers";
import { picnic } from "./clover-park";
import { Border } from "./flower-hills";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { smooth, TAU } from "./map";
import { pergola } from "./quayside";
import { cream, type Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const jade = 0x1e776e,
  vermilion = 0xf44831,
  amber = 0xffb723,
  indigo = 0x395aea;
const navy = 0x273051,
  pearl = 0xe0e6cb;

function tube(k: Kit, color: number, lean: number, h: number) {
  const axis = new T.Vector3(lean, h, 1.326).normalize();
  const up = new T.Vector3(1, 0, 0);
  up.addScaledVector(axis, -axis.x).normalize();
  const radial = axis.clone().cross(up);
  const coord = (t: number, x = 0, y = 0): V => [
    t * lean + x * up.x + y * radial.x,
    1.193 + t * h + x * up.y + y * radial.y,
    t * 1.326 + x * up.z + y * radial.z,
  ];
  const at = (a: number, t: number, lift = 0): V => {
    const u = smooth(0.514, 1, t);
    const r = 0.937 + 0.029 * cos(a * 6 + u * 5) * u + 0.039 * sin(t * 8);
    return coord(t, (r + lift + u * 0.497) * cos(a), (r + lift - 0.893 * u) * sin(a));
  };
  const stripe = (a: number, b: number, c: number, fx: Fx = Fx.paint, rows = 1) => {
    k.sheet(
      22,
      rows,
      (u, v) => at(TAU * u, a + (b - a) * v),
      () => c,
      fx,
      1,
    );
  };
  k.rod(coord(-0.086), coord(-0.031), 0.493, pearl, Fx.chrome, 18, 0.51);
  for (let i = 0; i < 3; i++)
    k.rod(coord(-0.081 + i * 0.023), coord(-0.07 + i * 0.023), 0.525, navy, Fx.chrome, 16, 0.525, false);
  k.rod(coord(-0.037), coord(0.002), 0.512, pearl, Fx.chrome, 22, 0.957);
  stripe(0, 0.067, navy, Fx.chrome);
  stripe(0.067, 0.152, cream);
  stripe(0.152, 0.367, color, Fx.lacquer, 3);
  stripe(0.367, 0.379, navy);
  stripe(0.379, 0.702, cream, Fx.paint, 4);
  stripe(0.702, 0.723, navy);
  stripe(0.723, 0.872, color, Fx.lacquer, 3);
  stripe(0.872, 0.967, pearl, Fx.chrome, 3);
  stripe(0.967, 1, navy, Fx.chrome);
  for (const side of [PI * 0.5, PI * 1.5]) {
    k.sheet(
      15,
      6,
      (u, v) => {
        const a = u * 2 - 1;
        const center = 0.522 + 0.065 * a;
        return at(side + a, center + (v - 0.5) * (0.137 + 0.073 * cos(a * PI * 0.77)), 0.052);
      },
      () => color,
      Fx.lacquer,
      1,
    );
    for (let i = 0; i < 3; i++) {
      k.oval(...at(side + (i - 1) * 0.242, 0.539, 0.062), 0.149, 0.137, 0.16, cream, Fx.lamp, 7, 5);
    }
  }
  k.rod(coord(0.989, -1.492), coord(0.989, 1.492), 0.114, pearl, Fx.chrome, 8);
  for (let j = -8; j <= 8; j++)
    k.rod(coord(0.951, j * 0.158, 0.112), coord(0.99, j * 0.158, 0.112), 0.023, navy, Fx.chrome, 5);
  k.rod([0, 0, 0], coord(-0.081), 0.466, color, Fx.lacquer, 16, 0.333);
  k.oval(0, 0.194, -0.331, 2.113, 0.414, 2.217, color, Fx.lacquer, 16, 6);
  for (let i = 0; i < 9; i++) {
    const a = (TAU * i) / 9;
    k.oval(0.92 * cos(a), 0.099, -0.42 + 0.943 * sin(a), 0.433, 0.253, 0.693, color, Fx.lacquer, 7, 4, 0, a, 0);
  }
}
function dye(g: Grounds, border: Border) {
  for (const [x, z, h, lean, c, run] of [
    [865.377, 646.127, 4.368, -1.423, indigo, 4.196],
    [873.273, 645.767, 6.343, 0.624, vermilion, 6.066],
    [881.011, 644.814, 5.034, 1.997, amber, 7.533],
  ]) {
    g.draw((k) => k.local(x, 0.016, z, 0, () => tube(k, c, lean, h)));
    g.solid(x, z, 1.39, 1.533, 1.61);
    g.solid(x + lean * 0.307, z + 0.377, 2.139 + Math.abs(lean * 0.564), 2.573, h + 1.326, 1.051);
    g.lamp(x, z, 8.47, c, 0.52);
    const start = z - 0.758;
    const line = (v: number) => x + 0.932 * sin(v * 5.71) * v;
    border.ribbon(g.s, run, (v, d) => [line(v) + d * (0.581 + v * 0.646), start - v * run], 2.523, c);
    for (let i = 0; i < 3; i++) {
      const v = i / 3;
      const x = line(v),
        z = start - v * run;
      g.draw((k) => k.oval(x, 0.056, z, 1.941 + v, 0.205, 2.914, c, Fx.lacquer, 12, 5));
    }
  }
}

function watch(g: Grounds, border: Border) {
  pergola(g, 843, 647.256, 0, navy);
  g.sitter(842.483, 646.298, 0, 0.605);
  g.guest(846.116, 647.977, 2.649, 0.056);
  g.tree(852.283, 647.848, 6.124, 4);
  g.post(855.807, 648.931, navy);
  g.tree(861.617, 642.587, 4.339, 6);
  g.seat(869.273, 649.166, PI);
  g.sitter(868.719, 649.112, PI);
  g.seat(877.036, 648.841, PI);
  g.post(878.736, 648.883, navy);
  g.guest(875.724, 644.416, 1.962);
  g.tree(884.471, 648.756, 5.649, 1);
  border.ribbon(g.s, 7.277, (v, d) => [891.823 + v * 7.277, 648.817 + d - 0.713 * sin(PI * v)], 1.961, vermilion);
  g.tree(893.317, 645.422, 6.368, 2);
  g.tree(897.246, 645.938, 5.124, 4);
  picnic(g, 894.716, 639.642, indigo, -0.264);
  g.seat(897.31, 633.165);
  g.guest(901.287, 637.957, -2.713);
  g.post(891.564, 634.176, jade);
  g.tree(902.154, 632.586, 7.291, 4);
  border.ribbon(g.s, 9.176, (v, d) => [906.156 + v * 2.142 + d, 632.129 + v * 9.176], 1.635, amber);
  g.post(908.587, 649.372, jade);
  for (const [i, z] of [635.777, 645.957].entries()) {
    g.planter(916.237 + i * 0.691, z, 1.849, 5.124, 0xd79057, true);
    g.seat(917.802 + i * 0.691, z, PI / 2);
    if (i === 0) g.sitter(917.861, z + 0.327, PI / 2);
  }
  g.post(918.332, 632.673, navy);
  g.post(918.521, 649.199, navy);
}

export function artGarden(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  const border = new Border();
  dye(g, border);
  watch(g, border);
  palmRow(g, [
    [835.149, 647.124, 8.285],
    [855.143, 636.872, 10.371],
    [862.858, 649.219, 9.383],
    [882.865, 630.049, 9.714],
    [893.654, 633.217, 8.15],
    [907.729, 633.414, 8.934],
    [907.179, 616.926, 8.137],
    [918.216, 612.881, 8.753],
    [931.121, 599.715, 8.742],
    [929.821, 605.792, 8.043],
    [931.238, 618.297, 9.113],
    [931.154, 625.589, 8.368],
    [918.322, 624.948, 9.834],
  ]);
  g.tree(899.133, 623.636, 6.324, 1);
  g.seat(902.615, 625.332);
  g.post(904.512, 625.332, jade);
  border.ribbon(s, 8.619, (v, d) => [900.539 + v * 8.619, 621.741 - v * 2.143 + d], 2.243, indigo);
  g.tree(929.234, 610.57, 6.662, 3);
  g.tree(918.622, 618.186, 6.863, 6);
  g.tree(925.327, 607.549, 5.774, 4);
  border.ribbon(s, 9.361, (v, d) => [922 + v * 9.361, 623.755 + 1.25 * sin(PI * v) + d], 2.322, amber);
  g.post(931.909, 612.126, jade);
  picnic(g, 925.564, 619.415, vermilion, 0.363);
  g.seat(927.232, 612.679, PI / 2);
  g.sitter(927.326, 612.901, PI / 2);
  g.guest(919.178, 622.413, -1.402);
  g.guest(926.641, 617.471, -2.93);
  g.finish(519);
  border.finish(s);
}
