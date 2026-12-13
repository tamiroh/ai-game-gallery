import { Ink, type Stage } from "./stage";
import { enamel } from "./boardwalk-signs";
import { label, butter } from "./relics";
import { moonLoop } from "./moon-loop";
import { anemone } from "./anemone";
import type { V } from "../kit";

const { PI, abs, cos, sin } = Math;
const center = 72.421,
  offset = 51.262,
  width = 5.57,
  length = 14.317;
const teal = 0x296166,
  blue = 0x372c56,
  pink = 0xff649a,
  lime = 0x90ffdc,
  magenta = 0x812852;

function roof(s: Stage, x: number, garden: boolean) {
  const k = s.k;
  const frame = garden ? teal : blue;
  const light = garden ? lime : pink;
  const sign = garden
    ? enamel(s, 11).tile
    : label(s, "MOON LOOP", "N I G H T    /    A R C A D E", butter, magenta, 4, true);
  k.box(0, 0.081, 0, width * 2, 0.152, length * 2, frame, Ink.bricks);
  k.flat(0, 0.162, 0, width * 2, length * 2, garden ? 0xb2a591 : 0x673464, garden ? Ink.mosaic : Ink.checker, 16, 42);
  const ridge = (i: number, z: number): V => {
    const angle = (PI * i) / 12;
    return [width * cos(angle), 4.629 + (garden ? 3.921 : 1.621) * sin(angle), z];
  };
  for (let i = 0; i <= 12; i++) {
    k.rod(ridge(i, -length), ridge(i, length), 0.054, frame, Ink.shine, 5);
    if (i === 12 || (garden && i % 3 !== 0)) continue;
    const a = ridge(i, length),
      b = ridge(i + 1, length),
      c = ridge(i + 1, -length),
      d = ridge(i, -length);
    k.quad(a, b, c, d, frame, Ink.grille);
    k.quad(d, c, b, a, garden ? 0x77977e : i % 3 === 0 ? magenta : blue, Ink.ceiling);
  }
  for (const dir of [-1, 1]) {
    k.flat(2.462 * dir, 0.167, 0, 0.094, 2 * length, light, Ink.luminous);
    k.local(0, 0, dir * length, dir < 0 ? PI : 0, () => {
      k.box(0, 4.437, 0, 11.761, 0.61, 0.513, frame, Ink.lacquer);
      k.box(0, 4.174, 0.256, 11.768, 0.098, 0.103, light, Ink.neon);
      k.box(0, 4.911, 0.217, 6.731, 1.771, 0.463, frame, Ink.lacquer);
      k.front(0, 4.919, 0.464, 6.52, 1.639, 0xffffff, sign);
      for (const d of [-1, 1]) {
        k.box(3.481 * d, 4.898, 0.237, 0.087, 1.663, 0.337, light, Ink.neon);
        for (let i = 0; i < 5; i++)
          k.oval((3.812 + i * 0.362) * d, 4.457, 0.294, 0.179, 0.177, 0.116, i % 2 ? light : butter, Ink.neon, 6, 4);
      }
    });
    k.box(width * dir, 4.472, 0, 0.273, 0.361, 2 * length, frame, Ink.grille);
    k.box(width * dir, 4.318, 0, 0.326, 0.08, 2 * length, light, Ink.neon);
    for (const gap of [2.337, 8.299, length]) {
      const z = gap * dir;
      for (let i = 0; i < 12; i++) {
        const a = ridge(i, z),
          b = ridge(i + 1, z);
        k.rod(a, b, 0.149, frame, Ink.lacquer, 7, 0.149, false);
        a[1] -= 0.131;
        b[1] -= 0.131;
        k.rod(a, b, 0.044, gap === 8.299 ? butter : light, Ink.neon, 5, 0.044, false);
      }
      for (const d of [-1, 1]) {
        const u = width * d;
        k.post(u, 0.112, z, 0.138, 4.627, frame, Ink.lacquer, 7);
        k.post(u, 0.138, z, 0.247, 0.881, frame, Ink.bricks);
        k.post(u, 0.936, z, 0.253, 0.099, light, Ink.neon);
        k.rod([u, 3.287, z], [u * 0.542, 5.413, z], 0.057, frame, Ink.shine, 5);
        s.post(x + u, center + z, 0.226);
      }
      s.light(x, 4.43, z + center, 9.29, gap === 8.299 ? butter : light, garden ? 2.897 : 1.672);
    }
  }
}
export function galleries(s: Stage) {
  for (const x of [offset, -offset]) {
    s.k.local(x, 0, center, 0, () => roof(s, x, x > 0));
    s.flush();
    if (x > 0) anemone(s, x, center);
    else moonLoop(s, x, center);
  }
  const before = s.floor;
  s.floor = (x, z, y) => (abs(abs(x) - offset) < width && abs(z - center) < length ? 0.162 : before(x, z, y));
}
