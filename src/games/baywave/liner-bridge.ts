import { bannerCloth } from "./cloth";
import { person } from "./citizens";
import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { festoon } from "./kites";
import { seaRail } from "./liner-hull";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";
import { Vapour } from "./steam";
const { PI, sin, cos } = Math;
const red = 0xcd362b,
  navy = 0x183650,
  cloud = 0xffefd1,
  tan = 0xc98750,
  gold = 0xe4a934;
function funnel(k: Kit, z: number) {
  const center = (y: number): V => [0, y, z - 0.129 * (y - 9.58)];
  k.post(0, 9.238, z, 2.48, 0.741, cloud, Fx.panel, 22, 2.231);
  for (const [lo, hi, c] of [
    [9.936, 10.356, navy],
    [10.356, 14.633, red],
    [14.633, 15.147, cream],
    [15.147, 15.567, gold],
    [15.567, 17.316, navy],
  ])
    k.rod(center(lo), center(hi), 2.069, c, Fx.paint, 26);
  k.rod(center(17.289), center(17.619), 2.249, iron, Fx.panel, 24);
  k.rod(center(17.603), center(17.637), 1.876, 0x172030, Fx.paint, 24);
  for (let j = -1; j <= 1; j++) {
    k.post(j * 0.798, 17.36, z - 1.052, 0.386, 0.59, iron, Fx.paint, 9);
    k.post(j * 0.798, 17.946, z - 1.052, 0.288, 0.018, 0x19202b, Fx.paint, 9);
  }
  for (const d of [-1, 1]) {
    k.local(d * 2.084, 12.339, z - 0.396, (d * PI) / 2, () => {
      k.box(0, 0, 0, 1.496, 1.502, 0.133, cloud, Fx.paint, 0, 0, PI * 0.25);
      k.box(0, 0, 0.081, 1.066, 1.066, 0.081, navy, Fx.paint, 0, 0, PI * 0.25);
      raisedLetters(k, "L", 0, 0, 0.169, 0.676, gold, 1.047, Fx.lamp);
    });
    for (const e of [-1, 1])
      k.rod([d * 1.412, 16.462, z - 0.918 + e * 1.376], [d * 4.351, 9.614, z + e * 3.346], 0.037, iron, Fx.paint, 5);
  }
}
function pilotHouse(k: Kit) {
  const rx = 5.761,
    rz = 3.143;
  const at = (i: number, h: number, f = 1): V => [rx * f * cos((i * PI) / 12), h, 9.282 + rz * f * sin((i * PI) / 12)];
  k.box(0, 6.869, -1.029, 11.447, 4.2, 20.667, cloud, Fx.panel);
  for (const d of [-1, 1]) {
    k.local(5.731 * d, 0, -1.13, (PI * d) / 2, () => {
      const n = 8;
      k.front(0, 6.613, 0, 20.36, 2.436, 0x8ba3ad, Fx.window + 17, n, 1);
      for (let i = 0; i <= n; i++) {
        k.box((i / n - 0.5) * 20.368, 6.742, 0.091, 0.178, 3.672, 0.265, cloud, Fx.paint);
      }
      k.box(0, 5.468, 0.124, 20.681, 0.142, 0.186, navy);
      k.box(0, 8.026, 0.12, 20.686, 0.236, 0.191, gold, Fx.chrome);
    });
  }
  k.local(0, 0, -11.378, PI, () => {
    k.front(0, 6.805, 0.057, 10.53, 2.047, 0xeae3c7, Fx.window + 21, 5, 1);
    k.box(0, 5.442, 0.053, 11.319, 0.192, 0.248, gold, Fx.chrome);
  });
  for (let i = 0; i < 12; i++) {
    const a = i + 1,
      b = i;
    for (const [low, high, c, fx] of [
      [4.746, 6.011, cloud, Fx.panel],
      [6.011, 8.14, 0x165377, Fx.glass],
      [8.14, 9.122, cloud, Fx.paint],
    ]) {
      k.quad(at(a, low), at(b, low), at(b, high), at(a, high), c, fx);
    }
    k.rod(at(i, 6.017), at(i, 8.121), 0.092, cloud, Fx.panel, 6);
    for (const y of [5.965, 8.129]) k.rod(at(a, y), at(b, y), 0.116, navy, Fx.paint, 6);
    k.tri([0, 9.166, 9.282], at(a, 9.166, 1.089), at(b, 9.166, 1.089), tan, Fx.deck);
    k.rod(at(a, 9.074, 1.091), at(b, 9.074, 1.091), 0.137, cream, Fx.chrome, 6);
  }
  k.box(0, 9.136, -1.242, 12.481, 0.354, 21.121, cloud, Fx.panel);
  k.flat(0, 9.335, -1.242, 12.079, 20.932, tan, Fx.deck);
  k.box(0, 8.816, -1.265, 12.137, 0.146, 21.283, navy, Fx.panel);
  k.local(0, 0, 12.597, 0, () => {
    k.box(0, 8.683, 0, 7.23, 0.914, 0.413, navy);
    raisedLetters(k, "HIBIKI", 0, 8.674, 0.241, 0.677, cream, 1.43, Fx.lamp);
  });
  for (const d of [-1, 1]) {
    seaRail(k, d * 7.828, -14.149, d * 7.828, 14.139, 4.767, true);
    seaRail(k, -7.83, 14.206 * d, 7.83, 14.206 * d, 4.767, true);
    seaRail(k, d * 6.138, -11.682, d * 6.138, 9.388, 9.231);
    k.box(7.828 * d, 6.237, 0, 0.191, 3.187, 0.144, cloud);
    k.box(7.808 * d, 8.146, 0, 0.213, 0.694, 1.134, navy);
    k.local(7.987 * d, 7.899, 0, (PI * d) / 2, () => {
      k.box(0, 0, 0, 11.522, 1.554, 0.316, navy);
      k.box(0, 0.793, 0, 11.566, 0.108, 0.357, gold, Fx.chrome);
      raisedLetters(k, "SS LUMINA", 0, 0, 0.187, 1.071, cream, 1.151, Fx.lamp);
    });
    for (const v of [-1, 1])
      k.rod([d * 5.732, 8.727, v * 4.291], [d * 7.79, 8.361, v * 4.291], 0.093, cloud, Fx.paint, 6);
    k.box(0, 4.811, 14.273 * d, 15.897, 0.073, 0.15, navy, Fx.paint);
  }
}

function tender(k: Kit, x: number, z: number) {
  const side = Math.sign(x);
  k.local(x, 5.715, z, 0, () => {
    k.oval(0, 0, 0, 1.726, 1.146, 6.543, red, Fx.paint, 18, 8, 0, 0, 0, 0.684);
    k.oval(0, 0.181, 0, 1.761, 0.817, 6.741, cloud, Fx.paint, 18, 8, 0, 0, 0, 0.74);
    k.oval(0, 0.41, 0, 1.551, 0.513, 6.081, 0xe37523, Fx.washi, 16, 8, 0, 0, 0, 0.577);
    for (const v of [-1, 1]) {
      const t = v * 2.103;
      k.rod([-0.871 * side, -0.947, t], [-0.871 * side, 1.543, t], 0.068, iron, Fx.chrome, 6);
      k.rod([-0.871 * side, 1.543, t], [0.147 * side, 2.194, t], 0.069, iron, Fx.chrome, 6);
      k.post(0, 0.4, t, 0.041, 1.674, navy, Fx.paint, 6);
      k.box(0, 0.153, v * 1.802, 1.532, 1.01, 0.072, 0x805b44, Fx.wicker);
    }
  });
}
function mast(k: Kit, d: number) {
  const z = 13.475 * d;
  const y = d > 0 ? 22.714 : 20.859;
  k.post(0, 4.708, z, 0.239, 7.142, tan, Fx.woodgrain, 10, 0.16);
  k.post(0, 11.719, z, 0.183, y - 11.719, cloud, Fx.paint, 9, 0.087);
  k.post(0, y - 0.476, z, 0.101, 0.517, navy, Fx.paint, 7);
  k.oval(0, y + 0.081, z, 0.283, 0.326, 0.28, 0xff6841, Fx.neon, 7, 5);
  k.rod([-3.889, 15.931, z], [3.889, 15.931, z], 0.119, tan, Fx.woodgrain, 7);
  k.rod([-2.143, 18.337, z], [2.143, 18.337, z], 0.084, navy, Fx.panel, 7);
  k.post(0, 15.674, z, 0.761, 0.175, navy, Fx.paint, 12, 0.968);
  k.post(0, 15.849, z, 0.961, 0.429, cloud, Fx.panel, 12);
  bannerCloth(k, 0, y - 0.618, z, 2.727, 1.121, d > 0 ? red : 0x367993);
  for (const v of [-1, 1]) {
    k.rod([0, y, z], [7.462 * v, 4.788, 13.662 * d], 0.029, navy, Fx.paint, 5);
    k.rod([3.814 * v, 15.95, z], [0, 19.542, z], 0.031, navy, Fx.paint, 5);
    k.rod([3.814 * v, 15.95, z], [v * 7.456, 4.831, d * 7.271], 0.032, iron, Fx.paint, 5);
    const a: V = [v * 3.856, 15.931, z];
    const b: V = [v * 7.795, 5.811, d * 14.006];
    festoon(k, a, b, 0.36, 9, d > 0 ? 1 : 3);
    k.oval(3.807 * v, 15.942, z, 0.319, 0.319, 0.334, d === 1 ? 0xffb541 : 0xb6ffc9, Fx.lamp, 7, 4);
  }
}
export function linerBridge(g: Grounds) {
  const trail = new Vapour();
  g.draw((k) => {
    pilotHouse(k);
    for (const d of [-1, 1]) {
      const z = d * 5.122 - 1.736;
      funnel(k, z);
      mast(k, d);
      trail.add(g.x, 17.232, g.z + z - 1.021, 3.139, 19, 2.112, 1.541);
      for (const e of [-1, 1]) tender(k, d * 7.064, e * 6.621);
      k.rod([0, d > 0 ? 22.466 : 20.539, 13.475 * d], [0, 20.548, 0], 0.03, navy, Fx.panel, 5);
      festoon(k, [d * 3.836, 15.932, -13.475], [d * 3.836, 15.932, 13.475], 1.322, 28, 3 + d);
    }
    seaRail(k, -6.092, -11.733, 6.092, -11.733, 9.305);
  });
  g.detail(0, 0, 159, (k) => {
    for (const [x, z, a] of [
      [-5.122, 12.286, 2.371],
      [5.471, 12.783, 3.55],
      [-6.896, -11.652, 0.813],
      [7.096, -11.722, -0.864],
    ]) {
      k.local(x, 4.791, z, a, () =>
        person(k, Math.round(79174 + 1317 * x - 911 * z), "stand", false, x > 0 ? "agent" : undefined),
      );
    }
  });
  trail.finish(g.s);
}
