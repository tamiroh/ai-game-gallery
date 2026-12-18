import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU, viewingDecks } from "./map";
import { table } from "./quayside";
import { cream, lantern, type Scenery } from "./scenery";
import { Menu } from "./summer-menu";
import { bream, soda } from "./stall-icons";

const { PI, cos, sin } = Math;
const night = 0x202647,
  brass = 0xffb442,
  light = 0xffce82;
function roof(k: Kit, c: number) {
  const arch = (u: number, v: number, d: number): V => {
    const r = u * 2 - 1;
    return [r * (7.334 + 3.253 * v), 6.174 - 1.734 * v - 0.302 * sin(v * PI) + 0.479 * r ** 8, d * 3.114 * v];
  };
  for (const d of [-1, 1]) {
    k.sheet(
      40,
      12,
      (u, v) => arch(u, v, d),
      (_, v) => (v > 0.966 ? c : night),
      Fx.pantile,
    );
    for (let i = 0; i < 20; i++) {
      const a = arch(i / 20, 1, d),
        b = arch((i + 1) / 20, 1, d);
      k.rod(a, b, 0.171, c, Fx.lacquer, 7, 0.171, false);
      k.rod([a[0], a[1] - 0.171, a[2]], [b[0], b[1] - 0.171, b[2]], 0.058, brass, Fx.chrome, 6, 0.058, false);
      k.rod(arch(i / 20, 0, d), arch((i + 1) / 20, 0, d), 0.177, night, Fx.roof, 8);
    }
    for (let i = 0; i < 12; i++) {
      k.rod(arch(d < 0 ? 0 : 1, i / 12, -1), arch(d < 0 ? 0 : 1, (i + 1) / 12, -1), 0.193, c, Fx.lacquer, 8);
      k.rod(arch(d < 0 ? 0 : 1, i / 12, 1), arch(d < 0 ? 0 : 1, (i + 1) / 12, 1), 0.193, c, Fx.lacquer, 8);
    }
    k.sheet(
      14,
      10,
      (u, v) => {
        const p = arch(d < 0 ? 0 : 1, v, u * 2 - 1);
        p[1] -= 0.062 * sin(PI * u);
        return p;
      },
      () => night,
      Fx.pantile,
    );
    k.box(0, 4.387, 2.231 * d, 19.611, 0.323, 0.262, c, Fx.lacquer);
    k.box(0, 4.147, 2.232 * d, 19.246, 0.177, 0.232, night, Fx.lacquer);
    k.box(0, 4.027, 2.232 * d, 19.267, 0.086, 0.267, brass, Fx.chrome);
    for (let j = -5; j <= 5; j++) {
      const x = j * 1.64;
      k.rod([x, 4.126, 2.214 * d], [x, 3.517, 2.214 * d], 0.037, night, Fx.wire, 5);
      lantern(k, x, 3.48, 2.214 * d, j % 2 === 0 ? 0xff5525 : light, 0.284);
      k.box(x, 4.364, 2.399 * d, 0.28, 0.289, 0.071, light, Fx.ricePaper, 0, 0, 0.785);
    }
  }
  for (let i = -6; i <= 6; i++) k.box(i * 1.474, 4.512, 0, 0.114, 0.183, 5.715, 0x944023, Fx.woodgrain);
}
function display(k: Kit, t: Menu) {
  k.post(0, 0, 0, 0.318, 0.056, brass, Fx.chrome, 10, 0.217);
  k.post(0, 0.035, 0, 0.121, 0.687, night);
  k.post(0, 0.708, 0, 0.654, 0.116, 0x984031, Fx.woodgrain, 16);
  k.post(0, 0.826, 0, 0.663, 0.053, brass, Fx.chrome, 16);
  k.box(0, 0.906, 0, 0.793, 0.057, 0.519, night, Fx.lacquer);
  if (t === Menu.Taiyaki) {
    k.oval(0, 0.95, 0, 0.674, 0.081, 0.416, cream, Fx.porcelain, 12, 5);
    k.local(0, 1.021, 0, 0.062, () => k.pitch(0, -1.57, () => bream(k, 0, 0, 0, 0.318, true)));
  } else {
    for (const d of [-1, 1]) soda(k, 0.149 * d, 0.936, -0.051 * d, 0.446, d < 0 ? 0x67d3ee : 0x5dcbc3);
  }
  for (const d of [-1, 1]) {
    const x = 0.969 * d;
    k.post(x, 0, 0, 0.197, 0.483, 0x975531, Fx.woodgrain, 8);
    k.post(x, 0.466, 0, 0.278, 0.115, 0xdf3929, Fx.brocade, 10);
  }
}
function crest(k: Kit, d: number) {
  k.local(0, 4.896, 0, PI * d * 0.5, () => {
    for (let i = 0; i < 10; i++) {
      const a = (i * TAU) / 10;
      k.oval(0.548 * sin(a), 0.548 * cos(a), 0.137, 0.347, 0.783, 0.215, brass, Fx.lacquer, 7, 5, 0, 0, -a);
    }
    k.oval(0, 0, 0.159, 0.919, 0.914, 0.32, 0xff5229, Fx.ricePaper, 11, 7);
  });
}
export function viewingTea(s: Scenery) {
  for (const { x, z } of viewingDecks) {
    const g = new Grounds(s, x, z);
    const c = x < 150 ? 0xad2821 : 0x076b6d;
    g.draw((k) => {
      k.flat(0, 0.051, 0, 19.617, 5.711, night, Fx.deck);
      k.flat(0, 0.054, 0, 19.073, 5.192, 0xd38a59, Fx.deck);
      roof(k, c);
    });
    for (const d of [-1, 1]) {
      const u = d * 8.742;
      g.draw((k) => {
        k.box(u, 4.306, 0, 0.224, 0.362, 5.193, c, Fx.lacquer);
        k.local(u, 0, 0, 0, () => crest(k, d));
      });
      g.lamp(u * 0.681, 0, 10.383, light, 0.886);
      for (const e of [-1, 1]) {
        const v = e * 2.198;
        g.draw((k) => {
          k.post(u, 0.026, v, 0.367, 0.448, night, Fx.lacquer, 10, 0.299);
          k.post(u, 0.468, v, 0.214, 3.831, c, Fx.lacquer, 9);
          for (const h of [0.462, 3.576, 3.936]) k.post(u, h, v, 0.291, 0.137, brass, Fx.chrome);
          k.rod([u, 3.252, v], [u - d * 1.247, 4.242, v], 0.141, c, Fx.lacquer, 7);
          k.rod([u, 3.262, v], [u, 4.237, v - 1.437 * e], 0.129, c, Fx.lacquer, 7);
        });
        g.solid(u, v, 0.633, 0.633, 4.917);
      }
      g.detail(6.212 * d, 0, 63, (k) => display(k, d < 0 ? Menu.Ramune : Menu.Taiyaki));
      g.solid(6.212 * d, 0, 2.604, 1.232, 1.042);
      g.seat(2.432 * d, 1.569, PI);
      g.sitter(2.432 * d + 0.331, 1.569, PI, 0.59);
      g.planter(8.734 * d, 0, 0.948, 2.307, c, true);
      g.guest(9.914 * d, 0, -0.866 * d);
    }
    g.finish(331);
  }
  const g = new Grounds(s, 240.291, 1413.538);
  for (const d of [-1, 1]) {
    g.tree(d * 4.218, 0, 6.212, d < 0 ? 4 : 3);
    g.planter(d * 4.218, 0, 1.584, 6.628, 0x156c82, true);
    table(g, 0, 2.439 * d, d > 0 ? 0x117475 : 0xe05936);
    g.lamp(2.157 * d, 0, 8.657, 0xffc778, 0.697);
    g.seat(2.612 * d, 0, (-PI * d) / 2);
    g.sitter(2.612 * d, 0.113, (-PI * d) / 2);
  }
  g.finish(331);
}
