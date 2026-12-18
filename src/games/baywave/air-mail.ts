import { cinemaCourt, dice, smooth, TAU } from "./map";

const { sin, cos, PI } = Math;
const cream = "#fff1ca",
  blue = "#153256",
  navy = "#17204a",
  red = "#e7333c",
  peach = "#ffca77",
  gold = "#ff9f2e";
const width = 960,
  height = 540;
const wrap = (x: number, span: number) => x - Math.floor(x / span) * span;
function frame(c: CanvasRenderingContext2D) {
  type Fill = string | CanvasGradient;
  const box = (x: number, y: number, w: number, h: number, color: Fill) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  const oval = (x: number, y: number, w: number, h: number, color: Fill, a = 0) => {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, w, h, a, 0, TAU);
    c.fill();
  };
  const poly = (color: Fill, ...points: number[]) => {
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    c.closePath();
    c.fill();
  };
  const line = (color: Fill, w: number, ...points: number[]) => {
    c.strokeStyle = color;
    c.lineWidth = w;
    c.beginPath();
    for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    c.stroke();
  };
  const grad = (start: number, end: number, ...colors: string[]) => {
    const g = c.createLinearGradient(0, start, 0, end);
    colors.forEach((q, i) => g.addColorStop(i / (colors.length - 1), q));
    return g;
  };
  const type = (title: string, x: number, y: number, font: string, color: string) => {
    c.fillStyle = color;
    c.font = font;
    c.textAlign = "center";
    c.fillText(title, x, y);
  };
  const place = (x: number, y: number, d: number, a: number, paint: () => void) => {
    c.save();
    c.translate(x, y);
    c.scale(d, d);
    c.rotate(a);
    paint();
    c.restore();
  };
  const letter = (x: number, y: number, d: number, a = 0) =>
    place(x, y, d, a, () => {
      box(-77, -43, 154, 86, cream);
      line("#cc6951", 4, -76, 42, -2, -7, 76, 42);
      poly("#ffdfa6", -77, -43, 77, -43, 0, 14);
      line(red, 5, -77, -43, 0, 14, 77, -43);
      oval(0, 11, 13, 13, red);
      oval(0, 11, 7, 7, "#ad3639");
    });
  const aeroplane = (x: number, y: number, d: number, a: number, t: number, taxi = false) =>
    place(x, y, d, a, () => {
      const runway = taxi ? smooth(4.49, 2.29, t) : 0;
      for (const dx of [-68, 34]) {
        line(blue, 5, dx - 15, 5, dx + 6, 41, dx + 24, 8);
        oval(dx + 6, 41, 11, 11, navy);
        oval(dx + 6, 41, 4, 4, peach);
      }
      place(0, 0, 1, 0, () => {
        c.scale(1, 1 - runway * 0.935);
        poly("#be2b36", -13, -7, 17, -88, 59, -88, 45, -8);
        poly(gold, 13, -78, 56, -78, 54, -64, 8, -64);
      });
      oval(25, -19, 42, 32, "#285879");
      oval(23, -18, 39, 30, "#8ad6df");
      line(blue, 5, 31, -52, 16, -16);
      oval(38, -40, 9, 2, cream, 0.45);
      poly(red, -89, 7, -147, -64, -105, -64, -46, -5);
      poly(cream, -130, -43, -88, -43, -80, -34, -123, -34);
      oval(-103, -3, 52, 7, "#ae2636", 0.24);
      poly(red, -111, -15, 36, -31, 79, -24, 106, -16, 106, 18, 57, 29, 1, 25, -116, 0);
      oval(46, -1, 61, 30, red);
      poly(cream, -116, -8, 93, -12, 91, 4, -106, -3);
      poly("#bc293b", -113, 0, 101, 13, 96, 24, 54, 31, -13, 23);
      letter(-60, 1, 0.23);
      place(0, 5, 1, 0, () => {
        c.scale(1, 1 - runway * 0.763);
        poly(red, -16, 0, 38, 0, 1, 82, -72, 82);
        poly(cream, -57, 61, 12, 61, 5, 72, -65, 72);
        line("#a12735", 3, -69, 82, 0, 82, 39, 0);
      });
      oval(93, 0, 17, 26, "#fc9a34");
      oval(107, 0, 9, 22, blue);
      oval(117, 0, 10, 67, "#fff4c94d");
      oval(117, 0, 5, 5 + Math.abs(61 * sin(26 * t)), cream, 0.091 * cos(26 * t));
      oval(120, 0, 12, 10, peach);
    });

  const clouds = (time: number, ink: string, speed: number, y: number, scale: number) => {
    for (let i = 0; i < 6; i++) {
      const x = wrap(577 * i - time * speed, 1680) - 340;
      place(x, y + 87 * sin(5.18 * i), scale * (1 - 0.106 * (i % 3)), 0, () => {
        oval(0, 0, 157, 11, ink);
        oval(-60, -14, 63, 17, ink);
        oval(-31, -26, 39, 32, ink);
        oval(21, -16, 41, 24, ink);
        oval(112, -34, 49, 4, ink);
      });
    }
  };
  const gulls = (t: number, y: number, scale: number) => {
    for (let i = 0; i < 5; i++) {
      const x = wrap(1352 - t * 115 + 69 * i, 1440) - 170;
      const b = y + 32 * cos(i * 1.97) + 15 * sin(t * 1.712 + i);
      const q = 1 - 0.051 * i;
      place(x, b, scale * q, 0.081 * sin(t * 3.39 + i), () => {
        const h = 19 * sin(t * 5.11 + i * 2.41);
        poly(cream, -8, -2, 0, h, 18, h * 1.3, 6, h * 0.83, 1, 1, 17, -h * 0.39, 31, -h * 0.6, 9, 3);
        oval(0, 0, 14, 4, cream);
        poly(gold, -12, -2, -21, 1, -12, 2);
      });
    }
  };
  const mountains = (t: number, y: number, ink: string, snow: string, v: number, scale = 1) => {
    for (let j = 0; j < 7; j++) {
      const x = wrap(j * 279 - t * v, 1953) - 410;
      const h = y - (154 + sin(j * 4.79) * 68) * scale;
      poly(
        ink,
        x - 401,
        y + 16,
        x - 124,
        h + 87,
        x - 78,
        h + 67,
        x,
        h,
        x + 113,
        h + 74,
        x + 162,
        h + 78,
        x + 359,
        y + 16,
      );
      poly(snow, x - 78, h + 67, x, h, x + 99, h + 65, x + 37, h + 45, x + 29, h + 63, x - 32, h + 32, x - 19, h + 22);
    }
    box(0, y, width, height, ink);
  };
  const bay = (t: number, y: number, c1: string, c2: string, shine: string, sun: number, speed: number) => {
    box(0, y, width, height - y, grad(y, height, c1, c2));
    const r = dice(733);
    for (let j = 0; j < 124; j++) {
      const u = r();
      const x = wrap(r() * 1300 - t * speed * (0.3 + u), 1300) - 160;
      const z = y + (height - y) * u;
      const w = (14 + r() * 107) * (0.361 + u) + 11 * sin(j + t * 1.41);
      if (w > 0) box(x, z, w, 1 + 4 * u, "#ffffff36");
    }
    for (let j = 0; j < 66; j++) {
      const u = r();
      const x = sun + (r() - 0.5) * (81 + 192 * u) + 23 * sin(1.43 * t + j);
      const w = (27 + 82 * r()) * (1 - 0.4 * u) + 12 * cos(j + t * 1.932);
      box(x - w / 2, y + (height - y) * u, w, 2 + 3 * r(), shine);
    }
  };
  const towers = (t: number, y: number, base: string, shade: string, window: string, speed: number, scale: number) => {
    const rng = dice(418);
    for (let i = 0; i < 24; i++) {
      const x = wrap(i * 61 - t * speed, 1464) - 125;
      const w = 31 + rng() * 42;
      const h = (i % 7 === 3 ? 205 : 48 + 107 * rng()) * scale;
      const p = y - h;
      box(x, p, w, h, base);
      box(x, p, w * 0.19, h, shade);
      box(x + 7, p - 11, w * 0.38, 13, shade);
      if (i % 3 === 1) box(x + w * 0.383, p - 28, 2, 23, shade);
      for (let j = 8; j < h - 4; j += 12) {
        if ((j + i * 17) % 7 === 2) continue;
        box(x + w * 0.24, p + j, w * 0.45, 4, window);
        box(x + w * 0.76, p + j, w * 0.14, 4, window);
      }
    }
  };
  const wheel = (time: number, x: number, y: number, r: number) => {
    place(x, y, r / 100, 0, () => {
      line(blue, 13, -66, 120, 0, 0, 66, 120);
      c.beginPath();
      c.arc(0, 0, 99, 0, TAU);
      c.strokeStyle = cream;
      c.lineWidth = 5;
      c.stroke();
      for (let i = 0; i < 16; i++) {
        const a = (i * PI) / 8 + time * 0.239,
          u = 99 * cos(a),
          v = 99 * sin(a);
        line(cream, 2, 0, 0, u, v);
        oval(u, v + 7, 10, 12, [red, peach, "#69c5cd", cream][i % 4]);
        box(u - 7, v + 2, 14, 6, blue);
      }
      oval(0, 0, 11, 11, red);
    });
  };
  const beacon = (t: number, x: number, y: number, d: number) =>
    place(x, y, d, 0, () => {
      poly(blue, -163, 24, -138, 5, -73, 1, -58, -21, 42, -28, 67, 0, 173, 27);
      poly(cream, -46, 0, -28, -159, 28, -159, 46, 0);
      poly(red, -40, -54, -35, -99, 35, -99, 40, -54);
      poly("#652c4b4f", -46, 0, -28, -159, -10, -159, -16, 0);
      box(-39, -177, 78, 19, navy);
      box(-22, -219, 44, 47, peach);
      oval(0, -195, 12, 16, cream);
      for (const q of [-1, 1]) box(q * 24, -219, 6, 46, navy);
      box(-14, -141, 16, 23, navy);
      box(2, -38, 18, 37, blue);
      poly(red, -36, -216, -17, -233, 0, -241, 27, -232, 38, -216);
      poly("#fff8c853", 0, -207, 0, -183, 883 * cos(t * 1.41), -63, 883 * cos(t * 1.41), -297);
      oval(0, -194, 29, 28, "#fff6da59");
      oval(0, -194, 11, 10, cream);
    });
  const titles = (t: number) => {
    box(0, 0, width, height, grad(0, 540, blue, "#2088a7", "#66c7b2"));
    for (let i = 0; i < 32; i++)
      place(482, 278, 1, (i * PI) / 16 + t * 0.027, () => poly("#fff8ab11", 0, 0, 680, 0, 680, 52));
    clouds(t, "#ffe2b3", 42, 448, 1.31);
    aeroplane(-274 + t * 281, 439 - t * 65, 1.4, -0.266, t);
    place(480, 254, 0.917 + 0.025 * t, -0.092, () => {
      type("A   S C O P E    P I C T U R E", 0, -109, "bold 25px Georgia", peach);
      for (const [y, c] of [
        [48, blue],
        [42, red],
        [35, cream],
      ] as const)
        type("AIR MAIL", 0, y, "italic 900 142px Arial", c);
      poly(gold, -333, 68, 328, 58, 242, 84, -281, 77);
      type("H  I  B  I  K  I      •      C  O  L  O  R", 0, 145, "bold 24px Arial", cream);
    });
  };

  const takeoff = (t: number) => {
    const q = smooth(1.9, 7.656, t);
    box(0, 0, width, height, grad(0, 431, "#338eca", "#a6dfce", "#ffebba"));
    oval(679 - t * 13, 178 + 62 * q, 74, 74, "#fff4c5");
    clouds(t, cream, 49, 158 + 211 * q, 0.839);
    mountains(t, 407 + q * 128, "#548da0", "#b3d6c6", 83, 0.594);
    const floor = 351 + q * 171;
    towers(t, floor, "#157087", "#166080", "#61bca9", 114, 0.591);
    place(729 - t * 238, floor, 1, 0, () => {
      poly(blue, -13, 0, -7, -104, 25, -104, 34, 0);
      box(-42, -139, 106, 42, cream);
      box(-42, -134, 106, 26, blue);
      for (let i = -3; i <= 3; i++) box(7 + i * 13, -135, 3, 29, cream);
      box(16, -192, 3, 69, blue);
      box(14, -195, 7, 7, red);
    });
    box(0, floor, width, 228, "#72a35d");
    box(0, floor + 24, width, 116, "#4b5872");
    for (let j = 0; j < 7; j++) box(wrap(j * 223 - t * 491, 1561) - 199, floor + 71, 139, 12, cream);
    const u = smooth(2.2, 6.94, t);
    aeroplane(
      258 + t * 45 + 622 * smooth(6.14, 8, t),
      floor + 33 - u * 355,
      1.763 - u * 0.42,
      -0.331 * sin(u * PI * 0.871) - 0.008,
      t,
      true,
    );
    for (let i = 0; i < 4; i++) {
      const x = wrap(513 * i - t * 663, 2052) - 210;
      box(x, floor + 91, 6, 79, blue);
      oval(x + 3, floor + 92, 10, 8, gold);
    }
  };
  const harbour = (t: number) => {
    box(0, 0, width, height, grad(0, 408, "#3098c0", "#93d2cf", "#ffe7a2"));
    oval(788 - 22 * t, 135, 65, 65, cream);
    clouds(t, cream, 38, 129, 0.727);
    mountains(t, 398, "#5ba2a1", "#add9b8", 42, 0.638);
    towers(t, 385, "#25849a", "#22718d", "#8ad5cd", 82, 0.716);
    towers(t, 392, "#195f84", "#184877", "#dcaa79", 136, 0.549);
    wheel(t, 1086 - t * 164, 282, 112);
    bay(t, 387, "#46b8c2", "#157293", "#fff1b385", 788 - 22 * t, 157);
    aeroplane(
      370 + 19 * t + 81 * sin(t * 0.751),
      171 + 33 * cos(t * 1.057),
      1.37 + 0.247 * sin(t * 0.611),
      0.062 * sin(t * 1.119),
      t,
    );
    for (let i = 0; i < 2; i++) {
      const x = wrap(479 + i * 856 - t * 328, 1712) - 214;
      const y = 513 - i * 19 + 4 * sin(2.354 * t);
      poly(cream, x - 147, y - 5, x + 129, y - 5, x + 86, y + 15, x - 115, y + 15);
      poly(cream, x - 103, y - 15, x + 8, y - 219, x + 8, y - 15);
      poly(red, x + 17, y - 15, x + 17, y - 194, x + 89, y - 15);
    }
    gulls(t, 221, 1.211);
  };
  const summit = (t: number) => {
    box(0, 0, width, height, grad(0, height, "#405da8", "#ffaaa5", "#ffbc68"));
    oval(318 - 12 * t, 192, 92, 92, "#fff7c9");
    clouds(t, "#ffdcc0", 62, 215, 0.881);
    mountains(t, 416, "#926890", "#ffd5ad", 59, 1.277);
    mountains(t, 488, "#4b537d", "#ce96ab", 101, 1.072);
    aeroplane(201 + 79 * t, 236 - 77 * sin(0.643 * t), 1.671 - 0.074 * t, -0.31 * cos(0.643 * t), t);
    mountains(t, 615, "#253956", "#646988", 263, 0.941);
    clouds(t, "#fbccab", 343, 489, 1.719);
    clouds(t + 2.6, "#ffe6c7", 424, 556, 1.286);
  };
  const sunset = (t: number) => {
    const q = smooth(1.637, 8, t);
    const x = 793 - t * 48;
    box(0, 0, width, height, grad(0, 424, "#473a86", "#df5989", "#ff9849", "#ffd775"));
    oval(x, 287 + q * 62, 112, 112, "#fff3b0");
    clouds(t, "#ffc095", 51, 191, 0.627);
    bay(t, 361, "#f27459", "#37316a", "#ffef9d96", x, 76);
    for (let i = 0; i < 4; i++) {
      const x = wrap(433 * i - 110 * t, 1732) - 219;
      const y = 383 + 18 * cos(1.37 * i);
      poly(blue, x - 152, y - 17, x + 122, y - 17, x + 82, y + 7, x - 123, y + 7);
      box(x - 116, y - 29, 61, 15, blue);
      box(x - 83, y - 56, 19, 44, blue);
      line(navy, 3, x + 57, y - 17, x + 57, y - 82, x + 90, y - 53);
    }
    beacon(t + 2.481, 1091 - 164 * t, 444, 1.138);
    const u = smooth(2, 6, t);
    aeroplane(43 + t * 123, 141 + 57 * sin(0.541 * t), 0.859 + 0.37 * u, 0.169 * cos(0.541 * t), t);
    gulls(t, 235, 1.367);
  };
  const delivery = (t: number) => {
    const u = smooth(1.93, 7.61, t);
    const rng = dice(427);
    box(0, 0, width, height, grad(0, 472, "#131b49", "#633685", "#fb8b71"));
    for (let i = 0; i < 114; i++) {
      const r = 1.36 + 0.863 * sin(2.143 * t + i * 0.784);
      oval(960 * rng(), 335 * rng(), r, r, cream);
    }
    oval(821, 126, 57, 57, cream);
    clouds(t, "#be74a7", 17, 244, 0.443);
    towers(4 * (1 - Math.exp(-t * 0.26)), 482, blue, navy, "#f29a60", 13, 0.819);
    wheel(t, 163, 397, 109);
    box(0, 482, width, 88, "#121939");
    const floor = 623 - 141 * u;
    const xp = 522;
    place(xp, floor, 1, 0, () => {
      box(-26, -149, 52, 175, blue);
      box(-18, -146, 12, 156, "#804871");
      box(-93, -239, 186, 133, "#b53148");
      box(-101, -233, 202, 133, red);
      box(-108, -240, 216, 17, peach);
      box(-108, -106, 216, 11, peach);
      box(-78, -211, 156, 33, navy);
      type("M A I L", 0, -130, "bold 35px Georgia", cream);
    });
    const planeX = -246 + t * 231,
      planeY = 132 + 13 * sin(t * 1.8);
    const q = smooth(2.12, 7.83, t),
      v = smooth(6.142, 7.713, t);
    const px = 244 + q * 278 + 112 * (1 - v) * sin(PI * 3 * q);
    const py = 194 + q * 91;
    if (t > 2.12 && v < 1) {
      if (v > 0) {
        c.save();
        c.beginPath();
        c.rect(0, 0, width, floor - 182);
        c.clip();
      }
      place(px, py, 1, 0.29 * sin(PI * 4 * q) * (1 - v), () => {
        const k = smooth(2.13, 3.38, t) * (1 - smooth(5.11, 6.992, t));
        if (k > 0.01)
          place(0, 0, k, 0, () => {
            for (let i = -1; i <= 1; i++) line(cream, 2, 0, 4, i * 93, -91);
            for (let i = -3; i <= 3; i++) {
              const arc = (j: number) => -93 - 75 * Math.sqrt(Math.max(0, 1 - (j / 3.5) ** 2));
              poly(
                i % 2 ? red : cream,
                -15.4 + i * 30,
                -93,
                -15.4 + i * 30,
                arc(i - 0.5),
                i * 30,
                arc(i),
                15.4 + i * 30,
                arc(i + 0.5),
                15.4 + i * 30,
                -93,
              );
            }
            for (let i = -3; i <= 3; i++) oval(i * 30, -93, 15.5, 11, i % 2 ? red : cream);
          });
        letter(0, 49 * v, 0.62 + 0.167 * sin(q * PI), 0.077 * cos(t * 1.857) * (1 - v));
      });
      if (v > 0) c.restore();
    }
    aeroplane(planeX, planeY, 1.431, -0.029, t);
    const end = smooth(7.626, 8.392, t);
    if (end > 0) {
      c.save();
      c.globalAlpha = end;
      type("The End", 481, 185, "italic bold 116px Georgia", navy);
      type("The End", 481, 181, "italic bold 116px Georgia", cream);
      for (let i = -1; i <= 1; i++)
        place(478 + i * 102, 223, 1, t, () => poly(gold, -16, 0, -4, -4, 0, -16, 4, -4, 16, 0, 4, 4, 0, 16, -4, 4));
      c.restore();
    }
  };
  const vignette = c.createRadialGradient(480, 270, 191, 480, 270, 607);
  vignette.addColorStop(0, "#42234400");
  vignette.addColorStop(1, "#21134c63");
  return (time: number) => {
    const t = wrap(time, cinemaCourt.length);
    const rng = dice(78 + Math.floor(211 * t));
    c.save();
    c.translate(0.593 * rng(), rng() - 0.5);
    if (t < 4) titles(t);
    else if (t < 12) takeoff(t - 4);
    else if (t < 21) harbour(t - 12);
    else if (t < 29) summit(t - 21);
    else if (t < 38) sunset(t - 29);
    else delivery(t - 38);
    box(0, 0, width, height, vignette);
    for (let i = 0; i < 54; i++) box(rng() * width, rng() * height, 1 + rng() * 3, 1 + rng() * 3, "#f9eac933");
    if (rng() < 0.11) box(rng() * width, 0, 1, height, "#fff9ad29");
    c.restore();
    const f = Math.min(1, smooth(0, 0.276, t), smooth(48, 47.34, t));
    if (f < 1) box(0, 0, width, height, "rgba(12,17,42," + (1 - f) + ")");
  };
}

export function airMail(screen: HTMLCanvasElement) {
  const c = screen.getContext("2d", { alpha: false })!;
  c.setTransform(screen.width / width, 0, 0, screen.height / height, 0, 0);
  return frame(c);
}
