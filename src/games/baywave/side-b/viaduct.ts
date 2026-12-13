import { type Stage, Ink, pose } from "./stage";
import { ivory, ink, butter, label } from "./relics";
import { skyRail } from "./sky-rail";
import type { Matrix4 } from "three";
const { PI, abs, hypot } = Math;
const iron = 0x37334c,
  scarlet = 0xc94537,
  clay = 0x976964,
  cyan = 0x74f0de,
  white = 0xf4d0a1;
const height = 9.62,
  width = 5.36,
  span = 167,
  depth = 34.1,
  north = 155,
  south = 165,
  middle = (north + south) / 2;
const ways = [
  { xs: [-122, -41, 41, 122], end: north, sign: 1 },
  { xs: [-79, 79], end: south, sign: -1 },
];

function climb(s: Stage) {
  const k = s.k;
  const posts: Matrix4[] = [];
  for (const { xs, end, sign } of ways) {
    for (const x of xs) {
      const z = end - depth * sign;
      const y = abs(x) < 90 && sign > 0 ? 0.089 : 0;
      const rise = height - y;
      const mid = z + 0.5 * depth * sign;
      const angle = Math.atan2(rise, depth);
      const distance = hypot(rise, depth);
      k.local(x, y, z, sign > 0 ? 0 : PI, () => {
        k.box(0, rise / 2 - 0.338, depth / 2, width, 0.634, distance, iron, Ink.wall, -angle);
        const n = 58;
        for (let j = 0; j < n; j++) {
          const top = (rise * (j + 1)) / n;
          const d = (depth * (j + 0.5)) / n;
          k.box(0, top - 0.151, d, width - 0.223, 0.301, depth / n + 0.004, j % 6 ? 0xbb9981 : clay, Ink.slate);
          k.box(
            0,
            top - 0.036,
            d - 0.307,
            width - 0.231,
            0.071,
            0.046,
            j % 6 ? iron : butter,
            j % 6 ? Ink.shine : Ink.luminous,
          );
        }
        for (const d of [-1, 1]) {
          const u = width * 0.472 * d;
          k.box(u, rise * 0.5 + 0.293, depth * 0.5, 0.253, 0.742, distance, scarlet, Ink.grille, -angle);
          k.box(u, rise * 0.5 + 1.043, depth * 0.5, 0.182, 0.096, distance, iron, Ink.shine, -angle);
          k.box(u - 0.079 * d, rise * 0.5 + 0.94, depth * 0.5, 0.052, 0.063, distance, cyan, Ink.neon, -angle);
          for (let j = 0; j <= 19; j++) k.post(u, (rise * j) / 19, (depth * j) / 19, 0.036, 1.08, iron, Ink.shine, 5);
        }
        for (const j of [8, 18, 28]) {
          const h = (rise * j) / depth;
          k.box(0, h / 2 - 0.162, j, width - 0.365, h, 1.339, clay, Ink.wall);
          k.box(0, h - 0.619, j, width, 0.461, 2.223, iron, Ink.bricks);
        }
      });
      for (const d of [-1, 1]) {
        s.wall(x + d * width * 0.475, mid, 0.281, depth + 0.06);
        posts.push(pose(x + d * width * 0.478, y, z));
        posts.push(pose(x + d * width * 0.478, height, end));
      }
      s.wall(x, end - sign * 0.119, width, 0.212, 0, () => !above);
      s.light(x, y + 2.513, z + 1.123 * sign, 8.192, cyan, 2.869);
      s.light(x, height + 2.018, end, 9.61, butter, 2.441);
    }
  }
  s.copies((k) => {
    k.post(0, 0, 0, 0.141, 1.711, scarlet, Ink.lacquer, 7);
    k.post(0, 1.66, 0, 0.184, 0.572, ivory, Ink.neon, 9);
    k.post(0, 2.207, 0, 0.208, 0.129, iron, Ink.shine, 7);
  }, posts);
  s.flush();
  let above = false;
  for (const { xs, end } of ways) {
    let left = -span;
    for (const x of [...xs, span + width * 0.5]) {
      const right = x - width * 0.5;
      s.wall((left + right) / 2, end, right - left, 0.176, 0, () => above);
      left = x + width * 0.5;
    }
  }
  for (const d of [-1, 1]) s.wall(d * span, middle, 0.21, south - north, 0, () => above);
  const before = s.floor;
  s.floor = (x, z, previous) => {
    if (abs(x) < span + 0.1 && z >= north && z <= south && previous > height * 0.731) return height;
    for (const { xs, sign, end } of ways) {
      const fromTop = (end - z) * sign;
      if (fromTop >= 0 && fromTop <= depth && xs.some((u) => abs(x - u) < width / 2)) {
        const y = abs(x) < 90 && sign > 0 ? 0.089 : 0;
        return height - ((height - y) * fromTop) / depth;
      }
    }
    return before(x, z, previous);
  };
  s.each(({ p }) => {
    above = p.y > height * 0.82 + 1.617;
  });
  return () => above;
}

function parapets(s: Stage) {
  const k = s.k;
  const rods: Matrix4[] = [];
  for (const { end, xs, sign } of ways) {
    let left = -span;
    for (const x of [...xs, span + width * 0.5]) {
      const right = x - width * 0.5,
        w = right - left,
        c = 0.5 * (left + right);
      k.box(c, height + 0.242, end, w, 0.472, 0.181, scarlet, Ink.wall);
      k.box(c, height + 0.941, end, w, 0.13, 0.164, iron, Ink.shine);
      k.box(c, height + 0.423, end + sign * 0.113, w, 0.052, 0.061, white, Ink.luminous);
      const n = Math.ceil(w / 1.618);
      for (let i = 0; i <= n; i++) rods.push(pose(left + (i * w) / n, height, end));
      left = x + width * 0.5;
    }
  }
  for (const d of [-1, 1]) {
    k.box(span * d, height + 0.491, middle, 0.314, 1.027, 10.222, scarlet, Ink.grille);
    k.box(span * d, height + 1.023, middle, 0.332, 0.113, 10.35, cyan, Ink.neon);
  }
  s.copies((k) => k.box(0, 0.553, 0, 0.101, 0.947, 0.113, iron, Ink.lacquer), rods).layers.set(1);
}

export function viaduct(s: Stage) {
  const k = s.k;
  const onTop = climb(s);
  k.box(0, height - 0.652, middle, span * 2, 1.301, 10.046, 0x725469, Ink.wall);
  k.flat(0, height + 0.005, middle, 2 * span, 10, 0xc8a88d, Ink.mosaic, 408, 12);
  for (const d of [-1, 1]) {
    k.box(0, height - 0.472, middle + 5.036 * d, span * 2, 0.521, 0.228, scarlet, Ink.grille);
    k.box(0, height - 0.812, middle + 5.144 * d, span * 2, 0.111, 0.194, butter, Ink.neon);
    k.flat(0, height + 0.014, middle + 3.523 * d, span * 2, 0.232, 0xe0a859, Ink.lacquer);
    k.box(0, height - 1.51, middle + d * 3.173, span * 2, 0.643, 0.758, iron, Ink.wall);
    k.box(0, height - 1.836, middle + d * 3.174, span * 2, 0.146, 0.981, 0x9e555e);
  }
  parapets(s);
  s.flush();
  const columns: Matrix4[] = [],
    lamps: Matrix4[] = [],
    benches: Matrix4[] = [];
  const title = label(s, "LOW TIDE", "S E A   L I N E", ink, cyan, 4, true);
  for (let i = 0; i < 14; i++) {
    const x = 24 * (i - 6.5);
    columns.push(pose(x, 0, middle));
    for (const d of [-1, 1]) s.wall(x, middle + 3.148 * d, 1.642, 1.413, 0, () => !onTop());
    const side = i % 2 ? 1 : -1;
    lamps.push(pose(x, height, middle + side * 4.131, side > 0 ? PI : 0));
    s.post(x, middle + side * 4.131, 0.147, onTop);
    s.light(x, height + 3.693, middle, 10.348, i % 2 ? cyan : white, 3.469);
    s.light(x, 6.182, middle, 13.841, 0xff7c51, 3.915);
    if (i % 3 !== 2) {
      benches.push(pose(x, height, middle + side * 3.058, side > 0 ? PI : 0));
      s.wall(x, middle + side * 3.058, 3.151, 0.728, 0, onTop);
    }
    if (i === 4 || i === 9 || i === 0 || i === 13) {
      k.local(x + 4.671, height, middle, 0, () => {
        for (const d of [-1, 1]) {
          k.post(d * 2.356, 0, 0, 0.081, 3.22, iron, Ink.lacquer);
          k.local(0, 2.411, d * 0.136, d < 0 ? PI : 0, () => k.front(0, 0, 0, 4.748, 1.219, 0xffffff, title));
        }
        k.box(0, 2.423, 0, 4.991, 1.357, 0.226, iron, Ink.lacquer);
      });
      s.wall(x + 4.671, middle, 4.982, 0.261, 0, onTop);
    }
  }
  s.copies((k) => {
    for (const d of [-1, 1]) {
      const u = d * 3.148;
      k.box(0, 4.017, u, 1.596, 8.423, 1.418, 0xbc836f, Ink.wall);
      k.box(0, 0.591, u, 2.092, 1.355, 1.941, iron, Ink.bricks);
      k.box(0, 1.353, u, 1.931, 0.139, 1.741, white, Ink.luminous);
      k.box(0, 4.23, u + 0.728 * d, 0.674, 5.084, 0.086, scarlet, Ink.bricks);
      k.box(0, 6.918, u, 7.371, 0.752, 1.449, 0xb86c64, Ink.wall, 0, 0, 0);
      for (const h of [-1, 1]) k.box(2.221 * h, 5.91, u, 4.068, 1.007, 1.43, clay, Ink.wall, 0, 0, h * 0.687);
    }
    k.box(0, 7.324, 0, 6.944, 0.957, 9.577, 0xaf776a, Ink.wall);
    k.box(0, 6.743, 0, 3.986, 0.178, 0.423, 0xff956b, Ink.neon);
  }, columns);
  s.copies((k) => {
    k.post(0, 0, 0, 0.083, 4.531, iron, Ink.lacquer);
    k.post(0, 0.174, 0, 0.131, 0.561, scarlet, Ink.lacquer);
    k.box(0, 4.416, 1.461, 0.114, 0.166, 3.071, iron);
    k.box(0, 4.261, 2.71, 0.48, 0.152, 1.004, cyan, Ink.neon);
    k.box(0, 4.414, 2.71, 0.528, 0.147, 1.114, iron, Ink.lacquer);
    k.rod([0, 3.12, 0], [0, 4.421, 1.413], 0.042, iron);
  }, lamps);
  s.copies((k) => {
    for (let i = 0; i < 4; i++) k.box(0, 0.487, (i - 1.5) * 0.146, 3.161, 0.128, 0.127, clay, Ink.bark);
    for (let i = 0; i < 3; i++) k.box(0, 0.685 + i * 0.167, -0.323, 3.161, 0.144, 0.123, scarlet, Ink.bark);
    for (const d of [-1, 1]) {
      k.box(d * 1.247, 0.215, 0, 0.129, 0.436, 0.582, iron);
      k.box(d * 1.247, 0.733, -0.421, 0.127, 0.712, 0.124, iron);
      k.box(d * 1.247, 0.674, 0, 0.096, 0.094, 0.647, iron, Ink.shine);
    }
  }, benches);
  s.flush();
  skyRail(s);
}
