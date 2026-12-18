import * as T from "three";
import { picnic } from "./clover-park";
import { cart, sweets } from "./rain-garden";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import { cream, iron, railColor, type Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { festoon } from "./kites";
import { slide } from "./rocket-yard";

const { PI, cos, sin } = Math;
const blue = 0x2076a3,
  gold = 0xffb630,
  tomato = 0xdf433c,
  turquoise = 0x179c8b,
  navy = 0x213752;
const lamp = 0xffd474,
  colors = [tomato, gold, turquoise, blue];

function microJet(k: Kit, c: number) {
  k.oval(0, 0, -0.131, 0.843, 0.904, 2.223, c, Fx.lacquer, 12, 8);
  k.oval(0, 0.297, -0.286, 0.694, 0.774, 1.134, navy, Fx.motorGlass, 12, 7);
  k.oval(0, -0.164, 0.167, 2.84, 0.137, 0.724, cream, Fx.lacquer, 12, 7, 0, 0, 0, 0.654);
  k.oval(0, 0.231, 0.807, 0.151, 0.854, 0.379, c, Fx.lacquer, 10, 6, 0.486);
  k.oval(0, 0.277, 0.792, 1.179, 0.091, 0.383, gold, Fx.lacquer, 8, 5);
  k.rod([0, 0, -1.139], [0, 0, -1.011], 0.204, gold, Fx.chrome, 12, 0.273);
  k.rod([0, 0, -1.147], [0, 0, -1.079], 0.113, navy, Fx.chrome, 10);
  for (const d of [-1, 1]) {
    k.box(d * 1.154, -0.156, 0.161, 0.123, 0.152, 0.587, c, Fx.lacquer);
    k.oval(d * 1.386, -0.15, 0.16, 0.131, 0.206, 0.341, gold, Fx.lamp, 8, 5);
    k.oval(0.337 * d, 0.224, -0.449, 0.094, 0.143, 0.206, 0x93ecfe, Fx.glass, 8, 5);
    k.oval(d * 0.157, 0.137, -1.09, 0.094, 0.146, 0.111, navy, Fx.panel, 9, 6);
  }
}
function orbits(g: Grounds) {
  const x = -6.616,
    z = 8.674;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.post(0, 0.023, 0, 5.224, 0.07, 0xb7493e, Fx.rubber, 36);
      k.post(0, 0.092, 0, 4.934, 0.191, turquoise, Fx.panel, 36, 4.836);
      k.post(0, 0.282, 0, 4.747, 0.128, navy, Fx.rubber, 36);
      k.post(0, 0.387, 0, 4.593, 0.048, 0x4a8db6, Fx.lacquer, 36);
      k.post(0, 0.41, 0, 1.121, 1.321, blue, Fx.lacquer, 16, 0.732);
      k.post(0, 1.387, 0, 0.84, 0.318, gold, Fx.chrome, 16);
      k.post(0, 1.721, 0, 0.401, 2.644, iron, Fx.chrome, 12);
      for (let i = 0; i < 36; i++) {
        const a = (i * TAU) / 36;
        k.oval(4.712 * cos(a), 0.38, 4.712 * sin(a), 0.196, 0.166, 0.207, i % 3 === 0 ? lamp : cream, Fx.lamp, 7, 4);
        if (i % 3 === 0) {
          k.post(4.982 * cos(a), 0.071, 4.982 * sin(a), 0.056, 0.731, navy, Fx.chrome, 6);
          k.rod(
            [4.982 * cos(a), 0.817, 4.982 * sin(a)],
            [4.982 * cos(a + PI / 6), 0.817, 4.982 * sin(a + PI / 6)],
            0.042,
            gold,
            Fx.chrome,
            7,
          );
        }
      }
    }),
  );
  for (const [w, d] of [
    [9.952, 4.035],
    [8.559, 7.273],
    [7.273, 8.559],
    [4.038, 9.953],
  ])
    g.solid(x, z, w, d, 2.866);
  g.lamp(x, z, 12.64, lamp, 0.831);
  const root = new T.Group();
  g.s.view.scene.add(root);
  root.position.set(g.x + x, 0, g.z + z);
  const k = new Kit();
  k.post(0, 1.651, 0, 0.697, 1.397, tomato, Fx.lacquer, 16);
  k.post(0, 1.901, 0, 0.706, 0.278, cream, Fx.white, 16);
  k.post(0, 2.912, 0, 0.812, 0.247, blue, Fx.panel, 16);
  k.post(0, 3.149, 0, 0.973, 0.791, cream, Fx.lacquer, 16, 0.541);
  k.oval(0, 4.251, 0, 1.337, 1.361, 1.312, gold, Fx.chrome, 18, 10);
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6;
    k.local(0, 0, 0, a, () => {
      k.box(0, 4.179, 0.637, 0.223, 0.084, 0.173, cream, Fx.lamp);
    });
  }
  g.s.view.mesh(k, root);
  const arms = Array.from({ length: 6 }, (_, i) => {
    const p = new T.Group();
    root.add(p);
    p.rotation.y = (i * PI) / 3;
    const beam = new T.Group();
    beam.position.set(0, 1.971, 0.311);
    p.add(beam);
    k.rod([0, 0, 0.146], [0, 0, 2.881], 0.108, cream, Fx.lacquer, 8);
    k.rod([0, 0, 0.236], [0, -0.262, 2.753], 0.061, railColor, Fx.chrome, 6);
    k.box(0, 0.081, 2.871, 0.318, 0.611, 0.264, navy, Fx.chrome);
    g.s.view.mesh(k, beam);
    microJet(k, colors[(i * 3) % 4]);
    const jet = g.s.view.mesh(k, beam);
    jet.position.set(0, 0.639, 2.836);
    jet.rotation.order = "ZXY";
    jet.rotation.y = -PI / 2;
    return { jet, beam };
  });
  return (t: number) => {
    root.visible = g.s.view.camera.position.distanceToSquared(root.position) < 198 ** 2;
    if (!root.visible) return;
    root.rotation.y = t * 0.818;
    arms.forEach(({ jet, beam }, i) => {
      const a = t * 1.639 + (i * PI) / 3;
      beam.rotation.x = 0.266 * sin(a);
      jet.rotation.z = 0.087 * cos(a);
      jet.rotation.x = -beam.rotation.x - 0.133;
    });
  };
}
function playTower(g: Grounds) {
  const x = 9.624,
    z = 6.427;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.post(0, 0.023, 2.318, 4.633, 0.036, 0xd8884e, Fx.rubber, 28);
      k.post(0, 0.04, 0, 2.494, 0.021, 0x3b8395, Fx.rubber, 28);
      k.post(0, 1.837, 0, 1.622, 0.332, tomato, Fx.lacquer, 12);
      k.post(0, 2.091, 0, 1.482, 0.166, gold, Fx.lacquer, 12);
      k.post(0, 3.845, 0, 1.577, 0.262, blue, Fx.lacquer, 12);
      k.post(0, 4.117, 0, 1.164, 1.219, 0x3177a1, Fx.glass, 12, 1.628);
      k.post(0, 5.323, 0, 1.737, 0.237, cream, Fx.lacquer, 12);
      k.post(0, 5.558, 0, 1.611, 0.544, tomato, Fx.lacquer, 12, 0.233);
      k.post(0, 6.014, 0, 0.107, 1.731, navy, Fx.panel, 8);
      k.oval(0, 7.764, 0, 0.237, 0.219, 0.237, gold, Fx.lamp, 7, 6);
      for (let i = 0; i < 12; i++) {
        const a = (i * PI) / 6;
        if (i % 6) k.post(1.203 * sin(a), 0.052, 1.203 * cos(a), 0.102, 3.964, blue, Fx.lacquer, 8);
        k.rod(
          [1.157 * sin(a), 4.114, 1.157 * cos(a)],
          [1.627 * sin(a), 5.348, 1.627 * cos(a)],
          0.064,
          cream,
          Fx.paint,
          6,
        );
      }
      for (const d of [-1, 1]) {
        k.rod([d * 0.582, 0.037, -2.463], [d * 0.582, 2.357, -0.964], 0.081, turquoise, Fx.lacquer, 7);
        k.rod([d * 1.074, 2.307, -0.62], [d * 1.076, 2.849, 0.747], 0.088, gold, Fx.lacquer, 7);
      }
      for (let i = 0; i < 8; i++) {
        const h = 0.243 + 0.252 * i;
        k.box(0, h, -2.462 + h * 0.641, 1.114, 0.114, 0.327, colors[i % 4], Fx.lacquer);
      }
      const a: V = [0, 7.568, 0],
        b: V = [0, 6.592, 0],
        u: V = [1.906, 7.141, 0];
      k.tri(a, b, u, gold, Fx.flag);
      k.tri(b, a, u, gold, Fx.flag);
      slide(k);
    }),
  );
  g.solid(x, z, 2.601, 2.639, 5.716);
  g.solid(x, z - 1.827, 1.361, 1.357, 2.318);
  for (const [a, b] of [
    [0.185, 1.713],
    [0.844, 3.082],
    [1.726, 4.285],
    [2.411, 5.475],
    [2.579, 6.316],
  ])
    g.solid(x + a, z + b, 1.665, 1.474, 1.218);
  g.lamp(x, z, 11.417, lamp, 0.63);
}
function runway(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.045, 0, 46.832, 6.437, 0x345673, Fx.rubber);
    for (const d of [-1, 1]) {
      k.flat(0, 0.056, d * 2.946, 45.774, 0.117, gold);
      k.flat(d * 22.467, 0.062, 0, 0.201, 5.717, cream);
      for (const dir of [-1, 1])
        for (let j = 0; j < 3; j++) k.flat(d * 20.817, 0.059, dir * (0.517 + j * 0.791), 2.638, 0.386, cream);
      for (let i = 0; i < 17; i++)
        k.post(-21.541 + 2.693 * i, 0, d * 3.142, 0.117, 0.143, i % 4 === 0 ? 0xff7a38 : 0x8ceaff, Fx.lamp, 8);
    }
    for (let j = -7; j <= 7; j++) k.flat(j * 2.594, 0.055, 0, 1.364, 0.124, cream);
    for (const x of [-14.192, 3.334, 19.261]) {
      for (const d of [-1, 1]) {
        k.post(x, 0.047, d * 3.564, 0.127, 4.586, turquoise, Fx.lacquer, 7);
        k.post(x, 0.069, d * 3.564, 0.214, 0.678, navy, Fx.panel, 7);
        k.oval(x, 4.792, d * 3.564, 0.433, 0.47, 0.449, gold, Fx.lamp, 9, 6);
      }
      festoon(k, [x, 4.562, 3.564], [x, 4.562, -3.564], 0.729, 13, 1);
    }
    k.local(3.337, 5.143, 0, PI / 2, () => {
      k.box(0, 0, 0, 7.683, 1.318, 0.279, navy, Fx.panel);
      for (const a of [0, PI])
        k.local(0, 0, 0, a, () => raisedLetters(k, "MINI PORT", 0, 0, 0.196, 0.742, lamp, 1.058, Fx.lamp));
    });
  });
  for (const x of [-14.192, 3.334, 19.261]) {
    for (const d of [-1, 1]) g.solid(x, 3.564 * d, 0.419, 0.419, 4.788);
    g.lamp(x, 0, 10.151, 0xffad61, 0.571);
  }
}
function flightLawn(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  const x = 856.124,
    z = 9.321;
  g.draw((k) => {
    k.flat(x, 0.027, z, 7.061, 5.238, 0xf2bc7d, Fx.tile);
    k.local(x, 0.243, z, 0, () => cart(k, true, true));
  });
  g.solid(x, z, 3.978, 1.652, 3.017);
  g.detail(x, z, 67, (k) => k.local(0, 0.243, 0, 0, () => sweets(k, true)));
  g.guest(x - 0.718, z + 1.445, 0.335);
  g.guest(x + 0.574, z - 1.292, PI + 0.173);
  g.lamp(x, z, 8.947, lamp, 0.614);
  picnic(g, 852.843, 19.334, 0xf56843, 0.491);
  picnic(g, 866.083, 25.01, 0x169f8b, -1.664);
  picnic(g, 848.773, 32.152, 0xd14975, 0.321);
  picnic(g, 878.125, 5.529, 0x269bca, 0.057);
  picnic(g, 929.161, 31.816, 0xc5264c, -0.514);
  for (const [u, v, id] of [
    [843.456, 6.43, 2],
    [843.782, 9.641, 4],
    [848.776, 8.644, 6],
    [861.214, 5.228, 2],
    [864.924, 7.136, 1],
    [843.7, 21.926, 4],
    [841.793, 27.933, 2],
    [843.748, 31.19, 0],
    [853.813, 34.126, 1],
    [861.534, 30.775, 6],
    [862.427, 18.481, 2],
    [869.14, 19.371, 3],
    [876.717, 25.18, 1],
    [872.161, 29.391, 4],
    [876.173, 32.695, 4],
    [881.82, 4.642, 6],
    [884.457, 6.628, 3],
    [896.575, 5.397, 2],
    [910.617, 5.376, 6],
    [922.213, 6.261, 4],
    [924.135, 18.66, 2],
    [931.587, 26.138, 1],
    [932.562, 34.928, 6],
    [926.179, 36.127, 1],
    [891.466, 33.501, 0],
  ]) {
    g.tree(u, v, 6.63 + 2.213 * cos(u), id);
  }
  for (const [u, v, a] of [
    [861.215, 8.454, 0],
    [848.508, 20.99, 0],
    [880.733, 31.487, PI],
    [896.114, 34.129, PI],
    [924.793, 31.861, PI],
  ]) {
    g.seat(u, v, a);
    if (u > 878) g.sitter(u + 0.268, v, a);
  }
  for (const [u, v] of [
    [846.781, 10.678],
    [876.421, 9.284],
    [886.216, 16.97],
    [882.554, 31.931],
    [921.795, 33.102],
    [933.155, 16.284],
  ]) {
    g.post(u, v, blue, lamp);
  }
  g.finish(404);
}
export function miniPort(s: Scenery) {
  flightLawn(s);
  const g = new Grounds(s, 906, 13.095);
  runway(g);
  playTower(g);
  const orbit = orbits(g);
  for (const [x, z, d] of [
    [-4.103, -5.26, 1],
    [0.139, -5.26, 1],
    [6.145, 12.944, -1],
    [2.171, 12.949, -1],
  ]) {
    const a = d === 1 ? 0 : PI;
    g.seat(x, z, a);
    if (x > 0) g.sitter(x + 0.376, z, a);
  }
  g.guest(-0.261, 7.981, 1.452);
  g.guest(-15.714, 5.034, -0.296);
  g.planter(3.541, 14.705, 8.726, 1.876, 0xae644c, true);
  g.planter(5.749, -5.257, 3.137, 1.827, 0xa74839, true);
  g.finish(533);
  return orbit;
}
