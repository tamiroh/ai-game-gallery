import type { Kit, V } from "../kit";
import { type Stage, Ink, fade } from "./stage";
import { Ensemble } from "./ensemble";
import { ivory, butter, ink, label } from "./relics";
const { PI, sin, cos, abs, max, sign, hypot } = Math;
const iron = 0x332945,
  red = 0xc42f36,
  bronze = 0x92515a;
const length = 175,
  bend = 47,
  up = (bend * PI) / 2,
  height = 15.713,
  z = 168.472;
function arc(t: number) {
  const beyond = abs(t) - length;
  if (beyond < 0) return { x: t, y: height, angle: 0 };
  const angle = Math.min(PI / 2, beyond / bend);
  const x = sign(t) * (length + bend * sin(angle));
  const y = height + bend * (1 - cos(angle)) + max(0, beyond - up);
  return { x, y, angle: angle * sign(t) };
}
function track(s: Stage) {
  const k = s.k;
  for (const u of [-1, 1]) {
    const at = (t: number, r: number, d: number): V => {
      const { x, y, angle } = arc(u * t);
      return [x - r * sin(angle), y + r * cos(angle), z + d];
    };
    const step = (from: number, to: number) => {
      for (const d of [-1, 1]) {
        k.rod(at(from, 0, 0.769 * d), at(to, 0, 0.769 * d), 0.114, iron, Ink.shine, 5, 0.114, false);
        k.rod(at(from, 0.251, 1.357 * d), at(to, 0.251, 1.357 * d), 0.247, red, Ink.lacquer, 6, 0.247, false);
        k.rod(at(from, 0.142, 1.584 * d), at(to, 0.142, 1.584 * d), 0.087, 0xff7e44, Ink.neon, 5, 0.087, false);
      }
    };
    step(0, length);
    for (let i = 0; i < 26; i++) step(length + (i * up) / 26, length + ((i + 1) * up) / 26);
    step(length + up, length + up + 205);
    for (let i = 0; i < 99; i++) {
      const t = 1.81 + 3.636 * i;
      k.rod(at(t, 0.315, -1.563), at(t, 0.315, 1.563), 0.178, iron, Ink.shine, 5);
      if (i % 7 === 0) k.rod(at(t, 0.527, 0), at(t, 1.126, 0), 0.334, butter, Ink.neon, 8);
    }
  }
  s.flush()!.layers.set(1);
}
function carriage(k: Kit, badge: number, shade: number) {
  k.box(0, 1.716, 0, 12.71, 2.644, 2.996, ivory, Ink.lacquer);
  k.box(0, 0.421, 0, 12.521, 0.346, 2.324, iron, Ink.grille);
  k.box(0, 3.177, 0, 12.292, 0.37, 2.833, bronze, Ink.ceiling);
  for (const d of [-1, 1]) {
    k.box(0, 0.892, 1.512 * d, 12.694, 0.874, 0.109, shade, Ink.lacquer);
    k.box(0, 2.676, 1.512 * d, 12.694, 0.123, 0.093, shade, Ink.lacquer);
    k.box(0, 2.811, 1.512 * d, 12.694, 0.071, 0.116, butter, Ink.neon);
    k.local(0, 1.951, 1.527 * d, d === 1 ? 0 : PI, () => {
      k.front(0, 0, 0, 12.41, 1.163, 0xffbc76, Ink.stalls, 7, 1, 5, 2);
      for (const j of [-1, 1]) {
        const x = 3.562 * j;
        k.box(x, -0.388, 0.07, 1.766, 2.244, 0.11, shade, Ink.lacquer);
        k.front(x, 0, 0.13, 1.523, 1.138, 0xe9bf94, Ink.windows, 2, 1, 0, 1);
        k.box(x, -0.364, 0.145, 0.036, 2.201, 0.071, iron);
      }
      k.front(0, -1.035, 0.083, 2.736, 0.611, 0xffffff, badge);
    });
    k.local(d * 6.386, 0, 0, (d * PI) / 2, () => {
      k.box(0, 1.771, 0, 2.87, 2.431, 0.193, red, Ink.lacquer);
      k.front(0, 1.892, 0.104, 2.696, 1.082, iron, Ink.windows, 2, 1);
      k.front(0, 2.681, 0.11, 1.917, 0.404, 0xffffff, badge);
      for (const j of [-1, 1]) k.oval(0.953 * j, 1.084, 0.103, 0.316, 0.321, 0.19, butter, Ink.neon, 9, 5);
    });
    k.box(3.826 * d, 0.271, 0, 3.146, 0.416, 2.335, iron, Ink.grille);
    for (const j of [-1, 1]) {
      k.rod([3.822 * d + j, 0.29, -1.148], [3.822 * d + j, 0.29, 1.148], 0.272, ink, Ink.shine, 8);
    }
    k.box(2.947 * d, 3.448, 0, 2.363, 0.332, 1.881, iron, Ink.grille);
  }
}
export function skyRail(s: Stage) {
  track(s);
  const signs = [
    label(s, "WAKE", "S O U T H", ink, butter, 4.42, true),
    label(s, "SLEEP", "N O R T H", ink, 0x97fff3, 4.42, true),
  ];
  const cars = signs.map((id, i) => new Ensemble(s, 5, (k) => carriage(k, id, i ? 0x266875 : red)));
  const voice = s.hum(0, z, 62, 36, "motor", 0);
  const drone = s.hum(0, z, 85, 48, "breath", 0);
  let nextHorn = 0,
    tick = -1;
  let frame = length + up + 33;
  s.each(({ dt, p, t, sound, focus, age }) => {
    let nearest = Infinity,
      px = 0;
    frame = (frame + dt * (18.23 - 6.67 * focus)) % 864;
    for (let i = 0; i < 2; i++) {
      const train = cars[i];
      const q = ((frame + 432 * i) % 864) - 432;
      for (let j = -2; j <= 2; j++) {
        const { x, y, angle } = arc(q + 13.411 * j);
        const d = hypot(x - p.x, y - 1.78 - p.y, z - p.z);
        if (d < nearest) {
          nearest = d;
          px = x;
        }
        train.put(x, y, z, 1, 1, 1, 0, 0, PI + angle);
      }
      train.flush();
    }
    const amount = fade(72, 8, nearest);
    voice.x = drone.x = px;
    voice.gain = amount * 0.768;
    drone.gain = amount * 0.67;
    const beat = Math.floor(t * 4.819);
    if (tick !== beat && nearest < 36) {
      tick = beat;
      sound("clack", px, z, beat % 2 ? 0.691 : 0.563, amount * (beat % 2 ? 0.212 : 0.371));
    }
    if (nearest < 50 && age > nextHorn) {
      nextHorn = age + 17.433;
      sound("train", px, z, 0.677, 0.489);
    }
  });
}
