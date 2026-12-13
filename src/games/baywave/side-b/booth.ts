import { Ink, type Stage, fade, blend } from "./stage";
import { label, iris, ivory, ink } from "./relics";
import { gold } from "./postage";
import { dist } from "../map";

const { sin, cos, PI } = Math;
const coral = 0xe4383c,
  cream = 0xffdeb0,
  shell = 0x641a37,
  metal = 0x214153;

export function photomat(s: Stage, x: number, z: number, yaw: number) {
  const k = s.k;
  const y = s.floor(x, z, 0);
  const lettering = label(s, "PHOTO", "32    •    DARKROOM", ink, cream, 3.8, true);
  const card = label(s, "1  MIN", "", cream, ink, 2.52, true);
  const preview = s.signs.tile(
    "contact",
    (c, w, h) => {
      c.fillStyle = "#e7d7af";
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) {
        c.fillStyle = i % 2 ? "#60273f" : "#22162a";
        c.fillRect(13, 4 + i * 63, 230, 59);
        c.fillStyle = i === 3 ? "#ffe0cc" : "#ffc365";
        c.beginPath();
        c.ellipse(122, 31 + i * 63, 79, 14, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#250f25";
        c.beginPath();
        c.ellipse(109 + 17 * sin(i * 1.63), 31 + i * 63, 29, i === 2 ? 3 : 11, 0, 0, Math.PI * 2);
        c.fill();
      }
    },
    "billboard",
  );
  k.local(x, y, z, yaw, () => {
    k.box(0, 0.071, 0, 2.721, 0.142, 1.726, ink, Ink.lacquer);
    k.box(0, 0.156, 0, 2.601, 0.056, 1.648, cream, Ink.lacquer);
    k.box(0, 1.513, -0.667, 2.686, 2.893, 0.217, coral, Ink.lacquer);
    k.box(0, 1.48, -0.528, 2.452, 2.542, 0.037, shell, Ink.damask);
    for (const d of [-1, 1]) {
      k.box(1.281 * d, 1.538, 0, 0.115, 2.884, 1.531, coral, Ink.lacquer);
      k.box(1.283 * d, 1.536, 0.763, 0.097, 2.871, 0.084, gold, Ink.shine);
      k.local(1.347 * d, 1.612, 0, d * PI * 0.5, () => {
        k.front(0, 0.003, 0, 1.397, 2.612, shell, Ink.damask);
        k.front(0, 0.716, 0.014, 1.353, 0.356, 0xffffff, lettering);
        k.front(0.03, -0.367, 0.016, 0.35, 1.417, 0xffffff, preview);
      });
    }
    k.box(0, 2.912, 0, 2.925, 0.671, 1.89, coral, Ink.lacquer);
    k.front(0, 2.909, 0.954, 2.476, 0.611, 0xffffff, lettering);
    k.box(0, 3.277, 0, 2.997, 0.111, 1.947, metal, Ink.shine);
    k.box(0, 2.579, 0, 2.936, 0.059, 1.911, gold, Ink.luminous);
    k.box(-0.821, 1.42, 0, 0.838, 2.471, 1.493, shell, Ink.lacquer);
    k.box(-0.827, 1.929, 0.769, 0.731, 1.027, 0.114, metal, Ink.lacquer);
    k.rod([-0.827, 2, 0.813], [-0.827, 2, 0.971], 0.293, gold, Ink.shine, 27);
    k.rod([-0.827, 2, 0.963], [-0.827, 2, 1.036], 0.257, ink, Ink.lacquer, 27);
    k.ring(-0.827, 2, 1.039, 0.204, 0.012, ivory, Ink.neon);
    k.front(-0.822, 1.093, 0.778, 0.617, 0.261, 0xffffff, card);
    k.box(-0.822, 0.768, 0.77, 0.54, 0.114, 0.132, ink);
    k.front(-0.822, 0.464, 0.838, 0.118, 0.522, 0xffffff, preview);
    k.post(0.436, 0.175, -0.019, 0.091, 0.431, gold, Ink.shine, 13);
    k.post(0.436, 0.572, -0.019, 0.382, 0.162, coral, Ink.lacquer, 23);
    k.box(0.414, 2.511, 0.664, 1.716, 0.044, 0.044, gold, Ink.shine);
    for (const d of [-1, 1])
      for (let j = 0; j < 7; j++)
        k.oval(d * 1.335, 2.664 + 0.081 * j, 0.971, 0.061, 0.063, 0.058, ivory, Ink.neon, 7, 5);
  });
  const plinth = s.group(x, y, z, yaw);
  const eye = s.draw(-0.827, 2, 1.044, (k) => iris(k, 0, 0, 0, 0.137, 0xa1ffee), 0, plinth);
  const cloth = s.draw(
    1.236,
    2.51,
    0.68,
    (k) => {
      k.sheet(
        61,
        8,
        (u, v) => [-1.637 * u, -v * (1.971 + 0.027 * cos(u * 46)), 0.085 * sin(u * 48.33 + 0.33 * v) + 0.021 * v],
        (u, v) => (v > 0.84 && v < 0.93 ? gold : u < 0.937 ? 0xa3123a : 0xed5a38),
        Ink.cloth,
      );
      for (let j = 0; j < 9; j++) k.ring(-0.048 - j * 0.196, -0.063, 0.033, 0.055, 0.012, gold, Ink.shine, 9);
    },
    0,
    plinth,
  );
  const u = sin(yaw),
    v = cos(yaw);
  const door = { x: x + u * 1.151, z: z + v * 1.151 };
  s.wall(x, z, 2.655, 1.595, yaw);
  const glow = s.light(door.x, 2.859, door.z, 7.941, 0xf26b4b, 1.85, 0.071);
  const hum = s.hum(x, z, 8.437, 52, "motor", 0.571);
  let active = false,
    curtain = 1;
  s.door(door.x, door.z, 0.812, "darkroom", undefined, () => !s.seated && !s.flying);
  s.note(
    door.x,
    door.z,
    3.458,
    "Darkroom",
    (a) => {
      a.sound("shutter", x, z, 0.83, 0.93);
      a.cut("darkroom");
    },
    () => !s.seated,
  );
  s.each((a) => {
    const d = dist(door, a.p);
    const open = fade(6.611, 1.317, d);
    curtain = blend(curtain, 1 - 0.654 * open, 3.719, a.dt);
    cloth.scale.x = curtain;
    glow.gain = 2.157 + 1.433 * open;
    hum.gain = 0.443 + 0.263 * open;
    eye.position.x = -0.827 + 0.036 * sin(a.t * 0.734);
    eye.scale.y = 0.796 + 0.2 * cos(a.t * 3.971);
    if (!active && d < 5.22) {
      active = true;
      a.sound("clack", x, z, 2.193, 0.73);
    } else if (d > 8.536) active = false;
  });
}
