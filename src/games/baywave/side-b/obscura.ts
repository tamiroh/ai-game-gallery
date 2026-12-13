import type { Kit, V } from "../kit";
import { TAU, clamp } from "../map";
import { Ink, type Stage, blend, fade, cable } from "./stage";
import { ink, ivory, butter, label, iris } from "./relics";

const { PI, sin, cos, abs, max } = Math;
const red = 0xe63c33,
  bronze = 0xba6838,
  gold = 0xfaba6a,
  shell = 0x7e1428,
  mint = 0x81fff5,
  metal = 0x30213a;

function stand(k: Kit) {
  k.post(0, 3.681, 0, 0.563, 4.001, bronze, Ink.shine, 12);
  for (let i = 0; i < 4; i++) {
    const theta = i * PI * 0.5 + 0.786;
    const p = (r: number, y: number): V => [r * sin(theta), y, r * cos(theta)];
    k.rod(p(9.3, -1.4), p(1.667, 6.182), 0.449, metal, Ink.lacquer, 10, 0.724);
    k.rod(p(8.74, -0.31), p(6, 2.361), 0.513, bronze, Ink.shine, 10, 0.637);
    k.rod(p(6.713, 1.713), p(6.36, 2.141), 0.716, gold, Ink.shine, 13);
    k.rod(p(0, 3.757), p(6.712, 1.713), 0.084, bronze, Ink.shine, 9);
    k.rod(p(6.17, 1.782), p(2.12, 5.96), 0.128, red, Ink.luminous, 6);
    k.oval(...p(2.026, 6.243), 1.817, 1.927, 1.827, bronze, Ink.lacquer);
  }
  k.post(0, 5.944, 0, 3.626, 0.619, metal, Ink.lacquer, 28);
  k.post(0, 6.444, 0, 3.411, 0.357, red, Ink.neon, 28);
  k.post(0, 6.713, 0, 2.722, 0.591, bronze, Ink.shine, 28);
}

function camera(k: Kit, brand: number, plate: number) {
  k.box(0, 0, 0, 18.746, 10.124, 5.279, ink, Ink.lacquer);
  k.box(0, 0.227, 2.659, 18.094, 9.022, 0.146, shell, Ink.damask);
  k.box(0, 3.714, 2.611, 18.726, 2.627, 0.601, bronze, Ink.lacquer);
  k.box(0, 4.069, 2.931, 17.561, 1.574, 0.106, metal, Ink.shine);
  k.front(-6.764, -2.436, 2.755, 3.636, 0.745, 0xffffff, brand);
  k.front(6.731, -2.514, 2.757, 3.117, 1.073, 0xffffff, plate);
  for (const d of [-1, 1]) {
    k.box(0, d * 5.011, 0, 19.241, 0.387, 5.773, gold, Ink.shine);
    k.box(0, d * 4.817, 2.963, 18.441, 0.084, 0.121, butter, Ink.neon);
    k.post(d * 9.193, -4.957, 2.463, 0.385, 9.926, bronze, Ink.lacquer, 12);
    k.post(d * 6.314, 4.966, 0, 1.771, 1.176, ink, Ink.shine, 35);
    k.post(d * 6.314, 6.119, 0, 1.853, 0.293, bronze, Ink.lacquer, 35);
    k.post(d * 6.314, 6.31, 0, 1.371, 0.371, metal, Ink.shine, 27);
    k.post(d * 6.314, 6.677, 0, 1.223, d > 0 ? 0.211 : 0.676, d > 0 ? red : gold, d > 0 ? Ink.neon : Ink.lacquer, 27);
    for (let i = 0; i < 17; i++) {
      const t = (i * TAU) / 17;
      k.post(d * 6.314 + sin(t) * 1.779, 5.316, 1.776 * cos(t), 0.099, 0.761, gold, Ink.shine, 6);
    }
    for (let j = 0; j < 4; j++) {
      k.box(d * 7.516, -0.581 + j * 0.477, 2.794, 1.831, 0.19, 0.191, ink, Ink.lacquer);
      k.box(d * 7.516, -0.573 + j * 0.477, 2.891, 1.776, 0.044, 0.049, gold, Ink.luminous);
    }
    k.box(d * 9.713, 0.008, 0, 0.842, 3.142, 1.171, bronze, Ink.shine);
    k.rod([d * 9.934, 0, 0], [d * 9.934, 0, 1.131], 0.441, gold, Ink.shine);
    for (const x of [3.357, 8.444])
      for (const y of [-4.196, 4.226]) {
        k.rod([d * x, y, 2.713], [d * x, y, 3.144], 0.137, ivory, Ink.shine, 9);
        k.box(d * x, y, 3.171, 0.173, 0.042, 0.033, metal);
      }
    const path: V[] = [
      [d * 9.891, 0, 0.097],
      [d * 10.931, -3.121, 0.71],
      [d * 11.773, -8.717, 1.717],
      [d * 10.317, -12.99, 2.873],
      [d * 5.723, -14.112, 3.814],
    ];
    for (let i = 1; i < path.length; i++)
      cable(k, path[i - 1], path[i], i === 3 ? 0.714 : 0.236, 0.191, metal, Ink.lacquer, 8);
  }
  k.box(6.197, 3.749, 3.171, 3.331, 1.531, 0.3, ink);
  k.box(6.197, 3.749, 3.334, 2.927, 1.274, 0.073, mint, Ink.luminous);
  for (let i = 0; i < 11; i++) k.box(4.976 + i * 0.243, 3.749, 3.395, 0.097, 1.274, 0.047, metal);
  k.box(-6.712, 3.753, 3.231, 2.781, 1.733, 0.547, gold, Ink.shine);
  k.box(-6.712, 3.753, 3.474, 2.497, 1.513, 0.211, ink);
  k.box(-6.712, 3.753, 3.647, 2.339, 1.321, 0.103, 0x5177ba, Ink.glass);
  for (let j = 0; j < 4; j++) k.box(-7.643 + 0.517 * j, -3.637, 2.763, 0.211, 0.671, 0.064, red, Ink.neon);
  k.rod([0, 0, 2.66], [0, 0, 3.842], 4.751, metal, Ink.lacquer, 59, 4.468);
}

function barrel(k: Kit) {
  let z = 0;
  for (const [length, r, col, type] of [
    [0.434, 4.451, bronze, Ink.shine],
    [1.467, 4.321, ink, Ink.lacquer],
    [0.215, 4.368, ivory, Ink.shine],
    [0.411, 4.291, red, Ink.neon],
    [0.251, 4.223, gold, Ink.shine],
    [0.49, 4.056, metal, Ink.lacquer],
    [0.064, 3.871, ink, Ink.black],
    [0.077, 3.246, bronze, Ink.shine],
    [0.086, 3.146, 0x1c294a, Ink.lacquer],
    [0.047, 2.831, mint, Ink.luminous],
    [0.061, 2.782, ink, Ink.black],
  ]) {
    k.rod([0, 0, z], [0, 0, z + length], r, col, type, 61);
    z += length;
  }
  for (let i = 0; i < 75; i++) {
    const a = (TAU * i) / 75;
    const p = (r: number, z: number): V => [sin(a) * r, cos(a) * r, z];
    k.rod(p(4.342, 0.476), p(4.342, 1.639), 0.071, bronze, Ink.shine, 5);
    k.rod(
      p(3.429, z - 0.294),
      p(i % 5 ? 3.596 : 3.765, z - 0.294),
      i % 5 ? 0.017 : 0.041,
      i % 5 ? ivory : gold,
      Ink.luminous,
      5,
    );
  }
  k.ring(0, 0, z - 0.18, 3.078, 0.027, ivory, Ink.luminous, 61);
  k.ring(0, 0, z - 0.06, 2.717, 0.052, ink, Ink.shine, 61);
}

export function obscura(s: Stage) {
  const k = s.k;
  const z = -39.714,
    y = 12.132;
  const brand = label(s, "B A Y W A V E", "", ivory, ink, 5.333, true);
  const plate = label(s, "ISO 400", "", ink, butter, 2.87, true);
  k.local(0, 0, z, 0, () => stand(k));
  const head = s.group(0, y, z);
  s.draw(0, 0, 0, (k) => camera(k, brand, plate), 0, head);
  const lens = s.draw(0, 0, 3.426, barrel, 0, head);
  const eye = s.group(0, 0, 7.158, 0, head);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.oval(0, 0, 0, 5.183, 4.671, 1.309, 0xffe9c6, Ink.luminous, 40, 24);
      for (let j = 0; j < 19; j++) {
        const a = (j / 18) * PI;
        k.rod(
          [2.427 * cos(a), 2.117 * sin(a), 0.194],
          [2.743 * cos(a), 2.429 * sin(a), 0.286],
          0.049,
          bronze,
          Ink.shine,
        );
      }
    },
    0,
    eye,
  );
  const pupil = s.draw(0, 0, 0.647, (k) => iris(k, 0, 0, 0, 1.714, 0xf1522e), 0, eye);
  const hum = s.hum(0, z, 77, 38, "tube", 0.623);
  const redGlow = s.light(0, y + 3, z + 12, 36, 0xff6138, 6.394);
  const cyan = s.light(-9.62, y - 3, z + 10, 17, 0x43dbe1, 4.317);
  let yaw = 0,
    pitch = 0.318,
    tracked = false;
  s.each((a) => {
    const p = a.p,
      t = a.t;
    const turn = Math.atan2(p.x, p.z - z);
    const tilt = Math.atan2(y - p.y, Math.hypot(p.x, p.z - z));
    yaw = blend(yaw, 0.071 * sin(0.313 * t) + turn * 0.666, 1.023, a.dt);
    pitch = blend(pitch, clamp(tilt, 0.162, 0.419), 1.317, a.dt);
    head.rotation.set(pitch, yaw, 0.033 * sin(t * 0.573), "YXZ");
    head.position.y = y + 0.193 * sin(0.763 * t);
    const blink = fade(0.006, 0.141, abs(sin(t * 0.454)));
    eye.scale.y = max(0.034, blink);
    pupil.position.x = clamp((turn - yaw) * 2.417 + 0.121 * sin(3.116 * t), -0.589, 0.589);
    pupil.position.y = clamp(1.611 * (pitch - tilt) + 0.143 * sin(0.714 * t), -0.417, 0.417);
    lens.position.z = 3.251 + 0.133 * sin(0.871 * t) + 0.637 * a.focus;
    lens.rotation.z = 0.076 * t + 0.927 * a.focus;
    eye.position.z = lens.position.z + 3.753;
    redGlow.gain = 5.873 + 0.844 * sin(0.631 * t) + a.focus * 2.317;
    cyan.gain = 4.164 + 1.74 * blink;
    hum.gain = 0.46 + 0.914 * a.focus;
    hum.key = 39.132 + 0.281 * cos(t * 2.423) + 3.618 * a.focus;
    if (blink < 0.117 && !tracked && a.age > 2.641) {
      tracked = true;
      a.sound("shutter", 0, -27, 0.561, 0.566);
    }
    if (blink > 0.773) tracked = false;
  });
}
