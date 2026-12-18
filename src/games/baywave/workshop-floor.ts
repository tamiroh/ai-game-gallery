import { pot } from "./architecture";
import { type Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { iron, cream } from "./scenery";
import type { Workshop } from "./workshops";

export const brass = 0xe29649,
  ebony = 0x332635,
  steel = 0x7f99a4,
  timber = 0xa75c39,
  teal = 0x1b6360,
  lemon = 0xffc638,
  blue = 0x3293bf,
  coral = 0xe84a46;
export const inks = [teal, blue, coral, lemon, 0x7c64bc, cream, 0x51873d, 0xff7a90];
export const { PI, sin, cos } = Math;
export function rail(k: Kit, at: V, r: number, size: number, c: number, n = 20, fx = Fx.paint) {
  const point = (a: number): V => [at[0] + r * cos((a * 2 * PI) / n), at[1] + r * sin((a * 2 * PI) / n), at[2]];
  for (let j = 0; j < n; j++) k.rod(point(j), point(j + 1), size, c, fx, 5, size, false);
}
export function desk(k: Kit, x: number, z: number, w: number, d: number, h: number, c = timber) {
  k.box(x, h * 0.5, z, w - 0.216, h, d - 0.181, c, Fx.woodgrain);
  k.box(x, h - 0.062, z, w, 0.158, d, 0xd39456, Fx.deck);
  k.box(x, 0.167, z, w - 0.109, 0.157, d - 0.068, ebony);
  k.box(x, h - 0.281, z + d * 0.451, w - 0.104, 0.064, 0.097, brass, Fx.chrome);
}
export function hanging(k: Kit, c: number, x: number, z: number, y: number) {
  k.post(x, y, z, 0.036, 7.371 - y, iron, Fx.paint, 5);
  k.post(x, y - 0.2, z, 0.407, 0.37, c, Fx.panel, 9, 0.123);
  k.post(x, y - 0.261, z, 0.34, 0.103, 0xffdd85, Fx.lamp, 9);
}
export function plant(k: Kit, x: number, z: number, size: number, id: number) {
  pot(k, x, 0.043, z, size, id, true);
}
export function register(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.087, z, 0.677, 0.177, 0.527, iron);
  k.box(x, y + 0.227, z, 0.661, 0.12, 0.391, 0xf7e5cf);
  k.box(x, y + 0.477, z - 0.116, 0.52, 0.45, 0.111, ebony, Fx.panel, -0.125);
  k.box(x, y + 0.49, z - 0.177, 0.483, 0.328, 0.042, 0x479d9b, Fx.lamp, -0.125);
  k.box(x, y + 0.146, z + 0.272, 0.409, 0.043, 0.037, brass);
  k.box(x - 0.071, y + 0.461, z - 0.219, 0.217, 0.073, 0.034, cream, Fx.lamp, -0.125);
}
export type Island = (k: Kit, index: number) => void;
export function aisles(g: Grounds, kind: Workshop, c: number, exhibit: Island, ceiling?: (k: Kit) => void) {
  const stand = kind === "frame" || kind === "flora";
  const heavy = kind === "motor" || kind === "boat";
  const lit = kind === "sound" || kind === "arcade" || kind === "band";
  for (let i = 0; i < 4; i++) {
    const sx = i % 2 ? 1 : -1,
      sz = i >= 2 ? 1 : -1;
    const x = sx * 7.121,
      z = sz * 6.711;
    const size = stand ? 4.671 : heavy ? 5.716 : 4.953;
    g.solid(x, z, size, stand ? 3.681 : heavy ? 4.179 : 3.497, stand ? 2.126 : 1.671);
    g.draw((k) => {
      k.box(x, 0.082, z, size + 0.23, 0.145, heavy ? 4.264 : 3.851, stand ? 0xb38961 : ebony, Fx.panel);
      k.flat(
        x,
        0.164,
        z,
        size + 0.061,
        heavy ? 4.094 : 3.694,
        stand ? 0xe6c397 : lit ? 0x454159 : 0x975c42,
        stand || lit ? Fx.stone : Fx.deck,
      );
    });
    g.lamp(x, z, 9.292, lit ? (i % 2 ? 0x9582ff : 0xff915e) : 0xffd79a, 0.701);
    if (i === 1 || i === 2 || kind === "coffee" || kind === "arcade") {
      const px = x + (size * 0.5 + 0.597) * -sx;
      g.guest(px, z - 0.714 * sz, sx * PI * -0.5 - 0.274 * sz, 0.034);
    }
  }
  g.detail(0, 0, 111, (k) => {
    ceiling?.(k);
    for (let i = 0; i < 4; i++) {
      const sx = i % 2 ? 1 : -1,
        sz = i >= 2 ? 1 : -1;
      const x = sx * 7.121,
        z = sz * 6.711;
      k.local(x, 0.157, z, sz > 0 ? PI : 0, () => {
        exhibit(k, i);
        k.box(
          0,
          -0.054,
          heavy ? 2.144 : 1.936,
          heavy ? 5.424 : 4.497,
          0.053,
          0.057,
          lit ? c : brass,
          lit ? Fx.lamp : Fx.chrome,
        );
      });
    }
  });
}
