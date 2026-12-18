import { bunnyGate } from "./bunny-gate";
import { bunnyYard } from "./bunny-yard";
import { drying } from "./cloth";
import { Grounds } from "./grounds";
import { embankment, lily, seat } from "./hillside-furniture";
import { steps, handrail } from "./hillside-lanes";
import { Fx, type V } from "./kit";
import { walkway, wildflowers } from "./landscape";
import { bunnyLane, height } from "./map";
import { rack } from "./midtown";
import { type Scenery, vending } from "./scenery";
import { develop } from "./streetlife";

const { sin, PI } = Math;
const ink = 0x374552,
  sky = 0x6fc6d2,
  green = 0x156658,
  creamSign = 0xffeada;
const west = -452.913,
  east = -409.318,
  low = -414.813,
  square = 392.877;
function laundry(g: Grounds, x: number, z: number, w: number, id: number) {
  const y = height(x, z) + 6.163 + (id % 3) * 0.731;
  const color = [0xec654f, 0xffecba, 0x4e81b7, 0xffbc45, 0x47a397, 0xff9d99, 0xb1baf9];
  const offset = (u: number) => y - 0.693 * sin(PI * u);
  const line = (t: number): V => [x + w * t, offset(t), z];
  g.draw((k) => {
    for (let i = 0; i < 16; i++) {
      k.rod(line(i / 16), line((i + 1) / 16), 0.027, ink, Fx.wire, 5, 0.027, false);
    }
    for (let i = 0; i <= 1; i++) {
      k.box(x + w * i, y + 0.154, z, 0.23, 0.789, 0.183, ink);
      k.box(x + w * i, y + 0.431, z, 0.176, 0.116, 0.253, 0xeea853, Fx.chrome);
    }
  });
  const n = Math.floor(w / 1.285);
  g.detail(x + w / 2, z, 94, (k) => {
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n,
        width = i % 3 ? 0.749 : 1.021;
      const p = (u - 0.5) * w;
      drying(k, p, offset(u), 0, width, i % 3 ? 0.983 : 1.357, color[(i * 3 + id) % color.length], i % 3 !== 0);
      for (const d of [-1, 1]) {
        const h = d * width * 0.283;
        const top = offset(u + h / w);
        k.box(
          p + h,
          (top + offset(u)) / 2,
          0,
          0.069,
          0.172 + Math.abs(top - offset(u)),
          0.066,
          0xf5c17a,
          Fx.paint,
          0,
          0,
          0.131 * d,
        );
      }
    }
  });
}
function stairGarden(s: Scenery, g: Grounds) {
  const x = bunnyLane.x;
  steps(s.kit, x, 359.164, x, 388.924, 4.939, 0xd0ab86, 0.396);
  for (const z of [359.574, 369.542, 380.029]) {
    for (const d of [-1, 1]) {
      const u = x + d * 2.247;
      handrail(s, u, z, u, z + 8.248, 0.984, green, 0xc89049);
    }
  }
  for (const [x, z] of [
    [-447.586, 363.552],
    [-447.731, 375.99],
    [-447.847, 387.119],
    [-436.494, 369.912],
    [-436.61, 381.867],
    [-427.789, 384.686],
    [-419.927, 386.964],
    [-419.574, 402.331],
    [-409.437, 399.531],
    [-409.117, 421.411],
    [-420.859, 420.743],
    [-436.849, 400.728],
    [-446.352, 401.416],
    [-418.189, 431.315],
  ]) {
    g.tree(x, z, 5.967 + 1.342 * sin(x), x < -429 ? 4 : 2);
    wildflowers(s, x, z, 1.515, Math.floor(221 * z), 0.859);
  }
  for (const [i, [a, z, w]] of [
    [-447.395, 369.279, 3.742],
    [-447.385, 381.441, 3.749],
    [-436.489, 363.546, 2.116],
    [-436.517, 375.819, 2.199],
    [-433.309, 387.216, 4.729],
    [-423.818, 388.543, 4.807],
    [-423.113, 402.471, 3.153],
    [-432.782, 401.764, 4.129],
    [-443.367, 397.584, 5.374],
    [-409.852, 413.62, 3.688],
    [-420.611, 411.47, 3.272],
    [-409.547, 427.642, 3.434],
  ].entries())
    lily(g, a, z, w, 1.726, i);
  for (const [x, z, yaw] of [
    [-431.552, 383.216, 0],
    [-423.349, 384.017, 0],
    [-436.224, 397.618, PI],
    [-425.517, 397.178, PI],
    [-447.452, 358.212, PI],
    [-420.564, 425.777, -PI / 2],
    [-408.814, 405.833, -PI / 2],
  ]) {
    seat(g, x, z, yaw, x < -430);
  }
  for (const [x, z, w, id] of [
    [-457.821, 413.758, 9.328, 1],
    [-457.951, 422.115, 9.416, 4],
    [-414.203, 369.717, 9.584, 5],
    [-414.095, 376.768, 9.509, 2],
  ]) {
    laundry(g, x, z, w, id);
  }
}
function hillside(s: Scenery) {
  const tint = 0xb99b7c;
  walkway(
    s,
    [
      [west, 336.71],
      [west, 384.413],
      [west, 434.986],
    ],
    5.314,
    Fx.cobble,
    tint,
    0.049,
  );
  walkway(
    s,
    [
      [east, 336.661],
      [east, 356.815],
      [east, 379.393],
      [-410.721, 386.81],
      [low, 398.824],
      [low, 416.79],
      [low, 435.372],
    ],
    4.931,
    Fx.cobble,
    tint,
    0.051,
  );
  walkway(
    s,
    [
      [bunnyLane.x, 336.617],
      [bunnyLane.x, 358.242],
      [bunnyLane.x, square],
    ],
    3.861,
    Fx.cobble,
    0xebbb86,
    0.061,
  );
  walkway(
    s,
    [
      [-482.677, 357.674],
      [-470.581, 355.029],
      [west, 353.166],
      [bunnyLane.x, 353.166],
      [-423.996, 353.166],
      [east, 353.173],
      [-390.127, 351.746],
      [-380.367, 349.114],
    ],
    4.119,
    Fx.cobble,
    0xe2b68a,
    0.068,
  );
  walkway(
    s,
    [
      [west, square],
      [-429.326, square],
      [-412.87, square],
    ],
    4.639,
    Fx.cobble,
    0xe6b488,
    0.064,
  );
}
function streetEdge(s: Scenery, g: Grounds) {
  develop(s, { x: -396.7, z: 344.633, w: 14.86, d: 9.91, y: 28, kind: "parking", angle: 0, seed: 33159 });
  const flat = new Grounds(s, 0, 0, 28);
  flat.draw((k) => {
    k.flat(-444.238, 0.018, 344.426, 76.998, 14.126, 0xc5b095, Fx.tile);
    k.flat(-427.442, 0.031, 344.778, 28.453, 12.717, 0xebad78, Fx.sand);
  });
  flat.detail(-467.049, 345.217, 161, (k) => rack(k));
  flat.solid(-467.049, 345.217, 9.592, 2.619, 3.393);
  flat.lamp(-467.049, 346.312, 8.754, 0xfed5a2, 0.493);
  flat.detail(-475.482, 343.052, 116, (k) => {
    vending(k, 0, 0.02, 0);
    vending(k, 1.52, 0.02, 0, 0, true);
  });
  flat.lamp(-474.579, 343.251, 6.712, 0xffe5b7, 0.591);
  flat.solid(-474.708, 343.052, 2.903, 0.862, 2.017);
  flat.seat(-424.482, 339.741);
  flat.seat(-460.543, 349.011);
  flat.sitter(-460.877, 349.011);
  for (const [x, z] of [
    [-477.313, 347.548],
    [-460.295, 341.277],
    [-447.353, 343.973],
    [-434.664, 339.391],
    [-424.041, 349.601],
    [-413.942, 340.162],
    [-387.523, 342.186],
    [-461.673, 360.424],
    [-474.826, 361.779],
    [-400.83, 360.555],
  ]) {
    g.tree(x, z, 5.916 + 1.37 * sin(z), x < -445 ? 2 : 3);
    wildflowers(s, x, z, 1.492, Math.floor(811 * z));
  }
  lily(g, -468.367, 361.465, 6.746, 1.916, 2);
  lily(g, -395.042, 356.613, 8.246, 1.684, 5);
  for (const [x, z] of [
    [-448.623, 348.893],
    [-434.153, 349.151],
    [-413.884, 349.063],
    [-405.663, 341.682],
    [-457.621, 348.733],
    [-437.062, 360.573],
    [-449.055, 373.61],
    [-433.731, 389.252],
    [-417.121, 389.632],
    [-418.316, 406.912],
    [-411.347, 424.711],
    [-455.619, 414.32],
  ]) {
    const b = new Grounds(s, x, z, height(x, z));
    b.post(0, 0, green, 0xffdb81, 4.134);
  }
  for (const x of [-442.144, -435.536, -428.839]) {
    const z = 431.313;
    const y = embankment(g, x, z, 2.183, 1.77);
    g.detail(x, z, 94, (k) => {
      k.box(0, y + 0.417, 0, 1.77, 0.864, 1.377, sky, Fx.panel);
      k.box(0, y + 0.986, 0, 1.952, 0.234, 1.473, ink, Fx.panel, 0.041);
      for (const d of [-1, 1]) {
        k.box(0.395 * d, y + 0.56, 0.697, 0.602, 0.357, 0.044, creamSign, Fx.limewash);
        k.box(0.397 * d, y + 0.731, 0.731, 0.59, 0.048, 0.048, green);
        k.post(d * 0.61, y + 0.98, 0.532, 0.109, 0.299, 0x99a5b1, Fx.chrome, 7);
      }
    });
  }
}
export function bunnyWalk(s: Scenery) {
  const animate = bunnyGate(s);
  const g = new Grounds(s, 0, 0);
  hillside(s);
  stairGarden(s, g);
  streetEdge(s, g);
  g.finish(467);
  bunnyYard(s);
  return animate;
}
