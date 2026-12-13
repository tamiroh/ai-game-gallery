import { Ink, type Stage } from "./stage";
import { ink, ivory, label } from "./relics";
import { TAU } from "../map";

const { PI, sin, cos } = Math;
const peach = 0xff9361,
  aqua = 0x98ffeb;

function vista(s: Stage, seaward: boolean) {
  return s.signs.tile(
    "causeway-" + seaward,
    (c, w, h) => {
      const sky = c.createLinearGradient(0, 0, 0, h);
      const colors = seaward
        ? ["#113b68", "#ff8564", "#ffc376", "#5d3e73", "#193353"]
        : ["#1c0e48", "#922b64", "#ff8b6e", "#531747", "#160936"];
      colors.forEach((col, i) => sky.addColorStop([0, 0.417, 0.592, 0.704, 1][i], col));
      c.fillStyle = sky;
      c.fillRect(0, 0, w, h);
      c.fillStyle = seaward ? "#fff395" : "#ffae56";
      c.beginPath();
      c.arc(171, 85, seaward ? 46 : 25, 0, TAU);
      c.fill();
      c.strokeStyle = "#351335";
      c.fillStyle = "#351335";
      if (seaward) {
        c.lineWidth = 3;
        c.beginPath();
        c.arc(107, 80, 58, 0, TAU);
        c.moveTo(84, 152);
        c.lineTo(107, 80);
        c.lineTo(130, 152);
        c.stroke();
        c.lineWidth = 1.4;
        c.beginPath();
        for (let i = 0; i < 16; i++) {
          const x = 107 + 58 * sin((i * PI) / 8),
            y = 80 + 58 * cos((i * PI) / 8);
          c.moveTo(107, 80);
          c.lineTo(x, y);
          c.fillRect(x - 5, y - 2, 10, 9);
        }
        c.stroke();
      } else {
        for (let i = 0; i < 2; i++) {
          c.beginPath();
          c.moveTo(87 + i * 41, 70);
          c.lineTo(97 + i * 64, 22);
          c.lineTo(126 + i * 41, 70);
          c.fill();
        }
        c.beginPath();
        c.ellipse(128, 98, 55, 51, 0, 0, TAU);
        c.fill();
        for (const d of [-1, 1]) {
          c.fillStyle = "#ffc44b";
          c.beginPath();
          c.ellipse(128 + 25 * d, 92, 11, 13, 0, 0, TAU);
          c.fill();
          c.fillStyle = "#361640";
          c.fillRect(126 + 25 * d, 79, 4, 26);
        }
      }
      for (let i = 0; i < 20; i++) {
        const x = i * 14 - 8,
          top = 149 - 43 * Math.abs(cos(i * 0.328)) ** 4 - 16 * sin(i * 3.69) ** 2;
        c.fillStyle = "#261a38";
        c.fillRect(x, top, 15, 153 - top);
        c.fillStyle = "#ffbc6d";
        c.fillRect(x + 3, top + 3, 6, 3);
      }
      const mirror = document.createElement("canvas");
      mirror.width = w;
      mirror.height = h;
      const { e, f } = c.getTransform();
      mirror.getContext("2d")!.drawImage(c.canvas, e, f, w, h, 0, 0, w, h);
      for (let i = 0; i < 28; i++) {
        const y = 154 + i * 4;
        c.drawImage(mirror, 3, 146 - i * 5, w - 6, 5, 5 * cos(i * 3.7), y, w, 4);
        c.fillStyle = "rgba(40,19,50,.45)";
        c.fillRect(0, y, w, 4);
      }
    },
    "billboard",
  );
}

export function passage(s: Stage, x: number, z: number, yaw: number, from: string) {
  const k = s.k;
  const seaward = s.reel === "market",
    tint = seaward ? peach : aqua;
  const target = seaward ? "lowtide" : "market";
  const sign = seaward
    ? label(s, "LOW TIDE", "S E A   L I N E", ink, tint, 4, true)
    : label(s, "NIGHT MARKET", "C A T   L I N E", ink, tint, 4, true);
  const tile = vista(s, seaward);
  const bottom = s.floor(x, z, 0);
  k.local(x, bottom, z, yaw, () => {
    for (const side of [-1, 1]) {
      k.local(0, 0, 0, side < 0 ? PI : 0, () => {
        k.front(0, 2, 0.015, 5.5, 4.16, 0xffffff, tile);
        k.front(0, 4.48, 0.289, 4.67, 1.091, 0xffffff, sign);
        for (const d of [-1, 1]) {
          k.box(2.14 * d, 2.07, 1.05, 0.26, 4.18, 2.12, 0x3e3351, Ink.bricks);
          k.box(1.977 * d, 1.918, 2.129, 0.084, 3.791, 0.093, tint, Ink.neon);
          k.box(1.84 * d, 3.731, 2.117, 0.546, 0.081, 0.115, tint, Ink.neon, 0, 0, (d * -PI) / 4);
          k.flat(d * 1.936, 0.027, 2.23, 0.101, 4.066, tint, Ink.luminous);
        }
        k.box(0, 4.124, 1.154, 4.79, 0.351, 2.236, 0x862e46, Ink.grille);
        k.box(0, 3.919, 2.122, 3.423, 0.089, 0.113, tint, Ink.neon);
        for (let j = 0; j < 4; j++) {
          k.box(0, 3.928, j * 0.566, 3.991, 0.094, 0.138, ivory, Ink.luminous);
        }
      });
    }
    k.box(0, 4.483, 0, 4.942, 1.259, 0.538, ink, Ink.lacquer);
    k.box(0, 5.162, 0, 5.256, 0.157, 1.148, 0x98253a, Ink.grille);
    for (let i = -4; i <= 4; i++) k.post(i * 0.548, 5.204, 0, 0.09, 0.209, tint, Ink.neon);
  });
  const u = sin(yaw),
    v = cos(yaw);
  for (const d of [-1, 1]) {
    s.wall(x + 2.144 * v * d, z - 2.144 * u * d, 0.271, 4.32, yaw);
    s.light(x + 2 * u * d, 2.314, z + 2 * v * d, 8.949, tint, 2.617);
  }
  s.hum(x, z, 16, seaward ? 57 : 58, "tube", 0.681);
  s.door(x, z, 2.32, target, from, (a) => !s.seated && Math.abs((a.p.x - x) * u + (a.p.z - z) * v) < 1.036);
  s.arrival(from, x + u * 5.37, z + v * 5.37, yaw + PI, 0.1);
}
