import { Matrix4, Euler } from "three";
import type { V, Kit } from "../kit";
import { TAU } from "../map";
import { Ink, Stage, cable, fade, weather } from "./stage";
import { ink, ivory, butter, red, label, placard } from "./relics";
import { badge, mailbox } from "./mailbox";
import { mail } from "./postage";
import { shower } from "./weather";

const { PI, cos, sin, abs, floor, min } = Math;
const tide = 0x27cfcf,
  frame = 0x323448,
  snow = 0xb1c4c0,
  steel = 0x515467,
  cherry = 0xd83046,
  amber = 0xe79b37,
  white = 0xd3dbd2,
  pine = 0x1a6d75,
  rust = 0xa14736,
  brass = 0xd79e57;
const hue = mail[0].color;
const zLift = -17.64;

function flat(s: Stage, i: number) {
  return s.signs.tile(
    "home" + i,
    (c) => {
      const light = ["#383249", "#261f38", "#41243f", "#f18b48", "#ffc871", "#ff8b54", "#a6e0cc", "#ce3c42"][i];
      const lit = i > 2;
      const bg = c.createLinearGradient(0, 0, 0, 256);
      bg.addColorStop(0, lit ? "#461727" : "#1a1a32");
      bg.addColorStop(0.28, light);
      bg.addColorStop(0.74, light);
      bg.addColorStop(1, "#30213a");
      c.fillStyle = bg;
      c.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 50; i++) {
        c.fillStyle = i % 2 ? "#f8ddb50b" : "#1a0e2110";
        c.fillRect(i * 5.25, 0, 1 + s.rng() * 2.71, 256);
      }
      c.fillStyle = "#201b2d99";
      c.fillRect(0, 167, 74, 92);
      c.fillRect(28, 143, 39, 32);
      if (i === 6 || i === 3) {
        c.fillRect(127, 0, 2, 36);
        c.beginPath();
        c.ellipse(128, 38, 30, 9, 0, 0, TAU);
        c.fill();
        c.fillStyle = "#ffefab";
        c.fillRect(102, 39, 52, 3);
      }
      if (i === 7 || i === 5) {
        c.fillStyle = "#2b1929";
        c.beginPath();
        c.ellipse(177, 88, 16, 22, 0, 0, TAU);
        c.fill();
        c.beginPath();
        c.ellipse(177, 183, 27, 88, 0, 0, TAU);
        c.fill();
        c.fillStyle = "#ffe8aa";
        c.fillRect(183, 86, 3, 3);
        c.fillRect(168, 86, 3, 3);
      }
      for (const side of [-1, 1]) {
        const n = floor(4 + s.rng() * 11);
        for (let j = 0; j < n; j++) {
          c.fillStyle = j % 2 ? "#51323e60" : "#29193085";
          c.fillRect(side < 0 ? 6 * j : 250 - 6 * j, 0, 6, 256);
        }
      }
      c.fillStyle = "#2d2031";
      c.fillRect(0, 48, 256, 6);
      c.fillRect(0, 54, 256, 3);
      c.fillRect(124, 0, 7, 256);
    },
    "billboard",
  );
}

function walls(s: Stage) {
  const k = s.k;
  const sets = Array.from({ length: 8 }, () => [] as Matrix4[]),
    core: Matrix4[] = [],
    cloth: Matrix4[] = [];
  const withAC: Matrix4[] = [];
  const width = 5.684,
    h = 3.645,
    r = 21.421;
  for (const side of [-1, 1]) {
    for (let n = 0; n < 10; n++) {
      const a = ((n - 1) * h) / r;
      const x = side * r * cos(a),
        y = 5.373 + r * sin(a);
      for (let j = -10; j <= 8; j++) {
        if ((j === -6 || j === 6) && n > 2) continue;
        const z = width * j;
        const m = new Matrix4().makeRotationFromEuler(new Euler(0, -side * PI * 0.5, side * a, "ZYX"));
        m.setPosition(x, y, z);
        core.push(m);
        const pick = s.rng();
        sets[pick < 0.51 ? floor(s.rng() * 3) : 3 + floor(s.rng() * 5)].push(m);
        if (s.rng() > 0.331) withAC.push(m);
        if (s.rng() < 0.241) cloth.push(m);
      }
    }
    for (const z of [-26, 7.28, 24.23]) {
      for (const x of [17.14, 18.41]) k.post(x * side, 0, z, 0.15, 17.16, steel, Ink.shine, 9);
      for (const y of [5.73, 8.43, 13.59]) {
        k.box(17.79 * side, y, z, 2.36, 0.146, 0.136, ink);
        for (const j of [-1, 1]) k.post((17.788 + j * 0.923) * side, y, z, 0.064, 0.36, ivory, Ink.porcelain);
      }
      for (const x of [18.703, 16.871]) {
        if (z < 0) continue;
        cable(k, [x * side, 8.78, z], [x * side, 8.78, z > 20 ? 7.28 : -26], z > 20 ? 1.54 : 2.754, 0.029, ink);
        cable(k, [x * side, 13.92, z], [x * side, 13.92, z > 20 ? 7.28 : -26], z > 20 ? 1.08 : 2.514, 0.029, frame);
      }
      s.wall(side * 17.82, z, 1.53, 0.31);
    }
    k.box(side * 21.6, 0.614, 0, 1.391, 1.228, 92, steel, Ink.wall);
    k.box(side * 20.112, 0.107, 0, 3.11, 0.21, 92, white, Ink.slate);
    k.box(side * 20.172, 0.22, 0, 3.26, 0.047, 92, 0x86a6a6, Ink.wet);
    for (let j = -3; j <= 3; j++) {
      const z = j * 10.247;
      const x = side * 15.771;
      k.post(x, 0, z, 0.227, 0.61, frame, Ink.lacquer, 12);
      k.post(x, 0.53, z, 0.076, 3.253, pine, Ink.shine);
      k.oval(x, 3.935, z, 0.53, 0.826, 0.53, j % 2 ? tide : butter, Ink.neon, 14, 7);
      for (const y of [3.626, 4.229]) k.post(x, y, z, 0.254, 0.11, frame, Ink.shine, 9);
      s.post(x, z, 0.251);
      s.light(x, 3.68, z, 12, j % 2 ? 0x4df6ec : 0xffae65, 5.53, 0.033);
    }
  }
  s.copies((k) => {
    k.box(0, 0, -1.492, width + 0.01, h + 0.28, 2.791, 0xb3b4b4, Ink.wall);
    k.box(0, -1.702, 0.479, width + 0.01, 0.247, 2.3, 0x9b9fa3, Ink.wall);
    k.box(0, -1.601, 1.61, width + 0.01, 0.051, 0.13, 0x687d91, Ink.shine);
    k.box(2.656, -0.067, 0.47, 0.191, 3.61, 1.429, snow, Ink.wall);
    k.box(0, -0.632, 1.442, width + 0.01, 0.111, 0.099, 0x789392, Ink.shine);
    k.box(0, -1.371, 1.442, width + 0.01, 0.364, 0.112, 0x848488, Ink.wall);
    for (let j = -7; j <= 7; j++) k.box(j * 0.381, -0.959, 1.44, 0.036, 0.694, 0.05, steel, Ink.shine);
    k.box(-0.416, -0.279, 0.038, 3.672, 2.512, 0.334, frame);
    k.box(-0.416, 1.074, 0.113, 3.898, 0.166, 0.462, steel);
    k.box(-0.416, -0.276, 0.254, 0.083, 2.434, 0.121, steel, Ink.shine);
    k.box(1.957, -0.135, 0.126, 0.931, 2.897, 0.373, 0x546078, Ink.grille);
    k.box(1.776, -0.337, 0.386, 0.182, 0.056, 0.126, ivory, Ink.shine);
    k.box(1.957, 0.713, 0.319, 0.271, 0.237, 0.027, amber, Ink.luminous);
    k.post(-2.448, -1.838, 1.387, 0.084, 3.734, steel, Ink.shine, 6);
  }, core);
  sets.forEach((places, i) => {
    const tile = flat(s, i);
    s.copies((k) => k.front(-0.416, -0.281, 0.214, 3.493, 2.367, 0xffffff, tile), places);
  });
  s.copies((k) => {
    k.box(1.051, 0.942, 0.383, 1.049, 0.696, 0.615, snow, Ink.wall);
    k.rod([0.897, 0.957, 0.659], [0.897, 0.957, 0.723], 0.288, frame, Ink.grille, 12);
    k.rod([0.897, 0.957, 0.706], [0.897, 0.957, 0.748], 0.091, steel, Ink.shine, 8);
    k.box(1.382, 0.972, 0.692, 0.176, 0.489, 0.036, steel, Ink.grille);
    k.box(1.257, 0.711, 0.716, 0.107, 0.048, 0.038, red);
  }, withAC);
  s.copies((k) => {
    k.box(-0.719, 0.937, 1.337, 2.864, 0.043, 0.039, frame);
    for (let i = 0; i < 3; i++) {
      const x = 0.07 - 0.821 * i;
      k.box(x, 1.097, 1.337, 0.051, 0.427, 0.039, pine);
      k.sheet(
        7,
        6,
        (u, v) => [x + 0.632 * (u - 0.5), 0.903 - (1 - v) * (1.19 - i * 0.148), 1.338 + 0.074 * sin(24 * u)],
        () => [white, cherry, pine][i],
        Ink.cloth,
      );
    }
  }, cloth);
  for (const z of [-39.23, 33.56])
    for (const i of [-1, 1]) {
      const x = i * 12.21;
      k.local(x, 0, z, z < 0 ? 0 : PI, () => {
        k.box(0, 2.943, -0.512, 16.69, 5.93, 1.011, 0x717385, Ink.bricks);
        k.box(0, 5.886, 0, 16.98, 0.34, 1.214, frame, Ink.shine);
        k.front(0, 3.316, 0.191, 16.36, 4.73, frame, Ink.windows, 8, 2);
        for (let j = 0; j < 5; j++) k.box(j * 3.31 - 6.681, 2.973, 0.231, 0.221, 5.721, 0.394, steel);
      });
      s.wall(x, z, 16.72, 1.421);
    }
  s.flush();
}

export function doll(k: Kit) {
  k.oval(0, -1.024, 0, 1.823, 1.857, 1.831, 0xffefcf, Ink.porcelain, 32, 22);
  for (const d of [-1, 1]) {
    k.oval(0.328 * d, -1.108, 0.831, 0.152, 0.232, 0.076, ink, Ink.black, 12, 8, 0, 0.417 * d);
    k.oval(0.312 * d, -1.076, 0.874, 0.039, 0.039, 0.024, ivory, Ink.luminous);
  }
  const pt = (i: number): V => [(i - 4) * 0.059, -1.468 + 0.008 * (i - 4) ** 2, 0.831 + 0.008 * Math.abs(i - 4)];
  for (let i = 0; i < 8; i++) k.rod(pt(i), pt(i + 1), 0.021, ink, Ink.black, 5);
  k.post(0, -2.003, 0, 0.34, 0.277, cherry, Ink.lacquer, 16);
  for (const side of [-1, 1])
    k.oval(side * 0.26, -1.956, 0.289, 0.637, 0.336, 0.194, cherry, Ink.lacquer, 14, 8, 0, 0, 0.345 * side);
  k.oval(0, -1.972, 0.408, 0.263, 0.247, 0.187, red, Ink.lacquer);
  k.sheet(
    68,
    12,
    (u, v) => {
      const a = u * TAU,
        r = 0.256 + (0.649 + 0.143 * cos(a * 11)) * v ** 0.81;
      return [r * sin(a) + 0.162 * v ** 2, -1.961 - v * (1.541 + 0.146 * cos(9 * a)), r * cos(a) + 0.106 * v * v];
    },
    (_, v) => (v > 0.888 ? ivory : 0xd9e7ed),
    Ink.paper,
  );
  k.oval(0, -2.677, 0.179, 0.701, 0.781, 0.773, ink, Ink.black, 19, 14);
  for (const i of [-1, 1]) k.oval(0.197 * i, -2.956, 0.391, 0.107, 0.193, 0.123, cherry, Ink.neon);
}
function dolls(s: Stage) {
  const k = s.k;
  for (const [x, y, z, size] of [
    [-6.107, 5.45, 0.729, 1.68],
    [9.578, 8.131, -10.233, 1.033],
    [-11.314, 4.889, -21.384, 0.661],
    [3.872, 3.27, 14.387, 0.479],
    [0.31, 8.21, -23.144, 0.422],
  ]) {
    const root = s.group(x, y, z);
    const figure = s.group(0, 0, 0, 0, root);
    figure.scale.setScalar(size);
    k.post(x, y, z, 0.022, 27 - y, ink, 0, 5);
    s.draw(0, 0, 0, doll, 0, figure);
    const shadow = s.draw(x, 0.02, z, (k) =>
      k.oval(0, 0, 0, 1.343 * size, 0.023, 1.241 * size, 0x17324a, Ink.wet, 18, 4),
    );
    let facing = 0,
      sounded = false;
    s.each((a) => {
      const t = a.t * 1.37 + x;
      const dx = a.p.x - x,
        dz = a.p.z - z;
      const near = fade(19, 4, Math.hypot(dx, dz));
      const turn = Math.atan2(dx, dz);
      facing += Math.atan2(sin(turn - facing), cos(turn - facing)) * min(1, a.dt * 1.7);
      root.rotation.y = facing;
      root.rotation.z = 0.121 * sin(t) + a.focus * 0.113 * sin(2.7 * t);
      root.rotation.x = 0.046 * cos(t * 0.94) - near * 0.227;
      root.position.y = y + size * (0.218 * sin(0.711 * t) + near * 0.662 + 1.662 * a.focus);
      shadow.scale.x = shadow.scale.z = 1 - 0.61 * near;
      if (near > 0.8 && !sounded) {
        sounded = true;
        a.sound("vowel", x, z, 0.78 + size * 0.261, 0.701);
      }
    });
  }
}

function playground(s: Stage) {
  const k = s.k,
    x = 7.689,
    z = 5.742,
    y = 3.636;
  k.rod([x - 3.114, y, z], [x + 3.114, y, z], 0.093, cherry, Ink.lacquer, 10);
  for (const d of [-1, 1])
    for (const j of [-1, 1]) {
      const ex = x + d * 2.772;
      k.rod([ex, y, z], [ex, 0, z + 1.612 * j], 0.082, amber, Ink.lacquer, 10);
      k.post(ex, 0, z + 1.576 * j, 0.126, 0.15, pine, Ink.shine);
      k.rod([ex, 0.926, z - 1.182], [ex, 0.926, z + 1.182], 0.041, pine, Ink.lacquer);
      s.wall(ex, z, 0.21, 3.324);
    }
  const from = { x: 0, y: 0, z: 0 };
  let since = -1,
    seat = 0,
    creak = 0;
  for (const dir of [-1, 1]) {
    const cx = x + dir * 1.291;
    const swing = s.draw(cx, y, z, (k) => {
      for (const d of [-1, 1]) {
        k.rod([0.577 * d, 0.048, 0], [0.577 * d, -3.003, 0], 0.028, steel, Ink.shine);
        k.box(0.576 * d, -2.961, 0, 0.116, 0.147, 0.517, ink);
        for (let i = 0; i < 26; i++) {
          k.oval(d * 0.578, -0.099 - i * 0.11, 0, 0.067, 0.057, 0.066, brass, Ink.shine, 6, 4);
        }
      }
      k.box(0, -3.044, 0, 1.267, 0.12, 0.626, dir === 1 ? cherry : pine, Ink.lacquer);
    });
    s.note(
      cx,
      z,
      3.861,
      () => (seat === dir ? "Step off" : "Sit a while"),
      (a) => {
        if (seat) {
          a.sound("splash", cx, z, 0.753, 0.568);
          seat = 0;
          s.seated = false;
          return;
        }
        Object.assign(from, a.p);
        s.seated = true;
        seat = dir;
        since = a.age;
        creak = 0;
        a.sound("clack", cx, z, 0.531, 0.647);
        a.whisper("There used to be three.", 4.791);
      },
      () => !s.seated || seat === dir,
    );
    s.each((a) => {
      const elapsed = a.age - since;
      const on = seat === dir,
        height = fade(0, 3.14, elapsed);
      const pendulum = sin(elapsed * 1.772);
      const arc = on
        ? height * pendulum * (0.121 + 0.834 * a.motion)
        : sin(a.t * 1.622 + dir) * (0.112 + 0.529 * a.focus);
      swing.rotation.x = arc;
      if (on) {
        const f = fade(0, 0.651, elapsed);
        a.p.x = from.x + f * (cx - from.x);
        a.p.z = from.z + f * (z - 3.041 * sin(arc) - from.z);
        a.p.y = from.y + f * (y - 3.041 * cos(arc) + 1.116 - from.y);
        a.p.lean += 0.0054 * pendulum * a.motion;
        const beat = floor((elapsed * 1.772) / PI + 0.5);
        if (beat !== creak) {
          creak = beat;
          a.sound("box", x - dir * 1.291, z, [0.749, 0.561, 1.001, 0.749, 0.841, 0.63, 0.749, 0.421][beat % 8], 0.435);
          a.sound("clack", cx, z, 1.417, 0.227);
        }
      }
    });
  }
  const ghost = s.draw(x, y, z, (k) => {
    for (const d of [-1, 1]) k.rod([0.578 * d, 0, 0], [0.578 * d, -3.01, 0], 0.026, ivory, Ink.luminous);
    k.box(0, -3, 0, 1.238, 0.109, 0.61, ivory, Ink.luminous);
    k.oval(0, -2.634, 0, 0.672, 0.692, 0.551, cherry, Ink.lacquer, 14, 8);
  });
  s.each((a) => {
    ghost.visible = a.focus > 0.427 || seat !== 0;
    ghost.rotation.x = seat ? sin((a.age - since) * 1.773) * -0.819 : sin(a.t * 1.611) * 0.247;
  });
  const cx = -10.317,
    cz = -5.815;
  for (let j = 0; j < 7; j++) {
    const h0 = j * 0.208,
      h1 = h0 + 0.208;
    for (let i = 0; i < 14; i++) {
      const u = (i * TAU) / 14 + 0.224 * j;
      const point = (a: number, v: number): V => [
        cx + 3.114 * sin(a) * cos(v),
        0.25 + 3.114 * sin(v),
        cz + 3.114 * cos(a) * cos(v),
      ];
      const col = [pine, cherry, amber][j % 3];
      k.rod(point(u, h0), point(u + TAU / 14, h0), 0.061, col, Ink.lacquer);
      for (const d of [-1, 1]) k.rod(point(u, h0), point(u + 0.224 * d, h1), 0.051, col, Ink.lacquer);
    }
  }
  s.post(cx, cz, 2.874);
  for (let j = 0; j < 6; j++) {
    const x = -10.8 + 0.829 * j,
      z = 8.614;
    k.box(x, 0.596, z, 0.514, 1.236, 1.161, j % 2 ? pine : cherry, Ink.lacquer, 0, 0, 0.122);
  }
  s.wall(-8.728, 8.614, 4.996, 1.23);
}

function lift(s: Stage) {
  const k = s.k;
  const top = 19.341;
  const cab = s.group(0, 0, zLift);
  for (const dir of [-1, 1]) {
    const x = dir * 2.387;
    k.box(x, 18.11, zLift - 0.2, 0.417, 37, 3.947, rust, Ink.grille);
    k.box(x, 18.33, zLift + 1.9, 0.616, 37, 0.358, steel, Ink.shine);
    k.box(x, 18.33, zLift + 2.12, 0.087, 37, 0.082, tide, Ink.neon);
    k.box(x, 18.33, zLift - 2.022, 0.549, 37, 0.55, steel, Ink.shine);
    k.post(dir * 1.407, 0.07, zLift - 2, 0.083, 37, brass, Ink.shine);
    s.wall(x, zLift, 0.642, 4.277);
    for (let n = 0; n < 10; n++) {
      k.box(x, 2.56 + 3.711 * n, zLift, 0.672, 0.216, 4.516, red, Ink.lacquer);
      k.box(dir * 1.331, 3.01 + 3.711 * n, zLift - 2.326, 0.146, 5.391, 0.166, steel, Ink.shine, 0, 0, dir * 0.711);
    }
  }
  for (let j = 0; j < 9; j++) {
    const m = j * 3.728 + 5.322;
    k.box(0, m, zLift - 2.4, 5.13, 0.318, 0.631, frame, Ink.lacquer);
    k.box(0, m + 0.145, zLift - 2.016, 2.49, 0.153, 0.096, j % 2 ? cherry : ivory, Ink.luminous);
  }
  k.box(0, 35.27, zLift, 6.241, 2.913, 5.58, frame, Ink.grille);
  placard(s, 0, 8.341, zLift + 2.143, 3.644, 3.582, 0, "404", "", ivory, cherry);
  k.front(0, 13.203, zLift + 2.3, 4.642, 4.642, 0xffffff, badge(s, 0, hue, ink));
  k.box(0, 4.834, zLift + 2.15, 5.947, 0.232, 1.636, cherry, Ink.lacquer);
  k.box(0, 4.681, zLift + 2.917, 5.923, 0.115, 0.184, hue, Ink.neon);
  s.light(0, 3.13, zLift + 3.328, 13.773, hue, 5.79, 0.063);
  s.hum(0, zLift, 25, 45, "motor", 0.791);
  s.wall(0, zLift - 2.071, 4.61, 0.34);
  const plate = label(s, "LIFT", "", ink, hue, 3, true);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.box(0, 0.092, 0, 4.357, 0.181, 4.116, steel, Ink.lacquer);
      k.flat(0, 0.191, 0, 4.331, 4.096, 0x6c807d, Ink.mosaic, 8, 8);
      k.box(0, 3.641, 0, 4.271, 0.206, 4.12, pine, Ink.lacquer);
      k.box(0, 3.502, -0.233, 2.661, 0.141, 0.631, 0xfff6aa, Ink.neon);
      k.box(0, 0.777, -1.862, 4.261, 1.367, 0.184, rust, Ink.grille);
      k.box(0, 0.796, -1.759, 3.721, 1.186, 0.126, frame, Ink.lacquer);
      k.front(0, 0.723, -1.674, 2.32, 0.753, 0xffffff, plate);
      k.box(0, 1.238, -1.567, 4.211, 0.112, 0.187, brass, Ink.shine);
      for (const side of [-1, 1]) {
        k.box(side * 2.031, 0.466, 0, 0.145, 0.599, 4.213, pine, Ink.lacquer);
        k.box(side * 2.031, 1.218, 0, 0.094, 0.121, 4.272, brass, Ink.shine);
        k.box(side * 2.036, 1.931, 1.969, 0.231, 3.371, 0.191, frame, Ink.lacquer);
      }
      for (let i = -6; i <= 6; i++) k.box(i * 0.32, 0.187, 2.121, 0.205, 0.196, 0.111, i % 2 ? amber : ink);
    },
    0,
    cab,
  );
  let ride = -1,
    level = 0;
  const start = { x: 0, y: 0, z: 0 };
  const bell = s.light(0, 2.871, zLift, 6.116, 0xffd678, 2.3, 0.057);
  const lift = s.note(
    0,
    zLift + 1.56,
    4.269,
    () => (ride < 0 ? "Floor 404" : "Skip ride"),
    (a) => {
      if (ride >= 0) {
        a.cut("kettle");
        return;
      }
      Object.assign(start, a.p);
      s.seated = true;
      ride = a.age;
      a.sound("lift", 0, zLift, 0.755, 0.763);
      a.sound("clack", 0, zLift, 0.447, 1);
    },
    () => !s.seated || ride >= 0,
  );
  s.approach(lift, 1.444);
  s.each((a) => {
    if (ride < 0) return;
    const t = (a.age - ride) * (a.motion ? 1 : 2.31),
      walk = fade(0, 0.821, t);
    const h = fade(0.86, 5.729, t) * top;
    a.p.x = start.x * (1 - walk);
    a.p.z = start.z + (zLift + 0.124 - start.z) * walk;
    a.p.y = start.y + (1.816 - start.y) * walk + h;
    cab.position.y = h;
    bell.y = 2.871 + h;
    if (floor(h / 4.6) > level) {
      level++;
      a.sound("box", 0, zLift, 2 ** ((level * 3 - 11) / 12), 0.484);
    }
    if (t > 5.385) a.cut("kettle");
  });
}

function outside(s: Stage) {
  const k = s.k;
  k.flat(0, 0, 0, 784, 784, 0x21314c, Ink.water);
  for (let i = 0; i < 47; i++) {
    const x = (i - 23) * 6.637,
      z = -70 - s.rng() * 74,
      h = 4 + s.rng() ** 1.4 * 57;
    k.box(x, h + 23, z, 5.92, 65, 6.441, 0x405366, Ink.bricks);
    k.front(x, h + 23, z + 3.241, 5.681, 64.983, frame, Ink.windows, 3, 29);
    k.post(x, h - 10.771, z, 1.031, 1.312, steel, Ink.shine);
    k.post(x, h - 15.044, z, 0.084, 5.142, ink);
    k.oval(x, h - 15.071, z, 0.214, 0.219, 0.214, cherry, Ink.neon);
  }
  for (let j = -3; j <= 3; j++) {
    const z = -29 + j * 9.788;
    const y = 12.24 + cos(j * 7.171) * 1.663;
    for (const n of [0, 1]) {
      cable(
        k,
        [-18.42, y + 0.364 * n, z],
        [18.42, y - 0.617 + 0.364 * n, z - 0.736],
        1.973 + 0.449 * n,
        0.034,
        ink,
        0,
        23,
      );
    }
    if (j % 2 !== 0) continue;
    for (let i = 0; i < 16; i++) {
      const f = i / 15,
        x = -18.42 + 36.84 * f;
      const h = y - 0.617 * f - 1.973 * 4 * f * (1 - f);
      k.post(x, h - 0.317, z - 0.736 * f, 0.041, 0.317, ink);
      k.oval(x, h - 0.478, z - 0.736 * f, 0.211, 0.344, 0.211, i % 3 ? butter : hue, Ink.neon, 8, 5);
    }
  }
  for (const d of [-1, 1]) {
    k.local(0, 0, d < 0 ? -30.318 : 29.699, d < 0 ? 0 : PI, () => {
      k.box(0, 0.274, 0, 39, 0.617, 0.754, steel, Ink.wall);
      for (let j = -13; j <= 13; j++) k.post(j * 1.482, 0.562, 0, 0.048, 0.919, pine, Ink.shine);
      k.box(0, 1.381, 0, 39, 0.084, 0.101, steel, Ink.shine);
    });
  }
  for (let i = 0; i < 6; i++) {
    const x = i % 2 ? -2.032 : 2.032;
    k.post(x, 0.034, 13.632 - i * 4.979, 0.184, 0.561, steel, Ink.lacquer, 12);
    k.post(x, 0.437, 13.632 - i * 4.979, 0.193, 0.112, tide, Ink.neon, 12);
    s.post(x, 13.632 - i * 4.979, 0.183);
  }
  k.box(0, 0.071, 29.139, 5.654, 0.178, 1.39, steel);
  s.fence(-19.106, -29.865, 19.106, 29.18);
  mailbox(s, -2.638, 22.539, PI + 0.346);
  s.hum(-13, 11, 53, 61, "hiss", 1.141);
  s.hum(9, -10, 47, 53, "swell", 1.19);
  s.hum(5, -21, 33, 49, "reed", 0.886);
  let drip = 0;
  s.each((a) => {
    if (a.age > drip) {
      const theta = s.rng() * TAU;
      a.sound(
        a.focus > 0.51 ? "plop" : "drip",
        a.p.x + 6.16 * cos(theta),
        a.p.z + 6.16 * sin(theta),
        (a.focus > 0.51 ? 0.513 : 0.951) + 0.27 * sin(theta),
        0.234 + 0.276 * a.focus,
      );
      drip = a.age + 0.379 + s.rng() * 0.618;
    }
  });
}

export function estate(s: Stage) {
  s.air = weather({
    zenith: 0x56173c,
    horizon: 0xdc463f,
    ground: 0x1f2740,
    skylight: 0x53829f,
    fog: 0x713452,
    beam: 0xff6632,
    tint: 0xffb380,
    sun: 0xff7d4a,
    source: [0.247, 0.253, -1],
    sunSize: 0.138,
    moon: 0.59,
    reflection: 0,
    reach: 138,
    style: 0,
    haze: 0.82,
    field: 0.471,
    shimmer: 0.923,
    current: 0.461,
    grain: 0.743,
    shine: 0.498,
    motes: 0.283,
  });
  s.spawn = { x: 0, z: 20.113, yaw: 0, pitch: 0.187 };
  s.arrival("kettle", 0, zLift + 4.237, PI, 0.183);
  s.steps = "splash";
  s.floor = (x, z) => (abs(x) < 2.111 && abs(z - zLift) < 2.121 ? 0.187 : 0);
  walls(s);
  outside(s);
  dolls(s);
  playground(s);
  lift(s);
  shower(s, 0, -0.418, 38.6, 63.341, 3741);
}
