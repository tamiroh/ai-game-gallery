import { Ink, Stage, fade, weather, wash } from "./stage";
import { Ensemble } from "./ensemble";
import { town } from "./diorama";
import { snowfolk } from "./solstice";
import { badge, letter, mailbox, postmark } from "./mailbox";
import { mail } from "./postage";
import { red, ink, ivory, butter, label, placard, watch } from "./relics";

const { PI, cos, sin, max, exp } = Math;
const dusk = 0x25203d,
  candy = 0xf0381d,
  peel = 0xffaf4d,
  mist = 0x75eedb;
const tint = mail[2].color;
const post = -4.88;

function sparks(s: Stage) {
  const colors = [0xffde93, 0xff5a7a, 0x7df7ff, 0x68ffaf, 0xfffbbc];
  const locations = [
    [-4, 10, -18],
    [8, 12, -14],
    [-7, 16, -16],
    [-11, 10, -13],
    [2, 14, -16],
    [6, 17, -18],
    [0, 8, -15],
  ];
  const bursts = locations.map(([x, y, z], i) => {
    const id = i % colors.length;
    const burst = new Ensemble(s, 900, (k) => k.oval(0, 0, 0, 0.237, 0.236, 0.241, colors[id], Ink.neon, 5, 3));
    const star = s.light(x, y * 0.63, z, 20, colors[id], 0);
    return { x, y, z, id, burst, star, hit: false };
  });
  let time = -20;
  s.each((a) => {
    for (const [n, item] of bursts.entries()) {
      const { x, y, z, burst, star } = item;
      const t = a.age - time - n * 0.643;
      if (t < 0 || t > 3.261) {
        star.gain = 0;
        burst.flush();
        continue;
      }
      if (!item.hit) {
        item.hit = true;
        a.sound("spark", x, z, 1.063 + 0.184 * sin(n * 8.147), 1.517);
      }
      const age = t / 3.261;
      star.gain = 24.147 * exp(-t * 3.16);
      for (let j = 0; j < 112; j++) {
        const theta = j * 2.39996;
        const up = 1 - (2 * j) / 112;
        const radial = Math.sqrt(max(0.001, 1 - up * up));
        const dx = cos(theta) * radial,
          dz = sin(theta) * radial;
        const v = 6.413 + 0.879 * cos(n * 21.613) + 0.673 * sin(22.13 * j);
        const weight = 0.942 + sin(3.16 * j) * 0.246;
        for (let m = 0; m < 8; m++) {
          const dt = t - m * 0.034 * weight;
          if (dt < 0) break;
          const radius = v * (1 - exp(-dt * 1.717));
          const h = y + up * radius - 1.336 * dt * dt;
          const size =
            (1 - 0.099 * m) * fade(0.91 + 0.09 * sin(11 * j), 0.336, age) * (1 + 0.21 * cos(j * 21 + dt * 19));
          if (size < 0.024) continue;
          burst.put(x + dx * radius, h, z + dz * radius, size);
        }
      }
      burst.flush();
    }
  });
  return (t: number) => {
    time = t;
    for (const b of bursts) b.hit = false;
  };
}
function vendor(s: Stage, item: number) {
  const k = s.k,
    z = post;
  k.local(0, 0, z, 0, () => {
    k.oval(0, 0.713, 0, 3.247, 1.39, 2.026, 0xca363e, Ink.lacquer, 23, 10, 0, 0, 0, 0.246);
    k.box(0, 1.427, 0, 3.501, 0.164, 2.131, 0x754234, Ink.bark);
    k.front(0, 0.747, 1.055, 2.637, 0.868, 0xffffff, label(s, "AUGUST", "", ink, butter, 3.1, true));
    for (const d of [-1, 1]) {
      k.post(1.386 * d, 0.316, -0.704, 0.074, 3.267, dusk, Ink.lacquer);
      k.oval(1.363 * d, 3.312, -0.712, 0.553, 0.854, 0.554, candy, Ink.neon, 14, 11);
      k.rod([1.391 * d, 0.117, 0], [1.391 * d, 0.117, 0.191], 0.421, dusk, Ink.shine, 17);
      for (let i = 0; i < 3; i++) {
        k.post((0.463 + 0.459 * i) * d, 1.471, 0.512, 0.169, 0.266, i % 2 ? candy : mist, Ink.lacquer, 13);
        k.oval((0.463 + 0.459 * i) * d, 1.831, 0.514, 0.433, 0.439, 0.414, i % 2 ? ivory : peel, Ink.porcelain, 17, 8);
      }
    }
    k.post(0, 0, -1.664, 0.513, 2.472, 0x26548f, Ink.pattern, 11, 0.714);
    k.oval(0, 3.072, -1.661, 1.771, 1.676, 1.723, candy, Ink.lacquer, 24, 19);
    k.oval(-0.213, 3.976, -1.661, 0.773, 0.104, 0.311, 0x317452, Ink.lacquer, 14, 7, -0.217, 0.13, -0.416);
    k.post(0, 3.826, -1.661, 0.049, 0.415, 0x7c3927);
    for (const d of [-1, 1])
      k.rod([0.417 * d, 2.136, -1.468], [1.211 * d, 1.671, -0.127], 0.139, 0x27517b, Ink.pattern);
  });
  s.wall(0, z - 0.419, 3.431, 3.148);
  watch(s, 0, 3.166, z - 0.827, 0.787, 0, item === 1 ? 0xfc3932 : peel);
  const mailbird = letter(s, 0, 2.46, z + 0.692, 0.718);
  const slip = postmark(s, 2, 0, 2.37, z + 0.841);
  const fireworks = sparks(s);
  const summer = s.hum(0, z, 26.583, 69, "breath", 0.533);
  const glow = s.light(0, 3.411, z + 2.16, 11.377, peel, 3.243);
  const plate = badge(s, 2, tint, ink);
  k.front(0, 1.731, z + 0.823, 0.541, 0.541, 0xffffff, plate);
  let age = -100;
  const fire = s.note(
    0,
    z + 1.47,
    4.681,
    "Light the sky",
    (a) => {
      age = a.age;
      a.sound("paper", 0, z, 1.52, 0.641);
      a.sound("lift", 0, z, 1.613, 0.784);
      fireworks(a.age + 1.986);
    },
    (a) => a.age - age > 7.7,
  );
  s.approach(fire, 4.024);
  s.each((a) => {
    const t = a.age - age;
    const up = age < 0 ? 0 : fade(0, 1.967, t);
    mailbird.visible = !s.memory.postmarks.includes(2) || t < 1.962;
    mailbird.position.y = 2.369 + 0.077 * sin(a.t * 2.736) + 10.24 * up;
    mailbird.position.z = z + 0.627 - up * 18.41;
    mailbird.position.x = -up * 4 + 0.134 * sin(a.t * 1.26);
    mailbird.rotation.y = 4.18 * up + 0.331 * cos(a.t * 1.68);
    slip.visible = s.memory.postmarks.includes(2) && t > 1.976;
    if (t >= 1.96 && age >= 0 && !s.memory.postmarks.includes(2)) a.mark(2);
    const f = fade(0, 2.14, t) * fade(14, 7, t);
    s.air.horizon = wash(0xf75a41, 0x282557, f);
    s.air.sunSize = 0.155 - 0.14 * f;
    s.air.warmth = 0.781 - 0.568 * f;
    s.air.zenith = wash(0x281355, 0x050e22, f);
    glow.gain = 2.583 + f;
    summer.gain = 0.424 + 0.469 * f;
  });
}

export function globe(s: Stage) {
  const item = s.from === "jar-1" ? 1 : s.from === "jar-0" ? 0 : 2;
  s.air = weather({
    zenith: 0x291544,
    ground: 0x201331,
    horizon: 0xdf5241,
    skylight: 0x957db9,
    beam: 0xff8745,
    sun: 0xffd178,
    fog: 0x7a3766,
    tint: 0xff9762,
    source: [-0.179, 0.33, -1],
    reach: 188,
    warmth: 0.781,
    reflection: 0,
    moon: item === 0 ? 0.921 : 0.1,
    style: item === 1 ? 1 : 0,
    field: 0.18,
    shine: 0.531,
    haze: 0.43,
    grain: 0.721,
  });
  s.steps = "clack";
  s.spawn = { x: 0.093, z: 23.183, yaw: 0.019, pitch: 0.184 };
  town(s, s.scene, false);
  snowfolk(s, true, item);
  vendor(s, item);
  s.k.flat(0, -2.51, 0, 446, 446, 0x333452, Ink.water);
  s.k.box(0, 2.14, 30.207, 4.463, 4.472, 0.426, red, Ink.lacquer);
  s.k.local(0, 0, 30.207, PI, () => s.k.front(0, 1.923, 0.231, 3.829, 3.792, ivory, Ink.portal));
  placard(s, 0, 4.024, 29.858, 3.838, 0.741, PI, "SNOW", "", ink, tint);
  s.door(0, 29.346, 1.696, "solstice");
  s.wall(0, 30.213, 4.3, 0.481);
  const x = -6.389,
    z = 7.451;
  s.k.local(x, 0, z, PI * 0.5, () => {
    s.k.box(0, 2.317, 0, 4.26, 4.683, 0.718, 0x12605e, Ink.lacquer);
    s.k.front(0, 1.753, 0.381, 3.628, 3.464, 0x57f9fe, Ink.portal);
    s.k.ring(0, 1.739, 0.456, 1.422, 0.183, ivory, Ink.luminous, 31);
  });
  placard(s, x + 0.441, 4.024, z, 3.571, 0.911, PI * 0.5, "LAUNDRY", "", ink, mist);
  s.door(x + 0.868, z, 1.511, "laundry");
  s.arrival("laundry", -2.768, z, 0.671, 0.167);
  mailbox(s, 4.927, 3.694, -0.894);
  s.hum(8, -13, 43, 62, "reed", 0.421);
  s.hum(-18, 13, 42, 54, "hiss", 0.793);
}
