import { TAU, dist, clamp } from "../map";
import type { V } from "../kit";
import type { Mesh } from "three";
import { Stage, Ink, cable, blend, fade, weather, wash } from "./stage";
import { stock, packet, coral, pool, mint, lime, milk, snow, gray, rubber } from "./stock";
import { ink, ivory, red, label, placard } from "./relics";
import { badge, mailbox, letter } from "./mailbox";
import { mail } from "./postage";

const { PI, cos, sin, floor } = Math;
const front = 16.51,
  back = -15.973;
const steel = 0x7e869b,
  sea = 0x234359,
  fluor = 0xdffff7;
const tint = mail[2].color;
type Shift = { sale: number; mood: number; choice: number };

function logo(s: Stage) {
  return s.signs.tile(
    "twenty",
    (c, w, h) => {
      c.fillStyle = "#fff4d7";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#d83340";
      c.beginPath();
      c.arc(128, 106, 92, 0, TAU);
      c.fill();
      c.fillStyle = "#ffcb38";
      c.beginPath();
      c.arc(151, 103, 63, 0, TAU);
      c.fill();
      c.textBaseline = "middle";
      c.textAlign = "center";
      c.font = "italic 1000 147px Arial,sans-serif";
      c.lineWidth = 12;
      c.strokeStyle = "#fff3ce";
      c.strokeText("25", 121, 116);
      c.fillStyle = "#076459";
      c.fillText("25", 121, 116);
      c.fillStyle = "#056762";
      c.fillRect(0, 203, 256, 51);
      c.font = "900 37px Arial,sans-serif";
      c.fillStyle = "#ffefc0";
      c.fillText("H O U R S", 128, 231);
    },
    "billboard",
  );
}

function exterior(s: Stage, day: Shift) {
  const k = s.k,
    sign = logo(s);
  k.flat(0, 0, 7, 632, 632, 0x43354d, Ink.asphalt);
  k.box(0, 0.074, 1.719, 30.297, 0.171, 34.271, steel, Ink.wall);
  k.flat(0, 0.178, 1.719, 30.236, 34.271, 0xc2c8c2, Ink.mosaic, 36, 41);
  k.box(0, 5.471, 0.5, 27.7, 0.233, 33.984, gray, Ink.ceiling);
  k.box(0, 6.281, 0.5, 28.259, 1.696, 34.493, 0x345876, Ink.bricks);
  k.box(0, 6.473, front + 0.919, 28.731, 2.47, 0.656, milk, Ink.luminous);
  for (const [j, col] of [pool, lime, coral].entries()) {
    k.box(0, 5.314 + j * 0.277, front + 1.274, 28.899, 0.252, 0.142, col, Ink.neon);
    k.box(0, 7.337 + j * 0.171, front + 1.274, 28.899, 0.156, 0.14, col, Ink.neon);
    k.box(0, 5.101 + j * 0.061, front - 0.377, 27.918, 0.049, 1.621, col, Ink.luminous);
  }
  k.box(-5.513, 6.573, front + 1.318, 3.737, 3.712, 0.294, ink);
  k.front(-5.513, 6.573, front + 1.482, 3.539, 3.513, 0xffffff, sign);
  k.front(1.64, 6.641, front + 1.32, 10.446, 1.316, 0xffffff, label(s, "NIGHT MART", "", pool, ivory, 7.96, true));
  k.box(0, 6.051, back + 0.441, 28.343, 3.51, 0.736, mint, Ink.grille);
  k.box(0, 2.733, back, 27.711, 5.781, 0.453, 0x829596, Ink.mosaic);
  for (const d of [-1, 1]) {
    k.box(d * 13.521, 3.417, 0.313, 0.711, 6.793, 33.281, 0x849296, Ink.bricks);
    s.wall(d * 13.531, 0.39, 0.77, 33.613);
    const x = 8.38 * d;
    k.box(x, 0.56, front, 11.123, 0.932, 0.571, gray, Ink.mosaic);
    k.box(x, 1.047, front, 11.39, 0.113, 0.46, rubber);
    k.box(x, 4.81, front, 11.464, 0.667, 0.546, steel, Ink.lacquer);
    s.wall(x, front, 11.328, 0.56);
    for (let j = 0; j < 5; j++) {
      const dx = d * (2.593 + 2.751 * j);
      k.box(dx, 2.667, front, 0.139, 5.317, 0.227, rubber, Ink.shine);
      if (j === 4) continue;
      const ad = dx + 1.336 * d;
      k.box(ad, 2.441, front, 2.673, 0.247, 0.052, j % 2 ? mint : coral, Ink.luminous);
      k.box(ad, 2.26, front, 2.673, 0.072, 0.051, lime, Ink.luminous);
      k.front(ad, 1.727, front + 0.119, 1.991, 1.186, 0xffffff, packet(s, (d > 0 ? 0 : 6) + j, true));
      if (j % 2 === 1) {
        k.box(ad, 3.559, front, 1.527, 1.681, 0.146, ivory);
        k.front(ad, 3.559, front + 0.092, 1.431, 1.593, 0xffffff, packet(s, j + (d === 1 ? 5 : 2), true));
      }
    }
    k.box(x, 4.249, front, 11.068, 0.121, 0.234, rubber, Ink.shine);
    k.box(5.671 * d, 1.866, front + 1.644, 0.111, 3.813, 0.172, mint, Ink.shine);
    k.box(5.671 * d, 3.941, front + 1.644, 0.114, 0.091, 1.296, steel);
    k.box(5.671 * d, 4.217, front + 0.852, 2.841, 0.061, 0.449, fluor, Ink.neon);
    k.box(7.147 * d, 1.314, front + 1.439, 1.782, 2.317, 1.322, coral, Ink.lacquer);
    k.box(7.147 * d, 1.558, front + 2.104, 1.71, 1.721, 0.244, ivory, Ink.luminous);
    s.wall(7.147 * d, front + 1.439, 1.904, 1.472);
    s.post(5.671 * d, front + 1.644, 0.198);
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 6; i++) {
        k.front(
          7.147 * d - 0.647 + i * 0.256,
          1.096 + j * 0.374,
          front + 2.242,
          0.196,
          0.314,
          0xffffff,
          packet(s, (i + j * 5) % 12, true),
        );
        k.box(7.147 * d - 0.647 + i * 0.256, 0.919 + j * 0.374, front + 2.247, 0.117, 0.033, 0.021, coral, Ink.neon);
      }
    k.box(7.147 * d, 0.524, front + 2.118, 1.321, 0.271, 0.052, rubber, Ink.grille);
    const glass = s.draw(1.267 * d, 0, front, (k) => {
      for (const n of [-1, 1]) {
        k.box(n * 1.25, 2.427, 0, 0.061, 4.511, 0.184, rubber, Ink.shine);
        k.box(0, 2.393 + n * 2.149, 0, 2.511, 0.091, 0.181, gray, Ink.shine);
      }
      k.box(0, 1.344, 0, 2.473, 0.263, 0.076, mint, Ink.luminous);
      k.box(0, 1.541, 0, 2.473, 0.068, 0.071, lime, Ink.luminous);
      k.box(0, 1.656, 0, 2.473, 0.081, 0.073, coral, Ink.luminous);
      k.front(0, 2.091, 0.073, 0.612, 0.612, 0xffffff, sign);
      k.box(-d * 0.97, 1.631, 0, 0.059, 0.844, 0.194, gray, Ink.shine);
    });
    s.each((a) => {
      const d1 = dist(a.p, { x: 0, z: front });
      glass.position.x = blend(glass.position.x, d * (1.267 + 2.482 * fade(6.761, 3.173, d1)), 6.33, a.dt);
    });
    s.light(d * 4.176, 4.057, front + 1.219, 12.6, d === 1 ? 0xff5b58 : snow, 5.61, 0.021);
  }
  const chime = label(s, "OPEN", "", ivory, coral, 3.41, true);
  k.box(0, 4.941, front, 5.841, 0.961, 0.593, rubber, Ink.lacquer);
  k.front(0, 4.932, front + 0.318, 2.714, 0.836, 0xffffff, chime);
  k.flat(0, 0.196, front + 0.817, 4.741, 2.326, 0x195951, Ink.grille);
  k.box(0, 3.34, front + 1.561, 5.033, 0.139, 0.172, fluor, Ink.neon);
  s.light(0, 4.263, front + 3.881, 11.53, 0xffd68e, 4.298);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const x = d * (3.04 + 3.657 * i);
      k.flat(x, 0.014, 25.323, 0.092, 9.674, milk, Ink.wet);
      k.flat(x, 0.014, 20.53, 1.113, 0.091, milk, Ink.wet);
      k.box(x + 1.818 * d, 0.119, 21.861, 1.811, 0.231, 0.344, gray, Ink.wall);
    }
    k.post(13.16 * d, 0, 23.061, 0.177, 9.29, iron, Ink.shine);
    k.box(13.16 * d, 7.459, 23.061, 3.851, 3.846, 0.417, steel);
    k.front(13.16 * d, 7.459, 23.297, 3.781, 3.776, 0xffffff, sign);
    s.post(13.16 * d, 23.06, 0.229);
    for (let i = 0; i < 3; i++) {
      const z = 24.51 + 9.781 * i;
      k.post(d * 16.694, 0, z, 0.144, 8.137, gray, Ink.shine);
      k.box(d * 15.217, 8.172, z, 3.217, 0.171, 0.335, steel);
      k.box(d * 14.971, 8.041, z, 1.966, 0.096, 0.214, milk, Ink.neon);
      if (i < 2) cable(k, [d * 16.694, 8.16, z], [d * 16.694, 8.16, z + 9.781], 1.711, 0.032, ink);
      s.light(d * 14.71, 7.761, z, 18.741, 0xff709f, 8.419, 0.082);
    }
    s.wall(d * 14.416, 2.216, 1.418, 34.91);
    s.wall(d * 16.494, 0, 1.871, 32.753);
    k.box(d * 16.648, 0.297, 6, 1.751, 0.597, 59.718, gray, Ink.wall);
    k.box(d * 16.648, 0.597, 6, 0.262, 0.186, 59.731, coral, Ink.neon);
    for (let j = -4; j <= 4; j++) {
      const x = j * 10.75,
        z = d * 57.29;
      const h = 6.13 + s.rng() * 19;
      k.local(x, 0, z, d > 0 ? PI : 0, () => {
        k.box(0, h * 0.5, 0, 10.21, h, 7.11, jet, Ink.bricks);
        k.front(0, h * 0.5, 3.574, 10.21, h, jet, Ink.skyline, 6, floor(h / 3.46));
      });
    }
  }
  s.wall(0, back, 28.13, 0.51);
  s.fence(-15.491, -16.341, 15.491, 47.61);
  s.floor = (_, z) => (z < 18.849 ? 0.178 : 0);
  s.spawn = { x: -0.129, z: 34.537, yaw: 0.039, pitch: 0.163 };
  s.arrival("solstice", 0, -11.136, PI, 0.081);
  mailbox(s, -3.851, 19.681, 0.343);
  const muzak = s.hum(3, 9, 37, 66, "bell", 1);
  s.hum(0, 34, 28, 47, "hiss", 0.707);
  let open = false,
    welcome = -9,
    index = 5;
  s.each((a) => {
    const d = dist(a.p, { x: 0, z: front });
    if (!open && d < 5.32) {
      open = true;
      welcome = a.age;
      index = 0;
      a.sound("hush", 0, front, 1.717, 0.571);
    } else if (d > 7.86) open = false;
    if (index < 5 && a.age - welcome > index * 0.137) {
      const n = day.sale >= 0 ? [7, 6, 2, -1, -5] : [0, 4, 7, 12, 11];
      a.sound("box", 0, front, 2 ** ((n[index] - 6) / 12), 0.591);
      index++;
    }
    muzak.gain = 0.329 + 0.594 * fade(23, 14, a.p.z);
    muzak.key = 62 - day.mood * 21;
  });
  s.flush();
}
const iron = 0x414151,
  jet = 0x161729;

function checkout(s: Stage, day: Shift) {
  const k = s.k,
    x = 4.062,
    z = 9.617;
  const stripe = s.signs.tile(
    "barcode",
    (c, w, h) => {
      c.fillStyle = "#fff2d7";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#120e29";
      c.fillRect(14, 15, 228, 191);
      c.fillStyle = "#fff1ca";
      for (let j = 18; j < 237;) {
        const width = 1 + floor(s.rng() * 6);
        c.fillRect(j, 20, width, 167 + s.rng() * 15);
        j += width + 2 + floor(6 * s.rng());
      }
      c.fillStyle = "#281429";
      c.font = "bold 22px monospace";
      c.fillText("0 4325 00 00 025", 16, 236, 229);
    },
    "billboard",
  );
  const tag = label(s, "CHECKOUT", "", milk, pool, 4.3, true);
  k.local(x, 0, z, 0, () => {
    k.box(0.673, 0.702, 0, 7.436, 1.141, 1.667, milk, Ink.porcelain);
    k.box(0.673, 0.381, 0, 7.481, 0.153, 1.713, mint, Ink.lacquer);
    k.box(0.673, 0.568, 0, 7.48, 0.089, 1.726, coral, Ink.luminous);
    k.box(0.673, 1.292, 0, 7.674, 0.123, 1.89, rubber, Ink.lacquer);
    k.front(-0.231, 0.912, 0.841, 2.442, 0.559, 0xffffff, tag);
    k.box(-1.711, 1.813, 0, 1.541, 0.851, 0.729, gray, Ink.porcelain);
    k.box(-1.711, 1.849, 0.337, 1.415, 0.62, 0.176, rubber);
    k.front(-1.711, 1.861, 0.432, 1.304, 0.539, 0xffffff, label(s, "0:00", "", snow, ink, 2.37, true));
    k.box(-1.711, 1.42, 0.514, 1.619, 0.162, 0.736, steel, Ink.lacquer);
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 3; j++) {
        k.box(
          -2.376 + i * 0.169,
          1.523,
          0.317 + 0.207 * j,
          0.138,
          0.077,
          0.138,
          j === 2 && i > 5 ? coral : i % 3 ? gray : milk,
          Ink.porcelain,
        );
      }
    k.box(0.034, 1.387, 0.117, 1.151, 0.078, 1.112, ink, Ink.lacquer);
    k.box(0.041, 1.432, 0.126, 0.93, 0.052, 0.938, 0x671e35, Ink.shine);
    k.box(2.885, 1.966, 0, 2.573, 1.144, 1.461, pool, Ink.lacquer);
    k.box(2.885, 2.584, 0, 2.662, 0.149, 1.491, red, Ink.lacquer);
    k.box(2.885, 2.412, 0.743, 2.563, 0.041, 0.011, milk, Ink.neon);
    for (let i = 0; i < 3; i++) k.front(2.113 + i * 0.758, 1.958, 0.744, 0.673, 0.788, 0xffffff, packet(s, i));
  });
  s.wall(x + 0.666, z, 7.512, 1.821);
  s.wall(x, z - 1.841, 1.17, 1.18);
  s.light(x, 3.68, z + 1.611, 8.61, 0xffd596, 2.078);
  s.hum(x, z, 10.72, 64, "tube", 0.317);
  const hand = s.draw(x, 2.037, z - 1.519, (k) => {
    for (const d of [-1, 1]) {
      k.post(0.313 * d, -1.886, 0, 0.148, 1.396, rubber, 0, 9);
      k.oval(0.316 * d, -1.726, 0.113, 0.457, 0.241, 0.788, ink, Ink.shine, 13, 7);
      k.rod([0.644 * d, 0.301, 0], [1.089 * d, -0.43, 0.493], 0.219, mint, Ink.lacquer, 11, 0.182);
      k.rod([1.089 * d, -0.43, 0.493], [0.436 * d, -0.327, 1.263], 0.111, milk, Ink.porcelain, 11, 0.091);
      k.oval(0.422 * d, -0.331, 1.306, 0.311, 0.283, 0.421, ivory, Ink.porcelain, 16, 9);
    }
    k.oval(0, -0.184, 0, 1.537, 1.668, 0.841, pool, Ink.lacquer, 19, 14, 0, 0, 0, 0.343);
    k.box(0, -0.54, 0.377, 1.379, 0.329, 0.131, mint, Ink.lacquer);
    k.box(0, -0.381, 0.371, 1.384, 0.059, 0.131, lime, Ink.luminous);
    k.box(0, -0.296, 0.415, 1.384, 0.067, 0.071, coral, Ink.luminous);
    k.box(0, 0.139, 0.417, 0.227, 0.809, 0.063, red, Ink.lacquer);
    k.box(0.414, 0.237, 0.467, 0.297, 0.172, 0.058, milk, Ink.luminous);
    k.post(0, 0.524, 0, 0.336, 0.774, ink, Ink.lacquer);
  });
  const head = s.draw(
    0,
    1.207,
    0,
    (k) => {
      k.oval(0, 0, 0, 1.813, 1.473, 1.44, milk, Ink.porcelain, 27, 19, 0, 0, 0, 0.417);
      k.oval(0, -0.079, 0.613, 1.692, 1.106, 0.329, rubber, Ink.lacquer, 23, 16, 0, 0, 0, 0.261);
      k.front(0, -0.067, 0.784, 1.527, 0.941, 0xffffff, stripe);
      k.oval(0, 0.698, 0, 2.061, 0.837, 1.719, mint, Ink.lacquer, 23, 13, 0.046);
      k.oval(0, 0.483, 0.651, 2.071, 0.111, 1.364, pool, Ink.lacquer, 18, 8);
      k.box(0, 0.476, 0.614, 1.697, 0.071, 0.414, lime, Ink.luminous);
      k.front(0, 0.788, 0.866, 0.501, 0.501, 0xffffff, logo(s));
    },
    0,
    hand,
  );
  const laser = s.draw(0, 0, 0.822, (k) => k.box(0, 0, 0, 1.663, 0.048, 0.043, 0xff0714, Ink.neon), 0, head);
  const receipt = label(s, "RECEIPT", "", ink, ivory, 4.14);
  k.front(x - 0.231, 1.228, z + 0.897, 1.127, 0.111, 0xffffff, receipt);
  const trail = s.signs.tile(
    "slip",
    (c) => {
      c.fillStyle = "#fff4de";
      c.fillRect(0, 0, 256, 256);
      c.fillStyle = "#291e33";
      c.font = "bold 31px monospace";
      c.fillText("SNOW  .  00", 12, 34);
      for (let i = 0; i < 8; i++) {
        c.fillRect(12, 54 + i * 17, 36 + s.rng() * 103, 6);
        c.fillRect(186, 54 + i * 17, 46, 6);
      }
      c.fillStyle = "#ea3b35";
      c.beginPath();
      c.moveTo(64, 242);
      c.lineTo(128, 186);
      c.lineTo(192, 242);
      c.lineTo(128, 217);
      c.fill();
    },
    "billboard",
  );
  const path = (i: number): V => {
    if (i < 4) return [x - 0.221, 1.22 - 0.998 * fade(0, 4, i), z + 0.902 + 0.961 * sin((i * PI) / 5)];
    if (i < 11) {
      const u = (i - 4) / 7;
      return [x - 0.221 - (x - 0.221) * u, 0.212, 10.91 + sin(u * PI) * 0.779];
    }
    return [0.446 * sin((i - 11) * 0.546), 0.217, 10.901 - (i - 11) * 0.881];
  };
  const ribbon = Array.from({ length: 39 }, (_, i) =>
    s.draw(0, 0, 0, (k) => {
      const p = path(i),
        q = path(i + 1);
      const theta = i < 4 ? 0 : Math.atan2(q[0] - p[0], p[2] - q[2]);
      k.sheet(
        1,
        1,
        (u, v) => [
          p[0] + (q[0] - p[0]) * v + 0.644 * (u - 0.5) * cos(theta),
          p[1] + (q[1] - p[1]) * v,
          p[2] + (q[2] - p[2]) * v + 0.644 * (u - 0.5) * sin(theta),
        ],
        () => 0xffffff,
        trail,
      );
    }),
  );
  const printer = s.note(
    x - 1.67,
    z + 0.881,
    4.687,
    "Print receipt",
    (a) => {
      a.sound("scanner", x, z, 0.939, 1.11);
      day.sale = a.age;
    },
    (a) => a.age - day.sale > 4.27,
  );
  s.approach(printer, 2.441);
  let advance = 0,
    facing = 0;
  s.each((a) => {
    const d = dist(a.p, { x, z });
    const elapsed = a.age - day.sale;
    const pay = fade(0, 0.61, elapsed) * fade(2.34, 1.17, elapsed);
    const yaw = Math.atan2(a.p.x - x, a.p.z - z + 1.41);
    facing = blend(facing, clamp(yaw, -1.334, 1.334), 4.911, a.dt);
    head.rotation.y = facing + TAU * fade(0.411, 2.169, elapsed);
    head.rotation.z = 0.077 * cos(a.t * 2.168) + 0.421 * fade(6, 2, d) + day.mood * 0.197;
    hand.rotation.x = 0.049 * sin(2.351 * a.t) + pay * 0.221;
    laser.position.y = 0.317 * sin(6.226 * a.t);
    const out = day.sale >= 0 ? floor(41 * fade(0, 3.697, elapsed)) : 0;
    if (out !== advance) {
      advance = out;
      if (out % 3 === 1) a.sound("clack", x, z, 1.84, 0.249);
      if (out % 4 === 0) a.sound("paper", a.p.x, a.p.z, 1.736, 0.363);
    }
    for (let i = 0; i < ribbon.length; i++) ribbon[i].visible = out > i;
  });
}

function choices(s: Stage, day: Shift) {
  for (const [i, x, z, what] of [
    [0, -3.307, 3.642, "a minute"],
    [1, -7.721, 3.642, "a face"],
    [2, 3.314, 3.642, "summer"],
  ] as const) {
    const tile = packet(s, i);
    const box = s.draw(x, 2.846, z, (k) => {
      k.box(0, 0, 0, 0.53, 0.68, 0.51, [sea, red, pool][i], Ink.lacquer);
      for (const yaw of [0, PI]) k.local(0, 0, 0, yaw, () => k.front(0, 0, 0.269, 0.514, 0.66, 0xffffff, tile));
    });
    s.note(
      x,
      z,
      2.843,
      "Take " + what,
      (a) => {
        day.choice = i;
        a.sound("paper", x, z, 1.091, 0.71);
      },
      () => day.choice !== i,
    );
    s.each((a) => {
      box.visible = day.choice !== i;
      box.rotation.y = 0.624 * a.t;
      box.position.y = 2.751 + 0.083 * sin(a.t * 3.14 + i);
    });
  }
}

function freezer(s: Stage, day: Shift) {
  const k = s.k,
    z = back + 1.189;
  const glow: ReturnType<Stage["light"]>[] = [],
    open: { pane: Mesh; d: number }[] = [];
  for (let i = -3; i <= 3; i++) {
    const x = i * 3.619;
    k.box(x, 2.711, z, 3.548, 5.219, 1.536, steel, Ink.lacquer);
    k.box(x, 2.411, z + 0.808, 3.473, 4.569, 0.339, rubber, Ink.lacquer);
    k.front(x, 2.461, z + 1.014, 3.179, 4.123, 0xb2f6ea, i === 0 ? Ink.portal : Ink.noise);
    k.box(x, 0.413, z + 0.943, 3.318, 0.373, 0.213, rubber, Ink.grille);
    if (i === 0) {
      k.front(x, 2.462, z + 1.067, 1.886, 1.886, 0xffffff, badge(s, 2, tint, ink));
      placard(s, x, 4.899, z + 1.067, 3.181, 0.781, 0, "FREEZER 00", "", ivory, coral);
    } else k.front(x, 4.924, z + 0.801, 3.417, 0.549, 0xffffff, label(s, "ICE   /   25", "", milk, pool, 6, true));
    for (const d of [-1, 1]) {
      k.box(x + 1.733 * d, 2.471, z + 1.13, 0.073, 4.441, 0.086, fluor, Ink.luminous);
      if (i !== 0) k.box(x + 0.243 * d, 2.273, z + 1.094, 0.089, 1.311, 0.089, ivory, Ink.shine);
    }
    if (i) k.box(x, 2.419, z + 1.03, 0.117, 4.351, 0.116, gray, Ink.shine);
  }
  for (const d of [-1, 1]) {
    const pane = s.draw(0, 0, z + 1.263, (k) => {
      k.box(0, 2.413, 0, 1.674, 4.143, 0.071, 0x7899ae, Ink.grille);
      k.box(-d * 0.631, 2.327, 0.134, 0.081, 1.14, 0.153, ivory, Ink.shine);
      k.front(0.103 * d, 2.841, 0.061, 0.836, 0.836, 0xffffff, badge(s, 2, tint, ink));
      for (let j = -5; j <= 5; j++)
        k.box(0, 2.339 + j * 0.341, 0.047, 1.556, 0.088, 0.056, j === -2 || j === 1 ? coral : milk, Ink.luminous);
    });
    open.push({ pane, d });
  }
  s.wall(0, z, 25.431, 1.984);
  const letterbird = letter(s, 0.11, 2.167, z + 2.137, 0.891);
  const cooler = s.hum(0, z, 24.229, 41, "motor", 0.774);
  const blue = s.light(0, 2.912, z + 3.564, 13.731, snow, 4.387);
  const fridge = s.door(0, z + 1.416, 1.29, "solstice");
  s.note(0, z + 1.836, 3.474, "Freezer 00", (a) => a.cut("solstice", "shop-" + day.choice));
  for (const x of [-8, -3, 3, 8])
    for (const zz of [-11.399, -3, 5.334, 12.632]) {
      k.box(x, 5.084, zz, 5.1, 0.162, 0.783, gray, Ink.shine);
      for (const d of [-1, 1]) k.box(x, 4.972, zz + 0.229 * d, 4.713, 0.071, 0.141, fluor, Ink.neon);
      const lamp = s.light(x, 4.497, zz, 9.263, 0xe4ffed, 4.088, 0.037);
      glow.push(lamp);
    }
  const bell = s.hum(-7, -2, 17, 63, "pulse", 0.173);
  s.each((a) => {
    const cold = fade(17, 4.4, dist(a.p, fridge));
    const sale = a.age - day.sale;
    const afterglow = day.sale < 0 ? 0 : fade(0.6, 2.9, sale) * fade(10, 6, sale);
    day.mood = blend(day.mood, Math.max(cold, afterglow), 5.16, a.dt);
    const f = day.mood;
    open.forEach(({ pane, d }) => {
      pane.position.x = d * (0.839 + 1.747 * f);
    });
    letterbird.visible = f > 0.826;
    letterbird.rotation.y = 0.317 * cos(a.t * 2.611);
    letterbird.position.y = 2.071 + 0.133 * sin(a.t * 3.1);
    cooler.gain = 0.719 + f;
    bell.gain = 0.247 + 0.939 * f;
    blue.gain = 2.717 + f * 6.9;
    s.air.channel = f;
    s.air.zenith = wash(0x0b0823, 0x270c17, f);
    s.air.skylight = wash(0x777593, 0x741628, f);
    s.air.fog = wash(0x493657, 0x6a1129, f);
    s.air.horizon = wash(0x743161, 0xd94441, f);
    for (const l of glow) {
      l.color = wash(0xe4ffed, 0xff2859, f);
      l.gain = 3.979 - 2.281 * f + 0.31 * sin(a.t * 1.372 + l.z);
    }
    fridge.via = "shop-" + day.choice;
  });
}
export function shop(s: Stage) {
  s.air = weather({
    zenith: 0x120b27,
    horizon: 0x633053,
    ground: 0x1c1228,
    skylight: 0x777593,
    beam: 0xff6863,
    fog: 0x53477b,
    sun: 0xff7568,
    tint: 0xff8249,
    source: [0.213, 0.419, -1],
    sunSize: 0.19,
    moon: 0.861,
    reflection: 0,
    shimmer: 0.733,
    reach: 129,
    field: 0.28,
    shine: 0.448,
    grain: 0.737,
    haze: 0.43,
    current: 0.34,
  });
  s.steps = "clack";
  const day = { sale: -12, mood: 0, choice: 2 };
  exterior(s, day);
  stock(s);
  checkout(s, day);
  choices(s, day);
  freezer(s, day);
}
