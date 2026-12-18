import { parasol } from "./beach";
import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { pizzeria } from "./map";
import { carafe, pizza } from "./pizza";
import { cream, iron, wood, type Scenery } from "./scenery";

const red = 0xe24536,
  green = 0x187040,
  amber = 0xfdad27,
  white = 0xffe9bf;
const { PI, sin, cos } = Math;

function chair(k: Kit) {
  for (const d of [-1, 1]) {
    k.rod([d * 0.243, 0.027, -0.221], [d * 0.214, 0.541, -0.217], 0.028, wood, Fx.woodgrain, 6);
    k.rod([d * 0.239, 0.028, 0.234], [d * 0.204, 1.062, 0.317], 0.029, wood, Fx.woodgrain, 6);
    k.rod([d * 0.229, 0.217, 0.225], [d * 0.23, 0.217, -0.209], 0.014, wood, Fx.woodgrain, 5);
  }
  k.box(0, 0.482, 0, 0.536, 0.097, 0.551, green, Fx.wicker);
  k.box(0, 0.551, 0, 0.519, 0.062, 0.534, white, Fx.rubber);
  k.box(0, 0.884, 0.295, 0.472, 0.214, 0.063, green, Fx.wicker, 0.067);
  k.box(0, 1.057, 0.307, 0.504, 0.059, 0.063, cream, Fx.woodgrain);
}
function linen(k: Kit) {
  k.box(0, 0.819, 0, 1.607, 0.097, 1.329, wood, Fx.deck);
  k.box(0, 0.866, 0, 1.638, 0.032, 1.361, white);
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.133;
    if (i % 2 === 0) k.flat(x, 0.885, 0, 0.065, 1.355, 0xff9582);
    if (Math.abs(i) > 5 || i % 2 !== 0) continue;
    const z = 0.131 * i;
    k.flat(0, 0.888, z, 1.627, 0.068, 0xf89c8b);
    for (let j = -3; j <= 3; j++) k.flat(j * 0.266, 0.891, z, 0.066, 0.069, 0xd23631);
  }
  for (const d of [-1, 1]) {
    k.box(0.813 * d, 0.766, 0, 0.027, 0.221, 1.356, white);
    k.box(0, 0.764, 0.673 * d, 1.646, 0.221, 0.024, white);
    k.box(0, 0.681, 0.69 * d, 1.647, 0.044, 0.016, red);
    k.box(0.833 * d, 0.681, 0, 0.017, 0.044, 1.351, red);
    for (let i = -5; i <= 5; i++) {
      k.box(0.828 * d, 0.79, 0.124 * i, 0.012, 0.178, 0.058, 0xf38767);
      k.box(0.146 * i, 0.79, 0.687 * d, 0.068, 0.178, 0.013, 0xf38767);
    }
    for (const s of [-1, 1]) {
      k.box(0.664 * d, 0.438, 0.531 * s, 0.083, 0.798, 0.086, iron, Fx.chrome);
    }
  }
}
function patio(g: Grounds, x: number, z: number, style: number, direction: number, cover: boolean) {
  const side = Math.abs(sin(direction)) > 0.5;
  g.solid(x, z, side ? 2.811 : 1.641, side ? 1.651 : 2.81, 1.037);
  if (cover) {
    g.draw((k) =>
      k.local(x + 0.748 * cos(direction), 0.021, z - 0.748 * sin(direction), 0, () =>
        parasol(k, [red, green, amber][style], 3.729, 2.09),
      ),
    );
    g.solid(x + 0.748 * cos(direction), z - 0.748 * sin(direction), 0.16, 0.16, 3.638);
  }
  g.detail(
    x,
    z,
    86,
    (k) => {
      linen(k);
      pizza(k, 0, 0.891, -0.026, style);
      const turn = Math.floor((x + z) * 129.043);
      for (const d of [-1, 1]) {
        k.local(0, 0, 1.021 * d, d > 0 ? 0 : PI, () => {
          chair(k);
          if ((d > 0 && style === 1) || style === 0)
            k.local(0, -0.207, 0, 0, () => person(k, Math.abs(turn + d), "seated"));
        });
        const u = 0.373 * d;
        k.post(u, 0.897, 0.442 * d, 0.169, 0.036, white, Fx.porcelain, 13);
        k.post(u, 0.924, 0.442 * d, 0.146, 0.02, cream, Fx.porcelain, 13);
        k.post(-0.334 * d, 0.898, 0.483 * d, 0.081, 0.174, cream, Fx.glass, 11, 0.09);
        k.post(-0.334 * d, 0.925, 0.483 * d, 0.09, 0.112, d > 0 ? 0xef6233 : amber, Fx.lacquer, 11);
        k.rod([-0.334 * d, 1.012, 0.476 * d], [-0.271 * d, 1.183, 0.513 * d], 0.009, white, Fx.paint, 5);
        k.rod([u - d * 0.213, 0.907, 0.317 * d], [u - d * 0.213, 0.907, 0.581 * d], 0.013, iron, Fx.chrome, 6);
      }
      carafe(k, -0.591, 0.897, 0.063, green);
      carafe(k, -0.547, 0.897, -0.116, 0xeb4b24);
    },
    direction,
  );
  if (style < 2) {
    const n = style === 0 ? [-1, 1] : [1];
    for (const d of n) g.solid(x + sin(direction) * d, z + cos(direction) * d, 0.547, 0.542, 1.536);
  }
}
export function trattoria(s: Scenery) {
  const g = new Grounds(s, pizzeria.x, pizzeria.z);
  for (const d of [-1, 1]) {
    const x = 13.161 * d;
    g.draw((k) => k.flat(x, 0.021, 0, 5.753, 11.268, 0xc67f48, Fx.deck));
    for (const i of [-1, 0, 1]) patio(g, x, i > 0 ? 4.497 : i * 3.189, (d + 1 + i + 3) % 3, PI / 2, i !== 0);
    g.planter(x + 2.282 * d, -2.662, 1.087, 4.512, 0xa34c28, true);
    g.planter(x + 2.282 * d, 4.446, 1.087, 1.512, 0xa34c28, true);
    g.post(x + 2.287 * d, 0, green, 0xffbd62, 3.387);
    g.lamp(x, 0, 8.516, 0xffdf97, 0.538);
  }
  for (const j of [-1, 1]) {
    const x = 5.143 * j;
    patio(g, x, 13.575, j === -1 ? 0 : 1, 0, true);
    g.tree(j * 10.171, 13.966, j === 1 ? 8.453 : 6.715, j === 1 ? 4 : 2);
    g.planter(x + 2.257 * j, 13.575, 1.103, 3.542, 0xcf773c, true);
  }
  g.post(1.617, 14.817, green, 0xffd28a, 3.738);
  g.guest(-8.171, 0.891, -1.862);
  g.guest(3.774, 12.029, -2.271);
  g.guest(-12.491, -1.686, 1.924);
  g.finish(376);
}
