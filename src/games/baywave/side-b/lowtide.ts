import { type Stage, Ink, weather, fade, wash } from "./stage";
import { passage } from "./sleeper";
import { doubleFeature } from "./double-feature";
import { undertow } from "./undertow";
import { hush } from "./hush";
import { spiral } from "./spiral";
import { spa } from "./spa";
import { viaduct } from "./viaduct";
import { wheel } from "./night-wheel";
import { cloudCup } from "./cloud-cup";
import { galleries } from "./galleries";
import { sideStreets } from "./side-streets";
import { boardwalk } from "./boardwalk";
import { sleepers } from "./sea-line";

const { PI, abs, max } = Math;
function flats(s: Stage) {
  const k = s.k;
  k.flat(0, 0, 0, 1760, 1760, 0x245383, Ink.water);
  k.box(0, -0.271, 93, 182, 0.72, 112, 0x565677, Ink.asphalt);
  k.box(0, -0.418, 32, 394, 1.08, 10.18, 0xd19585, Ink.slate);
  k.box(0, -0.226, -19, 5.492, 0.674, 102, 0x65445c, Ink.wet);
  k.box(0, -0.208, -75.5, 13.118, 0.742, 15.762, 0xab7469, Ink.bark);
  for (const d of [-1, 1]) {
    k.box(d * 4.796, -0.107, 88, 3.672, 0.564, 98, 0xb27472, Ink.slate);
    k.flat(5.136 * d, 0.185, 88, 0.147, 96, 0xffcd80, Ink.luminous);
    k.flat(2.848 * d, 0.105, 87, 0.127, 92, 0xffeca2, Ink.shine);
  }
  s.flush()!.layers.set(1);
  s.floor = (x, z) => {
    if (abs(x - 13.488) < 6 && abs(z - 105.323) < 6) return 0.151;
    if (abs(x) < 6.56 && abs(z + 75.5) < 7.89) return 0.163;
    if (abs(z - 32) < 5.09 && abs(x) < 197) return 0.122;
    if (abs(x) < 2.746 && z > -70 && z < 32) return 0.111;
    if (abs(x) < 91 && z > 37 && z < 149) return abs(x) > 2.96 && abs(x) < 6.63 && z > 39 && z < 137 ? 0.175 : 0.089;
    return 0;
  };
}

function air(s: Stage) {
  const sky = (s.air = weather({
    zenith: 0x151658,
    horizon: 0xff905f,
    ground: 0x312441,
    fog: 0x9b637c,
    skylight: 0x829cc9,
    beam: 0xff966c,
    tint: 0x78fbe2,
    sun: 0xffbc59,
    source: [0.182, 0.26, -1],
    sunSize: 0.161,
    moon: 0,
    style: 16,
    reflection: 0,
    reach: 453,
    field: 0.318,
    shimmer: 0.992,
    shine: 0.697,
    haze: 0.62,
    grain: 0.691,
    current: 0.64,
    motes: 0.435,
    warmth: 0.773,
  }));
  s.each(({ p, focus }) => {
    if (p.x > 250) p.x -= 500;
    if (p.x < -250) p.x += 500;
    if (p.z > 220) p.z -= 440;
    if (p.z < -220) p.z += 440;
    const edge = fade(0, 1, max((abs(p.x) - 211) / 37, (abs(p.z) - 185) / 33));
    const east = fade(35, 173, p.x) * (1 - edge);
    const night = max(fade(-62, -172, p.x), fade(-78, -159, p.z)) * (1 - edge);
    sky.horizon = wash(wash(0xff905f, 0xffdaa3, east), 0xc63758, night);
    sky.zenith = wash(wash(0x13134a, 0x0c5864, east), 0x0a041d, night);
    sky.fog = wash(wash(wash(0x975d7c, 0x49869c, east), 0x251643, night), 0xbc96a8, edge);
    sky.sun = wash(wash(0xffb650, 0xfce88e, east), 0xee4961, night);
    sky.skylight = wash(wash(0x8697ca, 0x94c9cb, east), 0x55559a, night);
    sky.beam = wash(wash(0xff9763, 0xffbd77, east), 0xee4866, night);
    sky.warmth = 0.741 - 0.423 * night - 0.344 * edge;
    sky.channel = edge;
    sky.field = 0.258 + 0.119 * night + 0.516 * edge;
    sky.reach = 465 - 89 * night - 142 * edge;
    sky.current = 0.677 - 0.361 * focus;
    const h = s.floor(p.x, p.z, p.y - 1.617);
    s.steps = h < 0.03 ? "splash" : h > 0.16 ? "clack" : "step";
  });
}
export function lowtide(s: Stage) {
  air(s);
  s.stride = 1.177;
  s.spawn = { x: 0.146, z: 133.228, yaw: 0, pitch: 0.175 };
  flats(s);
  passage(s, 0, 141, PI, "seaside");
  passage(s, -141, 32, PI / 2, "west-line");
  boardwalk(s);
  sideStreets(s);
  cloudCup(s);
  galleries(s);
  sleepers(s);
  doubleFeature(s);
  spa(s);
  undertow(s);
  hush(s);
  spiral(s);
  viaduct(s);
  wheel(s);
}
