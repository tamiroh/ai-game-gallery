import { photomat } from "./booth";
import { passengers } from "./passengers";
import { marketClock } from "./market-clock";
import { fishTram } from "./fish-tram";
import { Stage, Ink, weather, blend } from "./stage";
import { counters } from "./market-counters";
import { school } from "./cloud-fish";
import { exits } from "./catwalk";
import { nightStreets } from "./market-streets";
import { counterCat } from "./countercat";
import { gold } from "./postage";
import { mailbox } from "./mailbox";
import { ink } from "./relics";
import { midnight, trimmings, bronze, vermilion, medallion, strip } from "./market-signs";
const { PI, sin, cos } = Math;

const shops = [
  { x: -8.133, z: 39.227, yaw: 0.107 },
  { x: -38.835, z: -6.069, yaw: PI * 0.481 },
  { x: 38.835, z: 6.069, yaw: -PI * 0.519 },
];

function vendors(s: Stage) {
  shops.forEach(({ x, z, yaw }, id) => {
    const k = s.k,
      tint = trimmings[id];
    let served = -8;
    const serve = counters[id](s, x, z, yaw);
    const cat = counterCat(s, x, 1.021, z, yaw, 0.802, id);
    const sx = x + 1.782 * sin(yaw),
      sz = z + 1.782 * cos(yaw);
    s.light(sx, 2.877, sz, 9.214, tint, 2.146);
    s.wall(x, z, 6.109, 2.38, yaw);
    k.local(x, 0, z, yaw, () => {
      k.box(0, 0.511, 0, 6.129, 1.044, 2.287, bronze, Ink.bark);
      k.box(0, 1.014, 0, 6.289, 0.081, 2.418, midnight, Ink.lacquer);
      k.box(0, 0.582, 1.172, 5.69, 0.754, 0.168, midnight, Ink.lacquer);
      k.front(0, 0.564, 1.269, 2.987, 0.654, 0xffffff, strip(s, id));
      for (const d of [-1, 1]) {
        k.post(d * 2.833, 0.873, 0.796, 0.083, 3.226, vermilion, Ink.lacquer, 8);
        k.box(d * 2.826, 2.331, 0.819, 0.021, 2.438, 0.167, tint, Ink.neon);
      }
      k.box(0, 3.493, 0, 6.699, 0.184, 3.48, vermilion, Ink.lacquer, 0.077);
      k.box(0, 3.334, 1.742, 6.743, 0.184, 0.154, gold, Ink.shine);
      k.box(0, 3.844, 1.517, 4.991, 1.096, 0.266, ink);
      k.front(0, 3.844, 1.659, 4.823, 1.039, 0xffffff, strip(s, id));
      k.front(0, 4.86, 1.661, 1.361, 1.361, 0xffffff, medallion(s, id));
    });
    const stall = s.note(
      sx,
      sz,
      4.719,
      ["Order a fish", "Spin the record", "Pour moon milk"][id],
      (a) => {
        served = a.age;
        serve(a.age);
        cat.tap(a.age);
        a.sound("cat", x, z, [1.24, 0.899, 1.06][id], 1.28);
        a.sound("toll", x, z, 2 ** [0.0, 0.333, 0.583][id], 1.236);
        if (!(s.memory.tolls & (1 << id))) {
          s.memory.tolls |= 1 << id;
          a.save();
        }
      },
      (a) => !s.seated && a.age - served > 1.712,
    );
    s.approach(stall, 2.847);
  });
}
export function market(s: Stage) {
  s.air = weather({
    zenith: 0x080622,
    horizon: 0xcc4169,
    ground: 0x160e2f,
    fog: 0x382158,
    skylight: 0x605bad,
    beam: 0x7397ed,
    tint: 0x2cddee,
    sun: 0xffb95b,
    source: [0.088, 0.317, -1],
    sunSize: 0.185,
    moon: 0,
    style: 14,
    reflection: 0,
    reach: 211,
    field: 0.441,
    shimmer: 0.993,
    shine: 0.623,
    haze: 0.56,
    grain: 0.714,
    current: 0.642,
    motes: 0.596,
    warmth: 0.76,
  });
  s.spawn = { x: 0.176, z: 59.98, yaw: 0, pitch: 0.141 };
  s.floor = () => 0.039;
  s.steps = "splash";
  nightStreets(s);
  exits(s);
  const sky = fishTram(s);
  marketClock(s, sky);
  vendors(s);
  photomat(s, -5.673, 58.411, 0.868);
  school(s);
  passengers(s);
  mailbox(s, 5.492, 58.036, -1.069, "post", -1, 0.025);
  s.each((a) => {
    const tide = 0.5 + 0.5 * sin(0.116 * a.t + s.visit);
    const sky = s.seated || a.focus > 0.46 ? 1 : 0.34 + 0.59 * tide;
    s.air.channel = blend(s.air.channel, sky, 1.252, a.dt);
  });
}
