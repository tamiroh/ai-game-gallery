import { Fx, type Kit, tone } from "./kit";
import { cream, iron, lantern, wood } from "./scenery";
import { flyer, notice } from "./architecture";
import { badge } from "./signs";
import type { Front } from "./tenements";

const dark = 0x252942,
  brass = 0xd39639,
  light = 0xffd285;
const { PI } = Math;
type Wall = Front & { trim: number; roof: number; accent: number };

function sill(k: Kit, width: number, seed: number, tint: number) {
  k.box(0, 0.94, 0.218, width, 0.312, 0.411, tint, Fx.woodgrain);
  k.box(0, 1.037, 0.239, width + 0.046, 0.068, 0.453, wood, Fx.woodgrain);
  const n = Math.ceil(width / 0.823);
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5 - n / 2) * width) / n;
    k.oval(
      x,
      1.153,
      0.261,
      0.924,
      0.46,
      0.417,
      j % 2 ? 0x41884a : 0x91a837,
      Fx.leaf,
      6,
      4,
      0,
      0.339,
      (seed + j) * 1.363,
    );
    for (const d of [-1, 1]) {
      const y = 1.188 + 0.121 * Math.sin(j + seed + 1.453 * d);
      k.oval(
        x + d * 0.157,
        y,
        0.384,
        0.218,
        0.182,
        0.161,
        [0xc93642, 0xff9b7e, cream, 0xf788a6][(seed + j) % 4],
        Fx.paint,
        6,
        3,
      );
    }
  }
}

function rail(k: Kit, w: number, c: number) {
  k.box(0, 1.032, 0.141, w, 0.219, 0.237, c, Fx.panel);
  k.box(0, 1.582, 0.242, w, 0.056, 0.071, c, Fx.chrome);
  const n = Math.ceil(w / 0.24);
  for (let j = 0; j <= n; j++) k.box((j / n - 0.5) * w, 1.291, 0.234, 0.042, 0.589, 0.048, c, Fx.panel);
  for (const d of [-1, 1]) k.box(d * w * 0.495, 1.57, 0.124, 0.055, 0.079, 0.294, c, Fx.panel);
}

function casework(k: Kit, i: number, w: number, seed: number, c: number, color: number) {
  const h = 2.357;
  k.box(0, 1.917, 0.123, w + 0.007, h + 0.261, 0.173, c, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(d * (w * 0.5 - 0.038), 1.919, 0.207, 0.091, h + 0.216, 0.14, brass, Fx.chrome);
    k.box(0, 1.918 + d * (h * 0.5 + 0.076), 0.181, w, 0.146, 0.313, c, Fx.panel);
    k.box(0, 1.918 + d * (h * 0.5 + 0.024), 0.242, w - 0.137, 0.047, 0.119, color, Fx.lamp);
  }
  if (i % 3 === 0) notice(k, 0, 1.917, 0.231, w - 0.211, Math.min(h - 0.038, (w - 0.212) * 0.5), 10 + ((seed + i) % 9));
  else {
    const n = w > 3.216 ? 2 : 1;
    for (let j = 0; j < n; j++) {
      const x = ((j - (n - 1) / 2) * w) / n;
      const height = Math.min((w / n - 0.14) * 1.455, h - 0.06);
      flyer(k, x, 1.917, 0.236, height * 0.663, height, (seed + i * 5 + j * 7) % 24);
    }
  }
}

function lightbox(k: Kit, x: number, a: Wall, color: number) {
  k.local(x, 0, 0, 0, () => {
    const sign = a.style === "theatre" || a.style === "modern" || a.seed % 3 === 1;
    k.box(0, 3.948, 0.096, 0.198, 0.848, 0.212, iron, Fx.lacquer);
    if (!sign) {
      k.box(0, 4.026, 0.473, 0.118, 0.137, 1.072, a.roof, Fx.lacquer);
      k.rod([0, 3.648, 0.09], [0, 4.013, 0.583], 0.051, brass, Fx.chrome, 5);
      k.post(0, 3.737, 0.82, 0.029, 0.245, iron, Fx.paint, 6);
      lantern(k, 0, 3.375, 0.82, a.style === "cafe" ? 0xf54f32 : color, 0.313);
      return;
    }
    const w = Math.min(1.944, a.d * 0.154);
    const center = w * 0.5 + 0.441;
    k.box(0, 3.361, center, 0.172, w * 0.517, w + 0.109, iron, Fx.panel);
    k.box(0, 3.352, center, 0.198, w * 0.521, w + 0.066, color, Fx.lamp);
    k.box(0, 3.898, (w + 0.508) * 0.5, 0.111, 0.103, w + 0.543, iron, Fx.panel);
    for (const d of [-1, 1]) {
      k.box(0, 3.713, center + w * d * 0.294, 0.053, 0.431, 0.058, brass, Fx.chrome);
      k.local(d * 0.116, 3.352, center, d * PI * 0.5, () => badge(k, 0, 0, 0, w, w * 0.481, a.shop));
    }
  });
}

export function courtPassage(k: Kit, a: Wall) {
  const side = a.entranceSide;
  if (!side) return;
  const { d, style, trim, roof, seed, shop, w } = a;
  const night = style === "theatre",
    home = shop < 0;
  const color = night ? a.accent : light;
  const frame = night ? dark : home ? roof : tone(trim, 0.721);
  k.local(side * w * 0.5, 0, 0, side * PI * 0.5, () => {
    const n = Math.max(2, Math.round(d / 4.84));
    const width = d * 0.86,
      cell = width / n;
    const gallery = !home && (night || seed % 7 === 1 || shop === 4 || shop === 22 || shop === 21);
    for (const dy of [-1, 1]) {
      k.box(0, 1.987 + 1.103 * dy, 0.08, width + 0.147, 0.109, 0.202, frame, Fx.panel);
      k.box(0, dy < 0 ? 0.241 : 3.808, 0.081, d, 0.328, 0.207, dy < 0 ? trim : frame, Fx.cutStone);
      k.box(dy * (d * 0.5 - 0.162), 2.197, 0.058, 0.281, 4.397, 0.167, trim, Fx.cutStone);
    }
    for (let i = 0; i <= n; i++) {
      const x = cell * (i - n / 2);
      k.box(x, 1.99, 0.094, 0.136, 2.263, 0.216, frame, Fx.woodgrain);
      if (i === n) continue;
      k.local(x + cell * 0.5, 0, 0, 0, () => {
        if ((gallery && (!night || i % 3 !== 0)) || (!home && seed % 3 === 0 && i === seed % n)) {
          casework(k, i, cell - 0.133, seed, frame, color);
          return;
        }
        k.box(0, 2.537, 0.138, cell, 0.084, 0.142, frame, Fx.panel);
        k.box(0, 2.006, 0.112, 0.068, 2.178, 0.173, frame);
        if (home || ((style === "cafe" || style === "garden") && (seed + i) % 3 === 0)) {
          if ((i + seed) % 2 === 0) sill(k, cell * 0.841, seed + i, roof);
          else rail(k, cell * 0.86, frame);
          if (home && i % 2 === seed % 2) {
            for (const d of [-1, 1])
              k.box(d * cell * 0.412, 1.998, 0.173, cell * 0.159, 2.123, 0.114, trim, Fx.shutter);
          }
        } else if ((night || seed % 2 === 0) && Math.abs(x + cell * 0.5 + side * d * 0.307) > cell * 0.5 + 0.083) {
          k.box(0, 3.292, 0.284, cell - 0.113, 0.161, 0.557, iron, Fx.chrome);
          k.box(0, 3.181, 0.456, cell - 0.228, 0.086, 0.148, color, Fx.lamp);
          if (night) k.box(0, 1.03, 0.126, cell - 0.131, 0.089, 0.152, color, Fx.neon);
        } else rail(k, cell * 0.928, frame);
      });
    }
    if (!home && seed % 5 !== 2) lightbox(k, -side * d * 0.307, a, color);
    for (const side of [-1, 1]) {
      const x = side * (width * 0.5 + 0.086);
      k.box(x, 2.379, 0.171, 0.218, 0.689, 0.317, frame, Fx.panel);
      k.oval(x, 2.461, 0.348, 0.24, 0.416, 0.219, color, Fx.lamp, 6, 5);
      k.post(x, 2.598, 0.348, 0.183, 0.137, brass, Fx.chrome, 8, 0.09);
    }
  });
}
