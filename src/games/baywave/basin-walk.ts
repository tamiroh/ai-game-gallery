import { compass } from "./beacon-quay";
import { Grounds } from "./grounds";
import { festoon } from "./kites";
import { Fx } from "./kit";
import { walkway } from "./landscape";
import { quayWalk } from "./quay-walk";
import { kiosk, table } from "./quayside";
import { raisedLetters } from "./raised-letters";
import { type Scenery } from "./scenery";

const { PI } = Math;
const mist = 0x5b989e,
  sandstone = 0xd8aa84,
  brass = 0xe2a448,
  blue = 0x204562;
const gates = [292, 397, 544, 653];

function terrace(s: Scenery, x: number, id: number) {
  const g = new Grounds(s, x, 1016.926);
  const shade = [0xdb5238, 0x137977, 0x2262ae, 0xe68631][id];
  g.draw((k) => {
    k.flat(0, 0.019, 0, 22.44, 21.76, 0xc68c69, Fx.cobble);
    for (const side of [-1, 1]) {
      k.flat(7.784 * side, 0.025, 0, 6.18, 20.954, mist, Fx.tile);
      k.flat(4.411 * side, 0.029, 0, 0.098, 21.76, 0xffdf9d, Fx.marking);
      for (const d of [-1, 1]) {
        const u = 5.831 * side,
          v = 9.884 * d;
        k.box(u, 0.462, v, 0.73, 0.89, 0.73, blue, Fx.azulejo);
        k.post(u, 0.846, v, 0.217, 5.323, shade, Fx.panel, 9, 0.111);
        k.post(u, 5.372, v, 0.168, 0.203, brass, Fx.bronze, 9);
        k.oval(u, 6.144, v, 0.487, 0.652, 0.487, 0xffdba2, Fx.lamp, 9, 7);
      }
      festoon(k, [5.831 * side, 5.573, -9.884], [5.831 * side, 5.573, 9.884], 1.142, 19, id);
      festoon(k, [-5.831, 5.417, 9.884 * side], [5.831, 5.417, 9.884 * side], 1.116, 13, id + 2);
    }
    compass(k, 0, 0, 3.376, 0.077);
  });
  for (const side of [-1, 1]) {
    g.lamp(5.814 * side, 0, 13.946, 0xffcf78, 0.417);
    for (const d of [-1, 1]) {
      g.solid(5.831 * side, 9.884 * d, 0.742, 0.75, 6.34);
      g.tree(9.263 * side, 9.06 * d, 5.677 + id * 0.781, id === 1 || id === 3 ? 4 : side === 1 ? 2 : 1);
      g.planter(6.573 * side, d * 6.761, 4.17, 1.242, shade, true);
    }
    if (side === (id % 2 ? 1 : -1)) {
      kiosk(g, 7.855 * side, 0.334, (-side * PI) / 2, [1, 2, 4, 3][id], shade, [6, 14, 2, 11][id]);
      g.guest(5.083 * side, -0.294, (-side * PI) / 2);
    } else {
      table(g, 7.587 * side, -3.047, shade, 0.01);
      table(g, 7.587 * side, 2.655, 0xf4ae33, 0.01);
      g.guest(4.581 * side, 1.745, 0.692 * side);
    }
  }
  g.finish(391);
}
function waypost(g: Grounds, x: number, z: number, d: number) {
  g.draw((k) =>
    k.local(x, 0, z, d > 0 ? PI : 0, () => {
      k.box(0, 1.819, 0, 0.186, 3.649, 0.186, blue, Fx.panel);
      for (const sign of [-1, 1]) {
        const h = 2.778 + 0.306 * sign;
        const name = sign * d < 0 ? "EAST BASIN" : "BLUE DOME";
        k.box(0, h, 0, 3.211, 0.533, 0.206, sign * d < 0 ? blue : 0x188a94, Fx.panel);
        k.local(0, h, 0.114, 0, () => {
          raisedLetters(k, name, 0, 0, 0, 0.221, 0xffefdf, 1.096, Fx.lamp);
          k.box(sign * 1.308, 0, 0.026, 0.302, 0.044, 0.046, brass, Fx.lamp);
          for (const r of [-1, 1])
            k.box(sign * 1.392, 0.058 * r, 0.026, 0.195, 0.051, 0.047, brass, Fx.lamp, 0, 0, -sign * r * 0.783);
        });
      }
      k.post(0, 3.428, 0, 0.137, 0.265, brass, Fx.chrome, 8, 0.089);
      k.oval(0, 3.763, 0, 0.222, 0.255, 0.223, 0xffcc72, Fx.lamp);
    }),
  );
  g.solid(x, z, 0.231, 0.231, 3.87);
}
function garden(s: Scenery, side: number) {
  const g = new Grounds(s, 253.731, side < 0 ? 1008.362 : 1100.981);
  const accent = side === 1 ? 0x196e7d : 0xc64b37;
  g.draw((k) => {
    k.flat(0, 0.014, 0, 39.684, 9.789, 0xcdba8d, Fx.tile);
    k.flat(0, 0.024, 0, 36.812, 7.416, 0x789b78, Fx.florets);
    k.flat(0, 0.029, 0, 21.557, 9.883, 0xbe805c, Fx.cobble);
  });
  for (const d of [-1, 1]) {
    for (const sign of [-1, 1])
      g.tree(d * (sign < 0 ? 11.676 : 17.26), 1.04 * side, 6.064 + sign * 0.431, sign < 0 ? 4 : 6);
    g.planter(14.623 * d, 2.737 * side, 8.124, 1.626, accent, true);
    g.seat(14.493 * d, -2.28 * side, side === 1 ? PI : 0);
    if (side === d) g.sitter(14.493 * d, -2.28 * side, side === 1 ? PI : 0);
    g.lamp(14.261 * d, 0.15, 10.622, 0xffbf86, 0.316);
  }
  kiosk(g, 7.132 * side, 0.777 * side, -side * PI * 0.5, side < 0 ? 0 : 3, accent, side < 0 ? "tideline" : "waves");
  for (const d of [-1, 1]) table(g, -6.567 * side, d * 2.111, d === 1 ? accent : 0xf9bf51, 0);
  waypost(g, -10.327 * side, -3.221 * side, side);
  g.finish(286);
}
export function basinWalk(s: Scenery) {
  walkway(
    s,
    [
      [292, 1000],
      [321, 999.878],
      [357.32, 999.691],
      [396.73, 1000.134],
      [445.187, 999.782],
      [491, 999.74],
      [547.35, 1000.236],
      [601.54, 999.891],
      [651.124, 999.945],
      [672, 1000],
      [692.732, 1000],
      [698.351, 1001.411],
      [699.876, 1006.822],
      [699.881, 1034.813],
      [699.491, 1086.622],
      [699.613, 1110.961],
    ],
    5.516,
    Fx.cobble,
    sandstone,
    0.081,
  );
  for (const [id, x] of gates.entries()) {
    walkway(
      s,
      [
        [x, 1000],
        [x + 0.276, 1007.622],
        [x, 1016.927],
        [x, 1023.417],
        [x, 1033.911],
      ],
      6.676,
      Fx.tile,
      mist,
      0.041 + id * 0.004,
    );
  }
  walkway(
    s,
    [
      [653, 1034],
      [665.317, 1034.018],
      [686.386, 1034.012],
      [699.881, 1034.813],
    ],
    6.357,
    Fx.tile,
    0x778a92,
    0.058,
  );
  walkway(
    s,
    [
      [699.613, 1110.961],
      [698.512, 1114.486],
      [695.447, 1116.683],
      [691.751, 1117.216],
      [686.457, 1117.271],
    ],
    4.657,
    Fx.cobble,
    sandstone,
    0.064,
  );
  s.flush(501, false);
  for (let i = 0; i < 3; i++) quayWalk(s, 310.5 + 157 * i, 994, 157, 0, 97 + i);
  quayWalk(s, 706, 1055.57, 111.288, -PI / 2, 66);
  for (const [id, x] of gates.entries()) terrace(s, x, id);
  for (const d of [-1, 1]) garden(s, d);
}
