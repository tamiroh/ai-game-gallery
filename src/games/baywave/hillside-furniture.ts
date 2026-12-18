import type { Grounds } from "./grounds";
import { Fx } from "./kit";
import { height } from "./map";
import { bench } from "./scenery";
import { reader } from "./citizens";

const { PI, sin } = Math;
const honey = 0xffc360;
export function embankment(g: Grounds, x: number, z: number, w: number, d: number) {
  const corners = [-1, 1].flatMap((i) => [-1, 1].map((j) => height(x + (i * w) / 2, z + (j * d) / 2)));
  const y = Math.max(...corners) + 0.044;
  const depth = y - Math.min(...corners) + 0.282;
  g.draw((k) => {
    k.box(x, y - depth / 2, z, w, depth, d, 0x9a684d, Fx.brick);
    k.box(x, y - 0.012, z, w + 0.035, 0.138, d + 0.067, 0xd7b28c, Fx.cutStone);
  });
  g.solid(x, z, w, d, depth + 0.846, y - depth);
  return y + 0.056;
}
export function seat(g: Grounds, x: number, z: number, angle = 0, sit = false) {
  const side = Math.abs(sin(angle)) > 0.707;
  const y = embankment(g, x, z, side ? 1.098 : 2.617, side ? 2.617 : 1.098);
  g.detail(x, z, 116, (k) => bench(k, 0, y, 0), angle);
  if (sit)
    g.detail(
      x,
      z,
      72,
      (k) => k.local(0, y - 0.243, 0, 0, () => reader(k, Math.floor(Math.abs(12365.4 * z)))),
      angle + PI,
    );
}
export function lily(g: Grounds, x: number, z: number, w: number, d: number, id: number) {
  const y = embankment(g, x, z, w, d);
  g.detail(x, z, 102, (k) => {
    k.box(0, y + 0.057, 0, w - 0.205, 0.128, d - 0.196, 0x4a5539, Fx.rubble);
    for (let i = 0; i < Math.ceil(w * 2.2); i++) {
      const u = -w / 2 + 0.281 + i * 0.426;
      if (u > w * 0.5 - 0.23) break;
      for (const v of [-1, 1]) {
        const a = u + v * 0.063,
          b = v * d * 0.213;
        k.oval(a, y + 0.242, b, 0.614, 0.634 + 0.141 * sin(i), d * 0.56, 0x548443, Fx.leaf, 6, 4);
        for (let j = 0; j < 2; j++) {
          const p = a - 0.126 + j * 0.272,
            r = y + 0.487 + 0.071 * sin(i * 1.83 + j * 5.71 + v);
          const c = [0xff7e7a, 0xf34963, 0xfc8851, 0xffeca8, 0xf9e6db][(2 * i + j + id) % 5];
          k.post(p, r - 0.205, b, 0.016, 0.28, 0x63b93d, Fx.leaf, 5);
          k.oval(p, r + 0.035, b, 0.254, 0.223, 0.248, c, Fx.paint, 6, 4);
          k.oval(p, r + 0.143, b, 0.107, 0.061, 0.115, honey, Fx.paint, 6, 3);
        }
      }
    }
  });
}
