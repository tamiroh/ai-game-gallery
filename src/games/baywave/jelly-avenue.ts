import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { jellySites, jellyWalk } from "./moon-jellies";
import { lawn, walkway } from "./landscape";
import { cream, type Scenery } from "./scenery";

const navy = 0x12365c,
  teal = 0x188185,
  sun = 0xffad35,
  gold = 0xffd674,
  coral = 0xdc5037;
const { PI } = Math;
const x = jellyWalk.x,
  east = 113.347;
function paving(s: Scenery) {
  const k = s.kit;
  lawn(s, 96.953, 1133.831, 114.726, 1270.771);
  lawn(s, 79.893, 1167.012, 96.941, 1244.217);
  const lane = (points: number[][], w: number, y: number, c = 0xe0a276, mat = Fx.cobble) =>
    walkway(s, points, w, mat, c, y);
  lane(
    [
      [x, 1133.352],
      [x, 1169.319],
      [x, 1202.513],
      [x, 1236.924],
      [x, 1272.516],
    ],
    8.637,
    0.032,
    navy,
    Fx.tile,
  );
  lane(
    [
      [east, 1134.481],
      [east, 1182.858],
      [east, 1202.513],
      [east, 1236.924],
      [east, 1271.938],
    ],
    3.373,
    0.041,
  );
  lane(
    [
      [79.611, 1169.319],
      [x, 1169.319],
      [115.166, 1169.319],
    ],
    3.941,
    0.047,
  );
  lane(
    [
      [79.68, 1202.513],
      [x, 1202.513],
      [115.251, 1202.513],
    ],
    4.862,
    0.053,
  );
  lane(
    [
      [79.719, 1236.924],
      [x, 1236.924],
      [115.209, 1236.924],
    ],
    4.136,
    0.046,
  );
  lane(
    [
      [80.221, 1262.268],
      [96.674, 1262.268],
      [x, 1262.268],
    ],
    2.864,
    0.052,
  );
  lane(
    [
      [94.477, 1236.924],
      [94.477, 1262.268],
      [94.477, 1271.822],
    ],
    3.441,
    0.033,
    0x8eafb2,
    Fx.tile,
  );
  k.flat(x, 0.071, 1202.07, 7.419, 139.063, 0x176083, Fx.fishTile);
  for (const d of [-1, 1]) {
    k.flat(x + 3.832 * d, 0.075, 1202.07, 0.246, 139.063, cream, Fx.marking);
    k.flat(x + 4.119 * d, 0.073, 1202.07, 0.146, 139.063, sun, Fx.marking);
  }
  s.flush(612);
}
function namePlate(k: Kit, d: number) {
  for (const e of [-1, 1]) {
    const x = 3.424 * e;
    k.rod([x, 8.432, 0], [x, 10.811, 0], 0.077, teal, Fx.chrome, 8);
    k.rod([x, 8.412, 0], [x + 1.218 * e, 7.931, 0], 0.112, teal, Fx.chrome, 8);
    k.box(0, 10.207 + 0.739 * e, 0, 11.166, 0.129, 0.572, sun, Fx.chrome);
    k.oval(x, 11.124, 0, 0.496, 0.495, 0.508, gold, Fx.lamp, 9, 6);
  }
  k.box(0, 10.207, 0, 10.824, 1.427, 0.469, navy, Fx.panel);
  for (const e of [-1, 1])
    k.local(0, 10.207, 0.267 * e, e > 0 ? 0 : PI, () => {
      const text = d === e ? "MOON JELLY WALK" : d === 1 ? "LANTERN WHARF" : "BLUE DOME";
      raisedLetters(k, text, 0, 0, 0.036, 0.696, cream, 0.964, Fx.lamp);
      for (const a of [-1, 1]) {
        k.box(a * 5.126, 0, 0, 0.126, 1.163, 0.109, coral, Fx.lamp);
      }
    });
}
export function jellyAvenue(s: Scenery) {
  paving(s);
  for (const [i, q] of jellySites.entries()) {
    const g = new Grounds(s, q.x, q.z);
    if (i === 0 || i === jellySites.length - 1) g.draw((k) => namePlate(k, i === 0 ? -1 : 1));
    const side = i % 2 ? 1 : -1;
    if (i !== 2 && i !== 10) {
      g.seat(6.079 * side, 3.266, (-side * PI) / 2);
      if (i % 3 !== 1) g.sitter(6.079 * side, 3.266, (-side * PI) / 2);
      if (side === -1 && i < 3) g.planter(5.797, 3.126, 1.623, 3.946, teal, true);
      else g.tree(-side * 6.112, 3.342, 5.117 + 0.677 * (i % 3), [4, 6, 1, 0, 3][i % 5]);
    }
    if (i % 3 === 2 || i === 0) g.guest(-5.634 * side, i === 11 ? -4.921 : -2.467, -side * 2.09, 0.026, "camera");
    if (i > 0 && i % 3 === 1 && i !== 10) g.planter(side * 5.801, -2.672, 1.181, 3.446, navy, true);
    if (i === 5 || i === 8) g.guest(-6.037 * side, 1.294, side * 2.116);
    g.finish(371);
  }
}
