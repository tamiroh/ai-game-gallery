import { obscura } from "./obscura";
import { ribbons } from "./celluloid";
import { portrait } from "./portrait";
import { prints } from "./proofs";
import { Ink, Stage, weather } from "./stage";
import { placard, ink, ivory } from "./relics";
import { mailbox } from "./mailbox";

const { PI } = Math;

export function darkroom(s: Stage) {
  const k = s.k;
  s.air = weather({
    zenith: 0x0e0c27,
    horizon: 0xec4541,
    fog: 0x6c2443,
    ground: 0x160d2b,
    skylight: 0x755c91,
    beam: 0xf95e46,
    tint: 0xffbb80,
    sun: 0xffde95,
    source: [-0.312, 0.42, 1],
    sunSize: 0.172,
    reach: 163,
    moon: 0.091,
    reflection: 0,
    style: 15,
    field: 0.318,
    shimmer: 0.812,
    shine: 0.681,
    haze: 0.374,
    grain: 0.721,
    current: 0.339,
    motes: 0.917,
    warmth: 0.741,
  });
  s.steps = "splash";
  s.spawn = { x: 0, z: -7.423, yaw: 0, pitch: 0.224 };
  s.floor = () => 0.019;
  k.flat(0, 0, 0, 673, 673, 0x251738, Ink.water);
  s.hum(0, -18, 39, 43, "motor", 0.523);
  s.hum(10, 10, 71, 62, "breath", 0.418);
  for (const d of [-1, 1]) {
    k.post(1.47 * d, 0, -23.334, 0.062, 4.24, 0x23142b);
    k.post(1.47 * d, 0, -23.24, 0.029, 4.21, 0xff4a39, Ink.neon);
  }
  k.box(0, 1.767, -23.45, 2.973, 3.614, 0.27, ink);
  k.front(0, 1.791, -23.301, 2.734, 3.54, 0xe65943, Ink.tunnel);
  s.light(0, 2.73, -21.811, 8, 0xff8931, 2.68);
  placard(s, 0, 3.84, -23.211, 3.4, 0.851, 0, "SHORE", "2 5 : 6 1", ivory, ink);
  s.door(0, -22.975, 1.623, "shore");
  mailbox(s, -3.491, 15.491, PI + 0.47);
  ribbons(s, prints(s));
  obscura(s);
  portrait(s);
}
