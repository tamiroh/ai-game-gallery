import { drainPipe, flyer } from "./architecture";
import type { Parcel } from "./facades";
import { Fx, tone, type Kit } from "./kit";
import type { StreetLighting } from "./light";
import { raisedLetters } from "./raised-letters";
import { cream, iron } from "./scenery";
import { numberPlate } from "./speedway";

const silver = 0xbac2ba,
  zinc = 0x798692,
  navy = 0x1e3c51,
  black = 0x252b3b,
  yellow = 0xffb023,
  white = 0xf3eddf;
const lines = [
  ["BAY CARGO", 0x127882],
  ["SKY FREIGHT", 0x31589e],
  ["ACE EXPRESS", 0xb93932],
  ["JADE POST", 0x296547],
  ["JET COLD", 0x2c88b6],
  ["TIDE LINE", 0xd7602a],
] as const;
function loadingBay(k: Kit, w: number, paint: number, frame: number, no: number, glass: number, detail: boolean) {
  const side = w * 0.5;
  if (!detail) {
    k.box(0, 1.956, 0.041, w - 0.036, 3.829, 0.064, black);
    k.front(0, 1.874, 0.096, w - 0.376, 3.647, paint, Fx.shutter);
    k.box(0, 3.841, 0.137, w + 0.145, 0.366, 0.511, frame, Fx.panel);
    k.front(0, 2.343, 0.123, w - 0.748, 0.776, 0x93abb6, glass, 2, 1);
    k.box(0, 1.537, 0.134, w - 0.366, 0.279, 0.063, frame);
    k.front(0, 1.371, 0.156, w - 0.361, 0.071, yellow);
    for (const x of [-side, side]) k.box(x, 1.924, 0.124, 0.182, 3.814, 0.266, frame, Fx.panel);
    return;
  }
  k.box(0, 3.451, 0.247, w * 0.529, 0.092, 0.278, black);
  k.box(0, 3.392, 0.326, w * 0.479, 0.057, 0.107, cream, Fx.lamp);
  k.box(0, 3.886, 0.425, 1.161, 0.591, 0.136, black);
  numberPlate(k, no, 0, 3.895, 0.505, 0.456, cream, Fx.lamp);
  for (const v of [-1, 1]) {
    const x = v * side;
    k.box(x, 0.655, 0.178, 0.301, 1.176, 0.251, yellow, Fx.panel);
    for (let j = 0; j < 3; j++) k.front(x, 0.326 + j * 0.369, 0.308, 0.304, 0.135, black);
    k.box(v * w * 0.376, 0.549, 0.127, 0.512, 0.117, 0.096, black);
    k.front(v * w * 0.259, 0.552, 0.114, 0.476, 0.319, 0xead9b3);
    k.front(v * w * 0.259, 0.555, 0.124, 0.373, 0.068, frame);
    k.box(0, 2.344 + v * 0.389, 0.164, w - 0.622, 0.104, 0.118, zinc);
  }
  for (let j = -1; j <= 1; j++) k.box(j * w * 0.216, 2.342, 0.151, 0.067, 0.754, 0.096, zinc, Fx.panel);
  k.box(0, 0.197, 0.169, w - 0.312, 0.161, 0.097, black);
}
function office(k: Kit, w: number, frame: number, glass: number, detail: boolean) {
  const shift = -w * 0.283;
  if (!detail) {
    k.box(shift, 1.423, 0.121, 1.51, 2.782, 0.194, navy, Fx.panel);
    k.front(shift, 1.399, 0.224, 1.293, 2.588, frame, Fx.paint);
    k.front(shift, 1.857, 0.246, 0.926, 1.045, 0x8d9c9a, Fx.glass);
    k.front(w * 0.148, 1.863, 0.121, w * 0.523, 1.854, 0xeac59e, glass, 2, 1);
    k.box(w * 0.148, 0.902, 0.126, w * 0.559, 0.149, 0.238, silver, Fx.panel);
    k.box(0, 3.234, 0.334, w - 0.25, 0.146, 0.865, frame, Fx.panel);
    k.box(0, 3.162, 0.629, w - 0.881, 0.061, 0.123, cream, Fx.lamp);
    return;
  }
  k.box(shift + 0.468, 1.225, 0.302, 0.053, 0.388, 0.089, white, Fx.chrome);
  k.front(shift, 0.423, 0.236, 1.211, 0.331, zinc, Fx.shutter);
  k.box(shift, 2.774, 0.22, 1.622, 0.237, 0.133, black);
  raisedLetters(k, "OFFICE", shift, 2.772, 0.302, 0.148, white, 1.216);
  for (const i of [-2, -1, 0, 1, 2]) k.box(w * (0.148 + i * 0.128), 1.86, 0.147, 0.067, 1.795, 0.146, navy, Fx.panel);
  for (const v of [-1, 1]) {
    k.box(w * 0.148, 1.883 + 0.858 * v, 0.163, w * 0.533, 0.094, 0.131, navy);
    k.rod([v * w * 0.418, 2.836, 0.078], [v * w * 0.418, 3.144, 0.667], 0.036, iron, Fx.paint, 5);
  }
}
function wall(
  k: Kit,
  w: number,
  paint: number,
  frame: number,
  glass: number,
  n: number,
  back: boolean,
  detail: boolean,
) {
  if (!detail) {
    k.box(0, 0.459, 0.009, w - 0.316, 0.828, 0.139, 0x87838a, Fx.concrete);
    k.box(0, 3.625, 0.084, w - 0.044, 0.225, 0.191, frame, Fx.panel);
    k.front(0, 3.369, 0.074, w - 0.19, 0.141, white);
    k.box(-w * 0.333, 1.241, 0.104, 1.233, 2.356, 0.189, frame, Fx.panel);
    k.front(-w * 0.333, 1.691, 0.207, 0.677, 0.623, navy, Fx.glass);
    for (const v of [-1, 1]) {
      k.front((v < 0 ? -0.16 : 0.303) * w, 2.261, 0.136, w * 0.173, 1.517, 0xeaebee, glass, 2, 1);
      k.box(v * (w * 0.5 - 0.17), 1.883, 0.07, 0.266, 3.708, 0.233, zinc, Fx.panel);
    }
    return;
  }
  k.box(-w * 0.333, 2.682, 0.214, 1.862, 0.197, 0.533, paint, Fx.panel);
  k.box(-w * 0.333, 2.548, 0.363, 1.346, 0.083, 0.121, cream, Fx.lamp);
  k.box(-w * 0.333 + 0.464, 1.236, 0.229, 0.067, 0.255, 0.09, zinc, Fx.chrome);
  for (const x of [-0.16 * w, 0.303 * w]) {
    k.box(x, 1.434, 0.153, w * 0.192, 0.153, 0.253, zinc);
    for (const j of [-1, 0, 1]) k.box(x + j * w * 0.041, 2.259, 0.173, 0.067, 1.519, 0.129, iron);
  }
  drainPipe(k, w * 0.429, 7.414);
  if (!back) {
    for (const x of [-0.424, 0.426]) k.box(x * w, 2.255, 0.071, 0.237, 3.291, 0.146, frame, Fx.panel);
    for (let j = 0; j < 3; j++) {
      const x = w * 0.062 + (j - 1) * 1.251;
      k.box(x, 2.07, 0.079, 1.172, 1.763, 0.107, frame, Fx.chrome);
      if (n % 2 === 1) flyer(k, x, 2.07, 0.153, 1.058, 1.649, (n * 13 + j * 7) % 24);
      else k.front(x, 2.07, 0.142, 1.071, 1.631, zinc, Fx.shutter);
    }
  }
}

export function depotFace(k: Kit, p: Parcel, side: number, glass: number, detail: boolean) {
  const w = side % 2 === 0 ? p.width : p.depth;
  const n = Math.floor(p.seed / 717);
  const [title, frame] = lines[n % lines.length];
  const paint = n % 3 === 0 ? 0x899aad : n % 3 === 1 ? 0xcdc8b2 : 0x93aaaf;
  const front = side === 0,
    back = side === 2;
  if (front) {
    const count = p.width > 31 ? 5 : 4;
    const span = (w - 0.998) / count;
    const entrance = p.seed % 2 ? 0 : count - 1;
    for (let i = 0; i < count; i++)
      k.local((i + 0.5 - count * 0.5) * span, 0, 0, 0, () => {
        if (i === entrance) office(k, span, frame, glass, detail);
        else
          loadingBay(
            k,
            span - 0.242,
            i % 2 ? paint : tone(paint, 1.137),
            frame,
            10 + ((p.seed % 17) * 5 + i),
            glass,
            detail,
          );
      });
    if (detail) {
      for (const d of [-1, 1]) drainPipe(k, (w * 0.5 - 0.178) * d, 7.167);
    }
  } else wall(k, w, paint, frame, glass, n + side, back, detail);
  if (front || back) {
    const y = front ? 4.63 : 2.131,
      x = front ? 0 : w * 0.071;
    const span = front ? 10.374 : w * 0.259;
    const h = front ? 0.991 : 1.458;
    if (!detail) {
      k.box(x, y, 0.218, span, h, 0.284, frame);
      for (const d of [-1, 1]) k.box(x, y + d * h * 0.5, 0.239, span + 0.075, 0.061, 0.286, d === 1 ? cream : yellow);
    } else {
      const lettering = front ? 0.616 : Math.min(0.543, span * 0.054);
      raisedLetters(k, title, x, y, 0.416, lettering, white, 1.139, front ? Fx.lamp : Fx.chrome);
      for (const d of [-1, 1]) {
        for (let j = 0; j < (front ? 3 : 2); j++) {
          k.box(x + d * (span * 0.46 - j * 0.194), y, 0.396, 0.099, h * 0.513, 0.08, yellow, Fx.paint, 0, 0, -0.374);
        }
      }
    }
  }
}
export function depotLighting(lamps: StreetLighting, p: Parcel) {
  for (const v of [-1, 1]) {
    const x = p.width * 0.215 * v,
      z = p.depth * 0.5 + 1.72,
      a = p.angle;
    lamps.lamp(
      p.x + x * Math.cos(a) + z * Math.sin(a),
      p.z + z * Math.cos(a) - x * Math.sin(a),
      8.512,
      v === 1 ? 0xffcd8c : 0xc5e6ff,
      0.462,
    );
  }
}
