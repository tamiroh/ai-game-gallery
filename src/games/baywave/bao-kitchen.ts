import { Kit, Fx, type V } from "./kit";
import { smooth, TAU } from "./map";
import type { Grounds } from "./grounds";
import { raisedLetters } from "./raised-letters";
import { lantern, roof } from "./jade";
import { lattice } from "./timber";
import { bun, basket, steamer, porcelain } from "./dim-sum";
import { person } from "./citizens";
import type { Vapour } from "./steam";

const { PI, sin, cos } = Math;
const red = 0xb73125,
  ruby = 0x83242b,
  gold = 0xe69937,
  amber = 0xffc773,
  ivory = 0xffedc6;
const wok = 0x30344c,
  teal = 0x16635b,
  spruce = 0x234740,
  wood = 0x94412c,
  ash = 0x472b34;
const x = -13.412,
  z = -21.633;
const high = 5.442;

function windows(k: Kit) {
  k.box(0, 1.964, -2.774, 9.264, 3.929, 0.287, ruby, Fx.woodgrain);
  k.box(0, 0.168, -0.478, 9.238, 0.317, 5.014, teal, Fx.tile);
  k.box(0, 0.601, -0.154, 9.182, 0.216, 5.012, gold, Fx.chrome);
  k.box(0, 2.184, -0.474, 8.421, 3.142, 1.811, ruby, Fx.woodgrain);
  for (let j = -2; j <= 2; j++) {
    const x = j * 1.751;
    k.local(x, 1.939, -2.897, PI, () => lattice(k, 0, 0, 0.037, 1.484, 2.323, true, wood));
    lattice(k, x, 2.107, 0.512, 1.404, 2.217, j % 2 === 0, wood);
  }
  for (const d of [-1, 1]) {
    k.local(d * 4.403, 1.974, -0.182, (d * PI) / 2, () => {
      lattice(k, 1.071, 0, 0.062, 2.197, 2.274, true, ash);
      k.box(-0.066, -1.418, 0, 4.833, 0.783, 0.341, ruby, Fx.panel);
      k.box(-0.077, -1.017, 0, 4.763, 0.121, 0.433, gold, Fx.chrome);
    });
    for (const side of [-1, 1]) {
      const u = d * 4.559,
        v = -0.194 + side * 2.631;
      k.post(u, 0.089, v, 0.246, 3.971, wood, Fx.woodgrain, 11, 0.16);
      k.post(u, 0.061, v, 0.334, 0.44, ash, Fx.marble, 11, 0.284);
      k.post(u, 0.485, v, 0.259, 0.118, gold, Fx.chrome, 11);
      k.post(u, 3.164, v, 0.287, 0.156, amber, Fx.lamp, 11);
      k.post(u, 3.302, v, 0.291, 0.369, red, Fx.paint, 11, 0.43);
    }
  }
  k.box(0, 0.683, 2.438, 9.344, 1.257, 1.032, wood, Fx.siding);
  k.box(0, 0.682, 2.996, 9.274, 0.772, 0.203, teal, Fx.tile);
  k.box(0, 1.284, 2.571, 9.928, 0.194, 1.324, wok, Fx.marble);
  k.box(0, 1.293, 3.228, 9.886, 0.077, 0.063, gold, Fx.chrome);
  k.box(0, 1.147, 3.088, 9.272, 0.071, 0.082, amber, Fx.lamp);
  k.box(0, 3.531, -0.226, 10.713, 0.272, 6.839, ash, Fx.woodgrain);
  for (let i = -5; i <= 5; i++) {
    k.box(i * 0.927, 3.364, -0.181, 0.139, 0.146, 7.291, wood, Fx.woodgrain);
    k.box(i * 0.927, 3.366, 3.476, 0.14, 0.15, 0.04, amber, Fx.lamp);
    k.box(i * 0.874, 0.684, 3.102, 0.166, 0.791, 0.178, red, Fx.lacquer);
  }
  k.local(0, 3.736, -0.247, 0, () => roof(k, 11.972, 8.964, 1.571, spruce, 0.722));
  k.post(0, 4.266, -0.214, 3.101, 0.836, ruby, Fx.lacquer, 38);
  k.post(0, 5.088, -0.214, 3.117, 0.123, amber, Fx.lamp, 38);
  k.post(0, 5.202, -0.214, 2.961, 0.261, wood, Fx.woodgrain, 38);
  for (const d of [-1, 1]) {
    k.local(0, 3.342, d > 0 ? 3.537 : -3.67, d > 0 ? 0 : PI, () => {
      k.box(0, 0, 0, 5.913, 0.883, 0.242, red, Fx.lacquer);
      for (const e of [1, -1]) k.box(0, 0.432 * e, 0.124, 6.137, 0.063, 0.121, gold, Fx.chrome);
      raisedLetters(k, "LUCKY BAO", 0, -0.006, 0.134, 0.538, ivory, 0.962, Fx.lamp);
      for (const side of [-1, 1]) {
        k.post(side * 3.757, -0.411, 0, 0.028, 0.891, wok, Fx.paint, 5);
        lantern(k, side * 3.757, -0.581, 0, 0.476, 0xff5034);
      }
    });
  }
}

function service(k: Kit) {
  for (let i = -3; i <= 3; i++) {
    const u = i * 1.153;
    k.local(u, 1.381, 2.663, -i * 0.194, () => basket(k, 0.444, (i + 3) % 4));
    k.post(u, 1.391, 3.109, 0.041, 0.218, wood, Fx.paint, 6);
    k.box(u, 1.59, 3.12, 0.391, 0.217, 0.083, ruby, Fx.woodgrain, 0.227);
    k.local(u, 1.583, 3.176, 0, () =>
      raisedLetters(k, "" + [3, 5, 3, 6, 3, 5, 2][i + 3], 0, 0, 0, 0.117, amber, 0.91, Fx.lamp),
    );
  }
  for (const d of [-1, 1]) {
    k.local(4.263 * d, 1.377, 2.622, 0, () => {
      for (let j = 0; j < (d === 1 ? 6 : 3); j++) k.local(0, j * 0.156, 0, 0, () => steamer(k, 0.319, 0.167));
      if (d === -1) k.local(0, 0.452, 0, 0, () => basket(k, 0.341, 1));
    });
    k.local(d * 2.18, 0.716, 1.37, PI + 0.173 * d, () => person(k, d < 0 ? 171 : 561, "serve"));
    k.local(d * 0.797, 1.383, 2.121, 0, () => porcelain(k, 0.097));
    k.box(2.21 * d, 2.614, 0.957, 3.137, 0.098, 0.511, ash, Fx.woodgrain);
    for (let i = -4; i <= 4; i++) k.local(d * 2.21 + i * 0.327, 2.663, 0.924, 0, () => porcelain(k, 0.131));
    for (const o of [-1, 1]) {
      const u = d * 2.117 + o * 0.911;
      k.box(u, 0.649, 3.141, 0.61, 0.628, 0.057, wood, Fx.lacquer, 0, 0, PI / 4);
      k.box(u, 0.649, 3.181, 0.488, 0.511, 0.062, gold, Fx.chrome, 0, 0, PI / 4);
      k.box(u, 0.649, 3.224, 0.32, 0.327, 0.052, red, Fx.lacquer, 0, 0, PI / 4);
    }
  }
  k.local(-0.171, 0.702, 1.224, PI - 0.438, () => person(k, 334, "serve"));
}

function display(k: Kit) {
  steamer(k, 2.78, 0.731);
  k.local(0, 0.68, 0, 0, () => steamer(k, 2.783, 0.693, true));
  for (const d of [-1, 1]) k.post(d * 0.524, 1.167, -2.37, 0.094, 2.431, ash, Fx.paint, 10);
}
function mascots(k: Kit) {
  k.post(0, 0.413, 0, 2.201, 0.914, ruby, Fx.lacquer, 36);
  k.post(0, 1.241, 0, 2.319, 0.101, amber, Fx.lamp, 36);
  k.post(0, 1.329, 0, 2.411, 0.092, teal, Fx.lacquer, 36);
  for (let i = 0; i < 15; i++) {
    const a = (i * TAU) / 15;
    k.oval(
      2.11 * sin(a),
      1.446,
      2.11 * cos(a),
      0.913,
      0.272,
      0.838,
      i % 2 ? 0x84a433 : 0x4f9444,
      Fx.leaf,
      9,
      5,
      -0.173,
      a,
    );
  }
  k.local(0, 1.528, 1.18, 0, () => k.pitch(0.719, 0.126, () => bun(k, 1.382, true)));
  for (const d of [-1, 1]) k.local(1.628 * d, 1.463, -0.454, 0.671 * d, () => bun(k, 0.911, true, true));
}

function lid(k: Kit) {
  steamer(k, 2.809, 0.388);
  k.post(0, 0.382, 0, 2.541, 0.089, 0xeead58, Fx.wicker, 40);
  k.post(0, -0.039, 0, 2.613, 0.066, red, Fx.lacquer, 48);
  k.post(0, -0.063, 0, 2.472, 0.036, gold, Fx.chrome, 48);
  k.post(0, -0.081, 0, 2.398, 0.044, 0xe9a359, Fx.wicker, 48);
  for (let i = 0; i < 12; i++)
    k.local(0, 0, 0, (i * TAU) / 12, () => {
      k.oval(0, -0.095, 2.271, 0.139, 0.071, 0.129, amber, Fx.lamp, 9, 5);
      k.box(0, -0.093, 1.474, 0.069, 0.039, 1.021, wood, Fx.woodgrain);
    });
  for (let j = -4; j <= 4; j++) {
    const x = j * 0.556;
    k.box(x, 0.487, 0, 0.079, 0.052, 2 * Math.sqrt(2.524 ** 2 - x * x), gold, Fx.woodgrain);
  }
  const point = (t: number): V => [0.551 * cos(t * PI), 0.453 + 0.371 * sin(t * PI), 0];
  for (let i = 0; i < 13; i++) k.rod(point(i / 13), point((i + 1) / 13), 0.086, ash, Fx.paint, 8);
}

export function baoKitchen(g: Grounds, steam: Vapour) {
  g.draw((k) =>
    k.local(x, 0, z, PI / 2, () => {
      windows(k);
      k.local(0, high, -0.214, 0, () => display(k));
    }),
  );
  g.detail(x, z, 99, (k) => service(k), PI / 2);
  g.solid(x + 0.114, z, 6.187, 9.753, 5.28);
  g.lamp(x + 3.736, z, 12.451, amber, 0.793);
  g.lamp(x - 1.079, z, 12.625, 0xff6736, 0.422);
  g.lamp(x + 1.354, z, 13.42, 0xffd692, 0.756);
  for (let j = -3; j <= 3; j++) steam.add(g.x + x + 2.671, 1.877, g.z + z - 1.153 * j, 0.426, 13, 0.529, 0.474);
  steam.add(g.x + x, high + 1.48, g.z + z, 1.729, 21, 3.742, 3.576);
  const k = new Kit();
  mascots(k);
  const tray = g.s.view.mesh(k);
  tray.name = "Steamer";
  tray.position.set(g.x + x - 0.214, high, g.z + z);
  for (const d of [-1, 1]) k.post(0, 0, 0.524 * d, 0.071, 1, gold, Fx.chrome, 9);
  const brass = g.s.view.mesh(k);
  brass.position.set(g.x + x - 0.214 - 2.37, high + 3.438, g.z + z);
  lid(k);
  const cover = g.s.view.mesh(k);
  cover.name = "Bao lid";
  cover.rotation.order = "YXZ";
  cover.rotation.y = PI / 2;
  return (time: number) => {
    const t = time % 16;
    const u = smooth(0, 4, t) - smooth(10, 14, t);
    cover.position.set(g.x + x - 0.214 - 1.457 * u, high + 4.323 + 1.037 * u, g.z + z);
    cover.rotation.x = -0.091 - 0.861 * u;
    tray.position.y = high + 0.847 * u;
    brass.scale.y = cover.position.y - brass.position.y - (2.37 - 1.457 * u) * Math.tan(-cover.rotation.x) + 0.026;
    tray.visible =
      brass.visible =
      cover.visible =
        cover.position.distanceToSquared(g.s.view.camera.position) < 427 ** 2;
  };
}
