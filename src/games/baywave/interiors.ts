import * as T from "three";
import { narrowPrints, townPrint } from "./wall-prints";
import { shopNames } from "./prints";
import { dice, TAU } from "./map";
import { pick } from "./kit";

export const roomRows = 21;
const rooms = roomRows * 8;
const width = 384;
const colors = ["#ef5744", "#95cad6", "#f8d067", "#34857a", "#f68683", "#f2ca9e", "#60a5c9", "#6b4263", "#ebf0e4"];
const ink = "#241f34",
  paper = "#fff3cf",
  wood = "#a56541",
  brass = "#e6ad51",
  rose = "#ff6856";
const food = [1, 2, 6, 7, 11];
export function interiors() {
  const sheet = document.createElement("canvas");
  sheet.width = width * 8;
  sheet.height = (width / 2) * (rooms / 8);
  const c = sheet.getContext("2d")!;
  const r = dice(4499);
  const hue = () => pick(r, colors);
  type Dye = string | CanvasGradient;
  const box = (x: number, y: number, w: number, h: number, fill: Dye, radius = 0) => {
    c.fillStyle = fill;
    if (radius) {
      c.beginPath();
      c.roundRect(x, y, w, h, radius);
      c.fill();
    } else c.fillRect(x, y, w, h);
  };
  const shape = (points: number[], fill: Dye) => {
    c.fillStyle = fill;
    c.beginPath();
    for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    c.closePath();
    c.fill();
  };
  const oval = (x: number, y: number, rx: number, ry: number, fill: Dye, angle = 0) => {
    c.fillStyle = fill;
    c.beginPath();
    c.ellipse(x, y, rx, ry, angle, 0, TAU);
    c.fill();
  };
  const gradient = (x: number, y: number, w: number, h: number, colors: string[]) => {
    const g = c.createLinearGradient(x, y, x + w, y + h);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  };
  const text = (msg: string, x: number, y: number, w: number, h: number, fill: Dye, font = "900") => {
    c.fillStyle = fill;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = font + " " + h + "px Arial, sans-serif";
    c.fillText(msg, x, y, w);
  };
  const line = (x: number, y: number, u: number, v: number, w: number, color: string) => {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke();
  };
  const glow = (x: number, y: number, d: number, fill: string) => {
    const g = c.createRadialGradient(x, y, 0, x, y, d);
    g.addColorStop(0, fill);
    g.addColorStop(1, fill.slice(0, 7) + "00");
    box(x - d, y - d, d * 2, d * 2, g);
  };
  const cabinet = (x: number, y: number, w: number, h: number, n: number, what = 0) => {
    box(x - 3, y - 3, w + 6, h + 6, "#2a1f25");
    box(x, y, w, h, gradient(x, y, 0, h, ["#81402b", "#261e28"]));
    for (let i = 0; i < n; i++) {
      const base = y + (h * (i + 1)) / n,
        space = h / n;
      for (let b = x + 3; b < x + w - 8;) {
        const bw = Math.min(x + w - b - 1, (what === 1 ? 4 : what === 2 ? 16 : 8) + r() * 7);
        const bh = space * (0.49 + r() * 0.397);
        const top = base - bh;
        const color = hue();
        if (what === 3) {
          const body = gradient(b, top, bw, 0, [ink, color, color, "#361f39"]);
          box(b + bw * 0.353, top, bw * 0.31, bh * 0.237, body, 1);
          box(b + bw * 0.283, top, bw * 0.434, 3, paper);
          box(b, top + bh * 0.177, bw, bh * 0.81, body, Math.min(4, bw * 0.361));
          box(b, top + bh * 0.441, bw, bh * 0.343, color);
          box(b + 2, top + bh * 0.584, bw - 4, 1.84, paper);
        } else if (what === 4) {
          oval(b + bw / 2, base - 5, bw * 0.58, 4.11, "#783d23");
          for (let q = 0; q < 3; q++) oval(b + bw / 2, base - 8 - q * 3, bw * 0.612, 3, hue());
        } else {
          box(b, top, bw, bh, color);
          box(b, top, bw, 3, "#f7eab377");
          box(b, top, bw * 0.243, bh, "#1e1f3976");
          box(b + 1, top + bh * 0.13, bw - 2, 1.78, ink);
          box(b + 1, top + bh * 0.61, bw - 2, bh * 0.125, paper);
          if (what === 2) {
            oval(b + bw * 0.53, top + bh * 0.416, bw * 0.281, bw * 0.262, ink);
            oval(b + bw * 0.53, top + bh * 0.416, bw * 0.114, bw * 0.107, hue());
          }
        }
        b += bw + 1.2;
      }
      box(x - 2, base - 3, w + 4, 6, what === 3 ? ink : "#a16543");
      box(x - 2, base - 3, w + 4, 1.5, "#ffdd9b");
      box(x, base - 7, w, 5, "#260e2838");
      if (what === 3 || what === 0) {
        for (let t = x + 5; t < x + w - 10; t += 28) {
          box(t, base - 1, 11, 5, paper);
          box(t + 2, base, 5, 2, rose);
        }
      }
    }
    for (const dx of [x - 4, x + w]) box(dx, y - 6, 4, h + 13, wood);
  };
  const bouquet = (x: number, y: number, h: number, flowers = false) => {
    const w = h * 0.36;
    oval(x, y, w * 0.706, 4, "#19102168");
    for (let i = 0; i < 24; i++) {
      const u = x + (r() - 0.5) * w * 1.715,
        v = y - h * (0.37 + r() * 0.631);
      line(x, y - h * 0.22, u, v, 1.679, "#597539");
      const a = ((u - x) / h) * 2;
      oval(
        u,
        v,
        h * 0.069,
        h * (r() * 0.172 + 0.045),
        pick(r, ["#629053", "#355940", "#95ae47", "#407f60", "#aac15e"]),
        a,
      );
      if (i % 2 === 0 && flowers) {
        const col = pick(r, ["#ffd684", "#ed5945", "#f1a1be", "#fff2d0", "#fbb4ac"]);
        for (let q = 0; q < 6; q++) oval(u + Math.sin(q * 1.047) * 4, v + Math.cos(q * 1.047) * 4, 3.41, 3.81, col);
        oval(u, v, 2.4, 2.6, "#de8b3f");
      }
    }
    const pot = gradient(x - w / 2, y, w, 0, ["#773a2e", "#d47344", "#ffd58c", "#b44e39"]);
    shape([x - w / 2, y - h * 0.364, x + w / 2, y - h * 0.364, x + w * 0.367, y, x - w * 0.367, y], pot);
    box(x - w * 0.561, y - h * 0.367, w * 1.122, h * 0.059, pot, 2);
    box(x - w * 0.497, y - h * 0.306, w * 0.994, 2.15, "#39253259");
  };
  const poster = (x: number, y: number, w: number, h: number, title: string, c1: string, c2: string) => {
    box(x - 4, y - 3, w + 8, h + 10, "#130f2391");
    box(x - 3, y - 3, w + 6, h + 6, paper);
    box(x, y, w, h, gradient(x, y, 0, h, [c1, "#302742"]));
    oval(x + w * 0.613, y + h * 0.447, w * 0.243, w * 0.243, c2);
    for (let i = 0; i < 19; i++) {
      const a = 0.23 + 0.231 * r();
      box(x + (i * w) / 19, y + h * (0.88 - a), w / 19 + 1, h * a, "#251937");
      for (let j = 0; j < 3; j++)
        if (r() > 0.311)
          box(x + (i * w) / 19 + 1, y + h * (0.881 - a) + j * h * 0.05, (w / 21) * 0.71, 1.911, "#ffd984");
    }
    text(title, x + w * 0.5, y + h * 0.157, w * 0.857, h * 0.143, paper, "italic 900");
    box(x, y + h * 0.847, w, h * 0.155, "#271b38");
    text("H I B I K I", x + w * 0.5, y + h * 0.922, w * 0.732, h * 0.081, c2);
  };
  const pendant = (x: number, y: number, color: string, m = 1) => {
    box(x - 1.6, 0, 3.2, y, ink);
    box(x - 8, 0, 16, 5, ink);
    box(x - 4, y - 6, 8, 12, brass);
    oval(x, y + 13 * m, 19 * m, 15 * m, gradient(x - 21 * m, y, 44 * m, 0, ["#291934", color, color, "#582533"]));
    box(x - 23 * m, y + 16 * m, 46 * m, 6 * m, ink, 1);
    oval(x, y + 21 * m, 20 * m, 3.92 * m, "#fffce1");
    glow(x, y + 25 * m, 48 * m, "#ffba5f8c");
  };
  const counter = (x: number, y: number, w: number, col: string) => {
    box(x, y, w, 260 - y, gradient(x, y, 0, 255 - y, ["#281d33", col, col, "#372433"]));
    for (let xx = x + 6; xx < x + w; xx += 11) box(xx, y + 7, 1.84, 259 - y, "#1e172869");
    box(x - 5, y, w + 10, 8, wood);
    box(x - 5, y, w + 10, 3, "#ffd295");
    box(x, y + 9, w, 2, "#ffb65d");
  };
  const dish = (x: number, y: number, size: number, pastry = false) => {
    oval(x, y, size * 0.62, 4, "#170f1c6b");
    box(x - size * 0.568, y - 5, size * 1.136, 6, paper, 3);
    if (pastry) {
      oval(
        x,
        y - size * 0.206,
        size * 0.422,
        size * 0.164,
        gradient(x, y - size * 0.41, 0, size * 0.321, ["#fff293", "#d07022", "#8d351e"]),
      );
      for (const u of [-1, 0, 1]) oval(x + u * size * 0.196, y - 0.253 * size, 2.3, size * 0.096, paper, 0.573);
    } else {
      shape(
        [
          x - size * 0.47,
          y - size * 0.438,
          x + size * 0.47,
          y - size * 0.438,
          x + size * 0.274,
          y - 5,
          x - size * 0.27,
          y - 5,
        ],
        gradient(x - size * 0.46, y, size * 0.93, 0, [ink, "#b23536", "#f86645", "#823240"]),
      );
      oval(x, y - size * 0.437, size * 0.463, size * 0.096, ink);
      for (let i = 0; i < 8; i++)
        oval(
          x + (r() - 0.5) * 0.726 * size,
          y - size * (0.427 + r() * 0.079),
          3.91,
          3.27,
          pick(r, [paper, brass, "#4f794d", rose]),
        );
      for (const a of [0, 1]) line(x + 4 + a * 2, y - size * 0.45, x + size * 0.513 + a * 5, y - size * 0.96, 2, paper);
    }
  };
  const board = (x: number, y: number, w: number, h: number, title: string) => {
    box(x - 5, y - 6, w + 10, h + 12, "#884d31");
    box(x, y, w, h, "#2a3034");
    text(title, x + w / 2, y + h * 0.157, w * 0.8, h * 0.21, paper, "italic 700");
    box(x + 8, y + h * 0.275, w - 16, 1.66, brass);
    for (let j = 0; j < 5; j++) {
      const v = y + h * (0.346 + j * 0.125);
      box(x + 8, v, (w - 16) * (0.366 + r() * 0.32), 2.81, paper);
      box(x + w * 0.79, v, w * 0.106, 2.93, j === 0 ? brass : paper);
    }
  };

  const display = (x: number, y: number, w: number, h: number, title: string, color: string, vintage: boolean) => {
    box(x - 3, y - 4, w + 6, h + 8, "#383247", 5);
    box(x, y, w, h, ink, 4);
    const screen = gradient(x, y, 0, h, [color, "#453169", "#171b49"]);
    box(x + 4, y + 4, w - 8, h - 8, screen, 3);
    if (vintage) {
      for (let i = 0; i < 26; i++) {
        const a = Math.sin(i * 0.682 + r()) * 0.16 + 0.34;
        box(x + w * (0.09 + 0.032 * i), y + h * (0.829 - a), w * 0.023, a * h, colors[i % 8]);
      }
    } else {
      oval(x + w * 0.38, y + h * 0.374, h * 0.236, h * 0.236, brass);
      for (let i = 0; i < 7; i++) {
        const a = y + h * (0.406 + i * 0.087);
        box(x + 0.063 * w, a, w * 0.874, 1 + i * 0.72, color);
      }
    }
    text(title, x + w / 2, y + h * 0.442, w * 0.89, h * 0.351, paper, "italic 900");
    box(x + w * 0.083, y + h - 5, 5, 2, "#4ef7a4");
  };
  const instrument = (x: number, y: number, tint: string) => {
    box(x - 5, y - 4, 10, 116, "#643327");
    for (let i = 0; i < 13; i++) box(x - 5, y + 6.17 * i, 10, 1, brass);
    box(x - 7, y - 19, 14, 18, tint, 3);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) box(x + side * 7 - 3, y - 17 + i * 6, 6, 3, paper);
      oval(x + side * 8, y + 83, 13, 17, tint);
    }
    oval(x, y + 112, 28, 26, tint);
    oval(x, y + 91, 14, 14, ink);
    box(x - 9, y + 117, 18, 4, ink);
    for (let i = -2; i <= 2; i++) line(x + i * 1.4, y - 7, x + i * 2, y + 118, 0.8, paper);
  };
  const back = (id: number) => {
    const [title, sub, bg, fg] = shopNames[id];
    const tint = food.includes(id) ? "#894a37" : bg;
    box(0, 0, 512, 256, gradient(0, 0, 0, 256, ["#2e233b", tint, tint, "#291b26"]));
    const inset = id % 3;
    for (let i = 0; i < 512; i += inset === 0 ? 13 : 26) {
      box(i, 0, 3, 256, "#21192b3e");
      box(i + 3, 0, 1, 256, "#fff9b747");
    }
    box(0, 15, 512, 6, brass);
    box(0, 241, 512, 17, ink);
    glow(255, 56, 232, "#ffd78492");
    for (let i = 0; i < 5; i++) {
      box(i * 114 + 7, 5, 41, 6, paper);
      glow(i * 114 + 26, 13, 72, "#ffbc6aba");
    }
    if (food.includes(id)) {
      for (let j = 0; j < 3; j++) board(24 + 158 * j, 44, 143, 93, j === 1 ? title : j === 0 ? "Menu" : "Specials");
      cabinet(6, 157, 146, 92, 2, 3);
      cabinet(366, 157, 141, 92, 2, 3);
      box(162, 157, 196, 95, "#dcb280");
      for (let j = 0; j < 11; j++) box(164 + 17 * j, 162, 11, 88, wood);
      text(sub.toUpperCase(), 254, 28, 243, 13, paper);
    } else if ([3, 5, 15, 18, 19, 21, 22].includes(id)) {
      const film = ["DAYBREAK", "THE BAY", "PALM  05"];
      for (let j = 0; j < 3; j++) poster(26 + 162 * j, 42, 133, 182, film[j], hue(), j === 1 ? brass : fg);
      box(0, 15, 512, 6, fg);
      box(0, 243, 512, 7, fg);
    } else if ([8, 13, 14, 4, 20, 17].includes(id)) {
      const kind = id === 4 ? 2 : id === 20 ? 4 : id === 13 ? 1 : id === 8 ? 3 : 0;
      for (let j = 0; j < 3; j++) cabinet(12 + j * 166, 68, 155, 179, kind === 4 ? 5 : 4, kind);
      box(0, 25, 512, 36, bg);
      text(title, 256, 43, 294, 32, fg, "italic 900");
    } else {
      for (const a of [11, 353]) cabinet(a, 23, 147, 214, 5, id === 10 ? 2 : id === 9 ? 1 : 0);
      box(169, 0, 175, 256, bg);
      text(title, 255, 93, 163, 43, fg, "italic 900");
      text(sub, 255, 126, 156, 16, paper);
      for (const a of [163, 345]) box(a, 0, 3, 256, fg);
      if (id === 16) display(183, 151, 139, 64, "STEREO", bg, true);
      if (id === 12)
        for (let j = 0; j < 4; j++) {
          oval(201 + j * 37, 190, 23, 23, ink);
          oval(201 + j * 37, 190, 14, 14, paper);
          oval(201 + j * 37, 190, 9, 9, ink);
        }
    }
    box(0, 0, 512, 256, gradient(0, 0, 512, 0, ["#1d1425af", "#1d142505", "#1d142505", "#1d142589"]));
  };
  const middle = (id: number) => {
    const [title, sub, bg, fg] = shopNames[id];
    if (food.includes(id)) {
      counter(16, 162, 471, wood);
      if (id === 2) {
        box(88, 110, 137, 51, ink, 4);
        box(92, 114, 129, 36, "#984d41", 4);
        for (let j = 0; j < 3; j++) {
          const x = 109 + 44 * j;
          for (let i = 0; i < 4; i++) box(x, 109 - i * 7, 26, 7, paper, 2);
          oval(x + 11, 134, 9, 9, ink);
          oval(x + 11, 134, 6, 6, "#c4c1b2");
          line(x + 11, 134, x + 6, 128, 2, ink);
          box(x, 147, 19, 5, "#adada7");
        }
        text("ROAST", 315, 192, 99, 24, paper);
      }
      for (let i = 0; i < 7; i++) if (id !== 2 || i > 2) dish(58 + i * 65, 161, 37, id === 1 || id === 2 || id === 6);
      for (let j = 0; j < 4; j++) pendant(65 + j * 125, 47 + (j % 2) * 12, bg, 0.822);
    } else if ([3, 5, 15, 18, 19, 21, 22].includes(id)) {
      if (id === 19 || id === 15) {
        for (let j = 0; j < 4; j++) {
          const x = 15 + j * 124;
          box(x, 56, 111, 204, j % 2 ? "#723776" : "#185963", 7);
          display(x + 4, 88, 102, 77, j % 2 ? "88" : "GO", hue(), j % 2 === 1);
          box(x + 3, 64, 104, 16, fg);
          text(title, x + 54, 72, 86, 14, ink, "italic 900");
          box(x, 174, 112, 17, ink);
          box(x, 174, 112, 3, fg);
          for (let i = 0; i < 3; i++) oval(x + 59 + i * 16, 173, 5, 2.6, rose);
          box(x + 20, 163, 3, 12, paper);
          oval(x + 22, 161, 5, 5, rose);
        }
      } else if (id === 3) {
        box(25, 163, 468, 36, wood, 4);
        box(28, 161, 463, 23, "#21b29c", 5);
        for (let i = 0; i < 15; i++) oval(201 + i * 13, 164, 6, 6, hue());
        for (const x of [43, 159, 352, 472]) box(x, 195, 18, 72, ink);
        for (let i = 0; i < 3; i++) pendant(96 + i * 161, 68, "#237748", 1.736);
      } else {
        counter(72, 163, 358, bg);
        display(126, 38, 266, 112, title, bg, false);
        text(sub, 251, 201, 286, 22, fg);
        for (const x of [45, 468]) bouquet(x, 246, 122, id === 5);
      }
    } else if (id === 16 || id === 4) {
      for (const x of [18, 398]) {
        box(x, 32, 92, 226, "#141522", 5);
        box(x + 6, 37, 80, 215, "#524859", 4);
        for (const [v, d] of [
          [71, 19],
          [125, 29],
          [203, 34],
        ]) {
          oval(x + 46, v, d + 4, d + 4, ink);
          oval(x + 46, v, d, d, "#343143");
          oval(x + 46, v, d * 0.43, d * 0.43, id === 4 ? rose : brass);
        }
      }
      for (let i = 0; i < 3; i++) instrument(161 + i * 91, 68, [rose, brass, "#2aada7"][i]);
      box(113, 24, 281, 4, fg);
    } else if (id === 17 || id === 14) {
      for (let j = 0; j < 3; j++) {
        const y = 237 - j * 72;
        box(27, y, 458, 16, wood);
        box(27, y, 458, 3, paper);
        for (let i = 0; i < 8; i++) bouquet(56 + i * 57, y - 3, 53 + 26 * r(), id === 17 || j === 2);
      }
    } else if (id === 8 || id === 13 || id === 20) {
      for (let j = 0; j < 2; j++) {
        const x = 19 + j * 305;
        cabinet(x, 89, 169, 172, 4, id === 20 ? 4 : id === 13 ? 1 : 3);
        box(x - 4, 57, 176, 29, bg);
        text(id === 8 ? "H A K O" : title, x + 84, 72, 158, 22, fg);
        box(x - 2, 84, 174, 5, paper);
      }
    } else {
      for (let j = 0; j < 3; j++) pendant(84 + j * 173, 41, brass, 0.931);
      counter(42, 154, 432, toneFor(id));
      box(43, 164, 428, 69, bg);
      text(title, 256, 195, 311, 58, fg, "italic 900");
      if (id === 10) for (let i = 0; i < 4; i++) display(48 + i * 112, 85, 81, 54, "", hue(), false);
      else for (let i = 0; i < 3; i++) bouquet(i * 185 + 79, 153, 47);
    }
  };
  const toneFor = (id: number) => (id % 2 ? "#805848" : "#8c3d36");

  const displayWindow = (id: number) => {
    const [title, sub, bg, fg] = shopNames[id];
    if (id === 0) {
      for (let i = 0; i < 4; i++) {
        c.save();
        c.translate(54 + i * 77, 144);
        c.rotate(0.123 - 0.079 * i);
        oval(0, 0, 32, 114, [rose, brass, "#2abaae", paper][i]);
        box(-2, -109, 4, 218, ink);
        for (const q of [-1, 1]) box(-24, 52 + q * 9, 48, 11, i === 3 ? bg : paper);
        oval(0, -68, 12, 12, ink);
        text("S", 0, -67, 11, 14, paper, "italic 900");
        c.restore();
      }
      bouquet(438, 247, 134);
    } else if ([1, 2, 6, 7, 11].includes(id)) {
      if (id === 6 || id === 1) {
        for (let j = 0; j < 3; j++) {
          const y = 223 - j * 51;
          for (let i = 0; i < 6; i++) dish(50 + i * 57, y, 51, true);
          box(21, y, 344, 13, "#783b23");
          box(21, y, 344, 3, "#ffed9a");
          for (let i = 0; i < 6; i++) box(44 + 57 * i, y + 3, 18, 7, paper);
        }
        for (const x of [13, 364]) box(x, 72, 12, 182, wood);
        box(13, 67, 364, 11, brass);
        box(13, 78, 364, 5, paper);
        bouquet(433, 247, 102, true);
      } else {
        for (const x of [132, 376]) {
          for (const far of [-1, 1]) {
            const u = x + far * 73;
            for (const q of [-1, 1]) line(u + q * 16, 198, u + q * 21, 255, 5, ink);
            box(u - 27, 193, 54, 11, "#ae5c3f", 4);
            box(u + far * 26 - 3, 139, 6, 59, ink);
            box(u + far * 26 - 5, 140, 10, 33, wood, 3);
          }
          box(x - 4, 171, 8, 85, ink);
          box(x - 38, 248, 76, 11, ink, 5);
          box(x - 61, 167, 122, 12, "#542535", 4);
          box(x - 61, 167, 122, 5, wood);
          dish(x - 14, 165, 43, id === 2);
          box(x + 26, 139, 19, 26, paper, 3);
          box(x + 27, 146, 17, 11, bg);
          pendant(x, 47, id === 2 ? "#385554" : rose, 1.03);
        }
      }
    } else if (id === 14 || id === 17) {
      for (let i = 0; i < 4; i++) {
        const x = 14 + i * 123;
        if (id === 14) {
          const col = ["#d42531", "#ffa921", "#84b245", "#ef5069"][i];
          box(x, 142, 111, 112, "#734f34");
          for (let j = 0; j < 42; j++) {
            const u = x + 11 + r() * 91,
              v = 183 + r() * 48 - 73 * Math.sin((u - x) * 0.027);
            oval(u, v, 11.6, 10.7, ink);
            oval(u, v, 11.2, 10.4, col);
            oval(u - 4, v - 4, 2.8, 1.9, paper);
            oval(u + 4, v - 8, 6.21, 2.891, "#548433", -0.62);
          }
          for (let q = 0; q < 4; q++) box(x, 178 + q * 19, 111, 17, "#b47741");
          box(x + 22, 182, 69, 31, paper);
          text(["APPLE", "CITRUS", "LIME", "PEACH"][i], x + 56, 197, 62, 14, ink);
        } else bouquet(x + 52, 253, 129 + 49 * r(), true);
      }
    } else if (id === 23) {
      for (let i = 0; i < 3; i++) vanity(94 + i * 162, i);
    } else if ([9, 20].includes(id)) {
      for (let i = 0; i < 3; i++) {
        const u = 91 + i * 161;
        if (id === 9) {
          for (let j = 0; j < 4; j++) {
            const v = 105 + 38 * j;
            box(u - 69, v + 16, 138, 4, brass);
            line(u - 30, v, u + 30, v, 5, ink);
            for (const dx of [-1, 1]) {
              oval(u + dx * 29, v, 24, 15, ink);
              oval(u + dx * 29, v, 20, 11, hue());
              oval(u + dx * 29 - 6, v - 2, 3, 6, "#fffdfa8b", 0.81);
            }
          }
          pendant(u, 34, ink, 0.75);
        } else {
          box(u - 51, 237, 102, 13, paper);
          const cloth = colors[1 + 3 * i];
          oval(u, 65, 15, 21, paper, -0.089);
          box(u - 7, 77, 14, 14, paper);
          for (const dir of [-1, 1]) {
            line(u + dir * 14, 151, u + dir * 24, 232, 13, ink);
            line(u + dir * 26, 98, u + dir * 48, 151, 11, paper);
            line(u + dir * 23, 98, u + dir * 37, 126, 16, cloth);
          }
          shape([u - 28, 93, u, 87, u + 28, 93, u + 21, 127, u + 30, 162, u - 30, 162, u - 21, 127], cloth);
          shape([u - 19, 92, u, 117, u + 14, 92], paper);
          box(u - 20, 136, 42, 6, ink);
        }
      }
    } else if ([4, 8, 10, 13, 16].includes(id)) {
      const n = id === 4 ? 6 : 4;
      const w = 458 / n;
      for (let j = 0; j < 2; j++) {
        const y = 236 - j * (w * 0.846 + 11);
        box(17, y, 478, 12, ink);
        box(17, y, 478, 3, brass);
        for (let i = 0; i < n; i++) {
          const u = i * w + 27;
          if (id === 4 || id === 13)
            poster(u + 5, y - 62, w - 11, 59, ["BASS", "SUN", "LUSH", "FALL", "DUSK", "FM"][i], hue(), hue());
          else if (id === 8) cabinet(u, y - 81, w - 5, 76, 2, 3);
          else if (id === 16) display(u, y - 64, w - 8, 57, "", hue(), true);
          else {
            box(u + 11, y - 47, 77, 46, ink, 5);
            box(u + 32, y - 58, 34, 18, ink, 4);
            oval(u + 55, y - 24, 21, 21, paper);
            oval(u + 55, y - 24, 17, 17, ink);
            oval(u + 55, y - 24, 12, 12, "#424669");
            oval(u + 58, y - 28, 3, 3, paper);
            box(u + 17, y - 40, 12, 6, brass);
          }
        }
      }
    } else {
      const photo = id === 21 || id === 18 || id === 22;
      if (photo) {
        poster(23, 23, 126, 196, "AURORA", "#416790", "#f7b546");
        poster(365, 23, 126, 196, "WAVES", "#c1424a", paper);
      } else {
        bouquet(66, 247, 133, id === 5);
        bouquet(442, 247, 107, id === 5);
      }
      box(176, 0, 2, 58, ink);
      box(332, 0, 2, 58, ink);
      box(159, 44, 193, 66, fg, 9);
      box(162, 47, 187, 60, bg, 8);
      text(title, 255, 70, 162, 34, fg, "italic 900");
      text(sub, 255, 95, 165, 12, paper);
    }
  };
  const vanity = (x: number, j: number) => {
    const accent = ["#e65364", "#4bbfb6", "#fbaf4e"][j];
    box(x - 73, 39, 146, 149, brass, 41);
    box(x - 67, 45, 134, 139, gradient(x, 46, 0, 116, ["#9fe0ec", "#415579", "#c67c73"]), 36);
    for (const d of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        oval(x + 58 * d, 81 + 18 * i, 5.2, 5.2, paper);
        glow(x + 58 * d, 81 + 18 * i, 17, "#ffd4917d");
      }
      box(x + d * 55 - 4, 185, 8, 71, wood);
      box(x + d * 53 - 8, 211, 16, 27, ink, 4);
    }
    line(x - 41, 107, x + 8, 57, 2, "#ffffff6f");
    line(x - 43, 123, x + 17, 64, 4, "#ffffff43");
    box(x - 74, 173, 148, 13, "#4e304a");
    box(x - 72, 172, 144, 4, paper);
    for (let j = 0; j < 3; j++) {
      const u = x - 57 + j * 13;
      box(u, 153 + j * 2, 9, 20 - j * 2, j === 1 ? ink : accent, 2);
      box(u + 2, 149 + j * 2, 5, 5, paper);
    }
    box(x - 7, 194, 14, 53, brass);
    oval(x, 246, 36, 7, ink);
    box(x - 36, 161, 72, 51, ink, 13);
    box(x - 33, 166, 66, 41, accent, 11);
    for (let j = 0; j < 7; j++) box(x - 25 + j * 8, 171, 2, 29, "#2b1c2e46");
    box(x - 24, 149, 48, 17, ink, 6);
    box(x - 21, 151, 42, 12, accent, 5);
    box(x - 45, 201, 90, 13, ink, 5);
  };
  const feature = (id: number) => {
    const [title, sub, bg, fg] = shopNames[id];
    const placard = (x: number, y: number, w: number, a: string, b: string) => {
      for (const d of [-1, 1]) line(x + d * w * 0.377, 0, x + d * w * 0.377, y + 4, 2, brass);
      box(x - w / 2 - 3, y - 3, w + 6, 67, ink, 6);
      box(x - w / 2, y, w, 61, bg, 4);
      text(a, x, y + 22, w - 13, 29, fg, "italic 900");
      text(b.toUpperCase(), x, y + 47, w - 14, 11, fg);
    };
    if (food.includes(id)) {
      const sweet = id === 1 || id === 2 || id === 6;
      const t =
        id === 11 ? "NOODLES" : id === 7 ? "FRESH" : id === 2 ? "HOUSE BLEND" : id === 1 ? "MOCHI" : "BAKED DAILY";
      placard(118, 43, 179, t, sub);
      board(280, 56, 192, 95, "Menu");
      counter(6, 192, 501, wood);
      for (let j = 0; j < 6; j++) {
        const x = 39 + j * 81;
        if (sweet && j % 2 === 0) {
          box(x - 25, 150, 50, 39, "#eee1bc", 7);
          box(x - 22, 156, 44, 25, bg);
          oval(x + 27, 170, 10, 12, paper);
          oval(x + 27, 170, 6, 8, wood);
          text(title, x, 168, 39, 10, fg);
          oval(x, 151, 22, 4, "#773424");
          oval(x - 6, 151, 9, 2, paper);
        } else dish(x, 188, 61, sweet);
      }
      box(9, 204, 495, 9, brass);
      for (let j = 0; j < 6; j++) {
        box(19 + j * 81, 210, 41, 14, paper);
        box(23 + j * 81, 214, 28, 2, ink);
        box(23 + j * 81, 218, 17, 2, ink);
      }
    } else if (id === 23) {
      placard(251, 22, 194, "STYLE", "Hair & beauty");
      for (const x of [38, 320]) cabinet(x, 108, 153, 146, 3, 3);
      bouquet(256, 247, 129, true);
    } else if (id === 4 || id === 16) {
      const color = id === 4 ? rose : "#71e4ff";
      for (let j = 0; j < 2; j++) {
        const x = 62 + 351 * j;
        box(x - 48, 39, 96, 218, ink, 4);
        for (const [v, n] of [
          [79, 24],
          [139, 28],
          [209, 36],
        ]) {
          oval(x, v, n, n, "#645a6f");
          oval(x, v, n - 4, n - 4, ink);
          oval(x, v, n * 0.418, n * 0.418, color);
          oval(x, v, n * 0.27, n * 0.27, "#3d2d40");
        }
      }
      placard(237, 18, 162, id === 4 ? "SIDE A" : "STEREO", sub);
      box(103, 207, 271, 49, wood);
      box(112, 186, 253, 34, "#382942", 5);
      for (let i = 0; i < 27; i++) box(121 + i * 9, 194, 5, 11 * Math.sin(i) ** 2 + 4, color);
      for (let j = 0; j < 2; j++) {
        const x = 173 + 126 * j;
        oval(x, 150, 53, 49, "#0e1730");
        for (let i = 0; i < 4; i++) {
          c.strokeStyle = "#6b506c";
          c.lineWidth = 1.6;
          c.beginPath();
          c.ellipse(x, 150, 31 + i * 5, 28 + i * 5, 0, 0, TAU);
          c.stroke();
        }
        oval(x, 150, 21, 19, j ? brass : color);
        oval(x, 150, 4, 4, ink);
      }
    } else if (id === 12 || id === 0) {
      const dark = id === 12;
      placard(335, 31, 203, dark ? "SERVICE" : "OPEN WATER", sub);
      for (let j = 0; j < 3; j++) {
        const x = 103 + j * 144,
          y = 176;
        const color = [rose, brass, "#61daca"][j];
        c.strokeStyle = dark ? ink : color;
        c.lineWidth = 34;
        c.beginPath();
        c.arc(x, y, 53, 0, TAU);
        c.stroke();
        for (let k = 0; k < (dark ? 7 : 4); k++) {
          c.save();
          c.translate(x, y);
          c.rotate((k * TAU) / (dark ? 7 : 4));
          box(-11, dark ? -48 : -71, 22, dark ? 48 : 37, dark ? "#938697" : paper, 3);
          c.restore();
        }
        if (dark) {
          oval(x, y, 21, 21, color);
          oval(x, y, 8, 8, ink);
        }
      }
      box(16, 244, 474, 12, wood);
    } else if (id === 14 || id === 17) {
      for (let i = 0; i < 4; i++) {
        const x = 71 + i * 124,
          y = i % 2 ? 225 : 164;
        box(x - 54, y, 109, 111, wood);
        box(x - 56, y - 3, 113, 6, brass);
        bouquet(x, y, 119 + i * 5, id === 17);
        for (let j = 0; j < 4; j++) box(x - 51, y + 11 + 19 * j, 104, 4, "#211a2d75");
      }
    } else if ([8, 13, 20].includes(id)) {
      for (let j = 0; j < 3; j++) {
        const x = 21 + j * 161,
          y = 69 + (j % 2) * 49;
        cabinet(x, y, 145, 254 - y, 4, id === 8 ? 3 : id === 13 ? 1 : 4);
        box(x - 2, y - 21, 149, 23, bg);
        text(j === 1 ? "THIS WEEK" : j ? "FAVORITES" : "NEW IN", x + 71, y - 9, 125, 14, fg);
      }
      for (let j = 0; j < 2; j++) pendant(138 + j * 209, 33, brass, 0.737);
    } else if (id === 3 || id === 19 || id === 15) {
      const neon = [rose, "#72ffff", brass];
      for (let j = 0; j < 3; j++) {
        const x = 12 + j * 165;
        box(x, 49, 156, 210, "#302344", 9);
        display(x + 7, 82, 142, 88, ["01", "02", "03"][j], neon[j], true);
        box(x, 181, 156, 22, ink);
        box(x, 184, 156, 5, neon[j]);
        oval(x + 36, 174, 7, 8, rose);
        for (let i = 0; i < 4; i++) oval(x + 78 + i * 17, 177, 6, 3, neon[i % 3]);
        text(id === 15 ? "SONGS" : "BAYWAVE", x + 78, 66, 116, 19, paper);
      }
    } else if (id === 9 || id === 10) {
      placard(244, 41, 243, id === 10 ? "FILM LAB" : "FOCUS", sub);
      for (let j = 0; j < 4; j++) {
        const x = 67 + j * 125,
          y = 170 + (j % 2) * 23;
        box(x - 54, y, 107, 105, bg);
        if (id === 10) {
          box(x - 42, y - 39, 84, 39, ink, 8);
          box(x - 22, y - 49, 37, 12, paper);
          oval(x, y - 21, 24, 24, brass);
          oval(x, y - 21, 20, 20, ink);
          oval(x + 6, y - 27, 6, 6, "#bbf3ff");
        } else {
          line(x - 26, y - 23, x + 26, y - 23, 5, ink);
          for (const d of [-1, 1]) {
            oval(x + d * 22, y - 22, 23, 15, ink);
            oval(x + d * 22, y - 22, 18, 11, j % 2 ? "#9fdeff" : "#ffc272");
          }
        }
        text(title, x, y + 23, 79, 23, fg);
      }
    } else {
      const film = ["HORIZON", "STARLIGHT", "AFTER 9"];
      for (let j = 0; j < 3; j++) {
        const x = 16 + j * 165;
        line(x + 72, 0, x + 72, 52, 3, ink);
        poster(x, 47, 145, 188, film[j], [bg, "#183e68", "#b34f4b"][j], [fg, brass, paper][j]);
        box(x - 1, 31, 146, 6, paper);
      }
    }
  };
  const patron = (id: number) => {
    const skin = ["#ffc49b", "#be714d", "#ffd5af", "#8e5139", "#ffbd94", "#d5895b", "#b77446", "#ffcb97"][id];
    const hair = ["#342136", "#1f1c2e", "#9f5033", "#3d2833", "#634158", "#452635", "#251c30", "#542b2e"][id];
    const coat = colors[id];
    const cap = id === 0 || id === 3 || id === 7;
    const right = id % 2 ? 1 : -1;
    c.save();
    c.translate([123, 199, 326, 372, 244, 156, 283, 406][id], 238);
    c.scale(right, 1);
    oval(0, 5, 41, 7, "#181d3340");
    for (const d of [-1, 1]) {
      box(d * 9 - 7, -48, 14, 53, ink, 6);
      box(d * 9 - 6, -7, 16, 10, paper, 4);
    }
    if (id === 4 || id === 2 || id === 6) box(-26, -132, 41, 74, hair, 13);
    box(-22, -96, 44, 56, coat, 13);
    box(-22, -52, 44, 13, coat, 4);
    box(-6, -106, 14, 18, skin, 4);
    if (id % 3 === 1) {
      box(-11, -82, 30, 42, "#904938", 4);
      for (const x of [-10, 13]) box(x, -94, 4, 24, paper);
      box(1, -78, 13, 7, paper);
    } else box(6, -83, 11, 11, brass, 3);
    line(-17, -81, -19, -60, 14, coat);
    line(-20, -61, 1, -53, 10, skin);
    line(14, -79, 24, -64, 13, coat);
    line(22, -65, 35, id % 2 ? -66 : -80, 9, skin);
    if (id % 2) {
      box(33, -83, 14, 18, paper, 3);
      box(33, -78, 14, 9, rose);
    } else {
      box(31, -91, 10, 21, ink, 2);
      box(32, -90, 6, 15, "#9ed6cf");
    }
    box(-22, -137, 48, 44, skin, 15);
    box(-25, -143, 49, 22, hair, 13);
    box(-25, -134, 16, 34, hair, 6);
    box(-10, -134, 11, 19, hair, 3);
    oval(-10, -107, 5, 6, skin);
    if (cap) {
      box(-26, -149, 51, 22, coat, 12);
      box(-29, -134, 67, 7, coat, 3);
      box(4, -143, 11, 6, paper);
    }
    if (id === 2 || id === 5) oval(-15, -144, 14, 12, hair);
    oval(13, -112, 2.9, 4, ink);
    oval(13, -113, 1.1, 1.32, paper);
    if (id === 1 || id === 4) {
      c.strokeStyle = ink;
      c.lineWidth = 2;
      c.beginPath();
      c.arc(13, -112, 8, 0, TAU);
      c.stroke();
      line(-9, -111, 6, -112, 2, ink);
    }
    line(17, -101, 22, -101, 1.6, hair);
    c.restore();
  };
  const apartment = (n: number, front: boolean) => {
    const work = n >= 4;
    const furnishing = ["#59594e", "#864837", "#764d56", "#273a4d", "#393e54", "#455957", "#625971", "#4c4f61"][n];
    if (!front) {
      box(0, 0, 512, 256, gradient(0, 0, 0, 256, ["#5a4342", work ? "#b7bbbe" : "#efc58b", "#7d6556"]));
      box(0, 16, 512, 15, furnishing);
      if (n % 2 === 0) {
        cabinet(9, 34, 124, 219, 5, 1);
        cabinet(389, 34, 117, 219, 5, 1);
      } else {
        box(31, 41, 362, 141, "#998478");
        box(39, 49, 346, 123, "#cfcbc6");
        for (let j = 0; j < 6; j++) box(52, 65 + 14 * j, 77 + r() * 186, 4, ink);
      }
      display(166, 66, 174, 94, "", work ? "#4b88bb" : "#c37459", work);
      counter(0, 206, 512, wood);
      for (const x of [73, 363]) bouquet(x, 202, 72);
      return;
    }
    if (work) {
      for (let j = 0; j < 3; j++) {
        const x = 37 + 161 * j;
        box(x + 41, 163, 9, 26, ink);
        box(x, 103, 108, 66, ink, 4);
        box(x + 3, 106, 102, 58, n % 2 ? "#468aae" : "#2c3952");
        for (let q = 0; q < 6; q++) box(x + 23, 113 + 7 * q, 21 + r() * 44, 2, paper);
        box(x - 18, 186, 159, 77, furnishing);
        box(x - 18, 189, 159, 4, wood);
        box(x + 26, 150, 89, 81, "#201e2e", 9);
        box(x + 62, 218, 9, 41, ink);
        box(x - 17, 34, 136, 9, paper);
        glow(x + 56, 47, 106, "#fff2c552");
      }
    } else {
      pendant(162, 41, furnishing, 1.516);
      box(67, 175, 282, 79, furnishing, 13);
      box(68, 210, 287, 32, ink, 12);
      box(107, 159, 83, 56, wood, 9);
      box(230, 171, 66, 46, brass, 9);
      bouquet(417, 250, 151);
    }
  };
  const sticker = (id: number) => {
    const labels = [
      ["OPEN", "10 AM   –   10 PM", "#213147", "#ffcf62"],
      ["PULL", "WELCOME", "#28726d", "#fff4db"],
      ["EXIT", "KEEP  CLEAR", "#164744", "#ffffe3"],
      ["P", "PARKING", "#15549b", "#ffffff"],
      ["STAFF", "SERVICE  ENTRANCE", "#39343c", "#fff2d8"],
      ["DELIVERY", "LOADING  ONLY", "#bd3528", "#fff4c4"],
    ];
    if (id < labels.length) {
      const [a, b, base, tint] = labels[id];
      box(0, 0, 512, 256, base);
      box(14, 12, 484, 233, tint, 8);
      box(23, 20, 466, 217, base, 6);
      text(a, 256, 102, 428, 144, tint, id === 0 ? "italic 900" : "900");
      text(b, 256, 203, 412, 36, tint);
    } else if (id < 9) {
      box(0, 0, 512, 256, "#183132");
      const menu = [
        ["House blend", "Flat white", "Iced latte"],
        ["Noodle bowl", "Rice set", "Iced tea"],
        ["Half day", "Full day", "Weekend"],
      ][id - 6];
      text(["Coffee", "Lunch", "Rentals"][id - 6], 256, 47, 374, 68, paper, "italic bold");
      for (let i = 0; i < 3; i++) {
        const y = 115 + i * 49;
        text(menu[i], 173, y, 288, 39, "#fff1c9", "bold");
        text(["400", "550", "700"][i], 408, y, 113, 38, brass);
        box(36, y + 24, 438, 1.6, "#96b698");
      }
      box(35, 88, 443, 3, paper);
    } else if (id === 9) {
      box(0, 0, 512, 256, "#e95834");
      for (let x = -96; x < 604; x += 64) shape([x, 0, x + 31, 0, x - 99, 256, x - 128, 256], "#f08b4a");
      oval(375, 132, 138, 138, "#17162b");
      for (let l = 0; l < 10; l++) {
        c.beginPath();
        c.arc(375, 132, 68 + 6 * l, 0, TAU);
        c.strokeStyle = "#55445b";
        c.lineWidth = 2;
        c.stroke();
      }
      oval(375, 132, 44, 44, brass);
      oval(375, 132, 11, 11, "#452340");
      text("8 TRACK", 169, 92, 294, 99, paper, "italic 900");
      text("RECORDS", 136, 159, 221, 53, ink, "italic 900");
      text("SECOND HAND   •   NEW RELEASES", 149, 215, 266, 20, paper);
    } else if (id < 16) {
      townPrint(c, id - 10);
    } else if (id === 16) {
      box(0, 0, 512, 256, gradient(0, 0, 512, 0, ["#03527b", "#229d9f"]));
      for (let i = -4; i < 21; i++) {
        shape([23 * i, 0, 23 * i - 19, 256, 23 * i - 14, 256, 23 * i + 4, 0], "#20467269");
      }
      box(42, 0, 16, 256, paper);
      box(61, 0, 7, 256, paper);
      for (const side of [-1, 1]) {
        const x = 201 + side * 59;
        shape([x - 34, 64, x + 28, 66, x + 22 * side, 11], paper);
      }
      oval(201, 129, 108, 106, paper);
      oval(193, 213, 24, 13, "#fd7a64");
      for (const side of [-1, 1]) {
        const x = 201 + side * 45;
        oval(x, 121, 9, 15, ink);
        oval(x - 2, 117, 4, 6, "#eeeeee");
        oval(x + side * 19, 146, 14, 7, "#f6ad83");
        for (let j = 0; j < 3; j++) line(x + side * 20, 165 + 5 * j, x + side * 85, 143 + 23 * j, 3, ink);
      }
      oval(201, 147, 9, 6, rose);
      text("Hibiki", 405, 103, 172, 74, paper, "italic 900");
      text("DELIVERY", 405, 162, 162, 33, brass);
    } else if (id === 24 || id === 25) {
      c.scale(2, 1);
      box(0, 0, 256, 256, "#ba3036");
      oval(128, 128, 104, 104, id === 24 ? "#fff6e6" : "#125ba4");
      if (id === 24) text("40", 127, 136, 173, 124, "#154781");
      else line(56, 56, 200, 200, 21, "#ba3036");
    } else if (id === 26) {
      c.scale(2, 1);
      box(0, 0, 256, 256, "#1763ac");
      box(7, 7, 242, 242, paper, 12);
      box(14, 14, 228, 228, "#1763ac", 7);
      shape([27, 210, 128, 31, 229, 210], paper);
      oval(144, 82, 14, 14, ink);
      c.lineCap = "round";
      for (const [x, y, a, b, w] of [
        [135, 110, 116, 150, 21],
        [130, 121, 156, 147, 11],
        [134, 104, 105, 116, 11],
        [105, 116, 95, 138, 11],
        [124, 147, 163, 191, 13],
        [114, 143, 87, 192, 13],
      ]) {
        line(x, y, a, b, w, ink);
      }
    } else if (id === 27) {
      box(0, 0, 512, 256, "#efdc93");
      box(0, 0, 512, 66, "#403f47");
      text("CITY  ELECTRIC", 256, 37, 418, 38, paper);
      shape([42, 221, 124, 82, 206, 221], ink);
      shape([70, 204, 124, 113, 178, 204], brass);
      shape([127, 129, 107, 171, 125, 168, 118, 200, 146, 154, 126, 159], ink);
      text("CAUTION", 354, 133, 266, 57, ink);
      text("HIGH  VOLTAGE", 351, 197, 272, 31, "#ae362d");
    } else if (id >= 28) {
      const name = ["Sunset Strip", "Prism Crossing", "Electric Mile", "West Station"][id - 28];
      const base = id === 29 ? "#283970" : id === 31 ? "#26766b" : "#125890";
      box(0, 0, 512, 256, base);
      box(10, 11, 492, 234, paper, 13);
      box(18, 19, 476, 218, base, 8);
      box(49, 174, 415, 3, paper);
      text(name, 256, 104, 442, 82, paper);
      text("H I B I K I    C I T Y", 254, 208, 274, 27, paper);
    } else if (id === 19) {
      box(0, 0, 512, 256, "#d53244");
      text("SALE", 256, 103, 476, 167, paper, "italic 900");
      text("THIS   WEEK   ONLY", 256, 210, 395, 42, paper);
    } else townPrint(c, id - 10);
  };
  for (let i = 0; i < rooms; i++) {
    c.save();
    c.translate((i % 8) * width, (Math.floor(i / 8) * width) / 2);
    c.scale(width / 512, width / 512);
    c.beginPath();
    c.rect(0, 0, 512, 256);
    c.clip();
    if (i < 24) back(i);
    else if (i < 48) middle(i - 24);
    else if (i < 72) displayWindow(i - 48);
    else if (i < 88) apartment(i % 8, i >= 80);
    else if (i === 88) board(12, 13, 488, 230, "Hibiki Menu");
    else if (i === 89) cabinet(5, 6, 502, 244, 4, 3);
    else if (i === 90) cabinet(5, 6, 502, 244, 3, 2);
    else if (i === 91) cabinet(5, 6, 502, 244, 5, 1);
    else if (i === 92) poster(9, 9, 494, 238, "SUNSET", rose, brass);
    else if (i === 93) bouquet(257, 249, 219, true);
    else if (i === 94) bouquet(257, 249, 216);
    else if (i === 95) display(8, 8, 496, 240, "BAYWAVE", "#295983", true);
    else if (i < 128) sticker(i - 96);
    else if (i < 152) feature(i - 128);
    else if (i < 160) patron(i - 152);
    else narrowPrints(c, i - 160);
    c.restore();
  }
  const texture = new T.CanvasTexture(sheet);
  texture.anisotropy = 4;
  return texture;
}
