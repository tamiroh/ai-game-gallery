import * as T from "three";
import { type Kit, type V } from "../kit";
import { clamp, TAU } from "../map";
import { type Stage, Ink, pose, fade, cable, blend } from "./stage";
import { ivory, butter, ink, label } from "./relics";

const { PI, cos, sin, hypot, abs, min, max } = Math;
const wine = 0x712642,
  wood = 0x5e3239,
  leather = 0xbb253d,
  scarlet = 0xff392f,
  mist = 0x85fbec,
  iron = 0x27223c;
const curtain = -183,
  z0 = 93;

function screen(s: Stage) {
  const k = s.k;
  const ticket = label(s, "DOUBLE FEATURE", "S E A S O N   /   O N E", ink, 0xff9163, 5, true);
  k.local(curtain, 0, z0, PI / 2, () => {
    k.box(0, 19.732, -2.397, 54, 34.818, 5.741, wood, Ink.bark);
    k.box(0, 19.467, 0.391, 53.739, 33.68, 0.416, iron, Ink.lacquer);
    k.box(-3.272, 19.52, 0.831, 43.162, 31.311, 1.162, ink, Ink.black);
    k.sheet(
      32,
      22,
      (u, v): V => {
        const a = (u - 0.5) * 2,
          b = (v - 0.5) * 2;
        return [
          -3.272 + 20.97 * a * (1 - 0.029 * b * b),
          19.521 + 15.276 * b * (1 - 0.046 * a * a),
          1.586 + 1.172 * (1 - a * a) * (1 - b * b),
        ];
      },
      () => mist,
      Ink.signal,
      1,
    );
    for (const d of [-1, 1]) {
      k.box(0, 19.674 + d * 17.298, -1.928, 54.512, 0.484, 6.841, scarlet, Ink.neon);
      k.box(26.912 * d, 19.674, -1.93, 0.481, 34.75, 6.863, wine, Ink.lacquer);
      k.box(26.719 * d, 19.674, 1.572, 0.214, 34.437, 0.211, scarlet, Ink.neon);
      k.box(d * 20.42, 1.116, -1.937, 4.622, 2.447, 3.631, ink, Ink.grille);
      k.rod([d * 1.617, 37.1, -2], [d * 20.682, 59, -3], 0.187, ink, Ink.shine, 8, 0.116);
      k.oval(d * 20.682, 59, -3, 0.861, 0.884, 0.881, scarlet, Ink.neon, 9, 6);
      k.rod([d * 10.972, 37.197, -1.911], [d * 10.972, 41.93, -1.94], 0.142, iron, 0, 6);
      for (let i = 0; i < 3; i++)
        k.rod([10.972 * d, 37.2, -1.927], [10.972 * d + 3.442 * (i - 1), 41, -1.927], 0.068, ink, 0, 4);
    }
    k.box(0, 41.526, -1.904, 25.88, 4.946, 0.593, ink);
    k.front(0, 41.536, -1.587, 25.347, 4.664, 0xffffff, ticket);
    for (let j = 0; j < 12; j++) k.box(18.927 + 0.54 * j, 11.632, 0.966, 0.218, 13.691, 0.712, ink, Ink.grille);
    for (let j = 0; j < 2; j++) {
      const y = 30.836 - 7.219 * j;
      k.rod([22, y, 0.661], [22, y, 1.893], 2.993, wood, Ink.lacquer, 25);
      k.rod([22, y, 1.861], [22, y, 2.661], 2.391, iron, Ink.grille, 24);
      k.ring(22, y, 1.909, 2.911, 0.092, 0xff8c58, Ink.neon, 26);
      k.box(22, y, 2.873, 0.571, 4.132, 0.443, ivory, Ink.shine, 0, 0, 0.226 + j * 1.938);
      for (let i = 0; i < 14; i++) {
        const a = (TAU * i) / 14;
        k.box(22 + 3.199 * sin(a), y + 3.199 * cos(a), 0.772, 0.184, 0.371, 0.146, ivory, Ink.luminous, 0, 0, -a);
      }
    }
    k.oval(22, 19.936, 1.081, 1.011, 1.049, 0.973, scarlet, Ink.neon, 9, 6);
    k.box(0, 20, -5.354, 46.27, 27.276, 0.489, ink, Ink.grille);
    k.local(0, 18.546, -5.614, PI, () => k.front(0, 0, 0, 41.116, 23.198, 0x714456, Ink.testCard));
  });
  for (const d of [-1, 1]) s.wall(curtain - 1.939, z0 + 20.421 * d, 3.646, 4.636);
  s.light(curtain + 6.231, 5.84, z0, 25.734, mist, 7.056, 0.276);
  s.flush();
}
function seat(k: Kit) {
  k.box(0, 0.139, 0, 1.52, 0.461, 1.341, iron, Ink.bark);
  k.oval(0, 0.393, 0.121, 1.679, 0.52, 1.252, leather, Ink.damask, 10, 6, 0, 0, 0, 0.364);
  k.oval(0, 0.922, -0.51, 1.711, 1.573, 0.481, wine, Ink.damask, 10, 7, -0.146, 0, 0, 0.433);
  k.oval(0, 1.384, -0.277, 1.207, 0.588, 0.273, leather, Ink.damask, 10, 6, -0.167, 0, 0, 0.367);
  for (const d of [-1, 1]) {
    k.box(0.899 * d, 0.559, 0.037, 0.156, 0.633, 1.441, wood, Ink.bark);
    k.box(0.899 * d, 0.867, 0.011, 0.241, 0.164, 1.528, leather, Ink.lacquer);
    k.box(0.881 * d, 0.622, -0.719, 0.136, 0.064, 0.086, 0xff7947, Ink.neon);
  }
}
function sedan(k: Kit, paint: number) {
  k.oval(0, 0.347, 0, 2.653, 1.16, 5.989, paint, Ink.lacquer, 12, 6, 0, 0, 0, 0.32);
  k.oval(0, 1.113, -0.329, 2.292, 1.261, 3.224, iron, Ink.glass, 10, 6, 0, 0, 0, 0.391);
  k.oval(0, 1.708, -0.424, 2.244, 0.246, 2.46, paint, Ink.lacquer, 9, 5, 0, 0, 0, 0.426);
  for (const d of [-1, 1]) {
    k.box(0, 0.298, 2.979 * d, 2.698, 0.172, 0.229, 0xb68b7b, Ink.shine);
    k.box(0, 0.648, 2.934 * d, 1.511, 0.446, 0.123, iron, Ink.grille);
    k.box(0.95 * d, 0.638, -2.926, 0.463, 0.258, 0.112, scarlet, Ink.neon);
    k.rod([0.959 * d, 0.666, 2.861], [0.959 * d, 0.666, 3.013], 0.211, ivory, Ink.neon, 9);
    k.box(1.148 * d, 1.173, -0.231, 0.087, 0.763, 0.09, paint, Ink.lacquer);
    for (const j of [-1, 1]) {
      k.rod([1.19 * d, 0.11, 1.997 * j], [1.359 * d, 0.11, 1.997 * j], 0.492, ink, Ink.lacquer, 12);
      k.rod([1.359 * d, 0.11, 1.997 * j], [1.389 * d, 0.11, 1.997 * j], 0.312, iron, Ink.shine, 12);
      k.rod(
        [1.116 * d, 0.919, -0.389 + j * 1.494],
        [1.034 * d, 1.684, -0.389 + j * 1.074],
        0.051,
        paint,
        Ink.lacquer,
        6,
      );
    }
  }
  k.box(0, 0.648, -3.021, 0.814, 0.229, 0.072, ivory, Ink.luminous);
}
function stalls(s: Stage) {
  const plush: T.Matrix4[] = [],
    vehicles: T.Matrix4[][] = [[], []],
    sides: T.Matrix4[] = [];
  for (const side of [-1, 1]) {
    for (let j = 0; j < 7; j++) {
      const x = -169 + 9.476 * j;
      const n = j === 3 ? 2 : 5;
      for (let i = 0; i < n; i++) {
        const z = z0 + side * (4.461 + i * 2.041);
        plush.push(pose(x, 0, z, -PI / 2));
      }
      s.wall(x, z0 + side * (4.461 + (n - 1) * 1.022), 1.412, 2.043 * n);
      const line = 12.318 + side * (x + 164) * 0.051;
      const cars = side > 0 && j === 5 ? 0 : 3;
      for (let q = 0; q < cars; q++) {
        const z = z0 + side * (line + 8.316 + q * 5.717);
        const yaw = -PI / 2 + 0.041 * cos(j * 3 + q);
        vehicles[(q + j) % 2].push(pose(x, -0.19 + s.rng() * 0.176, z, yaw));
        s.wall(x, z, 2.674, 5.93, yaw);
        if (!q) s.light(x + 2.971, 0.719, z, 5.416, scarlet, 1.796);
      }
      sides.push(pose(x - 0.418, 0, z0 + 2.348 * side, -PI / 2));
      s.post(x - 0.418, z0 + 2.348 * side, 0.186);
    }
  }
  s.copies(seat, plush);
  vehicles.forEach((m, i) => s.copies((k) => sedan(k, i ? 0x872c37 : 0x195062), m));
  s.copies((k) => {
    k.post(0, -0.139, 0, 0.057, 1.611, ink, Ink.shine, 6);
    k.box(0, 1.318, 0, 0.362, 0.592, 0.229, wood, Ink.bark);
    k.front(0, 1.319, 0.128, 0.291, 0.47, ink, Ink.grille);
    k.box(0, 1.637, 0, 0.381, 0.063, 0.253, scarlet, Ink.neon);
  }, sides);
  const k = s.k;
  for (const d of [-1, 1]) {
    k.box(-140, 0.061, z0 + 1.842 * d, 74.111, 0.164, 0.114, wine, Ink.lacquer);
    k.box(-140, 0.152, z0 + 1.842 * d, 74.111, 0.052, 0.054, scarlet, Ink.neon);
    for (let j = 0; j < 12; j++) k.box(-171 + 5.73 * j, 0.184, z0 + 1.842 * d, 0.51, 0.056, 0.171, butter, Ink.neon);
    cable(k, [curtain - 3, 29, z0 + 25.519 * d], [-158, -0.024, z0 + 37.32 * d], 10.555, 0.178, ink);
    cable(k, [curtain - 3, 15, z0 + 25.419 * d], [-164, -0.121, z0 + 41.831 * d], 6.517, 0.113, ink);
  }
  s.flush();
}

function projection(s: Stage) {
  const cast = s.group(0, 0, 0);
  cast.visible = false;
  const camera = new T.PerspectiveCamera(41, 4 / 3, 0.057, 112);
  camera.layers.enable(1);
  const feed = (s.feed = { camera, cast, mix: 0 });
  const performer = s.group(0, 0, 0, 0, cast);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.post(0, 0.623, 0, 0.363, 0.848, 0xed9c29, Ink.luminous, 14, 0.239);
      k.post(0, 0.643, 0, 0.366, 0.063, 0xfff5bd, Ink.neon, 14);
      k.oval(0, 1.618, 0, 0.77, 0.823, 0.731, butter, Ink.luminous, 16, 10);
      k.oval(0, 1.603, 0.178, 0.658, 0.632, 0.507, ink, Ink.black, 12, 8);
      k.oval(0, 1.593, 0.424, 0.428, 0.203, 0.126, ivory, Ink.neon, 12, 8);
      k.oval(0, 1.601, 0.475, 0.103, 0.159, 0.049, ink, Ink.black, 9, 6);
    },
    0,
    performer,
  );
  const limbs = [-1, 1].map((d) => {
    const arm = s.draw(
      d * 0.222,
      1.366,
      0,
      (k) => {
        k.rod([0, 0, 0], [d * 0.126, -0.589, 0], 0.127, butter, Ink.luminous, 7, 0.092);
        k.oval(d * 0.126, -0.659, 0, 0.177, 0.214, 0.186, ink, Ink.lacquer);
      },
      0,
      performer,
    );
    const leg = s.draw(
      0.132 * d,
      0.724,
      0,
      (k) => {
        k.post(0, -0.628, 0, 0.108, 0.661, ink, Ink.black, 7);
        k.oval(0, -0.627, 0.074, 0.233, 0.208, 0.394, iron, Ink.lacquer);
      },
      0,
      performer,
    );
    return { arm, leg, d };
  });
  const viewers = Array.from({ length: 7 }, (_, i) =>
    s.draw(
      0,
      0,
      0,
      (k) => {
        const h = 1.773 + sin(i * 21.313) * 0.429;
        k.post(0, 0, 0, 0.441, h, 0x171334, Ink.black, 8, 0.167);
        k.oval(0, h + 0.214, 0, 0.746, 1.102, 0.677, ink, Ink.black, 12, 8);
        for (const side of [-1, 1]) k.oval(0.139 * side, h + 0.247, 0.329, 0.09, 0.18, 0.087, 0xff8b4e, Ink.neon, 8, 4);
      },
      0,
      cast,
    ),
  );
  const sound = s.hum(-144, z0, 76, 29, "hum", 0.66);
  const noise = s.hum(-175, z0, 53, 48, "hiss", 0.623);
  const halo = s.light(-148, 1.35, z0, 8.857, mist, 0);
  let roll = 0;
  s.each((a) => {
    const p = a.p,
      dist = hypot(p.x - curtain, p.z - z0);
    const show = fade(144, 101, dist) * fade(-184, -176, p.x) * fade(48, 18, p.y);
    if (show === 0) {
      feed.mix = 0;
      halo.gain = 0;
      return;
    }
    const gain = fade(98, 52, dist);
    const q = clamp(p.z - z0, -38, 38);
    const blink = fade(0.901, 0.999, sin(a.t * 1.321 + sin(0.167 * a.t)));
    roll = blend(roll, a.move < 0.009 ? 1 : 0, 0.526, a.dt);
    noise.gain = 0.378 + 0.347 * blink;
    sound.gain = 0.528 + roll * 0.376;
    halo.x = p.x;
    halo.z = p.z;
    halo.gain = 0.784 * gain;
    performer.position.set(p.x, p.y - 1.617, p.z);
    performer.rotation.y = PI - p.yaw;
    for (const { arm, leg, d } of limbs) {
      leg.rotation.x = 0.631 * d * sin(p.step * 0.5) * min(1, p.pace / 4);
      arm.rotation.x = -leg.rotation.x * 0.864;
    }
    const reach = 4.283 + roll * 1.222;
    const lens = max(curtain + 3.188, p.x - reach);
    camera.position.set(lens, 3.226 + 0.413 * cos(a.t * 0.273), z0 + q * 0.894 + 0.423 * sin(a.t * 0.414));
    camera.lookAt(p.x, 1.165, p.z);
    camera.fov = 41 - 8 * a.focus + 7 * roll;
    camera.updateProjectionMatrix();
    viewers.forEach((o, i) => {
      const u = i - 3;
      const drift = 1.064 + 0.252 * abs(u) + 0.132 * sin(4 * i + a.t);
      const d = drift + roll * 0.437;
      o.position.set(p.x + 1.819 + d - roll * 1.078, 0.027, p.z + u * (0.834 + 0.193 * cos(i * 2.469)));
      o.rotation.y = -PI / 2 + 0.219 * u;
      o.scale.y = 1.151 + 0.222 * sin(i * 2.13 + a.t * 0.637) + 0.517 * roll;
    });
    feed.mix = show * (0.926 - 0.314 * blink + 0.052 * a.focus);
  });
}
export function doubleFeature(s: Stage) {
  screen(s);
  stalls(s);
  projection(s);
}
