import { netRig } from "./square-sites";
import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { glassFloats, type FloatLine } from "./glass-floats";
import { raisedLetters } from "./raised-letters";

const { PI, sin, cos, abs } = Math;
const red = 0xcd3727,
  honey = 0xf0ac4c,
  white = 0xffeab5,
  navy = 0x163352,
  blue = 0x1990b9;
const spruce = 0x24605d,
  cedar = 0x9a5532,
  oak = 0xbd7b42,
  brass = 0xd8843a;
const { x, z, beam, span } = netRig;
const low = 5.823,
  high = 8.794;
const rise = (u: number) => high + (low - high) * abs(u / beam);
function spars(k: Kit) {
  for (const d of [-1, 1]) {
    for (const u of [-beam, 0, beam]) {
      const m = rise(u);
      k.local(u, 0, d * span, 0, () => {
        k.post(0, 0.026, 0, 0.456, 0.167, navy, Fx.chrome, 9);
        k.post(0, 0.134, 0, 0.358, 0.779, spruce, Fx.panel, 9, 0.294);
        k.post(0, 0.813, 0, 0.203, m - 0.087, cedar, Fx.woodgrain, 10, 0.126);
        for (const h of [0.943, 1.362, m - 0.184, m + 0.257]) {
          k.post(0, h - 0.097, 0, 0.228, 0.19, h < 2 ? honey : white, h < 2 ? Fx.chrome : Fx.wicker, 12);
        }
        k.post(0, m + 0.496, 0, 0.206, 0.148, navy, Fx.chrome, 9, 0.256);
        k.oval(0, m + 0.854, 0, 0.354, 0.517, 0.361, white, Fx.lamp, 11, 7);
        k.post(0, m + 1.061, 0, 0.218, 0.133, spruce, Fx.chrome, 9, 0.066);
      });
    }
    for (const side of [-1, 1]) {
      k.rod([side * beam, low, d * span], [0, high, d * span], 0.095, cedar, Fx.woodgrain, 8);
      k.rod([side * beam, low - 0.898, d * span], [0, high - 0.896, d * span], 0.044, white, Fx.wicker, 7);
      for (let i = 0; i < 8; i++) {
        const u = ((i + 0.5) * beam) / 8;
        k.post(side * u, rise(u) - 0.873, d * span, 0.029, 0.873, white, Fx.wicker, 6);
        k.oval(side * u, rise(u) - 0.841, d * span, 0.192, 0.298, 0.193, i % 3 ? white : honey, Fx.lamp, 7, 5);
      }
    }
    k.box(beam * d, low, 0, 0.23, 0.212, span * 2 + 0.936, cedar, Fx.woodgrain);
  }
  k.rod([0, high, -span - 0.496], [0, high, span + 0.496], 0.128, oak, Fx.woodgrain, 9);
}
function canvas(k: Kit) {
  for (const d of [-1, 1]) {
    for (const side of [-1, 1]) {
      const sail = (u: number, v: number): V => {
        const p = u * beam;
        const q = 0.25 + 0.75 * u;
        return [
          side * p,
          rise(p) - 0.185 - 0.58 * q * sin(PI * v) - 0.472 * sin(PI * u) * (0.136 + 0.864 * v),
          d * span * (1 - v * (q - 0.062)),
        ];
      };
      k.sheet(15, 12, sail, () => (d === side ? red : blue), Fx.jib);
      for (let i = 0; i < 15; i++) k.rod(sail(i / 15, 1), sail((i + 1) / 15, 1), 0.038, white, Fx.wicker, 6);
      k.rod(sail(0, 1), [0, high, 0], 0.043, white, Fx.wicker, 6);
    }
  }
  for (const d of [-1, 1]) {
    k.local(beam * d, 0, 0, (d * PI) / 2, () => {
      for (const f of [-1, 1]) {
        k.post(f * 2.246, 4.718, 0, 0.033, 1.126, white, Fx.wicker, 6);
        k.box(0, 4.981 + f * 0.437, 0.022, 6.717, 0.096, 0.281, brass, Fx.chrome);
        k.oval(3.034 * f, 4.985, 0.146, 0.27, 0.27, 0.147, honey, Fx.lamp, 9, 6);
      }
      k.box(0, 4.981, 0, 6.681, 0.801, 0.274, navy, Fx.panel);
      raisedLetters(k, "SEA GLASS", 0, 4.977, 0.199, 0.481, white, 1.139, Fx.lamp);
    });
  }
}

function display(k: Kit, lines: FloatLine[]) {
  for (let col = -2; col <= 2; col++) {
    const u = col * beam * 0.422;
    const depth = abs(col) === 2 ? 0.556 : 0.394;
    const p = (v: number): V => [u, rise(u) - 0.859 - depth * (1 - v * v), v * span];
    for (let j = 0; j < 20; j++) k.rod(p(j * 0.1 - 1), p((j + 1) * 0.1 - 1), 0.036, white, Fx.wicker, 6);
    for (let row = -3; row <= 3; row++) {
      if (!col && abs(row) === 1) continue;
      const key = (col + 3) * 17 + row;
      const anchor = p(row * 0.269);
      const grand = !col && !row;
      const r = grand ? 1.214 : 0.337 + 0.139 * sin(33.413 * key) + 0.041 * cos(2.613 * key);
      const y = grand
        ? 4.208
        : abs(col) === 2
          ? 3.774 + 0.483 * cos(11.431 * key)
          : abs(col) === 1
            ? 4.019 + 0.73 * cos(1.742 * key)
            : 4.119 - 0.685 * sin(8.34 * key);
      lines.push({ anchor, length: anchor[1] - y, r, key: grand ? 0 : key });
      k.oval(...anchor, 0.117, 0.094, 0.117, brass, Fx.chrome, 7, 5);
    }
  }
}
export function floatCanopy(g: Grounds) {
  const lines: FloatLine[] = [];
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      spars(k);
      canvas(k);
      display(k, lines);
    }),
  );
  for (const d of [-1, 1]) {
    for (const u of [-beam, 0, beam]) {
      g.solid(x + u, z + span * d, 0.79, 0.789, rise(u));
    }
    g.lamp(x + 3.256 * d, z, 10.391, d > 0 ? 0x76deed : 0xffd581, 0.236);
  }
  return glassFloats(g, lines, x, z);
}
