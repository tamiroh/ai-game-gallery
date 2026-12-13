import { CatmullRomCurve3, Vector3 } from "three";
import { Ensemble } from "./ensemble";
import { comet } from "./shoal";
import type { Kit, V } from "../kit";
import { TAU, dist } from "../map";
import { Stage, Ink, blend, fade, pose, weather, wash } from "./stage";
import { butter, red, ivory, ink, label, watch } from "./relics";
import { mailbox, badge, postmark, envelope } from "./mailbox";
import { mail, gold } from "./postage";

const { PI, sin, cos, abs } = Math;
const plum = 0x53233b,
  wood = 0x95503d,
  light = 0xe19a69,
  sugar = 0xffdeaa,
  vermilion = 0xea4623,
  pine = 0x195450,
  mint = 0x4da697,
  cobalt = 0x245885,
  blue = 0x84d9e0,
  brass = 0xd99247,
  silver = 0xb7b9ae;
const Z = -2.813;
const point = (a: number, r: number, y: number): V => [sin(a) * r, y, cos(a) * r];
const curve = (...p: V[]) => new CatmullRomCurve3(p.map((v) => new Vector3(...v)));

export function cup(
  k: Kit,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
  angle: number,
  col: number,
  accent: number,
) {
  k.local(x, y, z, angle, () => {
    k.post(0, 0, 0, r * 0.692, h * 0.154, accent, Ink.porcelain, 36, r * 0.674);
    k.sheet(
      64,
      18,
      (u, v) => point(u * TAU, r * (0.491 + 0.519 * sin(1.481 * v) ** 0.811), h * (0.097 + 0.891 * v)),
      (_, v) => (v > 0.874 ? accent : col),
      Ink.porcelain,
    );
    k.sheet(
      64,
      12,
      (u, v) => point(u * TAU, r * (0.438 + 0.528 * sin(1.403 * v) ** 0.911), h * (0.167 + 0.823 * v)),
      () => col,
      Ink.porcelain,
    );
    k.post(0, h * 0.144, 0, r * 0.54, 0.072, col, Ink.porcelain, 32);
    k.post(0, h * 0.961, 0, r * 1.011, h * 0.042, gold, Ink.shine, 64);
    for (let i = 0; i < 12; i++) {
      const a = (i * TAU) / 12;
      k.local(...point(a, r * 0.886, h * 0.518), a, () => {
        for (let j = 0; j < 5; j++) {
          const u = (j * TAU) / 5;
          const dy = 0.086 * h * cos(u);
          k.oval(
            0.074 * r * sin(u),
            dy,
            dy * 0.719,
            0.09 * r,
            0.186 * h,
            0.081 * r,
            accent,
            Ink.porcelain,
            9,
            5,
            0.411,
            0,
            -u,
          );
        }
        k.oval(0, 0, 0.071 * r, 0.096 * r, 0.122 * h, 0.061 * r, gold, Ink.porcelain);
      });
    }
    k.tube(
      curve(
        [0.886 * r, h * 0.743, 0],
        [r * 1.351, h * 0.823, 0],
        [r * 1.449, h * 0.568, 0],
        [r * 1.268, h * 0.342, 0],
        [r * 0.747, h * 0.247, 0],
      ),
      () => 0.084 * r,
      accent,
      Ink.porcelain,
      27,
      12,
    );
  });
}
function china(s: Stage) {
  const k = s.k;
  k.local(0, 0, Z, 0, () => {
    k.post(0, 0, 0, 2.143, 0.118, ivory, Ink.porcelain, 64, 2.476);
    k.post(0, 0.118, 0, 2.476, 0.042, brass, Ink.shine, 64, 2.501);
    k.post(0, 0.16, 0, 2.498, 0.113, ivory, Ink.porcelain, 64, 2.723);
    k.post(0, 0.271, 0, 2.719, 0.031, cobalt, Ink.porcelain, 64);
    k.post(0, 0.303, 0, 2.571, 0.028, ivory, Ink.porcelain, 64);
    cup(k, 0, 0.317, 0, 1.776, 1.341, -0.414, ivory, cobalt);
  });
  s.post(0, Z, 1.789);
  s.post(2.01, Z + 0.733, 0.488);
  s.post(-6.484, Z, 3.462);
  const pot = s.draw(0, 4.643, Z, (k) => {
    k.local(-6.481, -1.878, 0, 0, () => {
      k.oval(0, 0, 0, 6.946, 5.28, 6.946, vermilion, Ink.lacquer, 56, 32, 0, 0, 0, 0.936);
      k.post(0, -2.703, 0, 2.162, 0.319, ink, Ink.shine, 39, 2.391);
      k.post(0, -2.416, 0, 2.456, 0.194, gold, Ink.shine, 39);
      k.post(0, 2.241, 0, 2.453, 0.193, ink, Ink.shine, 43, 2.424);
      k.post(0, 2.431, 0, 2.301, 0.142, brass, Ink.shine, 43);
      k.oval(0, 2.526, 0, 4.731, 1.084, 4.731, red, Ink.lacquer, 33, 13);
      k.post(0, 2.998, 0, 0.36, 0.471, plum, Ink.lacquer, 19, 0.697);
      k.oval(0, 3.423, 0, 1.716, 0.485, 1.716, ink, Ink.lacquer, 29, 13, 0, 0, 0, 0.617);
      k.tube(
        curve(
          [0.434, 1.976, 1.844],
          [0.237, 4.166, 3.14],
          [0, 5.813, 2.279],
          [0, 6.27, 0],
          [0, 5.813, -2.279],
          [0.237, 4.166, -3.14],
          [0.434, 1.976, -1.844],
        ),
        () => 0.196,
        brass,
        Ink.shine,
        42,
        14,
      );
      k.tube(
        curve([0, 5.813, 2.279], [0, 6.146, 1.31], [0, 6.27, 0], [0, 6.146, -1.31], [0, 5.813, -2.279]),
        () => 0.362,
        ink,
        Ink.lacquer,
        20,
        14,
      );
      for (let i = 0; i < 16; i++) {
        const a = (TAU * i) / 16;
        k.local(...point(a, 3.562, -0.121), a, () => {
          for (let j = 0; j < 7; j++) {
            const u = (TAU * j) / 7;
            k.oval(sin(u) * 0.34, cos(u) * 0.382, 0.014, 0.244, 0.517, 0.169, butter, Ink.porcelain, 9, 5, 0, 0, -u);
          }
          k.oval(0, 0, 0.079, 0.396, 0.396, 0.166, plum, Ink.porcelain, 14, 8);
          k.rod([0, -0.181, 0], [0, -0.94, -0.081], 0.057, ivory, Ink.porcelain);
          k.oval(0.161, -0.747, 0.001, 0.241, 0.512, 0.064, ivory, Ink.porcelain, 11, 6, 0, 0, -0.971);
        });
      }
      k.tube(
        curve([2.556, -0.23, 0], [4.125, 0.386, 0], [5.13, 2.221, 0], [5.993, 2.44, 0], [6.481, 1.878, 0]),
        (t) => 1.271 - 0.991 * t,
        vermilion,
        Ink.lacquer,
        38,
        19,
      );
      k.post(6.446, 1.819, 0, 0.359, 0.171, brass, Ink.shine, 24, 0.362);
      k.post(6.446, 1.811, 0, 0.281, 0.071, ink, Ink.black, 24);
    });
  });
  k.oval(-6.48, 0.067, Z, 7.639, 0.111, 7.694, wood, Ink.bark, 36, 5);
  const stream = s.group(0, 1.673, Z);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.sheet(
        23,
        51,
        (u, v) => point(TAU * u, 0.063 + 0.087 * v + 0.029 * cos(35 * v + u * TAU), 2.924 * v),
        (u) => (u > 0.83 ? ivory : blue),
        Ink.emulsion,
      );
    },
    0,
    stream,
  );
  const drops = Array.from({ length: 68 }, () => pose(0, 0, 0));
  const drip = s.copies((k) => k.oval(0, 0, 0, 0.086, 0.233, 0.088, 0x6dfffd, Ink.neon, 7, 5), drops);
  drip.frustumCulled = false;
  const water = s.draw(0, 1.561, Z, (k) => {
    k.post(0, -0.048, 0, 1.706, 0.063, 0x103552, Ink.lacquer, 46);
    k.flat(0, 0.027, 0, 2.113, 2.11, 0xcc6e49, Ink.emulsion);
    for (let i = 0; i < 63; i++) {
      const r = 1.556 * s.rng();
      k.oval(...point(i * 2.4, r, 0.043), 0.028, 0.022, 0.028, ivory, Ink.luminous, 6, 4);
    }
  });
  const mailDrop = s.draw(0, 1.968, Z, (k) => envelope(k));
  mailDrop.scale.setScalar(1.278);
  postmark(s, 0, 0.146, 2.163, Z + 0.236);
  const light = s.light(0.431, 2.672, Z + 1.19, 7.713, hue, 1.884);
  const done = s.memory.postmarks.includes(0);
  let spill = -1,
    flooded = Number(done),
    noisy = 0;
  const tide = sea(s);
  s.hum(-5.71, Z, 19.889, 54, "hum", 0.871);
  const flow = s.hum(0, Z, 15.847, 69, "hiss", 0.39);
  const pour = s.note(
    0,
    Z + 0.31,
    5.151,
    () => (flooded ? "Drain the sky" : "Fill the sky"),
    (a) => {
      spill = a.age;
      if (!s.memory.postmarks.includes(0)) a.mark(0);
      flooded = 1 - flooded;
      a.sound("paper", 0, Z, 0.668, 0.948);
      a.sound(flooded ? "lift" : "back", 0, Z, 0.772, 0.881);
    },
    (a) => spill < 0 || a.age - spill > 3.7,
  );
  s.approach(pour, 3.418);
  let level = flooded;
  s.each((a) => {
    const t = a.t,
      dt = a.age - spill;
    const f = spill < 0 ? 0 : fade(0, 0.812, dt) * fade(4.32, 2.891, dt);
    level = blend(level, flooded, 1.036, a.dt);
    pot.rotation.z = -0.339 * f - 0.029 * level * (1 + sin(t * 1.217));
    stream.visible = f > 0.023;
    stream.scale.set(f, 1, f);
    light.gain = 1.293 + f * 2.291;
    flow.gain = 0.287 + f * 1.497;
    water.position.y = 1.569 - 0.131 * level;
    water.rotation.y = t * 0.242 + f * 0.541;
    mailDrop.visible = !s.memory.postmarks.includes(0) || (!!f && dt < 1.226 && flooded === 1 && !done);
    mailDrop.rotation.y = -0.469 * cos(0.872 * t) + f * dt * 4.67;
    mailDrop.position.y = 2.169 + 0.241 * sin(t * 2.23) + (flooded ? 2.531 * fade(0, 1.224, dt) : 0);
    mailDrop.scale.setScalar(1.271 * (1 - fade(0.54, 1.234, dt) * f));
    for (let i = 0; i < drops.length; i++) {
      const v = (flooded ? 1 : -1) * ((t * 0.871 + i * 0.361) % 1) + (flooded ? 0 : 1);
      const r = (0.52 + 0.361 * cos(i * 13.51)) * (1 - v) * f;
      const m = drops[i];
      m.makeScale(0.51 + f * 0.491, 0.571 + f * 0.511, 0.651 + f * 0.4);
      m.setPosition(r * sin(i * 1.776), 1.568 + v * 2.996, Z + r * cos(i * 1.776));
      drip.setMatrixAt(i, m);
    }
    drip.visible = f > 0.02;
    drip.instanceMatrix.needsUpdate = true;
    if (a.age > noisy) {
      a.sound(f > 0.02 ? "plop" : "drip", 0, Z, 0.591 + s.rng() * 0.664, 0.246 + f * 0.373);
      noisy = a.age + (f > 0.02 ? 0.319 : 1.64 + s.rng() * 0.786);
    }
    tide(level);
  });
}
const hue = mail[0].color;

function tiles(s: Stage) {
  const k = s.k;
  const flower = s.signs.tile("sunflower", (c, w, h) => {
    c.fillStyle = "#ffdfac";
    c.fillRect(0, 0, w, h);
    for (const [x, y, col] of [
      [64, 64, "#cc4524"],
      [192, 64, "#b5843d"],
      [64, 192, "#c77831"],
      [192, 192, "#cc4524"],
    ] as const) {
      c.save();
      c.translate(x, y);
      c.fillStyle = col;
      for (let j = 0; j < 7; j++) {
        c.beginPath();
        c.ellipse(0, 29, 12, 26, 0, 0, TAU);
        c.fill();
        c.rotate(TAU / 7);
      }
      c.fillStyle = "#712b30";
      c.beginPath();
      c.arc(0, 0, 19, 0, TAU);
      c.fill();
      c.restore();
    }
  });
  for (const d of [-1, 1]) {
    k.local(d * 27, 0, 0, -d * PI * 0.5, () => {
      k.box(0, 6, 0, 53, 36, 1.16, 0xbe845a, Ink.pattern);
      k.box(0, 3, 0.674, 54, 9.714, 0.443, mint, Ink.slate);
      for (let j = 0; j < 8; j++)
        for (let n = 0; n < 3; n++)
          k.front(j * 6.75 - 23.625, 10.513 + n * 5.456, 0.747, 6.758, 5.466, 0xffffff, flower);
      for (let j = 0; j < 5; j++) {
        const x = 8.92 * j - 18.17;
        k.box(x, 13.321, 3.92, 8.816, 10.648, 5.64, pine, Ink.lacquer);
        k.box(x, 13.281, 6.781, 8.376, 10.328, 0.431, 0x8bb28f, Ink.lacquer);
        k.box(x, 13.37, 6.998, 7.98, 9.84, 0.163, mint, Ink.lacquer);
        k.box(x, 13.37, 7.102, 7.264, 9.019, 0.166, pine, Ink.grille);
        k.box(x - 3.219, 10.688, 7.43, 0.237, 2.281, 0.371, gold, Ink.shine);
      }
    });
  }
  k.box(0, 22.741, 0, 56.211, 1.289, 53, sugar, Ink.ceiling);
  k.box(0, 9.877, 25.389, 56, 33, 1.823, 0xcb9d78, Ink.wall);
  k.box(0, -3.973, -24.448, 56, 10.681, 0.898, mint, Ink.mosaic);
  k.box(0, 18.902, -24.448, 56, 7.341, 0.898, light, Ink.pattern);
  for (const d of [-1, 1]) {
    k.box(d * 21.242, 6.674, -24.448, 11.772, 19, 0.898, mint, Ink.slate);
    k.box(d * 15.623, 8.741, -23.407, 0.877, 16.948, 1.439, wood, Ink.bark);
    k.box(d * 6.867, 8.716, -23.577, 0.414, 15.496, 0.527, wood, Ink.bark);
    k.box(0, 8.426 + d * 7.267, -23.194, 32.687, 0.834, 1.621, light, Ink.bark);
    k.box(0, 8.442 + d * 7.022, -23.042, 32.74, 0.261, 1.665, wood, Ink.bark);
    k.sheet(
      61,
      28,
      (u, v) => {
        const x = 16.316 - (5.16 + 1.113 * cos(TAU * v)) * u;
        const z = -21.936 + 0.367 * sin(57 * u) + 0.764 * sin(v * PI);
        return [d * x, 1.656 + 14.61 * v + 0.24 * cos(u * 52), z];
      },
      (u, v) => (abs(v - 0.442) < 0.024 ? red : cos(u * 103) > 0.823 || v < 0.051 ? vermilion : sugar),
      Ink.cloth,
    );
  }
  k.box(0, 11.626, -23.638, 31.127, 0.361, 0.479, light, Ink.bark);
  k.box(0, 16.643, -21.896, 35.719, 0.319, 0.336, wood, Ink.bark);
  k.box(0, 1.222, -20.636, 52, 0.48, 7.642, silver, Ink.lacquer);
  k.tube(
    curve(
      [2.185, 1.315, -19.714],
      [2.185, 5.934, -19.714],
      [2.185, 7.12, -17.764],
      [2.185, 6.388, -15.811],
      [2.185, 5.466, -15.811],
    ),
    () => 0.372,
    silver,
    Ink.shine,
    26,
    14,
  );
  k.post(2.185, 5.341, -15.811, 0.534, 0.531, silver, Ink.shine, 18);
  k.post(2.185, 5.264, -15.811, 0.392, 0.127, ink, Ink.grille, 18);
  for (const d of [-1, 1]) {
    k.post(2.185 + d * 2.437, 1.478, -19.714, 0.517, 0.733, silver, Ink.shine, 17);
    k.box(2.185 + d * 2.437, 2.376, -19.714, 1.62, 0.39, 0.447, d > 0 ? cherry : cobalt, Ink.lacquer, 0, 0.419);
  }
  for (let i = 0; i < 6; i++) {
    const x = i * 1.749 - 13.964;
    k.post(x, 1.412, -18.593, 0.753, 3.962 - i * 0.314, [pine, sugar, amber][i % 3], Ink.porcelain, 16);
    k.post(x, 5.376 - i * 0.314, -18.593, 0.843, 0.426, plum, Ink.lacquer, 16);
  }
  k.flat(0, 0, 0.737, 31.8, 30.53, 0xc48a60, Ink.bark);
  k.box(0, -1.246, 0.737, 31.8, 2.467, 30.53, light, Ink.bark);
  for (let i = -7; i <= 7; i++) k.flat(i * 2.056, 0.006, 0.737, 0.023, 30.529, wood);
  k.flat(-2.717, 0.013, Z, 17.789, 8.827, vermilion, Ink.checker);
  for (const d of [-1, 1]) {
    k.flat(-2.717, 0.018, Z + d * 4.197, 17.79, 0.086, ivory, Ink.paper);
    k.flat(-2.717, 0.018, Z + d * 4.012, 17.79, 0.052, ivory, Ink.paper);
    for (let i = 0; i < 57; i++) k.flat(-11.45 + 0.311 * i, 0.017, Z + d * 4.665, 0.078, 0.496, sugar, Ink.paper);
  }
  const lamp = s.draw(0, 21.952, 0.74, (k) => {
    k.post(0, -8.819, 0, 0.116, 8.819, ink);
    k.post(0, -9.631, 0, 0.942, 1.336, plum, Ink.lacquer, 26, 0.421);
    k.post(0, -11.935, 0, 4.641, 2.724, vermilion, Ink.lacquer, 48, 0.896);
    k.post(0, -12.131, 0, 4.782, 0.221, brass, Ink.shine, 48);
    k.post(0, -12.196, 0, 4.642, 0.11, butter, Ink.luminous, 48);
    k.oval(0, -12.178, 0, 1.879, 2.047, 1.879, ivory, Ink.neon, 22, 13);
    k.post(3.481, -15.317, 0, 0.028, 3.164, plum);
    k.oval(3.481, -15.439, 0, 0.361, 0.653, 0.321, vermilion, Ink.lacquer);
  });
  s.each((a) => {
    lamp.rotation.z = 0.084 * sin(a.t * 0.93) + 0.024 * sin(1.184 * a.t);
  });
}

const amber = 0xecad4a,
  cherry = 0xde4641;

function crockery(s: Stage) {
  const k = s.k;
  k.local(9.733, 0, -6.25, -0.336, () => {
    k.oval(0, 2.374, 0, 6.792, 4.631, 5.117, 0x8bceb6, Ink.lacquer, 32, 18, 0, 0, 0, 0.383);
    for (const d of [-1, 1]) {
      k.box(0, 4.719, d * 0.876, 5.412, 0.124, 1.1, silver, Ink.shine);
      k.box(0, 4.797, d * 0.876, 5.087, 0.066, 0.742, ink, Ink.black);
      k.box(0, 3.071, d * 2.498, 3.664, 0.196, 0.223, brass, Ink.shine);
    }
    k.box(0, 1.486, 2.593, 3.189, 2.919, 0.217, cobalt, Ink.lacquer);
    k.front(0, 1.417, 2.719, 2.721, 2.811, 0xffa665, Ink.portal);
    k.front(0, 3.74, 2.592, 2.74, 0.684, 0xffffff, label(s, "ROOM", "", ivory, pine, 4, true));
    k.rod([2.422, 1.171, 2.263], [2.422, 1.171, 2.751], 0.316, red, Ink.lacquer, 17);
  });
  s.wall(9.733, -6.25, 6.557, 5.223, -0.336);
  s.door(8.793, -3.578, 1.567, "apartment");
  s.arrival("apartment", 7.112, -0.924, PI + 1.473, 0.137);
  const toast = s.draw(
    9.733,
    5.321,
    -6.25,
    (k) => {
      k.oval(0, 0, 0, 4.584, 3.168, 0.492, 0x943a21, Ink.bark, 28, 16, 0, 0, 0, 0.335);
      k.oval(0, 0.977, 0, 4.789, 1.711, 0.541, 0xc56637, Ink.bark, 28, 16, 0, 0, 0, 0.687);
      k.oval(0, 0.079, 0.046, 4.162, 3.134, 0.491, 0xffbf6c, Ink.porcelain, 23, 14, 0, 0, 0, 0.422);
    },
    -0.336,
  );
  const eye = watch(s, 0, 0.491, 0.312, 1.584, 0, 0x476168, toast);
  s.each((a) => {
    toast.position.y = 4.12 + 1.46 * fade(17, 7, dist(a.p, { x: 9, z: -6 })) + 1.17 * a.focus;
    eye.rotation.z = sin(a.t * 0.86) * 0.122;
  });
  for (let j = 0; j < 4; j++) {
    k.post(-10.681, 0.051 + j * 0.283, 6.724, 3.24, 0.24, sugar, Ink.porcelain, 32, 3.573);
    k.post(-10.681, 0.267 + j * 0.283, 6.724, 3.633, 0.048, mint, Ink.porcelain, 32);
  }
  cup(k, -10.681, 1.192, 6.724, 2.271, 1.871, 0.331, ivory, red);
  s.post(-10.681, 6.724, 3.631);
  k.oval(4.617, 0.272, 5.488, 1.681, 0.448, 2.672, silver, Ink.shine, 28, 15, 0.097, -0.52);
  k.oval(3.139, 0.194, 8.891, 0.674, 0.257, 6.799, silver, Ink.shine, 27, 13, 0.027, -0.46);
  for (let j = 0; j < 26; j++) {
    const u = s.rng(),
      t = s.rng();
    k.oval(
      1.676 + u * 4.82,
      0.126,
      5.978 - t * 4.136,
      0.312,
      0.236,
      0.382,
      sugar,
      Ink.paper,
      9,
      6,
      0.31,
      t * 3,
      u * 9,
      0.49,
    );
  }
  const sign = label(s, "404", "LIFT", ivory, red, 1.531, true);
  k.local(0, 0, 15.011, PI, () => {
    k.box(0, 2.276, 0, 4.192, 4.742, 0.874, pine, Ink.lacquer);
    k.front(0, 1.633, 0.481, 3.466, 3.179, hue, Ink.portal);
    k.front(0, 3.942, 0.481, 2.183, 1.219, 0xffffff, sign);
  });
  s.door(0, 14.191, 1.362, "estate");
  s.wall(0, 15, 4.261, 0.931);
  mailbox(s, 5.344, -1.463, -0.556);
  const stand = badge(s, 0, hue, ink);
  k.front(0, 0.911, Z + 1.672, 0.639, 0.639, 0xffffff, stand);
}

function sea(s: Stage) {
  const sun = s.light(-1.21, 8.361, 2.484, 26, 0xffce63, 13.291, 0.017);
  const glow = s.light(0, 7.14, -11.143, 28, 0x21c8e9, 9.73, 0.03);
  const ocean = s.hum(0, -8.722, 44.675, 41, "swell", 0.391);
  const bird = s.draw(0, 0, 0, (k) => comet(k, 0xf25d29, 0xffdb9a, true, 3));
  const fish = new Ensemble(s, 17, (k) => comet(k, ivory, butter, false));
  const bubbles = new Ensemble(s, 331, (k) => k.oval(0, 0, 0, 0.041, 0.071, 0.04, 0xb6f4ee, Ink.neon, 7, 4));
  let rise = 0;
  s.each((a) => {
    const t = a.t;
    sun.x = -1.21 + 1.03 * sin(t * 0.93);
    sun.gain = 15.71 - rise * 12.21;
    glow.gain = 4.78 + rise * 19.71;
    ocean.gain = 0.264 + rise * 1.497;
    const f = fade(0.104, 0.891, rise);
    bird.scale.setScalar(10.77);
    bird.position.set((1 - f) * -44 + f * (1.336 + sin(0.536 * t) * 5.618), 7.736 + 1.327 * cos(t * 0.82), -31.518);
    bird.rotation.z = 0.177 * sin(t * 0.672);
    bird.rotation.y = -0.173 + 0.31 * sin(0.742 * t);
    for (let i = 0; i < 17 && f > 0.03; i++) {
      const angle = i * 2.73 + t * 0.313;
      const r = 4.514 + 2.217 * cos(i * 0.844);
      const size = (0.663 + 0.217 * cos(i * 4.121)) * f;
      fish.put(
        r * sin(angle),
        4.38 + sin(t * 1.31 + i * 8.72) * 1.023 + 1.199 * cos(i),
        Z + r * 0.49 * cos(angle),
        size,
        size,
        size,
        angle,
      );
    }
    fish.flush();
    for (let i = 0; i < 331; i++) {
      const angle = i * 2.39996;
      const y = (t * (0.35 + 0.167 * cos(angle)) + 91.33 * i) % 14;
      const r = 14 * sin(i * 15.4);
      const b = 0.71 + sin(t * 2.386 + angle) * 0.37;
      bubbles.put(sin(angle) * r + 0.63 * cos(y), y, cos(angle) * r, b * (0.3 + f));
    }
    bubbles.flush();
  });
  return (f: number) => {
    rise = f;
    s.air.style = f > 0.411 ? 4 : 3;
    s.air.skylight = wash(0x957783, 0x247cae, f);
    s.air.fog = wash(0xbf7357, 0x144573, f);
    s.air.horizon = wash(0xff955a, 0x095573, f);
    s.air.field = 0.127 + 0.468 * f;
    s.air.beam = wash(0xe9955b, 0x70bade, f);
    s.air.shine = 0.357 + 0.197 * f;
  };
}
export function kettle(s: Stage) {
  s.air = weather({
    zenith: 0x260f34,
    horizon: 0xff955a,
    ground: 0x422036,
    skylight: 0x957783,
    fog: 0xb45842,
    source: [-0.139, 0.253, -1],
    reach: 135,
    beam: 0xf8b366,
    sun: 0xffdb9c,
    sunSize: 0.119,
    moon: 0.016,
    style: 3,
    reflection: undefined,
    field: 0.131,
    haze: 0.336,
    shine: 0.426,
    grain: 0.669,
  });
  s.spawn = { x: 0.124, z: 9.519, yaw: -0.073, pitch: 0.177 };
  s.steps = "clack";
  s.fence(-15.426, -14.226, 15.426, 15.718);
  s.stride = 0.811;
  s.floor = (x, z) => (x * x + (z - Z) ** 2 < 7.4 ? 0.337 : 0);
  tiles(s);
  crockery(s);
  china(s);
  s.light(10, 4.61, 0.517, 10.77, 0xed663e, 3.41, 0.041);
  s.light(-8.926, 4.596, 6.442, 15.91, 0xff994b, 3.43, 0.05);
  s.hum(11.134, -5, 15.926, 43, "motor", 0.637);
  s.hum(0, 6, 24.317, 61, "tube", 0.559);
}
