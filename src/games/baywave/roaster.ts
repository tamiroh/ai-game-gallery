import { type Grounds } from "./grounds";
import { Fx, Kit } from "./kit";
import { cream, iron } from "./scenery";
import { dice, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { person } from "./citizens";
import { Vapour } from "./steam";

const { sin, cos, PI } = Math;
const green = 0x14483e,
  copper = 0xbb5e27,
  brass = 0xe99b39,
  coffee = 0x522415,
  light = 0xffcb7a,
  black = 0x252833;
const x = 14.377,
  z = -13.208,
  tray = 5.521;
function axle(k: Kit, y: number, z: number, d: number, r: number, c: number, fx = Fx.chrome) {
  k.rod([0, y, z - d * 0.5], [0, y, z + d * 0.5], r, c, fx, 24);
}
function pressure(k: Kit, x: number, y: number, z: number, r: number, a: number) {
  k.local(x, y, z, 0, () => {
    axle(k, 0, 0, 0.169, r, brass);
    axle(k, 0, 0.083, 0.043, r * 0.914, black);
    axle(k, 0, 0.104, 0.023, r * 0.815, cream, Fx.porcelain);
    for (let j = -5; j <= 5; j++)
      k.box(
        sin(j * 0.466) * r * 0.628,
        cos(j * 0.466) * r * 0.628,
        0.126,
        r * 0.043,
        r * 0.201,
        0.019,
        j > 3 ? 0xd42b17 : green,
        Fx.paint,
        0,
        0,
        -j * 0.466,
      );
    k.rod([0, 0, 0.132], [sin(a) * r * 0.661, cos(a) * r * 0.661, 0.132], r * 0.038, 0xcc261c, Fx.lacquer, 6);
    k.rod([0, 0, 0.146], [0, 0, 0.162], r * 0.111, green, Fx.chrome, 9);
  });
}
function cylinder(k: Kit) {
  k.box(0, 0.224, 0, 5.933, 0.441, 5.982, black, Fx.panel);
  k.box(0, 0.432, 0, 5.924, 0.122, 5.986, brass, Fx.chrome);
  for (const d of [-1, 1]) {
    k.box(d * 1.723, 1.458, 0, 1.229, 2.101, 5.456, green, Fx.panel);
    k.rod([d * 2.519, 0.491, 2.183], [d * 1.904, 2.819, 2.268], 0.239, green, Fx.paint, 7);
    k.post(2.591 * d, 0.474, 1.986, 0.144, 4.926, brass, Fx.chrome, 10);
    for (const h of [0.662, 1.171, 4.869, 5.304]) k.post(d * 2.591, h, 1.986, 0.201, 0.127, black, Fx.chrome, 10);
    k.post(2.591 * d, 5.396, 1.986, 0.244, 0.417, light, Fx.lamp, 9, 0.213);
    k.post(2.591 * d, 5.811, 1.986, 0.267, 0.172, green, Fx.chrome, 8, 0.096);
    k.rod([d * 2.591, 4.881, 1.982], [d * 1.631, 4.884, 1.982], 0.122, brass, Fx.chrome, 8);
  }
  axle(k, 3.143, 0, 4.921, 2.333, copper, Fx.lacquer);
  for (const h of [-2.413, -1.831, -0.516, 0.611, 1.821, 2.31]) axle(k, 3.143, h, 0.163, 2.405, brass);
  axle(k, 3.143, 2.478, 0.362, 2.381, green, Fx.lacquer);
  axle(k, 3.143, 2.678, 0.143, 2.22, brass);
  axle(k, 3.143, 2.739, 0.118, 2.092, black);
  axle(k, 3.143, 2.781, 0.099, 1.944, copper, Fx.lacquer);
  axle(k, 3.143, 2.827, 0.117, 0.894, green);
  axle(k, 3.143, 2.914, 0.122, 0.798, brass);
  axle(k, 3.143, 2.991, 0.131, 0.672, black);
  axle(k, 3.143, 3.079, 0.107, 0.581, 0x61311b, Fx.wicker);
  k.box(0, 1.854, 2.933, 2.049, 0.417, 0.318, green, Fx.panel);
  k.box(0, 1.785, 3.197, 1.883, 0.176, 0.774, brass, Fx.chrome, 0.269);
  for (const n of [-1, 1]) k.box(n * 0.908, 1.948, 3.172, 0.084, 0.379, 0.891, brass, Fx.chrome, 0.269);
  k.post(0, 5.283, 0.243, 0.616, 1.136, copper, Fx.lacquer, 18);
  k.post(0, 6.172, 0.243, 0.681, 0.266, green, Fx.panel, 18);
  k.post(0, 6.336, 0.243, 0.733, 1.834, copper, Fx.lacquer, 20, 2.044);
  k.post(0, 8.113, 0.243, 2.068, 0.179, brass, Fx.chrome, 24);
  k.post(0, 8.278, 0.243, 1.936, 0.026, coffee, Fx.wicker, 24);
  k.post(0, 0.106, -4.567, 0.811, 15.433, copper, Fx.lacquer, 14, 0.611);
  k.rod([0, 4.202, -2.341], [0, 5.027, -4.523], 0.519, black, Fx.panel, 12);
  for (let i = 0; i <= 6; i++) k.post(0, 1.491 + i * 2.262, -4.57, 0.902 - 0.029 * i, 0.172, brass, Fx.chrome, 14);
  k.post(0, 15.464, -4.569, 0.793, 0.48, black, Fx.panel, 14, 0.557);
  k.post(0, 15.856, -4.569, 0.918, 0.418, green, Fx.panel, 14, 0.095);
  k.post(0, 0.097, tray, 2.694, 0.422, black, Fx.panel, 29);
  k.post(0, 0.492, tray, 2.598, 0.818, green, Fx.lacquer, 29);
  k.post(0, 1.214, tray, 2.68, 0.128, brass, Fx.chrome, 32);
  k.post(0, 1.327, tray, 2.549, 0.031, coffee, Fx.wicker, 32);
  k.post(0, 1.323, tray, 0.296, 0.443, copper, Fx.chrome, 14, 0.216);
}
function dials(k: Kit) {
  pressure(k, -1.407, 3.491, 2.881, 0.399, -0.937);
  pressure(k, 1.353, 3.447, 2.881, 0.422, 0.791);
  k.box(0, 4.697, 2.881, 2.796, 0.663, 0.157, green, Fx.panel);
  raisedLetters(k, "HIBIKI", 0, 4.697, 2.996, 0.381, cream, 1.023, Fx.lamp);
  for (let j = 0; j < 32; j++) {
    const a = (TAU * j) / 32,
      u = 2.16 * cos(a),
      v = 3.143 + 2.16 * sin(a);
    k.rod([u, v, 2.735], [u, v, 2.807], 0.055, iron, Fx.chrome, 6);
  }
  for (let i = 0; i < 28; i++)
    k.local(0, 0, tray, (TAU * i) / 28, () => {
      k.box(0, 0.814, 2.61, 0.071, 0.873, 0.052, brass, Fx.chrome);
      k.rod([0, 1.016, 2.579], [0, 1.016, 2.664], 0.069, iron, Fx.chrome, 6);
    });
  for (const n of [-1, 1]) {
    k.rod([1.121 * n, 2.773, 2.804], [1.218 * n, 2.762, 3.249], 0.074, green, Fx.chrome, 8);
    k.oval(n * 1.221, 2.762, 3.241, 0.263, 0.263, 0.277, 0x941f15, Fx.lacquer, 9, 6);
  }
}
function stir(k: Kit) {
  const rand = dice(6231);
  for (let i = 0; i < 199; i++) {
    const r = 0.317 + 2.122 * rand() ** 0.653,
      a = TAU * rand();
    k.oval(
      r * sin(a),
      0.036 + rand() * 0.021,
      r * cos(a),
      0.142,
      0.091,
      0.194,
      i % 4 ? 0x652d14 : 0x9b5221,
      Fx.paint,
      6,
      4,
      0,
      r * 8,
    );
  }
  for (let j = 0; j < 3; j++)
    k.local(0, 0, 0, (TAU * j) / 3, () => {
      k.box(0, 0.262, 1.281, 0.132, 0.108, 2.392, brass, Fx.chrome);
      for (let n = 0; n < 3; n++) {
        k.box(0, 0.152, 0.742 + 0.642 * n, 0.059, 0.205, 0.671, iron, Fx.chrome, -0.064, 0.441);
      }
    });
}
function pipework(g: Grounds) {
  const b = (x: number) => 13.081 - 0.2 * (x - 11) + 0.302;
  g.draw((k) => {
    const cap = x + 4.567;
    k.box(cap, b(cap) + 0.143, z, 3.467, 0.331, 3.64, green, Fx.panel, 0, 0, -0.197);
    k.post(cap, b(cap) - 0.061, z, 1.136, 0.663, brass, Fx.chrome, 14, 0.898);
    k.post(cap, b(cap) + 0.514, z, 0.919, 0.289, black, Fx.panel, 14, 0.821);
    for (const h of [3.083, 3.823, 4.473]) {
      k.rod([20.876, h, -23.864], [20.876, h, -4.351], 0.146, copper, Fx.lacquer, 11);
      for (const v of [-23.796, -18.631, -15.789, -9.656, -6.277, -4.51]) {
        k.rod([20.876, h, v - 0.094], [20.876, h, v + 0.094], 0.227, brass, Fx.chrome, 11);
        k.box(21.333, h, v, 0.706, 0.176, 0.113, black);
      }
      k.rod([18.964, h, z], [20.881, h, z], 0.138, copper, Fx.lacquer, 8);
    }
    for (const j of [-1, 1]) {
      const u = 20.876,
        v = -14.078 + j * 9.714;
      k.post(u, 0.112, v, 0.291, 4.398, green, Fx.chrome, 10);
      k.post(u, 4.369, v, 0.363, 0.289, brass, Fx.chrome, 10);
      g.solid(u, v, 0.793, 0.802, 4.662);
    }
  });
  g.detail(10.116, -24.971, 139, (k) => {
    k.box(0, 2.889, 0.032, 9.473, 3.039, 0.166, green, Fx.panel);
    k.box(0, 2.845, 0.117, 9.106, 2.719, 0.104, black);
    raisedLetters(k, "SMALL BATCH", 0, 3.327, 0.192, 0.633, cream, 1.017);
    raisedLetters(k, "HOUSE ROAST", 0, 2.237, 0.192, 0.569, brass, 1.213);
    k.box(0, 2.774, 0.186, 7.929, 0.041, 0.046, cream);
    k.box(0, 4.527, 0, 9.591, 0.172, 0.919, green, Fx.panel);
    k.box(0, 4.401, 0.257, 7.216, 0.107, 0.147, light, Fx.lamp);
  });
}

export function roaster(g: Grounds, mist: Vapour) {
  pipework(g);
  g.solid(x, z, 6.134, 5.981, 8.337);
  g.solid(x + 4.561, z, 1.627, 1.657, 10.388);
  g.solid(x + 3.494, z, 1.461, 1.194, 5.503);
  for (const d of [-1, 1]) {
    g.solid(x - tray + 1.638 * d, z, 1.316, 4.191, 1.46);
    g.solid(x - tray + 2.351 * d, z, 0.683, 2.567, 1.43);
  }
  g.solid(x - tray, z, 2.512, 5.279, 1.44);
  g.draw((k) => k.local(x, 0, z, -PI / 2, () => cylinder(k)));
  g.detail(x, z, 112, dials, -PI / 2);
  g.detail(x - 4.723, z - 3.637, 97, (k) => person(k, 7361, "serve", false, "crew"), PI);
  g.solid(x - 4.723, z - 3.637, 0.587, 0.596, 1.889);
  const k = new Kit();
  stir(k);
  const arm = g.s.view.mesh(k);
  arm.position.set(g.x + x - tray, 1.343, g.z + z);
  k.local(0, 0, 0, -PI / 2, () => {
    for (let i = 0; i < 3; i++) {
      const a = (i * TAU) / 3;
      k.rod([0, 0, 0], [0.511 * sin(a), 0.511 * cos(a), 0], 0.034, brass, Fx.chrome, 6);
    }
    axle(k, 0, 0, 0.126, 0.119, black);
  });
  const fan = g.s.view.mesh(k);
  fan.position.set(g.x + x - 3.145, 3.143, g.z + z);
  mist.add(g.x + x - tray, 1.514, g.z + z, 0.96, 12, 2.738, 2.738);
  mist.add(g.x + x + 4.561, 15.558, g.z + z, 1.631, 13);
  g.lamp(x - tray, z, 12.652, light, 0.873);
  return (time: number) => {
    arm.visible = fan.visible = arm.position.distanceToSquared(g.s.view.camera.position) < 127 ** 2;
    if (!arm.visible) return;
    arm.rotation.y = (time * TAU) / 12;
    fan.rotation.x = time * -1.471;
  };
}
