import { Group, Vector3 } from "three";
import type { View } from "./renderer";
import { Fx, Kit } from "./kit";
import { mailFlight } from "./square-sites";
import { smooth } from "./map";
import { letter, paperInks, star } from "./postcard";

const { cos, sin } = Math;
const { indigo, red, honey, blue, gold, pink, cream, midnight } = paperInks;
const brown = 0x954930,
  chestnut = 0xc46734,
  cocoa = 0x592532,
  amber = 0xf9a34e;
function feathers(k: Kit, d: number) {
  for (let j = 0; j < 6; j++) {
    const a = 0.397 - 0.217 * j;
    const w = 1.791 - 0.153 * j;
    const x = cos(a) * d,
      y = sin(a);
    k.oval(
      x * 0.5 * w,
      y * 0.5 * w,
      -0.083 * j,
      w,
      0.404,
      0.228,
      j % 2 ? chestnut : brown,
      Fx.washi,
      15,
      7,
      0,
      0,
      d * a,
      0.82,
    );
    k.oval(
      x * 0.922 * w,
      y * 0.922 * w,
      -0.083 * j,
      0.281,
      0.323,
      0.221,
      j % 2 ? cream : amber,
      Fx.washi,
      10,
      5,
      0,
      0,
      d * a,
    );
    k.oval(x * 0.941 * w, y * 0.941 * w, 0.097 - 0.083 * j, 0.169, 0.126, 0.073, cocoa, Fx.washi, 8, 5, 0, 0, d * a);
    k.oval(x * 0.649 * w, y * 0.649 * w, 0.097 - 0.083 * j, 0.414, 0.052, 0.056, amber, Fx.washi, 9, 4, 0, 0, d * a);
  }
  k.oval(d * 0.381, 0.034, 0.041, 1.049, 0.872, 0.434, chestnut, Fx.washi, 15, 9, 0, 0, 0.231 * d);
  for (let j = 0; j < 3; j++)
    k.oval(
      d * (0.395 + j * 0.181),
      0.116 - j * 0.093,
      0.254,
      0.098,
      0.231,
      0.052,
      amber,
      Fx.washi,
      7,
      4,
      0,
      0,
      -d * 0.83,
    );
}
function mailCap(k: Kit) {
  k.post(0, 0, 0, 0.477, 0.19, midnight, Fx.satin, 20, 0.483);
  k.post(0, 0.096, 0, 0.482, 0.047, honey, Fx.chrome, 20, 0.496);
  k.post(0, 0.174, 0, 0.479, 0.239, blue, Fx.satin, 21, 0.645);
  k.oval(0, 0.381, 0, 1.331, 0.211, 1.328, blue, Fx.washi, 24, 8);
  k.oval(0, 0.041, 0.391, 0.899, 0.087, 0.611, midnight, Fx.lacquer, 18, 8, 0.119);
  k.local(0, 0.259, 0.558, 0, () => letter(k, 0.327));
  for (const d of [-1, 1]) {
    for (let j = 0; j < 3; j++)
      k.oval(
        d * (0.22 + 0.046 * j),
        0.221 + 0.055 * j,
        0.474,
        0.174,
        0.036,
        0.038,
        gold,
        Fx.lamp,
        8,
        5,
        0,
        d * 0.421,
        d * 0.397,
      );
  }
}
function courier(k: Kit) {
  for (let j = -2; j <= 2; j++) {
    k.oval(
      0.179 * j,
      -0.636,
      -0.444,
      0.254,
      0.973,
      0.259,
      j % 2 ? chestnut : amber,
      Fx.washi,
      9,
      6,
      0.995,
      0.177 * j,
      0.096 * j,
    );
  }
  k.oval(0, -0.236, 0.035, 1.211, 1.369, 1.167, brown, Fx.washi, 19, 14);
  k.oval(0, -0.296, 0.363, 0.961, 1.124, 0.631, cream, Fx.washi, 17, 10);
  for (let i = 0; i < 2; i++)
    for (let j = -1; j <= 1; j++) {
      const x = 0.191 * j,
        y = -0.467 - 0.126 * i,
        z = 0.66 - 0.04 * j * j - 0.021 * i;
      k.oval(x, y, z, 0.118, 0.069, 0.048, amber, Fx.washi, 8, 4, 0, x * 1.1, j * 0.172);
    }
  k.oval(0, -0.022, 0.056, 1.297, 0.349, 1.281, red, Fx.satin, 17, 9);
  k.oval(-0.436, -0.103, 0.415, 0.298, 0.333, 0.259, red, Fx.satin, 11, 6);
  k.oval(-0.563, -0.39, 0.412, 0.241, 0.736, 0.192, red, Fx.satin, 12, 6, 0, 0, -0.413);
  k.oval(-0.713, -0.607, 0.408, 0.241, 0.08, 0.202, honey, Fx.lamp, 10, 4, 0, 0, -0.413);
  k.oval(0, 0.497, 0, 1.738, 1.378, 1.366, chestnut, Fx.washi, 23, 15, 0, 0, 0, 0.927);
  for (const d of [-1, 1]) {
    k.rod([0.522 * d, 0.815, 0.088], [0.857 * d, 1.336, 0.039], 0.263, brown, Fx.washi, 12, 0.031);
    k.rod([0.547 * d, 0.936, 0.274], [0.828 * d, 1.324, 0.068], 0.128, amber, Fx.washi, 9, 0.024);
    k.oval(0.341 * d, 0.442, 0.424, 0.905, 0.989, 0.411, cream, Fx.washi, 16, 11, 0, 0.307 * d, -0.121 * d);
    k.oval(0.591 * d, 0.206, 0.548, 0.233, 0.126, 0.096, pink, Fx.washi, 9, 5, 0, 0.43 * d);
    k.oval(0.339 * d, 0.866, 0.473, 0.471, 0.112, 0.124, cocoa, Fx.washi, 11, 6, -0.21, 0.219 * d, 0.206 * d);
  }
  k.rod([0, 0.408, 0.621], [0, 0.141, 0.816], 0.172, honey, Fx.lacquer, 9, 0.022);
  k.local(0.067, 0.994, -0.063, -0.117, () => k.pitch(0.031, 0.132, () => mailCap(k)));
  k.local(0.015, -1.079, 0.298, -0.068, () => letter(k, 1.106));
  for (const d of [-1, 1]) {
    k.oval(0.292 * d, -0.734, 0.148, 0.237, 0.324, 0.233, amber, Fx.washi, 11, 6);
    for (let j = -1; j <= 1; j++)
      k.oval(0.27 * d + j * 0.07, -0.815, 0.339, 0.076, 0.195, 0.127, honey, Fx.lacquer, 8, 6, 0.209);
  }
  k.box(0.46, -0.536, -0.032, 0.341, 0.474, 0.573, cocoa, Fx.woodgrain);
  k.box(0.521, -0.421, -0.032, 0.269, 0.244, 0.607, brown, Fx.woodgrain);
  k.box(0.668, -0.501, -0.024, 0.043, 0.134, 0.116, honey, Fx.chrome);
  k.rod([0.463, -0.527, 0.314], [0.146, -0.109, 0.681], 0.049, cocoa, Fx.lacquer, 8);
  star(k, 0.225, -0.208, 0.621, 0.099, gold);
}
function eyes(k: Kit) {
  for (const d of [-1, 1]) {
    const u = 0.344 * d;
    k.oval(u, 0, 0.605, 0.477, 0.513, 0.157, honey, Fx.chrome, 15, 8, 0, 0.238 * d);
    k.oval(u, 0, 0.627, 0.361, 0.449, 0.174, midnight, Fx.lacquer, 15, 9, 0, 0.238 * d);
    k.oval(u - 0.067, 0.079, 0.711, 0.119, 0.136, 0.057, cream, Fx.lamp, 10, 5);
    k.oval(u + 0.061, -0.054, 0.708, 0.046, 0.056, 0.037, cream, Fx.lamp, 7, 4);
  }
}
export function letterOwl(view: View, root: Group) {
  const k = new Kit();
  courier(k);
  const owl = view.mesh(k, root);
  owl.name = "Midnight courier";
  eyes(k);
  const blink = view.mesh(k, owl);
  blink.position.y = 0.516;
  const wings = [-1, 1].map((d) => {
    feathers(k, d);
    const wing = view.mesh(k, owl);
    wing.position.set(0.461 * d, -0.084, -0.081);
    wing.name = "Courier wing";
    return { wing, d };
  });
  k.post(0, -0.31, 1.619, 0.076, 3.144, honey, Fx.chrome, 10);
  k.oval(0, 2.813, 1.619, 0.271, 0.291, 0.272, indigo, Fx.lacquer, 12, 6);
  view.mesh(k, root);
  k.post(0, 0, 0, 0.048, 1, honey, Fx.chrome);
  const arm = view.mesh(k, root);
  arm.position.set(0, 2.813, 1.619);
  const up = new Vector3(0, 1, 0),
    link = new Vector3();
  return (t: number, fold: number) => {
    const { a, beat: b, x, z } = mailFlight(t);
    owl.position.set(x, 4.232 - 0.776 * cos(2 * a) + 0.122 * b + fold * 1.767 + 0.812 * sin(Math.PI * fold), z);
    owl.rotation.set(0.139 + 0.044 * b, 0.466 * cos(a), -0.089 * cos(a) + 0.038 * sin(2 * a), "YXZ");
    blink.scale.y = 0.057 + 0.943 * smooth(0.039, 0.135, Math.abs((t % 4) - 1.732));
    for (const { wing, d } of wings) wing.rotation.set(-0.078 + 0.066 * b, -0.087 * d, d * (0.176 + 0.531 * b), "ZXY");
    link.subVectors(owl.position, arm.position);
    arm.scale.y = link.length();
    arm.quaternion.setFromUnitVectors(up, link.normalize());
  };
}
