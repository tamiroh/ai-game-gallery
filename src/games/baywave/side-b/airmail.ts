import { TAU, dice } from "../map";
import { mail, stamp } from "./postage";
import type { Memory } from "./memory";

type Paper = CanvasRenderingContext2D;
const { PI, sin, cos } = Math;
const ink = "#201933",
  cream = "#ffeece",
  rust = "#ce3c36",
  gold = "#ffc462";

function shape(c: Paper, col: string, ...p: number[]) {
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(p[0], p[1]);
  for (let j = 2; j < p.length; j += 2) c.lineTo(p[j], p[j + 1]);
  c.closePath();
  c.fill();
}
function disc(c: Paper, x: number, y: number, r: number, col: string) {
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fillStyle = col;
  c.fill();
}
function arc(c: Paper, x: number, y: number, r: number, col: string, w: number) {
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.strokeStyle = col;
  c.lineWidth = w;
  c.stroke();
}
function crane(c: Paper, x: number, y: number) {
  c.save();
  c.translate(x, y);
  c.rotate(0.136);
  const coral = "#f34b3e",
    rose = "#ffa366",
    pink = "#fc8b83";
  shape(c, pink, -46, 18, -6, -137, 21, 12);
  shape(c, cream, -51, 5, -6, -137, -12, 29);
  shape(c, coral, -114, -2, -89, -43, -36, 26, -67, 42);
  shape(c, gold, -89, -43, -35, 17, 11, 31, -44, 72, -114, -2);
  shape(c, rose, -6, 28, 193, -94, 55, 47);
  shape(c, cream, -69, 46, 14, 25, 193, -94, 66, 64);
  shape(c, pink, 14, 25, 193, -94, 47, 22);
  shape(c, coral, -60, 57, 39, 54, 177, 13, 68, 82);
  shape(c, cream, -116, -11, -89, -43, -75, -21, -42, 51);
  shape(c, cream, -162, 5, -128, -37, -89, -43, -114, -16, -142, -15);
  disc(c, -109, -28, 4, ink);
  c.restore();
}
function skyline(c: Paper, m: Memory) {
  c.save();
  c.beginPath();
  c.rect(44, 44, 1512, 428);
  c.clip();
  const rnd = dice(1238),
    home = m.returned > 0;
  const dusk = c.createLinearGradient(0, 43, 0, 456);
  dusk.addColorStop(0, home ? "#1e577d" : "#151535");
  dusk.addColorStop(0.41, home ? "#cd5765" : "#443476");
  dusk.addColorStop(0.81, home ? "#faae69" : "#f87169");
  dusk.addColorStop(1, home ? "#ffe78e" : "#ffc66e");
  c.fillStyle = dusk;
  c.fillRect(0, 0, 1600, 480);
  for (let i = 0; i < 242; i++) {
    const x = 44 + 1513 * rnd(),
      y = 44 + 261 * rnd();
    if (x > 415 && x < 1185 && y > 109) continue;
    const r = rnd();
    if (r > 0.917) {
      const t = 5 + 6 * rnd();
      shape(
        c,
        cream,
        x,
        y - t,
        x + 0.17 * t,
        y - 0.16 * t,
        x + t * 0.6,
        y,
        x + 0.17 * t,
        y + t * 0.16,
        x,
        y + t,
        x - t * 0.17,
        y + t * 0.16,
        x - t * 0.58,
        y,
        x - t * 0.17,
        y - 0.16 * t,
      );
    } else disc(c, x, y, 1.91 * r + 0.39, cream);
  }
  disc(c, 281, 239, 157, home ? gold : "#ff9467");
  if (!home) disc(c, 259, 234, 143, ink);
  arc(c, 281, 239, 165, "#ffbe86", 1.6);
  for (let j = 1; j <= 12; j++) {
    const a = (j * PI) / 6;
    disc(c, 281 + 171 * cos(a), 239 + 171 * sin(a), j % 3 ? 2 : 4, cream);
  }
  if (!home) {
    shape(c, gold, 260, 234, 267, 232, 306, 168);
    shape(c, gold, 257, 231, 260, 237, 163, 236);
  }
  for (let i = 0; i < 44; i++) {
    const x = rnd() * 1671 - 74,
      y = 302 + rnd() * 76;
    c.fillStyle = i % 2 ? "#fa926b" : "#ffc778";
    c.globalAlpha = 0.261;
    c.fillRect(x, y, 67 + rnd() * 176, 1 + rnd() * 7);
  }
  c.globalAlpha = 1;
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 54; i++) {
      const x = i * 31 - 13 + rnd() * 9;
      const h = 62 + (0.413 + Math.min(1, Math.abs(x - 800) / 483) ** 3) * rnd() * (118 - j * 27) - j * 18;
      const y = 483 - h,
        w = 22 + rnd() * 36;
      c.fillStyle = ["#ad4f69", "#553769", ink][j];
      c.fillRect(x, y, w, h);
      if (i % 3) c.fillRect(x + 5, y - 9, w * 0.67, 12);
      if (i % 6 === 0) c.fillRect(x + 12, y - 39, 3, 42);
      for (let row = 0; row < 17; row++) {
        for (let k = 0; k < 4; k++) {
          if (rnd() > 0.34) continue;
          c.fillStyle = rnd() > 0.24 ? gold : cream;
          c.fillRect(x + 4 + k * w * 0.213, y + 8 + row * 9, w * 0.127, 4);
        }
      }
    }
  }
  c.save();
  c.translate(237, 257);
  c.rotate(0.041);
  for (const d of [-1, 1]) {
    c.save();
    c.scale(d, 1);
    shape(c, ink, 26, 19, 47, 31, 76, 103, 31, 159, 87, 251, 56, 248, 14, 155, 51, 99);
    disc(c, 67, 98, 15, ink);
    disc(c, 67, 98, 6, rust);
    c.restore();
  }
  shape(c, cream, -37, 43, -23, -69, 23, -69, 37, 43);
  for (let i = 0; i < 3; i++) {
    const u = -49 + 33 * i,
      w = 26 + 3.56 * i;
    shape(c, rust, -w, u + 6, w, u - 14, w + 3, u + 6, -w - 2, u + 27);
  }
  c.fillStyle = ink;
  c.fillRect(-41, 30, 82, 14);
  c.fillRect(-35, -75, 70, 9);
  c.fillRect(-31, -113, 62, 8);
  shape(c, rust, -38, -113, 0, -143, 38, -113);
  c.fillRect(-2, -159, 4, 21);
  for (const d of [-1, 1]) {
    c.fillRect(23 * d - 2, -107, 4, 34);
    shape(c, "#ffcd707c", 14 * d, -89, 222 * d, -138, 197 * d, -64);
  }
  disc(c, 0, -91, 15, gold);
  disc(c, 0, -91, 10, cream);
  c.restore();
  crane(c, 1336, 222);
  c.save();
  c.translate(1493, 307);
  c.scale(0.31, 0.31);
  crane(c, 0, 0);
  c.restore();
  c.textAlign = "center";
  c.fillStyle = gold;
  c.font = "bold 27px monospace";
  c.fillText("H I B I K I     /     S I D E    B", 800, 118);
  c.font = "italic 900 142px Georgia, serif";
  c.fillStyle = "#68253b";
  c.fillText("Night Post", 814, 281, 685);
  c.fillStyle = cream;
  c.fillText("Night Post", 810, 272, 685);
  c.fillStyle = ink;
  c.fillRect(656, 331, 288, 43);
  c.fillStyle = cream;
  c.font = "bold 25px monospace";
  c.fillText(home ? "04:04  •  HOME" : "25:61  •  HIBIKI", 800, 361);
  c.restore();
}

function cancel(c: Paper, x: number, y: number, j: number) {
  c.save();
  c.translate(x, y);
  c.rotate(-0.274);
  c.globalAlpha = 0.823;
  c.fillStyle = ink;
  arc(c, 0, 0, 64, ink, 5);
  arc(c, 0, 0, 55, ink, 2.3);
  c.textAlign = "center";
  c.font = "900 42px Georgia, serif";
  c.fillText("0" + j, 0, 13);
  c.font = "bold 16px Arial, sans-serif";
  c.fillText("POST", 0, -21);
  c.fillText("H B K", 0, 37);
  c.lineWidth = 3.5;
  for (let n = -1; n <= 1; n++) {
    c.beginPath();
    c.moveTo(-199, n * 16);
    c.bezierCurveTo(-163, n * 16 - 21, -118, n * 16 + 21, -67, n * 16);
    c.stroke();
  }
  c.restore();
}

export function airmail(c: Paper, m: Memory) {
  c.save();
  c.fillStyle = cream;
  c.fillRect(0, 0, 1600, 940);
  for (let j = -16; j < 30; j++) {
    const x = j * 101;
    shape(c, j % 2 ? rust : "#1c466a", x, 940, x + 59, 940, x + 999, 0, x + 940, 0);
  }
  c.fillStyle = cream;
  c.fillRect(27, 27, 1546, 886);
  skyline(c, m);
  c.strokeStyle = ink;
  c.lineWidth = 2;
  c.strokeRect(44, 44, 1512, 852);
  c.fillStyle = ink;
  for (let i = 0; i < 4; i++) {
    const item = mail[i];
    const x = 236 + 376 * i,
      y = 679;
    const index = m.postmarks.indexOf(i);
    c.save();
    c.translate(x, y);
    c.rotate([-0.038, 0.041, -0.021, 0.052][i]);
    c.translate(-151, -151);
    c.shadowColor = "#3e2f2148";
    c.shadowBlur = 11;
    c.shadowOffsetY = 6;
    stamp(c, i, 302);
    c.shadowColor = "transparent";
    if (index >= 0) cancel(c, 263, 60, index + 1);
    c.restore();
    c.textAlign = "center";
    c.font = "bold 29px monospace";
    c.fillStyle = ink;
    c.fillText(item.title.toUpperCase().split("").join(" "), x, 871);
  }
  const rnd = dice(513);
  for (let i = 0; i < 29947; i++) {
    const x = rnd() * 1600,
      y = rnd() * 940;
    c.fillStyle = i % 2 ? "#441f2a16" : "#fff3bf18";
    c.fillRect(x, y, 0.71 + rnd() * 3, 0.931 + rnd() * 2);
  }
  c.restore();
}
