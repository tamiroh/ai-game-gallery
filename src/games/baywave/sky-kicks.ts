import { pearlPlaza } from "./pearl-plaza";
import { sidelines } from "./bleachers";
import { fieldHouse } from "./field-house";
import { Kit, Fx } from "./kit";
import { Grounds } from "./grounds";
import { highTop, pinion } from "./high-top";
import { squares } from "./square-sites";
import type { Scenery } from "./scenery";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";

const { PI, sin, cos } = Math;
const coral = 0xf04c34,
  orange = 0xff8721,
  sun = 0xffc83f,
  snow = 0xfff6d9;
const navy = 0x182847,
  blue = 0x2459ae,
  aqua = 0x24dcdf,
  pale = 0xb2ffe5;
const shoeX = 13.884,
  shoeZ = -28.716;
const front = -PI / 2;

function pedestal(k: Kit) {
  k.post(0, 0.017, 0, 4.413, 0.124, navy, Fx.cutStone, 32, 4.316);
  k.post(0, 0.129, 0, 4.254, 0.196, blue, Fx.panel, 32, 4.189);
  k.post(0, 0.248, 0, 4.199, 0.043, aqua, Fx.neon, 32);
  k.post(0, 0.322, 0, 4.112, 0.04, 0x2a3c69, Fx.rubber, 32);
  k.post(0, 0.356, 0, 2.713, 0.633, navy, Fx.panel, 32, 3.132);
  k.post(0, 0.941, 0, 3.162, 0.231, coral, Fx.lacquer, 32, 3.441);
  k.post(0, 1.159, 0, 3.431, 0.057, sun, Fx.lamp, 32);
  k.post(0, 1.216, 0, 3.321, 0.046, blue, Fx.panel, 32);
  k.post(0, 1.223, 0, 2.911, 0.044, navy, Fx.marble, 32);
  for (let j = 0; j < 26; j++) {
    const a = (j * TAU) / 26;
    const span = 0.213;
    for (const d of [-1, 1]) {
      k.rod(
        [sin(a) * 2.951, 0.332, cos(a) * 2.951],
        [sin(a + d * span) * 3.349, 1.086, cos(a + d * span) * 3.349],
        0.049,
        j % 2 ? snow : orange,
        Fx.paint,
        5,
      );
    }
    k.oval(3.772 * sin(a), 0.37, 3.772 * cos(a), 0.187, 0.137, 0.189, j % 2 ? aqua : snow, Fx.lamp, 8, 5);
    k.oval(2.481 * sin(a), 1.265, 2.481 * cos(a), 0.214, 0.101, 0.217, j % 2 ? orange : blue, Fx.neon, 7, 5);
  }
  for (let j = 0; j < 4; j++) {
    k.local(0, 0, 0, (j * PI) / 2, () => {
      k.box(0, 0.844, 3.223, 4.538, 0.834, 0.213, navy, Fx.panel);
      for (const d of [-1, 1]) {
        k.box(0, 0.858 + 0.419 * d, 3.332, 4.631, 0.089, 0.111, orange, Fx.lacquer);
        k.box(d * 2.219, 0.844, 3.344, 0.084, 0.872, 0.053, orange, Fx.lacquer);
      }
      raisedLetters(k, "SKY KICKS", 0, 0.86, 3.355, 0.451, snow, 0.977, Fx.lamp);
    });
  }
  k.post(0, 1.262, 0, 1.729, 0.288, blue, Fx.chrome, 24, 1.272);
  k.post(0, 1.507, 0, 1.177, 0.171, pale, Fx.lamp, 24, 1.104);
  k.post(0, 1.653, 0, 1.169, 0.343, navy, Fx.chrome, 24, 0.797);
  k.post(0, 1.929, 0, 0.779, 0.12, orange, Fx.chrome, 24);
  k.post(0, 2.005, 0, 0.737, 0.091, aqua, Fx.lamp, 24);
}
function sculpture(g: Grounds) {
  g.draw((k) => k.local(shoeX, 0, shoeZ, front, () => pedestal(k)));
  g.solid(shoeX, shoeZ, 5.613, 5.613, 1.261);
  for (const d of [-1, 1]) {
    g.solid(shoeX + d * 3.353, shoeZ, 1.092, 3.269, 1.198);
    g.solid(shoeX, shoeZ + d * 3.353, 3.269, 1.092, 1.198);
  }
  g.lamp(shoeX, shoeZ, 13.59, pale, 0.691);
  for (const d of [-1, 1]) g.lamp(shoeX - 3.237, shoeZ + d * 2.554, 8.49, d > 0 ? 0xffdbb1 : 0x81eaff, 0.558);
  const k = new Kit(),
    view = g.s.view;
  highTop(k);
  const boot = view.mesh(k);
  boot.name = "Sky Kicks";
  boot.rotation.order = "YXZ";
  const feathers = [-1, 1].map((d) => {
    pinion(k, d);
    const wing = view.mesh(k, boot);
    wing.position.set(-2.367, 2.453, 1.381 * d);
    wing.name = "Sun wing";
    return wing;
  });
  k.post(0, 0, 0, 0.568, 1, 0x88bcd2, Fx.chrome, 13, 0.298);
  const stem = view.mesh(k);
  const x = g.x + shoeX,
    z = g.z + shoeZ;
  stem.position.set(x, 2.054, z);
  return (t: number) => {
    const dist = view.camera.position.distanceToSquared(stem.position);
    stem.visible = boot.visible = dist < 268 ** 2;
    if (!boot.visible) return;
    const phase = (t * TAU) / 4.663;
    boot.position.set(x, 3.828 + 0.317 * sin(phase), z);
    boot.rotation.set(0.047 * cos(phase), front + 0.636 * sin(t * 0.511), 0.121 + 0.069 * sin(phase + 0.439), "YXZ");
    stem.scale.y = boot.position.y - 1.837;
    for (let j = 0; j < 2; j++) {
      const f = feathers[j];
      f.rotation.x = (j ? 1 : -1) * (0.471 * sin(phase + 0.945) - 0.127);
      f.rotation.z = 0.051 * sin(phase);
    }
  };
}

export function skyKicks(s: Scenery) {
  const { x, z } = squares.hoops;
  const g = new Grounds(s, x, z);
  const shoe = sculpture(g);
  const ball = fieldHouse(g);
  const flags = sidelines(g);
  pearlPlaza(g);
  g.finish(723);
  return (t: number, time: number, wet: number) => {
    shoe(t);
    ball(t);
    flags(time, wet);
  };
}
