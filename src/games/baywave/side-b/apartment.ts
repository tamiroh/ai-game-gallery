import { mailbox } from "./mailbox";
import * as T from "three";
import { type Kit, type V, Fx } from "../kit";
import { clamp, dist, TAU } from "../map";
import { type Listener, Ink, Stage, weather, blend, fade } from "./stage";
import { ink, ivory, red, butter, placard, label, pearl } from "./relics";
import { witness } from "./commuters";

const { PI, sin, cos, abs, min } = Math;
const wood = 0x865639,
  pine = 0xdb995b,
  black = 0x1e1322,
  rose = 0xb1594b,
  blue = 0x273959,
  jade = 0x458b81,
  peach = 0xffbb79,
  honey = 0xffc265,
  linen = 0xf5d6aa,
  wire = 0x73837d;
const wallpaper = 0xb68866,
  glass = 0x85edf5;
const tx = 0,
  tz = -14.917;

function sill(s: Stage) {
  const k = s.k;
  const x = -20.213;
  k.local(x, 0, -5.18, PI / 2, () => {
    k.box(0, 14.533, 0, 24.11, 1.781, 0.79, wallpaper, Ink.paper);
    k.box(0, 0.27, 0, 24, 0.54, 0.866, pine, Ink.bark);
    k.box(0, 1.434, 0, 22.785, 1.946, 0.311, wood);
    for (let j = -10; j <= 10; j++) {
      if (abs(j) < 2) continue;
      k.post(j * 1.134, 0.9, 0.23, 0.081, 11.915, 0x6a3939, Fx.paint, 5);
    }
    for (const d of [-1, 1]) {
      k.box(d * 11.43, 6.831, 0, 0.71, 13.781, 0.981, wood);
      k.box(d * 1.537, 6.829, 0, 0.356, 13.513, 0.523, wood);
      k.box(0, 13.381, 0, 24, 0.441, 0.854, pine);
    }
    k.box(0, 10.277, 0.131, 23.34, 0.319, 0.474, wood);
    k.rod([-12.79, 14, 0.93], [12.79, 14, 0.93], 0.13, wood);
    for (const sign of [-1, 1]) {
      k.sheet(
        81,
        18,
        (u, v): V => {
          const ripple = 0.269 * sin(u * TAU * 9);
          const off = sign * (11.809 - u * (6.377 + 0.972 * sin(v * PI) * u)) + sign * 0.201 * sin(u * 26);
          return [
            off,
            14.077 - 13.686 * v + 0.199 * v * sin(u * 32.19),
            1.112 + ripple + v * (0.146 * sin(17.41 * u) + 0.11 * cos(v * 6)),
          ];
        },
        (u, v) => (v > 0.9 && v < 0.978 ? pine : u < 0.983 ? rose : butter),
        Ink.cloth,
      );
      for (let j = 0; j < 9; j++) {
        k.box(sign * (11.737 - j * 0.753), 14.046, 0.958, 0.091, 0.447, 0.501, honey);
      }
    }
    k.front(0, 1.416, 0.249, 3.11, 2.676, 0x82ccff, Ink.portal);
  });
  placard(s, x + 0.218, 3.162, -5.167, 3.67, 0.836, PI / 2, "B A L C O N Y", "", peach, blue);
  s.light(-17.912, 4.411, -5.176, 17, glass, 8.371, 0.069);
  s.light(-14.226, 8.833, -5.176, 21, 0x678ffc, 8.824);
  s.hum(-19, -5, 22, 71, "bell", 0.7);
  s.door(-19.619, -5.18, 1.896, "garden");
  s.arrival("garden", -16.05, -5.18, PI / 2, 0.103);
  const random = s.rng;
  for (let j = 0; j < 98; j++) {
    const z = (random() - 0.5) * 164 - 5.18,
      x = -41 - 0.762 * j,
      h = 17 + random() * 45;
    k.box(x, 0.487 * h - 32, z, 7.9, h, 8.87, blue);
    k.local(x, -32, z, PI / 2, () =>
      k.front(0, h * 0.498, 4.053, 8.56, h, 0x8d795f, Ink.skyline, 5, Math.floor(h * 0.493)),
    );
  }
}
function parlor(s: Stage) {
  const k = s.k;
  k.flat(0, 0, 0, 42.61, 47.37, 0x875032, Fx.deck);
  k.box(0, 15.968, 0, 43, 1.063, 47.621, 0xa28868, Ink.ceiling);
  k.box(20.332, 7.72, 0, 0.718, 15.6, 47.111, wallpaper, Ink.paper);
  k.box(-20.332, 7.72, 14.921, 0.718, 15.6, 16.438, wallpaper, Ink.paper);
  k.box(-20.332, 7.72, -20.52, 0.718, 15.6, 7.671, wallpaper, Ink.paper);
  for (const d of [-1, 1]) {
    k.box(0, 7.699, d * 23.11, 40.418, 15.831, 0.817, wallpaper, Ink.paper);
    for (const y of [0.638, 12.84, 15.163]) {
      k.box(d * 19.774, y, 0, 0.376, 0.541, 45.923, wood);
      k.box(0, y, d * 22.591, 40.328, 0.54, 0.398, wood);
      k.box(0, y + 0.316, d * 22.647, 40.328, 0.084, 0.449, pine);
    }
  }
  k.flat(0.618, 0.048, -0.759, 25.379, 23.691, 0x722c34, Ink.carpet);
  k.flat(0.618, 0.059, -0.759, 24.572, 22.877, honey, Ink.pattern);
  k.flat(0.618, 0.064, -0.759, 24.14, 22.446, 0x671932, Ink.carpet);
  k.flat(0.618, 0.078, -0.759, 21.863, 20.147, 0xb64527, Ink.pattern);
  for (let i = 0; i < 81; i++) {
    const q = (i - 40) * 0.307;
    for (const d of [-1, 1]) {
      k.flat(0.624 + q, 0.033, -0.76 + 11.891 * d, 0.08, 0.654, linen);
      if (i % 4 === 0) {
        const x = 0.628 + q * 0.83,
          z = -0.756 + 10.622 * d;
        k.box(x, 0.085, z, 0.51, 0.019, 0.511, honey, Ink.carpet, 0, PI / 4);
        k.box(x, 0.097, z, 0.288, 0.022, 0.288, jade, Ink.pattern, 0, PI / 4);
      }
    }
  }
  for (let i = 0; i < 28; i++) {
    const a = (i * TAU) / 28;
    k.box(0.618 + sin(a) * 3.86, 0.091, -0.759 + cos(a) * 3.86, 0.421, 0.022, 1.663, peach, Ink.pattern, 0, a);
    k.box(0.618 + sin(a) * 3.86, 0.102, -0.759 + cos(a) * 3.86, 0.248, 0.021, 1.43, rose, 0, 0, a);
  }
  k.post(0.618, 0.085, -0.759, 2.311, 0.019, 0x542032, Ink.carpet, 32);
  k.post(0.618, 0.109, -0.759, 1.938, 0.018, peach, Ink.pattern, 29);
  k.post(0.618, 0.128, -0.759, 0.978, 0.019, black, Ink.black, 26);
  s.fence(-19.43, -22.354, 19.408, 22.376);
  s.floor = (x, z) => (abs(x - 0.618) < 12.689 && abs(z + 0.759) < 11.843 ? 0.108 : 0);
}
function cabinet(k: Kit) {
  for (const d of [-1, 1])
    for (const t of [-1, 1]) {
      k.post(d * 5.289, 0, -2.891 + t * 2.066, 0.278, 1.107, wood, 0, 8, 0.42);
    }
  k.box(0, 5.287, -2.946, 13.194, 8.922, 5.777, wood, Ink.bark);
  k.box(0, 5.287, -0.153, 12.784, 8.494, 0.612, pine, Ink.bark);
  k.box(0, 5.287, 0.126, 12.273, 8.013, 0.352, 0x332734, Ink.grille);
  k.box(-0.771, 5.287, 0.318, 9.892, 7.711, 0.198, ink);
  k.box(-0.78, 5.287, 0.379, 9.498, 7.33, 0.174, wire, Ink.shine);
  k.sheet(
    32,
    27,
    (u, v): V => {
      const x = 2 * u - 1,
        y = 2 * v - 1;
      return [
        -0.787 + x * 4.61 * (1 - 0.051 * y ** 4),
        5.293 + y * 3.491 * (1 - 0.071 * x ** 4),
        0.539 + 0.492 * (1 - x * x) * (1 - y * y),
      ];
    },
    () => 0x94ffdb,
    Ink.signal,
    1,
  );
  for (let i = 0; i < 11; i++) k.box(4.392 + i * 0.129, 3.116, 0.36, 0.043, 3.068, 0.174, black);
  for (let i = 0; i < 2; i++) {
    const y = 7.646 - i * 1.694;
    k.rod([5.051, y, 0.276], [5.051, y, 0.48], 0.77, wire, Ink.shine, 22);
    k.rod([5.051, y, 0.48], [5.051, y, 0.641], 0.618, black, Ink.glass, 23);
    k.box(5.051, y, 0.692, 0.178, 1.13, 0.266, ink, 0, 0, 0, i * 0.719 + 0.26);
    for (let j = 0; j < 16; j++) {
      const a = (TAU * j) / 16;
      k.oval(5.051 + 0.808 * sin(a), y + 0.808 * cos(a), 0.401, 0.083, 0.087, 0.091, linen, 0, 6, 4);
    }
  }
  k.box(5.023, 4.931, 0.379, 1.432, 0.293, 0.123, ink);
  k.oval(5.479, 4.938, 0.502, 0.177, 0.161, 0.119, hot, Ink.neon, 9, 4);
  k.oval(0, 9.761, -2.572, 2.437, 0.723, 1.913, black, 0, 14, 6);
  for (const d of [-1, 1]) {
    k.rod([0, 9.907, -2.434], [d * 4.764, 14.647, -2.871], 0.069, wire, Fx.chrome, 8, 0.051);
    k.oval(d * 4.764, 14.647, -2.871, 0.301, 0.301, 0.301, chrome, Ink.shine);
  }
}
const hot = 0xff3438,
  chrome = 0x909d94;

function cathode(s: Stage) {
  const k = s.k;
  k.local(tx, 0, tz, 0, () => cabinet(k));
  k.front(tx + 5, 1.442, tz + 0.412, 1.672, 0.307, ivory, label(s, "HIBIKI", "", linen, black, 5.63));
  s.wall(tx, tz - 2.39, 13.246, 6.524);
  const live = s.light(tx, 4.839, tz + 3, 17, glass, 13.713, 0.21);
  const hum = s.hum(tx, tz, 26, 49, "hiss", 1.049);
  s.hum(tx + 5, tz + 1, 13, 59, "tube", 0.814);
  const cast = s.group(0, 0, 0);
  cast.visible = false;
  const camera = new T.PerspectiveCamera(69, 4 / 3, 0.07, 193);
  const feed = (s.feed = { camera, cast, mix: 1 });
  const actor = s.group(0, 0, 0, 0, cast);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.post(0, 0.758, 0, 0.326, 0.902, 0x130727, Fx.paint, 9, 0.241);
      k.oval(0, 1.872, 0, 0.748, 0.769, 0.712, black, Ink.black, 12, 7);
      k.oval(0, 1.877, 0.172, 0.62, 0.617, 0.55, white, Ink.neon, 11, 8);
      k.oval(0.073, 1.912, 0.43, 0.249, 0.285, 0.076, black, Ink.black);
      for (const d of [-1, 1]) {
        k.rod([0.168 * d, 1.47, 0], [0.452 * d, 0.672, 0.093], 0.119, black, 0, 7, 0.091);
        k.oval(0.452 * d, 0.631, 0.093, 0.199, 0.232, 0.178, white);
      }
    },
    0,
    actor,
  );
  const legs = [-1, 1].map((d) =>
    s.draw(
      0.14 * d,
      0.872,
      0,
      (k) => {
        k.post(0, -0.816, 0, 0.116, 0.817, black, 0, 8, 0.134);
        k.oval(0, -0.813, 0.064, 0.228, 0.168, 0.428, black);
      },
      0,
      actor,
    ),
  );
  const watchers: T.Group[] = [];
  for (let i = 0; i < 9; i++) {
    const shape = witness(s, 0, 0.15, 0, 0, i, i % 2 ? "paper" : "hollow", false, cast);
    watchers.push(shape);
  }
  const remoteX = 3.43,
    remoteZ = -4.221;
  k.local(remoteX, 0.138, remoteZ, -0.463, () => {
    k.oval(0, 0.13, 0, 1.433, 0.313, 3.487, ink, Ink.shine, 18, 8, 0, 0, 0, 0.24);
    for (let i = 0; i < 6; i++)
      for (let j = -1; j <= 1; j++) {
        const x = j * 0.421,
          z = i * 0.423 - 1.19;
        k.oval(
          x,
          0.288,
          z,
          0.332,
          0.118,
          0.26,
          i ? wire : j === 0 ? hot : ink,
          i === 0 && j === 0 ? Ink.neon : 0,
          9,
          6,
          0,
          0,
          0,
          0.5,
        );
      }
    k.rod([0, 0.17, -1.68], [0, 0.17, -1.81], 0.139, red, Ink.neon, 9);
  });
  let channel = s.memory.changes % 3,
    noise = 0,
    lastChange = -20;
  const change = (a: Listener) => {
    channel = (channel + 1) % 3;
    noise = 1;
    lastChange = a.age;
    a.sound("hush", tx, tz, 1.74, 1.217);
    a.sound("clack", remoteX, remoteZ, 1.27, 0.974);
    s.memory.changes = (s.memory.changes + 1) % 99999;
  };
  s.note(remoteX, remoteZ, 3.68, "Change channel", change);
  s.note(5.057, tz + 1.693, 2.937, "Change channel", change);
  s.note(-0.689, tz + 1.481, 4.16, "Step through", (a) => a.cut("signal"));
  s.door(-0.789, tz + 1, 2.679, "signal");
  s.arrival("signal", -1.458, tz + 6.317, PI, 0.12);
  s.each((a) => {
    const x = a.p.x,
      z = a.p.z;
    actor.position.set(x, a.p.y - 1.614, z);
    actor.rotation.y = PI - a.p.yaw;
    legs[0].rotation.x = 0.519 * sin(a.p.step * 0.5) * min(1, a.p.pace / 4);
    legs[1].rotation.x = -legs[0].rotation.x;
    watchers.forEach((m, j) => {
      const q = (j * TAU) / watchers.length + a.t * 0.086;
      const r = (3.7 + 0.346 * j) * (1 - 0.658 * a.focus);
      m.position.set(x + sin(q) * r, 0.113, z + cos(q) * r);
      m.rotation.y = PI + q;
      m.visible = (channel > 0 || a.focus > 0.481) && dist(a.p, { x: tx, z: tz }) > 2.77;
    });
    if (channel === 0) camera.position.set(-4.73, 10.892, -13.336);
    else if (channel === 1) camera.position.set(17.334, 12.614, 10.818);
    else camera.position.set(clamp(x - 1.169, -19, 19), 4.172, clamp(z + 5.149, -21, 21));
    camera.lookAt(x * 0.946, 1.181, z * 0.884);
    camera.fov = channel === 2 ? 61 : 52 - 21 * a.focus;
    camera.updateProjectionMatrix();
    noise = blend(noise, 0, 6.339, a.dt);
    const pop = fade(0.637, 0, a.age - lastChange);
    feed.mix = (1 - 0.867 * noise) * (0.914 + 0.084 * a.focus);
    hum.gain = 0.871 + 0.991 * pop;
    live.gain = 9.762 + 2.512 * cos(a.t * 10) + 3.497 * pop;
  });
}
const white = 0xffeee3;
function divan(s: Stage) {
  const k = s.k;
  const sofa = 0x69503e,
    cushion = 0x54917e;
  const x = 15.079;
  s.wall(x, 3.131, 8.512, 20.422);
  k.local(x, 0, 3.131, -PI / 2, () => {
    k.box(0, 1.043, 0, 19.716, 1.453, 7.364, wood, Ink.bark);
    k.oval(0, 3.836, -2.297, 19.433, 7.038, 3.54, sofa, Fx.paint, 21, 14, -0.181, 0, 0, 0.358);
    for (const d of [-1, 1]) {
      k.oval(d * 9.393, 2.648, 0, 2.643, 4.638, 8.179, jade, Ink.paper, 17, 9, 0, 0, 0, 0.464);
      for (const q of [-1, 1]) k.post(d * 8.433, 0, q * 3, 0.304, 1.37, pine, Ink.bark, 8, 0.447);
    }
    for (let j = -1; j <= 1; j++) {
      const x = 5.396 * j;
      k.oval(x, 2.613, 1.274, 5.581, 1.826, 6.116, cushion, Ink.paper, 17, 10, 0.023, 0, 0, 0.341);
      k.oval(x, 5.136, -0.994, 5.577, 5.423, 1.711, cushion, Ink.paper, 17, 9, -0.16, 0, 0, 0.352);
      for (let i = -1; i <= 1; i++) k.oval(x + 1.41 * i, 5.52, -0.148, 0.221, 0.228, 0.176, jade, Ink.shine);
    }
    k.oval(5.837, 4.681, 1.161, 3.856, 3.819, 1.914, rose, Ink.carpet, 14, 9, -0.438, 0.32, -0.244, 0.627);
  });
  const seat = s.group(14.334, 3.051, 2.811, -2.014);
  witness(s, 0, 0, 0, 0, 8, "paper", true, seat);
  seat.scale.setScalar(3.648);
  s.each((a) => {
    seat.scale.y = 3.668 + a.focus * 0.877 + 0.036 * sin(2.051 * a.t);
  });
  s.hum(x, 3.131, 12, 57, "breath", 1.071);
}

function dining(s: Stage) {
  const k = s.k;
  const x = -8.513,
    z = 4.82;
  k.box(x, 6.783, z, 13.97, 0.679, 10.33, wood, Ink.bark);
  k.box(x, 6.147, z, 12.795, 0.798, 9.271, pine, Ink.bark);
  k.box(x, 7.157, z, 6.835, 0.12, 10.422, rose, Ink.checker);
  for (const d of [-1, 1]) {
    k.box(x, 6.571, z + d * 5.323, 6.79, 1.431, 0.218, rose, Ink.carpet);
    for (const q of [-1, 1]) {
      const xx = x + d * 5.816,
        zz = z + 4.086 * q;
      k.post(xx, 0, zz, 0.329, 6.266, wood, Ink.bark, 8, 0.609);
      k.post(xx, 0.289, zz, 0.456, 0.193, pine, 0, 8);
      k.post(xx, 3.801, zz, 0.624, 0.416, pine, Ink.bark, 10);
      s.post(xx, zz, 0.528);
    }
  }
  k.oval(x + 3.203, 7.472, z + 0.911, 3.173, 1.072, 2.891, red, Ink.shine, 17, 8, 0.018, 0.172, 0, 0.424);
  k.post(x + 3.299, 8.062, z + 1.07, 0.882, 0.168, butter, 0, 18);
  for (let i = 0; i < 10; i++) {
    const a = (TAU * i) / 10;
    k.oval(x + 3.299 + sin(a) * 0.631, 8.149, z + 1.072 + cos(a) * 0.631, 0.268, 0.211, 0.268, black);
  }
  const cord = (f: number): V =>
    f < 0.478
      ? [x + 3.223 + f * 1.98, 7.513, z + 1.631 + f * 7.88]
      : [x + 4.192, 7.531 - (f - 0.478) * 9.149, z + 5.551];
  let last = cord(0);
  for (let i = 1; i < 247; i++) {
    const t = i / 246,
      p = cord(t);
    p[0] += 0.132 * sin(t * TAU * 32);
    p[t > 0.478 ? 2 : 1] += 0.144 * cos(t * TAU * 32);
    k.rod(last, p, 0.058, black, Ink.glass, 5, 0.058, false);
    last = p;
  }
  const receiver = s.draw(x + 4.175, 2.751, z + 5.537, (k) => {
    k.oval(0, 0, 0, 2.864, 0.379, 0.487, red, Ink.shine, 18, 6, 0.113, 0, 0, 0.59);
    for (const d of [-1, 1]) {
      k.rod([d * 1.136, 0, 0], [d * 1.176, 0, 0.449], 0.373, red, Ink.shine, 17, 0.461);
      k.rod([d * 1.176, 0, 0.449], [d * 1.178, 0, 0.499], 0.371, ink, Ink.grille, 18);
    }
  });
  s.each((a) => {
    receiver.rotation.z = 0.862 + 0.224 * sin(a.t * 0.921);
    receiver.rotation.y = sin(a.t * 0.529) * 0.721;
  });
  s.hum(x + 4, z + 5, 11, 63, "bell", 0.744);
  s.light(x, 3.669, z, 10, honey, 3.567, 0.241);
  pearl(s, x, 1.81, z, 1);
}
function lamp(s: Stage, x: number, z: number) {
  const k = s.k;
  k.post(x, 0, z, 2.223, 0.469, black, Ink.shine, 18, 1.462);
  k.post(x, 0.317, z, 0.196, 10.06, wood, 0, 13);
  k.oval(x, 8.236, z, 1.312, 1.648, 1.314, honey, Ink.neon, 13, 8);
  k.sheet(
    80,
    3,
    (u, v) => {
      const r = 3.112 - 1.348 * v + 0.141 * cos(u * TAU * 40);
      return [x + sin(u * TAU) * r, 7.374 + v * 4.296, z + cos(u * TAU) * r];
    },
    (u, v) => (v === 0 || v === 1 ? rose : (u * 80) % 2 > 0.5 ? peach : 0xd78743),
    Ink.luminous,
  );
  s.light(x, 6.974, z, 22, 0xff8842, 23.64, 0.083);
  s.light(x, 11.833, z, 18, peach, 6.814);
  s.post(x, z, 1.814);
}
function exit(s: Stage) {
  const k = s.k;
  k.local(0, 0, 22, PI, () => {
    k.box(0, 4.973, 0, 6.637, 9.962, 0.714, wood, Ink.bark);
    k.box(0, 4.416, 0.293, 5.376, 8.851, 0.592, pine, Ink.bark);
    for (let j = 0; j < 12; j++) k.box(0, 1.154 + 0.44 * j, 0.614, 3.489, 0.127, 0.187, wood);
    k.box(0, 7.107, 0.657, 3.863, 2.226, 0.23, shell, Ink.noise);
    k.oval(2.276, 3.868, 0.892, 0.772, 0.782, 0.866, honey, Ink.shine, 16, 8);
    k.front(0, 2.04, 0.791, 3.224, 4.091, rose, Ink.portal);
  });
  placard(s, 0, 5.151, 21.012, 3.621, 1.217, PI, "SPIN", "N I G H T    W A S H", ivory, rose);
  s.light(0, 3.247, 19.713, 13, 0xff5268, 4.134);
  s.wall(0, 22.077, 6.643, 1.742);
  s.door(0, 20.993, 2.061, "laundry");
  s.hum(1.921, 21, 17, 50, "hum", 0.613);
}
const shell = 0xfe9fa7;
export function apartment(s: Stage) {
  s.air = weather({
    zenith: 0x070d19,
    horizon: 0x513455,
    skylight: 0x4f3a6c,
    ground: 0x371d27,
    beam: 0x9372ba,
    source: [-1, 0.344, 0.016],
    sun: 0xffe4c0,
    moon: 0.1,
    fog: 0x42304a,
    tint: 0xff806e,
    reach: 106,
    warmth: 0.414,
    sunSize: 0.233,
    field: 0.15,
    haze: 0.554,
    shine: 0.268,
    motes: 0.681,
    style: 3,
  });
  s.steps = "hush";
  s.spawn = { x: 0.787, z: 16.557, yaw: -0.067, pitch: 0.121 };
  mailbox(s, -5.412, 10.846, 0.521, "kettle", 0);
  s.arrival("kettle", -3.56, 12.288, 0.317, 0.121);

  parlor(s);
  sill(s);
  cathode(s);
  divan(s);
  dining(s);
  exit(s);
  souvenirs(s);
  lamp(s, 13.136, -13.916);
  lamp(s, -11.738, 17.064);
}

function souvenirs(s: Stage) {
  const k = s.k;
  const frame = s.signs.tile("summer", (c, w, h) => {
    const air = c.createLinearGradient(0, 0, 0, h);
    air.addColorStop(0, "#283364");
    air.addColorStop(0.357, "#e54b59");
    air.addColorStop(0.628, "#ffbb52");
    air.addColorStop(0.63, "#265481");
    air.addColorStop(1, "#233254");
    c.fillStyle = air;
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#ffe785";
    c.beginPath();
    c.arc(163, 101, 55, 0, TAU);
    c.fill();
    c.fillStyle = "#df5738";
    for (let i = 0; i < 5; i++) c.fillRect(101, 118 + i * 8, 122, i + 1);
    c.fillStyle = "#241f3b";
    for (let j = 0; j < 17; j++) c.fillRect(j * 8, 90 + 30 * cos(j * 8.6) + j * 3, 9, 100);
    c.beginPath();
    c.arc(87, 93, 54, 0, TAU);
    c.strokeStyle = "#ed7778";
    c.lineWidth = 3;
    c.stroke();
    for (let i = 0; i < 14; i++) {
      const t = (TAU * i) / 14;
      c.strokeStyle = "#d7787f";
      c.lineWidth = 0.747;
      c.beginPath();
      c.moveTo(87, 93);
      c.lineTo(87 + 54 * sin(t), 93 + 54 * cos(t));
      c.stroke();
    }
    c.fillStyle = "#fde17e";
    for (let i = 0; i < 49; i++) c.fillRect(163 + sin(i * 0.716) * 27, 160 + i * 0.74, 4 + (i % 9), 1.58);
    c.fillStyle = "#1d152c";
    c.fillRect(0, 184, w, 72);
    c.fillStyle = "#ffe4ad";
    c.textAlign = "center";
    c.font = "bold 25px Georgia";
    c.fillText("H I B I K I", w * 0.5, 218);
    c.font = "bold 10px Arial";
    c.fillText("A    S U M M E R    T O    K E E P", w * 0.5, 239);
  });
  k.local(19.481, 10.714, 1.263, -PI / 2, () => {
    k.box(0, 0, 0, 8.79, 7.117, 0.321, wood, Ink.bark);
    k.box(0, 0, 0.166, 8.14, 6.443, 0.183, linen);
    k.front(0, 0, 0.261, 7.681, 5.981, ivory, frame);
  });
  s.light(16.934, 12.837, 1.43, 11, peach, 2.881);
  const x = -12.131,
    y = 10.216,
    z = -22.135;
  k.rod([x, y, z - 0.173], [x, y, z + 0.388], 3.269, black, Ink.shine, 41);
  k.rod([x, y, z + 0.394], [x, y, z + 0.441], 2.901, ivory, 0, 43);
  for (let i = 0; i < 61; i++) {
    const a = (TAU * i) / 61;
    k.box(
      x + 2.611 * sin(a),
      y + 2.611 * cos(a),
      z + 0.482,
      0.104,
      i % 5 ? 0.211 : 0.487,
      0.049,
      !i ? red : black,
      0,
      0,
      0,
      -a,
    );
  }
  const hands = [1.11, 1.823, 2.623].map((h, i) =>
    s.draw(x, y, z + 0.517 + 0.131 * i, (k) => {
      k.box(0, h * 0.416, 0, i === 2 ? 0.092 : 0.174, h, 0.096, i === 2 ? hot : ink);
      k.oval(0, 0, 0.067, 0.48, 0.471, 0.21, red, Ink.shine);
    }),
  );
  let pulse = 0;
  s.each((a) => {
    const tick = Math.floor(a.t * 2.14);
    hands[0].rotation.z = 0.463 + a.t * 0.001;
    hands[1].rotation.z = 2.364 + a.t * 0.034;
    hands[2].rotation.z = (tick * TAU) / 61;
    if (tick !== pulse) a.sound("clack", x, z, 1.519, 0.427);
    pulse = tick;
  });
  s.light(x - 1, 9.33, z + 3, 15, 0xff926d, 5.167);
  for (let i = 0; i < 7; i++) {
    const x = 8.641 + 1.037 * sin(i * 5),
      z = 14.084 - 0.178 * i;
    k.local(x, 0.3 + i * 0.437, z, i * 0.219, () => {
      k.box(0, 0, 0, 6.012, 0.414, 4.827, ivory, Ink.paper);
      const c = [rose, jade, blue, red][i % 4];
      for (const d of [-1, 1]) k.box(0, d * 0.21, 0, 6.314, 0.051, 4.947, c);
      k.box(-3.102, 0, 0, 0.194, 0.462, 4.983, c);
      for (const d of [-1, 1]) k.box(-3.201, 0, 1.882 * d, 0.021, 0.338, 0.083, butter);
    });
  }
  s.wall(8.894, 13.702, 6.161, 6.053);
  s.light(10.291, 4.71, 16.691, 14, peach, 3.92);
}
