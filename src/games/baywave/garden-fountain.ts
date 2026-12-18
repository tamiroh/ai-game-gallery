import { Fx, type Kit, type V } from "./kit";
import { type Park, rim } from "./garden-plan";
import { type Grounds } from "./grounds";
import { TAU } from "./map";

const trim = 0xefa852,
  cream = 0xffe2b1;
const { sin, cos } = Math;
function stonework(k: Kit, q: Park) {
  const [dark, paint, sand, lit, accent] = q.palette;
  const tiles = 72;
  k.post(0, -0.135, 0, 7.514, 0.181, dark, Fx.marble, tiles);
  k.post(0, -0.117, 0, 7.38, 0.177, sand, Fx.stone, tiles);
  k.post(0, 0.041, 0, 6.301, 0.048, paint, Fx.marble, tiles);
  k.post(0, 0.081, 0, 5.971, 0.124, dark, Fx.marble, tiles, 5.83);
  k.post(0, 0.174, 0, rim, 0.294, paint, Fx.marble, tiles);
  k.post(0, 0.449, 0, rim, 0.1, dark, Fx.marble, tiles);
  k.post(0, 0.482, 0, rim - 0.295, 0.076, 0x2d99c4, Fx.pool, tiles);
  for (let j = 0; j < tiles; j++) {
    const local = (t: number, r: number, y: number): V => {
      const a = ((j + t) * TAU) / tiles;
      return [r * sin(a), y, r * cos(a)];
    };
    const face = (r0: number, y0: number, r1: number, y1: number, color: number, fx: Fx) => {
      k.quad(local(0, r0, y0), local(0, r1, y1), local(1, r1, y1), local(1, r0, y0), color, fx);
    };
    face(rim - 0.352, 0.459, rim - 0.352, 0.716, dark, Fx.marble);
    face(rim - 0.352, 0.716, rim + 0.044, 0.716, j % 3 ? cream : paint, Fx.marble);
    face(rim + 0.044, 0.716, rim + 0.044, 0.543, paint, Fx.marble);
    face(rim + 0.044, 0.543, rim + 0.006, 0.481, j % 3 ? trim : lit, Fx.lamp);
    k.local(0, 0, 0, ((j + 0.5) * TAU) / tiles, () => {
      const main = j % 6 === 0;
      k.flat(0, 0.073, 6.949, main ? 0.493 : 0.177, 0.661, main ? paint : cream, Fx.marble);
      k.flat(0, 0.081, 6.927, main ? 0.274 : 0.078, 0.516, main ? accent : dark, Fx.marble);
      if (j % 3 === 0) k.oval(0, 0.361, 5.704, 0.314, 0.252, 0.117, trim, Fx.chrome, 8, 4);
    });
  }
  k.post(0, 0.498, 0, 2.464, 0.215, dark, Fx.marble, 36);
  k.post(0, 0.709, 0, 2.366, 0.089, lit, Fx.lamp, 36, 2.149);
  k.post(0, 0.765, 0, 2.317, 0.186, paint, Fx.marble, 36, 2.078);
  k.post(0, 0.949, 0, 2.198, 0.061, trim, Fx.chrome, 36);
  k.post(0, 0.999, 0, 2.161, 0.093, dark, Fx.marble, 36);
}
export function gardenFountain(g: Grounds, q: Park) {
  g.draw((k) => stonework(k, q));
  const pieces = 13,
    d = (rim * 2) / pieces;
  for (let j = 0; j < pieces; j++) {
    const z = ((j + 0.5) / pieces - 0.5) * rim * 2;
    const w = 2 * Math.sqrt(rim * rim - z * z);
    g.solid(0, z, w, d, 0.748);
  }
  g.solid(0, 0, 3.417, 3.413, 3.931, 0.748);
  for (let i = 0; i < 8; i++) {
    const a = (TAU * i) / 8;
    g.lamp(5.961 * sin(a), 5.961 * cos(a), 8.592, q.palette[i % 2 ? 3 : 4], 0.374);
  }
}
