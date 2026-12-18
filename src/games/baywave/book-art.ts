import { Fx, type Kit, type V } from "./kit";
import { paperInks, star } from "./postcard";
import { raisedLetters } from "./raised-letters";
const { cream, midnight, teal, sky, gold, indigo, pink, violet, red, honey, blue } = paperInks;
const titles = [
  "",
  "RIME",
  "BLUE",
  "INK",
  "HAIKU",
  "OWL",
  "ORBIT",
  "TIDE",
  "DUSK",
  "MARS",
  "BAY",
  "RAIL",
  "SKY",
  "COAST",
  "MAPS",
  "TYPE",
  "LINE",
  "FOLD",
  "OPAL",
  "BLOOM",
];
const { sin, cos, PI } = Math;
export function cover(k: Kit, id: number, w: number, h: number) {
  const title = titles[id],
    s = w * 0.453;
  const bg = [midnight, cream, blue, gold, teal][id % 5];
  const fg = [cream, red, cream, midnight, gold][id % 5];
  const accent = [honey, indigo, pink, violet, cream][id % 5];
  k.front(0, 0, 0, w, h, bg, Fx.washi);
  const disk = (x: number, y: number, r: number, c: number, z = 0.004) => {
    const p = (i: number): V => [x + r * cos((i * PI) / 10), y + r * sin((i * PI) / 10), z];
    for (let j = 0; j < 20; j++) k.tri([x, y, z], p(j), p(j + 1), c, Fx.washi);
  };
  const rect = (x: number, y: number, a: number, b: number, c: number, z = 0.004) =>
    k.front(x, y, z, a, b, c, Fx.washi);
  const flag = (a: number, b: number, x: number, y: number, u: number, v: number, c: number, z = 0.005) => {
    const sign = (x - a) * (v - b) - (y - b) * (u - a);
    if (sign > 0) k.tri([a, b, z], [x, y, z], [u, v, z], c, Fx.washi);
    else k.tri([a, b, z], [u, v, z], [x, y, z], c, Fx.washi);
  };
  raisedLetters(k, title, 0, h * 0.358, 0.007, Math.min(0.091, (w * 0.821) / title.length), fg, 0.984, Fx.washi);
  rect(0, -h * 0.388, 0.563 * w, 0.017, fg);
  rect(0, -h * 0.447, 0.294 * w, 0.011, accent);
  switch (id) {
    case 1:
    case 19: {
      const n = id === 1 ? 6 : 8;
      for (let i = 0; i < n; i++) {
        const t = (PI * 2 * i) / n;
        k.oval(
          s * 0.493 * sin(t),
          s * 0.493 * cos(t) - 0.026,
          0.006,
          0.057,
          0.838 * s,
          0.019,
          i % 2 ? fg : accent,
          Fx.washi,
          8,
          4,
          0,
          0,
          -t,
        );
      }
      disk(0, -0.026, s * 0.262, id === 1 ? gold : red, 0.019);
      break;
    }
    case 2: {
      disk(0, -0.033, 0.756 * s, indigo);
      disk(0.031, 0.001, 0.677 * s, bg, 0.006);
      star(k, 0.056, 0.032, 0.011, 0.061, gold, Fx.lamp);
      star(k, -0.012, -0.041, 0.011, 0.032, cream, Fx.lamp);
      break;
    }
    case 7:
    case 13: {
      disk(s * 0.333, 0.04, 0.433 * s, accent);
      for (let j = 0; j < 4; j++)
        k.sheet(
          20,
          1,
          (u, v) => [
            (u - 0.5) * w * 0.874,
            -0.137 + 0.039 * j + (0.012 + 0.013 * v) + 0.023 * sin(u * PI * 3.7 - j * 0.739),
            0.008,
          ],
          () => (j % 2 ? fg : sky),
          Fx.washi,
          1,
        );
      break;
    }
    case 3: {
      k.rod([-0.079, -0.122, 0.012], [0.084, 0.075, 0.012], 0.031, accent, Fx.paint, 9);
      flag(0.055, 0.066, 0.095, 0.023, 0.123, 0.123, fg, 0.012);
      disk(-0.094, -0.125, 0.051, fg, 0.011);
      disk(0.071, -0.098, 0.024, fg, 0.012);
      break;
    }
    case 16: {
      for (let j = -3; j <= 3; j++) {
        const a = j * 0.234;
        const dx = sin(a) * s * 0.743,
          dy = cos(a) * s * 0.743;
        k.rod([-dx, -dy - 0.031, 0.008], [dx, dy - 0.031, 0.008], 0.007, j % 2 ? fg : accent, Fx.washi, 5);
      }
      break;
    }
    case 10: {
      rect(0, -0.11, w * 0.847, 0.031, sky);
      flag(-0.127, -0.076, 0.136, -0.076, 0.065, -0.119, accent);
      flag(-0.127, -0.076, -0.071, -0.119, 0.065, -0.119, accent);
      flag(-0.084, -0.056, 0.057, -0.056, 0.057, 0.129, fg);
      flag(0.073, -0.056, 0.133, -0.056, 0.073, 0.049, red);
      star(k, -0.079, 0.092, 0.009, 0.052, gold, Fx.lamp);
      break;
    }
    case 4:
    case 8: {
      disk(0, 0.045, 0.412 * s, accent);
      flag(-s, -0.132, -0.027, 0.086, 0.094, -0.132, fg, 0.008);
      flag(-0.091, -0.132, 0.085, 0.016, s, -0.132, id === 8 ? pink : sky, 0.011);

      break;
    }
    case 5: {
      for (const d of [-1, 1]) {
        disk(d * 0.076, -0.014, 0.071, fg);
        disk(d * 0.076, -0.014, 0.039, midnight, 0.008);
        disk(d * 0.076 - 0.009, 0, 0.014, fg, 0.011);
        flag(d * 0.123, 0.045, d * 0.142, 0.116, d * 0.036, 0.053, accent);
      }
      flag(-0.032, -0.062, 0, -0.131, 0.032, -0.062, accent);
      break;
    }
    case 6:
    case 9: {
      disk(0, -0.03, 0.671 * s, accent);
      if (id === 6) k.oval(0, -0.025, 0.013, w * 0.939, 0.044, 0.015, gold, Fx.washi, 16, 6, 0, 0, 0.413);
      for (let j = -1; j <= 1; j += 2) star(k, j * s * 0.764, -0.112 * j - 0.031, 0.013, 0.034, fg, Fx.washi);
      break;
    }
    case 11: {
      for (const d of [-1, 1]) k.rod([d * 0.139, -0.161, 0.006], [d * 0.021, 0.089, 0.006], 0.011, accent, Fx.washi, 4);
      for (let i = 0; i < 5; i++) rect(0, -0.136 + 0.048 * i, 0.299 - i * 0.051, 0.015, fg, 0.01);
      break;
    }
    case 17: {
      flag(-0.159, 0.061, 0.023, -0.129, 0.119, -0.07, fg);
      flag(-0.124, 0.049, 0.106, 0.081, 0.023, -0.129, accent, 0.008);
      flag(0.023, -0.129, 0.171, 0.091, 0.119, -0.07, fg, 0.011);
      break;
    }
    case 12: {
      flag(-s, 0.023, s, 0.1, 0.023, -0.128, fg);
      flag(0.023, -0.128, s, 0.1, -0.097, -0.057, accent, 0.008);
      break;
    }
    case 14:
    case 18: {
      const p = (j: number): V => [0.834 * s * sin((PI * j) / 4), 0.932 * s * cos((PI * j) / 4) - 0.029, 0.009];
      for (let j = 0; j < 8; j++) k.tri([0, -0.029, 0.018], p(j + 1), p(j), j % 2 ? fg : accent, Fx.washi);
      break;
    }
    default:
      raisedLetters(k, "A", 0, -0.017, 0.011, s * 1.323, accent, 1, Fx.washi);
      raisedLetters(k, "A", 0, -0.009, 0.018, s * 1.241, fg, 1, Fx.washi);
  }
}
