import { Fx, type Kit, type V } from "./kit";
import { Grounds } from "./grounds";
import { lionGate } from "./lion-dance";
import { shishi } from "./shishi";
import { cream, lantern, type Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { TAU } from "./map";

const { sin, cos, PI } = Math;
const red = 0xd32621,
  ochre = 0xffbc38,
  brass = 0xffa31e,
  night = 0x252341,
  pine = 0x145851;
function frame(k: Kit) {
  for (const d of [-1, 1]) {
    const x = d * 4.369;
    for (const offset of [-1.926, 1.926]) {
      k.post(x, 0, offset, 0.526, 0.696, night, Fx.lacquer, 15, 0.461);
      k.post(x, 0.691, offset, 0.394, 5.129, red, Fx.lacquer, 15, 0.306);
      k.post(x, 0.619, offset, 0.469, 0.114, brass, Fx.chrome, 14);
      for (const y of [1.17, 3.881, 5.177]) k.post(x, y, offset, 0.397, 0.163, brass, Fx.chrome, 14);
      k.rod([x, 4.061, offset], [x - d * 1.283, 5.636, offset], 0.156, red, Fx.lacquer);
      k.rod([x, 4.061, offset], [x + d * 1.283, 5.636, offset], 0.156, red, Fx.lacquer);
    }
    k.box(x, 0.372, 0, 1.307, 0.743, 5.306, night, Fx.brick);
    k.box(x, 0.757, 0, 1.409, 0.083, 5.401, brass, Fx.chrome);
    k.box(x, 5.162, 0, 0.423, 0.451, 6.017, red, Fx.lacquer);
    k.box(x, 5.219, 0, 0.434, 0.113, 6.138, brass, Fx.chrome);
    k.box(0, 5.622, 1.947 * d, 12.299, 0.37, 0.488, red, Fx.lacquer);
    k.box(0, 5.431, 1.947 * d, 12.361, 0.101, 0.533, brass, Fx.chrome);
    k.box(0, 5.349, 1.947 * d, 7.921, 0.113, 0.281, 0xffcb69, Fx.lamp);
    k.post(x, 5.59, -2.618, 0.217, 4.656, red, Fx.lacquer, 10);
    for (const i of [0, 1, 2]) {
      const u = (5.297 + i * 1.013) * d;
      k.rod([u, 4.833, 1.946], [u, 5.684, 1.946], 0.031, night, Fx.wire);
      lantern(k, u, 4.121 - 0.393 * i, 1.946, i === 1 ? 0xffd476 : 0xff481d, 0.511 - i * 0.06);
      k.rod([u, 4.686 - 0.387 * i, 1.946], [u, 5.609, 1.946], 0.021, night, Fx.wire);
    }
    k.box(d * 6.412, 5.742, 1.946, 3.083, 0.327, 0.481, night, Fx.lacquer, 0, 0, d * 0.071);
  }
  k.box(0, 5.784, -0.897, 13.016, 0.416, 3.862, pine, Fx.lacquer);
  k.box(0, 6.033, -0.876, 12.917, 0.112, 3.992, brass, Fx.chrome);
  k.post(0, 5.997, 0.484, 0.599, 3.832, night, Fx.chrome, 16);
  k.post(0, 6.213, 0.484, 0.837, 0.348, red, Fx.lacquer, 17, 0.669);
}
export function guardian(s: Scenery) {
  const g = new Grounds(s, lionGate.x, lionGate.z);
  g.draw(frame);
  g.draw(drape);
  for (const d of [-1, 1]) {
    g.solid(d * 4.369, 0, 1.409, 5.351, 9.816);
    g.lamp(d * 4.913, 2.36, 11.273, 0xff9657, 0.843);
    g.lamp(d * 3.736, -2.016, 9.147, 0xffac43, 0.671);
  }
  g.lamp(0, 3.661, 10.111, 0xffd589, 0.671);
  g.finish(596);
  return shishi(s);
}

function woven(k: Kit, width: number, depth: number, repeat: number) {
  const at = (x: number, y: number, offset = 0): V => [
    x,
    y + 0.117 * (y / depth) * cos(x * 4.238),
    (0.086 + 0.068 * (y / depth)) * cos(x * 5.713 + y * 0.304) + 0.053 * cos(13 * x) - 0.031 * y + offset,
  ];
  k.sheet(
    Math.ceil(width * 7),
    12,
    (u, v) => at(width * (u - 0.5), depth * v),
    (_, v) => (v < 0.093 || v > 0.965 ? 0x0d3c43 : 0x0f6b5b),
    Fx.silk,
  );
  for (const h of [0.046, 0.918])
    k.sheet(
      Math.ceil(width * 7),
      1,
      (u, v) => at(width * (u - 0.5), depth * h + v * 0.043, 0.071),
      () => ochre,
      Fx.ricePaper,
    );
  const step = width / repeat;
  const loops = Math.ceil(depth / step);
  for (let i = 0; i < repeat; i++) {
    for (let j = 0; j < loops; j++) {
      const d = (i + j) % 2 === 0 ? -1 : 1;
      const x = (i + 0.5) * step - width * 0.5;
      const y = depth * (((j + 0.5) / loops) * 0.819 + 0.1);
      const unit = Math.min(step, (depth / loops) * 0.819);
      k.sheet(
        31,
        2,
        (u, v) => {
          const a = u * TAU * 1.346;
          const r = unit * (0.04 + 0.337 * u + 0.085 * (v - 0.5) * (0.603 + u * 0.49));
          return at(x + d * r * cos(a), y + r * sin(a), 0.081);
        },
        () => cream,
        Fx.washi,
      );
      k.sheet(
        9,
        1,
        (u, v) =>
          at(
            x + d * (u - 0.31) * unit * 0.76,
            y + unit * (0.318 + 0.082 * sin(PI * u) + 0.02 * u + sin(u * PI) * (v - 0.5) * 0.117),
            0.093,
          ),
        () => 0xffe9af,
        Fx.washi,
      );
    }
  }
}
function drape(k: Kit) {
  k.local(0, 5.996, -2.789, PI, () => {
    woven(k, 9.087, 4.419, 5);
    k.box(0, 4.437, 0, 9.916, 0.259, 0.324, red, Fx.lacquer);
    k.box(0, 4.628, 0, 10.31, 0.159, 0.479, night, Fx.lacquer);
    for (const d of [-1, 1]) {
      k.oval(5.112 * d, 4.621, 0, 0.434, 0.433, 0.432, brass, Fx.chrome, 10, 6);
      lantern(k, d * 4.396, 1.97, 0.588, 0xff742e, 0.702);
      k.post(d * 4.396, 2.749, 0.587, 0.059, 1.873, night, Fx.lacquer);
      k.box(d * 4.396, 4.497, 0.227, 0.165, 0.162, 0.956, night);
    }
    k.box(0, 2.163, 0.328, 6.893, 1.656, 0.299, night, Fx.lacquer);
    for (const d of [-1, 1]) k.box(0, 2.163 + d * 0.753, 0.476, 6.892, 0.086, 0.144, brass, Fx.chrome);
    raisedLetters(k, "SHISHI", 0, 2.17, 0.523, 0.779, cream, 1.192, Fx.lamp);
    for (const d of [-1, 1]) k.box(d * 3.017, 2.17, 0.507, 0.334, 0.334, 0.097, red, Fx.lamp, 0, 0, PI * 0.25);
  });
  for (const d of [-1, 1]) {
    k.local(4.539 * d, 5.864, -1.267, PI * d * 0.5, () => woven(k, 2.818, 4.237, 2));
    k.local(4.937 * d, 1.003, 0, PI * d * 0.5, () => {
      woven(k, 3.317, 3.893, 2);
      for (const y of [-0.079, 3.931]) k.box(0, y, 0, 3.611, 0.207, 0.467, red, Fx.lacquer);
      for (const z of [-1.593, 1.593]) k.post(z, 0.02, -0.119, 0.073, 3.921, ochre, Fx.chrome, 8);
    });
  }
}
