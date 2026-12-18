import { Fx, type Kit, type V } from "./kit";
import { dice, TAU } from "./map";

const ink = 0x193451,
  sand = 0xffdb8f,
  paper = 0xfff3d3,
  pink = 0xf9837d,
  orange = 0xe95434,
  ice = 0x73d6cc,
  green = 0x167e79;
const skies = [
  [0xf9ac61, 0xd2694a, ink],
  [0x224472, 0x986992, ink],
  [0x3697ab, 0x147879, 0x283865],
  [0xffc975, 0x9d5342, 0x433359],
];
export function panorama(k: Kit, id: number) {
  const r = dice(id * 4612 + 14);
  const [sky, hills, water] = skies[(id * 3) % 4];
  const polygon = (z: number, c: number, ...p: number[]) => {
    const point = (i: number): V => [p[i], p[i + 1], z];
    for (let i = 2; i < p.length - 2; i += 2) k.tri(point(0), point(i), point(i + 2), c);
  };
  const disc = (x: number, y: number, z: number, r: number, c: number) => {
    for (let j = 0; j < 28; j++) {
      const a = (TAU * j) / 28,
        b = (TAU * (j + 1)) / 28;
      polygon(z, c, x, y, x + r * Math.cos(a), y + r * Math.sin(a), x + r * Math.cos(b), y + r * Math.sin(b));
    }
  };
  const line = (x: number, y: number, u: number, v: number, z: number, w: number, c: number) => {
    const b = Math.atan2(v - y, u - x);
    k.box((x + u) * 0.5, (y + v) * 0.5, z, Math.hypot(u - x, v - y), w, 0.008, c, Fx.paint, 0, 0, b);
  };
  k.front(0, 0, 0, 5.042, 2.525, sky);
  const sx = id % 2 ? -1.452 : 1.348;
  disc(sx, 0.442, 0.006, 0.584, id % 2 ? paper : sand);
  for (let i = 0; i < 5; i++) {
    const y = 0.25 + i * 0.16,
      x = -1.653 + r() * 3.297;
    k.front(x, y, 0.012, 0.468 + r() * 0.743, 0.019, paper);
  }
  for (let i = 0; i < 4; i++) {
    const x = -2.516 + i * 1.123;
    polygon(
      0.019 + i * 0.003,
      hills,
      x,
      -0.5,
      Math.min(2.51, x + 2.452),
      -0.5,
      x + 0.476 + r() * 0.789,
      0.04 + 0.413 * r(),
    );
  }
  k.front(0, -0.744, 0.034, 5.05, 1.044, water);
  for (let i = 0; i < 26; i++) {
    const x = i % 3 ? sx + (r() - 0.5) * 0.624 : r() * 4.321 - 2.16;
    k.front(x, -0.277 - r() * 0.86, 0.038, 0.071 + r() * 0.524, 0.007 + r() * 0.037, i % 2 ? ice : sand);
  }
  if (id === 0 || id === 5) {
    for (const x of [-1, 0.98]) {
      const h = x > 0 ? 0.61 : 1;
      k.front(x, -0.531, 0.046, 1.396 * h, 0.097 * h, orange);
      k.front(x, -0.46 + 0.712 * h, 0.049, 0.026, 1.461 * h, paper);
      polygon(0.05, paper, x + 0.046, -0.424, x + 0.836 * h, -0.424, x + 0.046, -0.41 + h * 1.212);
      polygon(0.05, orange, x - 0.769 * h, -0.424, x - 0.055, -0.424, x - 0.055, -0.397 + h);
      polygon(0.054, ice, x + 0.039, -0.885, x + 0.039, -0.651, x + 0.602 * h, -0.651);
    }
  } else if (id === 1 || id === 4) {
    for (let i = 0; i < 15; i++) {
      const x = (i - 7) * 0.315,
        h = 0.19 + r() ** 2 * 0.79;
      k.front(x, h * 0.5 - 0.377, 0.046, 0.279, h, i % 3 === 2 ? hills : ink);
      for (let j = 0; j < 4; j++)
        if (h > 0.206 + j * 0.133) k.front(x, -0.239 + 0.133 * j, 0.053, 0.206, 0.049, j === 1 ? pink : sand);
    }
    for (const side of [-1, 1]) line(0.367 * side, -0.524, 0, 1, 0.061, 0.083, orange);
    k.front(0, 0.691, 0.071, 0.47, 0.239, sand);
    k.front(0, 0.929, 0.082, 0.042, 0.481, paper);
    k.front(0, -0.498, 0.091, 5.026, 0.095, ice);
  } else if (id === 2 || id === 7) {
    for (let j = 0; j < 3; j++) {
      const x = -2.52 + j * 1.68;
      const u = x + 0.744,
        y = 0.385 + [0.426, 0.09, 0.13][j];
      polygon(0.051, ink, x, -0.332, x + 1.68, -0.332, u, y);
      polygon(0.059, green, x, -0.332, u - 0.146, -0.332, u, y);
      polygon(0.067, paper, u - 0.212, y - (y + 0.332) * 0.2849, u + 0.271, y - (y + 0.332) * 0.289, u, y);
    }
    for (let j = 0; j < 8; j++) {
      const x = -2.227 + j * 0.62,
        h = 0.224 + r() * 0.44;
      polygon(0.088, green, x - 0.203, -0.558, x + 0.204, -0.558, x, h - 0.58);
    }
  } else {
    for (let j = 0; j < 24; j++) {
      const a = -2.506 + j * 0.209,
        b = a + 0.209;
      const y = (x: number) => 0.009 + (0.899 * Math.min(1.46, Math.abs(x), 2.96 - Math.abs(x)) ** 2) / 2.044;
      line(a, y(a), b, y(b), 0.06, 0.074, sand);
      k.front(a, y(a) * 0.5 - 0.11, 0.056, 0.024, y(a) + 0.23, paper);
    }
    for (const d of [-1, 1]) k.front(d * 1.446, 0.246, 0.071, 0.178, 1.73, orange);
    k.front(0, -0.245, 0.082, 5.044, 0.153, orange);
    k.front(0, -0.194, 0.091, 5.044, 0.038, paper);
  }
}
