import { Ink, Stage, fade } from "./stage";
import { passage } from "./sleeper";
import { dist } from "../map";
import { counterCat } from "./countercat";
import { ink, ivory, placard } from "./relics";
import { trimmings, medallion, vermilion, midnight } from "./market-signs";
import { gold } from "./postage";
import type { Reel } from "./memory";

const { PI, cos, sin } = Math;

function entrance(s: Stage, x: number, z: number, yaw: number, tint: number, title: string, small: string, to: Reel) {
  const k = s.k,
    floor = s.floor(x, z, 0) + 0.009;
  k.local(x, 0, z, yaw, () => {
    k.box(0, 1.99, -0.169, 4.324, 4.28, 0.327, midnight, Ink.lacquer);
    k.front(0, 1.99, 0.044, 3.583, 4.068, tint, Ink.portal);
    for (const d of [-1, 1]) {
      k.box(1.972 * d, 1.989, 0.139, 0.418, 4.116, 0.384, vermilion, Ink.lacquer);
      k.box(1.712 * d, 1.937, 0.25, 0.088, 3.831, 0.177, tint, Ink.neon);
      for (let j = 0; j < 6; j++)
        k.box(1.991 * d, 0.327 + j * 0.554, 0.34, 0.133, 0.133, 0.053, gold, Ink.luminous, 0, 0, PI * 0.25);
      k.flat(d * 1.482, floor, 1.514, 0.05, 3.29, tint, Ink.luminous);
      for (let i = 0; i < 3; i++)
        k.box(d * 0.217, floor + 0.006, 1.12 + 0.729 * i, 0.526, 0.027, 0.061, tint, Ink.luminous, 0, -0.511 * d);
    }
    k.box(0, 3.693, 0.283, 4.762, 0.125, 0.548, tint, Ink.neon);
  });
  const u = sin(yaw),
    v = cos(yaw);
  placard(s, x + u * 0.336, 3.12, z + v * 0.336, 3.368, 0.917, yaw, title, small, ink, tint);
  s.wall(x - 0.456 * u, z - 0.456 * v, 4.28, 0.278, yaw);
  s.light(x + 1.642 * u, 2.847, z + 1.642 * v, 10.814, tint, 3.911);
  s.door(x + u * 0.536, z + v * 0.536, 1.669, to, undefined, () => !s.seated);
}

export function alley(s: Stage) {
  const x = -16.872,
    z = -1.62;
  const cat = counterCat(s, x + 1.026, 0.112, z + 2.183, PI * 0.414, 0.827, 3);
  const tile = medallion(s, 3);
  const k = s.k;
  k.local(x, 0.15, z, PI / 2, () => {
    k.front(0, 1.687, 0.096, 1.438, 1.438, 0xffffff, tile);
    k.box(-2.237, 4.936, 1.228, 0.252, 1.768, 2.724, midnight, Ink.lacquer);
    for (const d of [-1, 1])
      k.local(-2.237 + d * 0.142, 4.936, 1.754, PI * 0.5 * d, () => k.front(0, 0, 0, 1.699, 1.699, 0xffffff, tile));
  });
  entrance(s, x, z, PI * 0.5, trimmings[3], "NIGHT MARKET", "O P E N   A T   2 5 : 6 1", "market");
  s.post(x + 1.026, z + 2.183, 0.581);
  s.arrival("market", x + 3.981, z, PI / 2, 0.09);
  const tone = s.hum(x, z, 24, 53, "tube", 0.841);
  let seen = false;
  s.note(x + 1, z + 2.13, 4.117, "Follow the cat", (a) => a.cut("market"));
  s.each((a) => {
    const d = dist(a.p, { x, z });
    tone.gain = 0.584 + 0.681 * a.focus + fade(13, 3, d);
    if (d < 16.4 && !seen) {
      cat.tap(a.age);
      a.sound("cat", x, z, 0.933, 1.51);
      seen = true;
    } else if (d > 28) seen = false;
  });
}

export function exits(s: Stage) {
  passage(s, 55.928, 45, -PI / 2, "seaside");
  passage(s, -55.928, -45, PI / 2, "west-line");
  entrance(s, 0, 68.671, PI, ivory, "SHORE", "2 5 : 6 1", "shore");
  entrance(s, -57.67, 0, PI / 2, trimmings[2], "WHALE", "T E L E P H O N E", "sounder");
  entrance(s, 57.67, 0, -PI / 2, trimmings[0], "SUMMER", "A U G U S T", "globe");
}
