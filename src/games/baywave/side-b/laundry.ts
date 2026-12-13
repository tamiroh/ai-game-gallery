import { mailbox } from "./mailbox";
import { Fx, type Kit, type V } from "../kit";
import { TAU, dist } from "../map";
import { Stage, Ink, weather, pose, fade, blend } from "./stage";
import { placard, label, butter, ink, ivory } from "./relics";
import { Ensemble } from "./ensemble";

const { sin, cos, PI, abs, max } = Math;
const cream = 0xfff9d9,
  hot = 0xfa3454,
  mint = 0x51e6d9,
  cherry = 0xc12c57,
  shell = 0xf593ac,
  white = 0xfffcf1,
  steel = 0x77848d,
  navy = 0x1e203b,
  chrome = 0x9fc1c7,
  purple = 0x321a44;
const room = 7.623,
  z0 = -19.3,
  end = 20.44;
type Machine = {
  x: number;
  z: number;
  active: number;
  yaw: number;
  phase: number;
  shift: number;
  focus: number;
  index: number;
};

function script(s: Stage) {
  return s.signs.tile(
    "washing",
    (c, w, h) => {
      c.fillStyle = "#f84c71";
      c.fillRect(0, 0, w, h);
      c.lineWidth = 4;
      c.strokeStyle = "#ffe7c4";
      c.strokeRect(4, 9, w - 8, h - 18);
      c.textAlign = "center";
      c.fillStyle = "#a31848";
      c.save();
      c.scale(1, 1.93);
      c.transform(1, -0.089, -0.15, 1, 22, 2);
      c.font = "900 italic 83px Georgia, serif";
      c.fillText("Spin!", w * 0.5, 99, 217);
      c.fillStyle = "#ffefd2";
      c.fillText("Spin!", w * 0.5 - 1, 94, 217);
      c.restore();
      c.font = "bold 29px Arial,sans-serif";
      c.fillStyle = "#fff2bd";
      c.fillText("N I G H T    W A S H", w * 0.5, h - 33);
      for (const [x, y, r] of [
        [32, 52, 9],
        [44, 37, 5],
        [212, 159, 11],
        [230, 137, 6],
      ]) {
        c.beginPath();
        c.arc(x, y, r, 0, TAU);
        c.stroke();
      }
    },
    "billboard",
  );
}

function dryer(k: Kit, time: number, sticker: number) {
  k.box(0, 0.89, -0.724, 1.529, 1.764, 1.372, navy);
  k.box(0, 0.887, -0.596, 1.512, 1.711, 1.193, cream);
  k.box(0, 0.826, 0.003, 1.48, 1.183, 0.041, 0xffd8cc);
  k.box(0, 0.197, 0.018, 1.477, 0.299, 0.059, chrome, Ink.grille);
  k.box(0, 1.542, 0.012, 1.483, 0.35, 0.076, cherry);
  k.box(0, 1.566, 0.059, 1.439, 0.231, 0.057, navy);
  k.box(0, 1.723, 0.039, 1.451, 0.037, 0.046, chrome, Ink.shine);
  k.front(-0.421, 1.565, 0.09, 0.39, 0.179, white, sticker);
  k.front(0.443, 1.565, 0.091, 0.376, 0.169, white, time);
  k.rod([0, 1.555, 0.091], [0, 1.555, 0.142], 0.117, steel, Ink.shine, 12);
  k.rod([0, 1.555, 0.14], [0, 1.555, 0.179], 0.084, white, 0, 12);
  k.box(0.028, 1.59, 0.182, 0.017, 0.075, 0.015, ink, 0, 0, 0, -0.682);
  for (let i = 0; i < 5; i++) k.box(-0.34 + i * 0.168, 0.198, 0.063, 0.086, 0.066, 0.021, i === 4 ? hot : ink);
  k.rod([0, 0.832, 0.021], [0, 0.832, 0.08], 0.551, navy, 0, 23);
  k.rod([0, 0.832, 0.082], [0, 0.832, 0.107], 0.493, steel, Ink.shine, 23);
  k.rod([0, 0.832, 0.108], [0, 0.832, 0.112], 0.433, 0x170c29, 0, 23);
  k.ring(0, 0.832, 0.124, 0.487, 0.039, 0xbbd7d3, Fx.chrome, 19);
  k.oval(0.497, 0.832, 0.158, 0.117, 0.278, 0.132, white, Fx.paint, 8, 6, 0, 0, 0, 0.481);
}
function washing(k: Kit) {
  const cloth = [hot, white, mint, 0xc977a4, 0x475eba, butter];
  for (let i = 0; i < 8; i++) {
    const a = i * 2.436;
    const r = 0.291 - 0.036 * i;
    const c = cloth[i % cloth.length];
    k.oval(r * sin(a), r * cos(a), 0, 0.189 + i * 0.039, 0.187, 0.057, c, 0, 7, 4, 0, 0, -a, 0.78);
    k.oval(0.292 * sin(a), 0.292 * cos(a), 0.023, 0.068, 0.059, 0.044, white, Ink.shine, 6, 4);
  }
}
function rows(s: Stage, list: Machine[]) {
  const t = label(s, "25:61", "", mint, ink, 2.51, true),
    ticket = label(s, "   2 5 ¢   ", "", navy, white, 2.19, false);
  const poses = [];
  const k = s.k,
    cx = 5.872;
  for (const d of [-1, 1]) {
    const yaw = (-PI / 2) * d;
    for (let i = -11; i <= 11; i++) {
      const z = i * 1.539;
      if (abs(i) <= 1) continue;
      for (let j = 0; j < 2; j++) {
        const x = d * cx;
        poses.push(pose(x, j * 1.786, z, yaw));
        const q = {
          x: x - d * 0.147,
          z,
          yaw,
          index: list.length,
          active: 0,
          phase: i * 2.198 + j * 4.2,
          shift: j * 1.786,
          focus: 0,
        };
        list.push(q);
        if (j === 0 && i % 3 === 0) s.hum(x, z, 9, 38 + (i % 5) * 0.7, "motor", 0.786);
      }
    }
    for (const dz of [-1, 1]) {
      const z = 10.033 * dz;
      k.box(6.758 * d, 4.66, z, 2.121, 2.183, 15.409, shell, Ink.grille);
      k.box(5.879 * d, 3.682, z, 0.604, 0.214, 15.376, cherry);
      k.box(5.639 * d, 3.744, z, 0.166, 0.046, 15.394, cream, Ink.strip);
      k.box(5.8 * d, 4.953, z, 0.331, 0.139, 15.392, mint, Ink.luminous);
      s.wall(6.763 * d, z, 1.981, 15.449);
    }
  }
  s.copies((k) => dryer(k, t, ticket), poses);
  const clothes = new Ensemble(s, list.length, washing);
  const spins = new Ensemble(s, list.length, (k) => {
    k.rod([0, 0, -0.008], [0, 0, 0.021], 0.434, mint, Ink.tunnel, 20);
    k.ring(0, 0, 0.026, 0.297, 0.014, ivory, Ink.neon, 19);
    k.rod([0, 0, 0.032], [0, 0, 0.042], 0.162, purple, Ink.black, 17);
    k.oval(0, 0.033, 0.063, 0.093, 0.099, 0.017, cream, Ink.neon, 9, 5);
  });
  const bubbles = new Ensemble(s, 137, (k) => {
    k.oval(0, 0, 0, 1, 1, 1, 0xb4eff1, Ink.shine, 10, 6);
    k.oval(-0.159, 0.196, 0.393, 0.201, 0.141, 0.094, white, Ink.neon, 6, 4, 0.21);
    k.ring(0, 0, 0, 0.485, 0.017, mint, Ink.luminous, 12);
  });
  for (const q of list) {
    if (q.shift !== 0) continue;
    s.note(
      q.x,
      q.z,
      2.219,
      "Insert coin",
      (a) => {
        q.active = a.age + 18.29;
        a.sound("clack", q.x, q.z, 1.808, 0.921);
        a.sound("lift", q.x, q.z, 0.62, 0.549);
      },
      (a) => q.active < a.age,
    );
  }
  s.each((a) => {
    let count = 0;
    for (const q of list) {
      const active = q.active > a.age;
      const on = active || a.focus > 0.59;
      q.focus = blend(q.focus, on ? 1 : 0, 4.5, a.dt);
      q.phase += a.dt * (1.739 + sin(q.index) * 1.159 + q.focus * 3.854) * (q.yaw < 0 ? -1 : 1);
      if (q.focus < 0.377) clothes.put(q.x, q.shift + 0.832, q.z, 1, 1, 1, q.yaw, 0, q.phase);
      else spins.put(q.x, q.shift + 0.832, q.z, 1, 1, 1, q.yaw, 0, -q.phase);
      if (!active) continue;
      for (let j = 0; j < 26 && count < 137; j++, count++) {
        const b = (a.age * 0.263 + j * 0.0561 + q.index * 0.012) % 1;
        const t = a.t + j * 6.471;
        const size = (0.044 + 0.181 * sin(j + q.index) ** 2) * fade(0, 0.163, b) * fade(1, 0.766, b);
        bubbles.put(
          q.x + sin(q.yaw) * (0.208 + 2.16 * b + 0.431 * sin(t) * b),
          0.738 + 4.74 * b,
          q.z + cos(j) * 0.269 + 1.27 * b * sin(t * 1.421),
          max(0.0001, size),
          undefined,
          undefined,
          q.yaw,
        );
      }
      if (q.active <= a.age + a.dt) a.sound("bell", q.x, q.z, 1.023, 0.723);
    }
    clothes.flush();
    spins.flush();
    bubbles.flush();
  });
}

function porthole(s: Stage) {
  const k = s.k,
    z = z0;
  k.box(0, 2.893, z - 0.784, 14.647, 6.11, 0.717, cream);
  k.box(0, 1.695, z - 0.387, 14.911, 3.411, 0.346, shell);
  k.box(0, 3.937, z - 0.252, 14.887, 1.111, 0.278, hot);
  k.box(0, 4.367, z - 0.075, 14.759, 0.152, 0.116, white, Ink.neon);
  k.box(0, 5.513, z, 14.729, 0.443, 0.258, mint, Ink.luminous);
  for (const d of [-1, 1]) {
    const x = 4.691 * d;
    for (let j = 0; j < 22; j++) k.box(x, 0.371 + 0.088 * j, z - 0.091, 3.261, 0.039, 0.07, ink);
    k.rod([x, 2.859, z - 0.281], [x, 2.859, z + 0.021], 0.636, navy, Ink.glass, 27);
    k.rod([x, 2.859, z + 0.023], [x, 2.859, z + 0.218], 0.519, white, Ink.shine, 24);
    k.box(x + 0.131 * d, 3.01, z + 0.221, 0.112, 0.354, 0.041, navy, 0, 0, 0, -0.773 * d);
    k.box(x, 3.851, z, 3.283, 0.653, 0.129, navy);
    k.front(
      x,
      3.849,
      z + 0.088,
      3.161,
      0.574,
      white,
      label(s, d > 0 ? "0 0 : 0 0" : "F I N I S H", "", mint, navy, 5.54, true),
    );
  }
  const y = 2.571;
  k.rod([0, y, z - 0.283], [0, y, z + 0.144], 2.803, ink, 0, 61);
  k.rod([0, y, z + 0.146], [0, y, z + 0.224], 2.691, chrome, Fx.chrome, 58);
  k.ring(0, y, z + 0.184, 2.544, 0.154, steel, Ink.glass, 57);
  k.ring(0, y, z + 0.293, 2.389, 0.081, cream, Ink.neon, 53);
  k.rod([0, y, z + 0.26], [0, y, z + 0.296], 2.354, navy, 0, 64);
  k.rod([0, y, z + 0.299], [0, y, z + 0.341], 2.249, 0xffbfcc, Ink.tunnel, 64);
  const rotor = s.draw(0, y, z + 0.373, (k) => {
    for (let j = 0; j < 7; j++) {
      const a = (TAU * j) / 7;
      k.sheet(
        21,
        4,
        (u, v): V => {
          const r = 2.314 - u * 0.853;
          const angle = a - u * 2.12 + v * (0.15 + 0.47 * sin(PI * u));
          return [r * cos(angle), r * sin(angle), 0.07 * sin(v * PI) * sin(u * PI)];
        },
        (u, v) => (v === 0 || u === 0 ? ivory : j % 2 ? hot : mint),
        Ink.luminous,
        2,
      );
      for (let i = 0; i < 5; i++) {
        const ang = a + (0.399 + 0.022 * i) * i;
        k.oval(1.378 * cos(ang), 1.378 * sin(ang), 0.049, 0.066, 0.064, 0.079, cream, Ink.neon, 6, 4);
      }
    }
    k.rod([0, 0, -0.036], [0, 0, 0.029], 1.079, 0x160421, Ink.black, 48);
  });
  const xLight = s.light(0, 2.331, z + 1.43, 13, mint, 4.61);
  const tone = s.hum(0, z, 30, 40.66, "motor", 1.02);
  s.hum(0, z, 24, 72, "hum", 0.83);
  s.note(0, z + 1, 3.135, "Step inside", (a) => a.cut("apartment"));
  s.door(0, z + 0.6, 2.189, "apartment");
  s.arrival("apartment", 0, -14.076, PI, 0.064);
  let speed = 0;
  s.each((a) => {
    const q = fade(11, 2, dist(a.p, { x: 0, z }));
    speed = blend(speed, -0.646 - 1.4 * q + 3.216 * a.focus, 4.51, a.dt);
    rotor.rotation.z += speed * a.dt;
    rotor.scale.setScalar(1 + 0.202 * q);
    tone.gain = 0.983 + 0.329 * q;
    xLight.gain = 1.514 + 1.112 * q;
  });
}
function basket(k: Kit) {
  for (const d of [-1, 1]) {
    for (const a of [-1, 1]) {
      const x = d * 0.339,
        z = a * 0.471;
      k.rod([x - 0.038, 0.061, z], [x + 0.038, 0.061, z], 0.069, ink, 0, 9);
      k.post(x, 0.09, z, 0.016, 0.659, chrome, Ink.shine, 7);
    }
    for (let j = 0; j < 5; j++) {
      const y = 0.329 + j * 0.111;
      k.box(d * 0.34, y, 0, 0.02, 0.026, 0.942, steel, Fx.chrome);
      k.box(0, y, d * 0.472, 0.682, 0.026, 0.02, steel, Fx.chrome);
    }
    for (let j = 0; j < 9; j++) {
      k.post(d * 0.341, 0.329, (j - 4) * 0.107, 0.013, 0.45, steel, Fx.chrome, 5);
      k.post((j - 4) * 0.073, 0.329, d * 0.472, 0.013, 0.45, chrome, Fx.chrome, 5);
    }
    k.rod([d * 0.341, 0.723, 0.471], [d * 0.341, 0.973, 0.663], 0.023, chrome, Ink.shine);
  }
  k.rod([-0.361, 0.973, 0.664], [0.361, 0.973, 0.664], 0.038, hot);
  k.box(0, 0.289, 0, 0.667, 0.04, 0.961, steel, Ink.shine);
  for (let j = 0; j < 6; j++) {
    k.oval(
      0.097 * sin(j * 3.82),
      0.412 + 0.081 * j,
      0.241 * cos(j * 4.18),
      0.456,
      0.238,
      0.538,
      [shell, white, mint][j % 3],
      Ink.paper,
      13,
      6,
      0.21,
      j * 0.235,
      -0.117,
      0.486,
    );
  }
}
export function clothesPeg(k: Kit, color: number) {
  k.ring(0, 0.111, 0, 0.079, 0.013, chrome, Ink.shine, 12);
  k.post(0, -0.059, 0, 0.019, 0.113, steel, Ink.shine, 5);
  for (const d of [-1, 1]) {
    k.rod([0, -0.029, 0], [d * 0.511, -0.219, 0], 0.033, 0xb96649);
    k.rod([d * 0.197, -0.181, 0], [d * 0.573, -0.354, 0], 0.166, color, Fx.paint, 9, 0.142);
    k.rod([d * 0.553, -0.347, 0], [d * 0.631, -0.381, 0], 0.145, white, 0, 9, 0.145);
  }
  k.sheet(
    28,
    11,
    (u, v): V => {
      const a = TAU * u,
        r = 1 + 0.059 * cos(6 * a) * v;
      return [
        r * sin(a) * (0.361 + 0.041 * cos(v * 6)),
        -0.143 - 1.01 * v + 0.032 * sin(3 * a) * v,
        0.172 * r * cos(a) + 0.038 * cos(6 * v + 3 * a) * v,
      ];
    },
    (u, v) => (v < 0.021 || v > 0.951 ? white : u < 0.5 && v < 0.36 && v > 0.246 ? cherry : color),
    Ink.paper,
    2,
  );
  k.oval(0, -0.152, 0, 0.71, 0.13, 0.329, color, Fx.paint, 12, 6);
  k.oval(0, -0.084, 0, 0.315, 0.036, 0.18, navy, Fx.paint, 11, 4);
}
function belts(s: Stage) {
  const k = s.k;
  const phase = { t: 0 };
  s.each((a) => (phase.t += a.dt * (0.573 - 1.84 * a.focus)));
  const clothes = [hot, mint, cream, ivory, shell, cream, navy];
  for (const d of [-1, 1]) {
    const x = d * 3.411;
    k.box(x, 4.118, 0, 0.152, 0.146, 40, steel, Ink.shine);
    for (let j = 0; j < 10; j++) k.post(x, 4.18, 15.74 - j * 3.57, 0.039, 1.717, chrome, Ink.shine);
    for (let j = 0; j < 13; j++) {
      const id = j + (d + 1) * 6;
      const item = s.draw(x, 4, 0, (k) => clothesPeg(k, clothes[id % 7]));
      s.each((a) => {
        const t = j * 0.976 + phase.t;
        item.position.z = ((j * 2.87 + 45 + phase.t * d + 2015.0) % 37) - 18.5;
        item.rotation.y = d * 0.477 + 0.251 * sin(t);
        item.rotation.x = 0.228 * cos(t * 0.85) - a.focus * 0.482;
        item.rotation.z = 0.153 * sin(t * 1.47);
        item.scale.y = 1 + 0.87 * a.focus;
      });
    }
  }
  for (const [x, z, angle] of [
    [-2.54, 7.61, -0.45],
    [2.751, -6.72, 0.38],
    [-3.416, -11.414, 1.711],
    [3.62, 12.26, 1.047],
  ]) {
    const cart = s.draw(x, 0, z, basket, angle);
    s.post(x, z, 0.531);
    s.each((a) => {
      cart.rotation.y = angle + a.focus * 0.713;
      cart.position.y = a.focus * (1.063 + 0.29 * sin(a.t + x));
    });
  }
}

function premises(s: Stage) {
  const k = s.k;
  k.flat(0, 0, 0, room * 2, 42, 0xffc1ce, Ink.checker, 21, 58);
  k.box(0, 5.934, 0, room * 2, 0.437, 42, 0xd1b1be, Ink.ceiling);
  const spin = script(s);
  for (let i = -3; i <= 3; i++) {
    const z = i * 5.69;
    k.box(0, 5.531, z, 15.237, 0.347, 0.409, 0xfb9fb4);
    for (const d of [-1, 1]) {
      for (const n of [1.752, 4.428]) {
        const x = n * d;
        k.box(x, 5.414, z + 0.157, 0.544, 0.367, 3.6, 0x77667d);
        for (let j = 0; j < 2; j++)
          k.box(
            x + (j - 0.5) * 0.197,
            5.182,
            z + 0.147,
            0.141,
            0.085,
            3.383,
            white,
            j !== 0 && i % 3 === 1 ? Ink.strip : Ink.neon,
          );
      }
      s.light(d * 3.917, 4.61, z + 1.173, 11, d < 0 ? 0xff96a1 : 0x92eaff, 2.121, 0.091);
    }
    if (i === -2 || i === 1) {
      k.box(0, 4.126, z, 3.466, 1.59, 0.194, cherry);
      for (const d of [-1, 1]) {
        k.post(d * 1.32, 4.92, z, 0.038, 0.467, steel);
        k.local(0, 4.126, z, d > 0 ? 0 : PI, () => k.front(0, 0, 0.102, 3.357, 1.521, white, spin));
      }
      s.light(0, 3.717, z, 11, hot, 1.995);
    }
  }
  for (const d of [-1, 1]) {
    const yaw = (-d * PI) / 2;
    k.local(d * room, 0, 0, yaw, () => {
      k.box(0, 2.879, -0.267, 42, 5.799, 0.643, shell, Ink.wall);
      k.front(0, 1.943, 0.063, 3.466, 3.847, d < 0 ? white : mint, d < 0 ? Ink.screen : Ink.portal);
      for (const t of [-1, 1]) {
        k.box(t * 1.78, 1.915, 0.134, 0.209, 3.834, 0.21, white);
        k.box(t * 1.599, 1.919, 0.126, 0.084, 3.833, 0.14, mint, Ink.neon);
      }
      k.box(0, 3.86, 0.141, 3.7, 0.127, 0.178, ivory, Ink.neon);
      k.front(
        0,
        4.457,
        0.112,
        3.801,
        0.962,
        white,
        label(s, d < 0 ? "COLOR TEST" : "T O   P O O L", "", cream, navy, 3.99, true),
      );
    });
    const r = d < 0 ? "signal" : "pool";
    s.door(d * 7.424, 0, 1.975, r);
    s.arrival(r, d * 4.414, 0, yaw, 0.11);
    s.hum(d * 6.31, 0, 14, d < 0 ? 43 : 59, "hiss", 0.897);
    s.light(d * 6.673, 2.637, 0, 7, d < 0 ? butter : mint, 1.54);
    const x = 4.721 * d;
    k.box(x, 2.849, end, 6.012, 5.956, 0.368, shell, Ink.mosaic);
    k.box(d * 1.837, 2.035, end - 0.243, 0.161, 4.118, 0.173, cream, Ink.strip);
    k.local(x, 2.097, end - 0.208, PI, () => k.front(0, 0, 0, 4.891, 3.199, white, spin));
  }
  k.box(0, 4.994, end, 4.016, 2.03, 0.561, cherry);
  k.local(0, 2, end, PI, () => k.front(0, 0, 0.029, 3.512, 3.977, hot, Ink.portal));
  placard(s, 0, 4.663, end - 0.321, 4.522, 1.1, PI, "8 TRACK", "T O   S U N S E T", cream, navy);
  s.door(0, 20.457, 2.037, "shore");
  s.fence(-room + 0.11, z0 + 0.579, room - 0.11, end - 0.371);
}
export function laundry(s: Stage) {
  s.air = weather({
    zenith: purple,
    horizon: hot,
    skylight: 0x59527a,
    ground: 0x342033,
    beam: 0x331628,
    fog: 0xc278b1,
    tint: 0xffc19d,
    source: [0.23, 0.735, -0.51],
    reach: 106,
    field: 0.239,
    haze: 0,
    warmth: 0,
    shimmer: 0.761,
    reflection: 0,
    shine: 0.272,
    current: 0.289,
    motes: 0.421,
  });
  s.steps = "clack";
  mailbox(s, 3.661, 15.747, -0.627, "globe", 2);
  s.arrival("globe", 2.071, 13.031, -0.271, 0.081);

  s.spawn = { x: -0.121, z: 16.513, yaw: 0.019, pitch: 0.054 };
  const washers: Machine[] = [];
  premises(s);
  porthole(s);
  rows(s, washers);
  belts(s);
}
