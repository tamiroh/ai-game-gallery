import { TAU, dice } from "./map";

const pigments = [
  ["#573592", "#fc6470", "#ffca67", "#ea433f", "#372070", "#fffcad"],
  ["#225ac3", "#38c3ed", "#ffecc1", "#04c7cd", "#1b4279", "#fff899"],
  ["#a32d69", "#fe775c", "#ffbc68", "#e84d51", "#382459", "#ffe5a6"],
  ["#271861", "#413ea3", "#fb557a", "#5440af", "#153475", "#5af5ff"],
  ["#1669b1", "#58bfc6", "#ffb157", "#477ed7", "#204065", "#fee887"],
  ["#1f195f", "#116fb2", "#42dccd", "#18b9c2", "#202161", "#f5d5a9"],
];
export const works = 6;
export function gallerySheet() {
  const paper = document.createElement("canvas");
  paper.width = 1920;
  paper.height = 800;
  const c = paper.getContext("2d")!;
  for (let i = 0; i < works; i++) {
    c.save();
    c.translate(640 * (i % 3), 400 * Math.floor(i / 3));
    c.beginPath();
    c.rect(0, 0, 640, 400);
    c.clip();
    coast(c, i);
    c.restore();
  }
  return paper;
}
type Brush = CanvasRenderingContext2D;
type Mark = [number, number];
function coast(c: Brush, id: number) {
  const rng = dice(45771 + id * 654);
  const [high, mid, warm, gleam, ink, sun] = pigments[id];
  const snow = "#fff7ca",
    red = "#e43436";
  const fill = (color: string, ...points: Mark[]) => {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(...points[0]);
    for (const p of points.slice(1)) c.lineTo(...p);
    c.closePath();
    c.fill();
  };
  const line = (x: number, y: number, a: number, b: number, col: string, width: number) => {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(a, b);
    c.strokeStyle = col;
    c.lineWidth = width;
    c.stroke();
  };
  const rect = (x: number, y: number, w: number, h: number, col: string) => {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  };
  const disc = (x: number, y: number, r: number, col: string) => {
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fillStyle = col;
    c.fill();
  };
  const wash = (y: number, end: number, p: string, q: string, r: string) => {
    const gradient = c.createLinearGradient(0, y, 0, end);
    gradient.addColorStop(0, p);
    gradient.addColorStop(0.6, q);
    gradient.addColorStop(1, r);
    c.fillStyle = gradient;
    c.fillRect(0, y, 640, end - y);
  };
  const stroke = (x: number, y: number, w: number, h: number, col: string) => {
    const dy = rng() * h;
    fill(
      col,
      [x, y + dy],
      [x + w * 0.061, y + 0.282 * h],
      [x + w * 0.425, y],
      [x + w * 0.901, y + h * 0.167],
      [x + w, y + dy],
      [x + w * 0.374, y + h],
      [x + w * 0.101, y + h * 0.906],
    );
  };
  const sx = [451, 219, 271, 476, 472, 206][id];
  const sy = [152, 132, 133, 63, 129, 88][id];
  const r = id % 2 === 0 ? 78 : id === 1 ? 49 : 28;
  wash(0, 258, high, mid, warm);
  for (let i = 0; i < 81; i++) {
    const x = rng() * 701 - 72,
      y = rng() * 194;
    stroke(x, y, 17 + rng() * 151, 3 + rng() * 11, id === 3 ? "#e046712f" : "#ffffff1c");
  }
  for (let j = 5; j > 0; j--) disc(sx, sy, r + 7 * j, sun + "15");
  disc(sx, sy, r, sun);
  if (id === 5) disc(sx + 9, sy - 4, r - 1, high);
  for (let i = 0; i < 114; i++) {
    const x = rng() * 818 - 168,
      y = rng() * 122 + 83;
    stroke(x, y, 27 + rng() * 174, 1.4 + rng() * 7, i % 4 === 1 ? high + "19" : warm + "5c");
  }
  if (id === 3 || id === 5) for (let i = 0; i < 112; i++) disc(rng() * 640, rng() * 153, rng() * 1.4, snow);
  for (let step = 0; step < 3; step++) {
    let prev = 267;
    const base = step * 19 + 201;
    for (let i = 0; i <= 29; i++) {
      const j = i * 23;
      const y = base - 15 * Math.cos(0.021 * j + step * 2) + 11 * Math.sin(0.029 * j + step) - rng() * 17;
      fill(ink + ["34", "3f", "68"][step], [j - 23, 258], [j - 23, prev], [j, y], [j, 258]);
      prev = y;
    }
  }
  const city = (x: number, end: number, scale: number, horizon: number, base: string) => {
    for (let w = 0; x < end; x += w + 1) {
      w = scale * (7 + rng() * 20);
      const h = scale * (16 + Math.pow(rng(), 2) * 81);
      rect(x, horizon - h, w, h, base);
      rect(x + w * 0.54, horizon - h, w * 0.46, h, ink + "99");
      if (h > 48) rect(x + w * 0.1, horizon - h - 5, w * 0.42, 8, base);
      for (let y = 6; y < h - 2; y += 7) {
        for (let j = 3; j < w - 3; j += 5)
          if (rng() < 0.29) rect(x + j, horizon - y, 2.69, 2.8, rng() > 0.5 ? sun : snow);
      }
    }
  };
  city(-10, 641, 0.591, 260, ink + "cb");
  wash(257, 400, warm, gleam, ink);
  for (let j = 0; j < 524; j++) {
    const x = rng() * 688 - 53,
      y = 258 + rng() * 144;
    const dx = Math.abs(x - sx);
    const col = dx < 29 + rng() * r ? snow + "ac" : j % 3 === 0 ? ink + "55" : warm + "6c";
    stroke(x, y, 4 + rng() * (36 + (y - 256) * 0.546), 0.69 + (0.029 * (y - 257) + 2) * rng(), col);
  }
  const yacht = (x: number, y: number, size: number) => {
    const h = size;
    fill(snow, [x, y - h], [x - h * 0.44, y - h * 0.071], [x, y - h * 0.097]);
    fill(red, [x + h * 0.049, y - 0.807 * h], [x + h * 0.471, y - 0.169 * h], [x + h * 0.049, y - 0.099 * h]);
    fill(
      ink,
      [x - 0.54 * h, y - h * 0.01],
      [x + h * 0.541, y - h * 0.111],
      [x + 0.327 * h, y + h * 0.073],
      [x - h * 0.34, y + 0.084 * h],
    );
    for (let i = 0; i < 6; i++)
      stroke(
        x - h * 0.463 + rng() * h * 0.42,
        y + h * (0.119 + i * 0.044),
        h * 0.427,
        h * 0.036,
        i % 2 ? ink + "83" : snow,
      );
  };
  if (id === 0) {
    for (const [x, y, s, a] of [
      [119, 266, 149, 0.82],
      [307, 267, 101, 0.44],
      [383, 265, 53, 0.71],
    ]) {
      fill(snow, [x - 8, y], [x - 2, y - s], [x + 2, y - s], [x + 5, y]);
      fill(ink, [x + 1, y - s], [x + 3, y - s], [x + 8, y], [x + 2, y]);
      disc(x, y - s, 6, ink);
      for (let j = 0; j < 3; j++) {
        const b = a + (j * TAU) / 3;
        const tip = (f: number, side: number): Mark => [
          x + s * (Math.sin(b) * f + Math.cos(b) * side),
          y - s + s * (Math.cos(b) * f - Math.sin(b) * side),
        ];
        fill(snow, tip(0, -0.014), tip(0.186, -0.054), tip(0.688, 0), tip(0.179, 0.025));
        fill(red, tip(0.559, -0.014), tip(0.689, 0), tip(0.564, 0.009));
      }
      disc(x, y - s, 4.7, red);
      for (let i = 0; i < 23; i++)
        stroke(x - 9 + rng() * 14, y + 4 + i * 2.7, 8 + rng() * 17, 2 + rng() * 3, ink + "84");
    }
    yacht(545, 318, 73);
    yacht(503, 284, 32);
  } else if (id === 1) {
    city(346, 642, 0.868, 264, "#237095");
    const deck = (x: number) => 248 - x * 0.078;
    const cable = (x: number) =>
      x < 117 ? 126 + (117 - x) * 0.861 : x > 461 ? 49 + 1.062 * (x - 461) : 201 - ((x - 267) / 194) ** 2 * 152;
    for (let x = 0; x < 641; x += 6) {
      const a = cable(x),
        b = cable(x + 6);
      if (a < deck(x)) line(x, a, x, deck(x), red, 1.51);
      line(x, a, x + 6, b, red, 5);
    }
    for (const x of [117, 461]) {
      const y = x === 117 ? 101 : 37,
        w = x === 117 ? 13 : 19;
      rect(x - 0.5 * w, y, w, 306 - y, red);
      rect(x + 0.17 * w, y, w * 0.35, 306 - y, ink);
      rect(x - 0.618 * w, y - 4, w * 1.258, 8, snow);
      rect(x - 0.81 * w, 287, 1.749 * w, 19, ink);
      disc(x, y - 4, 2.6, sun);
      for (let j = 0; j < 5; j++) stroke(x - w + rng() * w, 311 + j * 8, w * (0.71 + rng()), 7, red + "e3");
    }
    line(-5, deck(-5), 647, deck(647), ink, 18);
    line(-5, deck(-5) - 6, 647, deck(647) - 6, red, 11);
    for (let x = 0; x < 640; x += 22) line(x, deck(x) + 2, x + 11, deck(x) + 8, warm, 3);
    yacht(312, 305, 67);
    yacht(193, 341, 95);
  } else if (id === 2) {
    city(0, 279, 1.314, 276, "#823452");
    city(331, 640, 1.419, 271, "#633267");
    for (const d of [-1, 1]) {
      line(387 + 45 * d, 265, 387 + 6 * d, 129, ink, 12);
      line(387 + 36 * d, 244, 387 + 5 * d, 137, red, 7);
      for (let i = 0; i < 8; i++) {
        const y = 151 + i * 11;
        line(387 + d * (y - 94) * 0.229, y, 387 - d * (y - 85) * 0.231, y + 11, red, 3);
      }
    }
    rect(380, 43, 15, 112, red);
    rect(383, 20, 8, 63, ink);
    for (let y = 26; y < 87; y += 17) rect(382, y, 11, 8, snow);
    for (const y of [85, 109]) rect(360, y, 54, 9, red);
    rect(354, 94, 66, 16, ink);
    for (let x = 356; x < 418; x += 7) rect(x, 96, 5, 11, snow);
    disc(387, 19, 3, sun);
    yacht(222, 319, 51);
    yacht(151, 354, 88);
  } else if (id === 3) {
    city(0, 213, 1.193, 267, ink);
    const x = 291,
      y = 151,
      r = 116;
    rect(103, 257, 397, 13, ink);
    for (let j = 0; j < 48; j++) {
      const t = (TAU * j) / 48,
        s = t + TAU / 48;
      const point = (a: number, f = 1): Mark => [x + r * f * Math.cos(a), y + r * f * Math.sin(a)];
      for (const scale of [1, 0.84, 0.517])
        line(...point(t, scale), ...point(s, scale), scale === 0.84 ? gleam : sun, 2.2);
      line(x, y, ...point(t), j % 2 ? snow + "93" : gleam + "ba", 1.774);
      if (j % 2 === 0) {
        const [a, b] = point(t);
        rect(a - 8, b - 7, 16, 16, ink);
        rect(a - 6, b - 5, 12, 8, snow);
        rect(a - 8, b + 2, 16, 6, j % 4 === 0 ? "#ff457b" : sun);
      }
    }
    for (const d of [-1, 1]) {
      line(x, y, x + 64 * d, 265, ink, 11);
      line(x, y, x + 64 * d, 265, snow, 3);
    }
    disc(x, y, 17, ink);
    disc(x, y, 12, sun);
    for (let x = 130; x < 465; x += 55) {
      rect(x, 264, 9, 32, ink);
      for (let j = 0; j < 11; j++)
        stroke(x - 11 + rng() * 15, 291 + j * 8, 23 + rng() * 28, 5 + rng() * 3, j % 2 ? gleam + "bc" : sun + "ae");
    }
    yacht(551, 311, 55);
  } else if (id === 4) {
    for (let i = 0; i < 3; i++) {
      const x = 41 + i * 88,
        y = 87 + i * 49;
      line(x, 255, x + 22, y, ink, 9);
      line(x + 16, y + 14, x + 129, y - 45, red, 11);
      line(x + 19, y - 21, x + 91, y - 25, ink, 2);
      line(x + 21, y - 20, x + 16, y + 37, red, 5);
      line(x + 104, y - 33, x + 104, y + 44, ink, 1.3);
    }
    fill(ink, [84, 229], [384, 224], [590, 198], [514, 301], [168, 311]);
    fill(red, [169, 293], [524, 289], [504, 309], [169, 314]);
    for (let y = 0; y < 4; y++) {
      const x = 172 + 26 * y;
      const a = 217 - 18 * y;
      rect(x, a, 327 - y * 43, 18, snow);
      for (let j = 0; j < 319 - 43 * y; j += 16) rect(x + 2 + j, a + 2, 11, 8, ink);
    }
    for (let j = 0; j < 16; j++) disc(181 + j * 21, 255 - 0.704 * j, 3, sun);
    for (let j = 0; j < 3; j++) {
      const x = 262 + 61 * j;
      fill(red, [x, 164], [x - 9, 112], [x + 22, 112], [x + 30, 164]);
      rect(x - 9, 111, 32, 12, ink);
      rect(x - 3, 137, 30, 9, snow);
    }
    for (let j = 0; j < 51; j++)
      stroke(75 + rng() * 419, 308 + rng() * 39, 94 * rng(), 2 + rng() * 6, j % 3 === 0 ? ink + "b2" : snow + "bd");
  } else {
    fill(ink, [0, 362], [120, 308], [228, 318], [340, 223], [399, 237], [520, 186], [640, 228], [640, 400], [0, 400]);
    fill(snow, [397, 237], [419, 104], [452, 104], [466, 237]);
    fill(red, [406, 183], [412, 149], [457, 149], [461, 183]);
    fill(ink + "73", [397, 236], [419, 104], [431, 104], [424, 238]);
    fill(sun + "43", [425, 88], [0, 26], [0, 164], [425, 104]);
    rect(402, 103, 67, 11, ink);
    rect(414, 78, 44, 25, sun);
    fill(red, [401, 78], [435, 52], [471, 78]);
    for (let i = 0; i < 4; i++) rect(414 + i * 14, 78, 3, 25, ink);
    rect(433, 43, 5, 17, ink);
    for (const [x, y] of [
      [321, 228],
      [501, 217],
    ]) {
      rect(x - 43, y - 31, 82, 41, snow);
      rect(x - 28, y - 23, 21, 33, red);
      rect(x + 6, y - 23, 21, 24, ink);
      fill(red, [x - 54, y - 29], [x - 3, y - 56], [x + 49, y - 29]);
    }
    for (let i = 0; i < 60; i++) {
      const x = 331 + rng() * 311;
      stroke(x, 244 + rng() * 126, 13 + rng() * 62, 3 + rng() * 8, i % 3 ? mid : gleam);
    }
    yacht(103, 299, 54);
  }
  for (let j = 0; j < 6; j++) {
    const x = 69 + 74 * j + rng() * 61,
      y = 41 + rng() * 69;
    const s = 4 + rng() * 10;
    fill(
      ink,
      [x - s, y - s * 0.393],
      [x - s * 0.42, y - s * 0.469],
      [x, y],
      [x + s * 0.546, y - s * 0.613],
      [x + s, y - s * 0.683],
      [x, y + s * 0.319],
    );
  }
  for (let i = 0; i < 2107; i++)
    stroke(
      -10 + rng() * 670,
      rng() * 400,
      3 + rng() * 22,
      0.473 + rng() * 2.19,
      rng() > 0.5 ? "#fffad729" : "#27245020",
    );
}
