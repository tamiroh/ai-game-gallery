import { Fx, Kit, pick, tone } from "./kit";
import { dice } from "./map";
import { cream, iron, wood } from "./scenery";

const bronze = 0x776659,
  charcoal = 0x333343,
  steel = 0x9297a1;
export function notice(k: Kit, x: number, y: number, z: number, w: number, h: number, id: number) {
  k.front(x, y, z, w, h, 0xffffff, Fx.decal, 1, 1, 0, id);
}
export function pot(k: Kit, x: number, y: number, z: number, h: number, seed: number, flowers = false) {
  const r = dice(seed);
  k.local(x, y, z, 0, () => {
    const planter = pick(r, [0x89604c, 0xcf6745, 0x284754, 0x6e4a43, 0xb88164]);
    k.post(0, 0.012, 0, 0.167 * h, 0.323 * h, planter, Fx.paint, 8, 0.234 * h);
    k.post(0, 0.279 * h, 0, 0.255 * h, 0.063 * h, planter, Fx.paint, 8);
    k.post(0, 0.342 * h, 0, 0.207 * h, 0.011, 0x4b392e, Fx.grass, 8);
    for (let j = 0; j < 17; j++) {
      const a = 2.4 * j;
      const length = h * (0.331 + r() * 0.492);
      const w = 0.11 + 0.183 * r(),
        f = (0.302 + 0.357 * r()) * h;
      const green = pick(r, [0x315335, 0x3b883b, 0x387359, 0x80af36, 0x609543]);
      k.local(0, 0.333 * h, 0, a, () => {
        k.rod([0, 0, 0], [0, length * 0.684, f * 0.441], 0.014, 0x43632a, Fx.leaf, 3, 0.008, false);
        const top = length * 0.762;
        const end = top + (0.341 - r() * 0.47) * h;
        for (const side of [-1, 1]) {
          const u = w * length * side * 0.611;
          k.tri([0, top, f * 0.467], [u, top * 0.858, f * 0.67], [0, end, f], green, Fx.leaf);
          k.tri([0, top * 0.5, f * 0.262], [u, top * 0.858, f * 0.67], [0, top, f * 0.467], green, Fx.leaf);
          k.tri([0, end, f], [u, top * 0.858, f * 0.67], [0, top, f * 0.467], tone(green, 0.782), Fx.leaf);
        }
        if (flowers && j % 3 === 0)
          k.oval(0, top + 0.022, f * 0.461, 0.151, 0.137, 0.163, j % 2 ? 0xfdac63 : 0xff8686, Fx.leaf, 6, 3);
      });
    }
  });
}
export function shopFrame(k: Kit, width: number, n: number, sign: number, seed: number, awning: boolean) {
  const r = dice(seed + 417541);
  const metal = pick(r, [charcoal, iron, bronze, 0x483138, 0x3f505f]);
  const food = [1, 2, 6, 7, 11].includes(sign);
  const glow = food ? 0xffb373 : [8, 20, 9, 10].includes(sign) ? 0xd6fff9 : 0xffd794;
  const half = width * 0.5;
  for (let j = 0; j <= 3 * n; j++) {
    const x = width * (j / (3 * n) - 0.5),
      w = j % 3 === 0 ? 0.151 : 0.055;
    if (Math.abs(x) < 0.95) continue;
    k.box(x, 1.701, 0.04, w, 3.328, 0.121, metal);
    k.front(x + 0.024, 1.771, 0.103, 0.014, 3.185, steel, Fx.chrome);
  }
  for (const y of [0.183, 2.752, 3.231]) k.box(0, y, 0.05, width + 0.118, 0.095, 0.127, metal);
  k.box(0, 0.171, 0.093, width, 0.145, 0.138, metal);
  k.box(0, 0.249, 0.114, width, 0.03, 0.195, steel, Fx.chrome);
  k.box(0, 1.292, 0.025, width, 0.041, 0.012, 0xc6dfdb);
  for (let i = 0; i < n * 13; i++) {
    const x = width * ((i + 0.5) / (13 * n) - 0.5);
    k.front(x, 1.241, 0.043, 0.106, 0.023, cream);
  }
  k.box(0, 2.656, 0.134, 2.24, 0.196, 0.219, metal);
  k.box(0, 2.527, 0.098, 2.179, 0.032, 0.12, 0xe2e1cc, Fx.chrome);
  k.box(0, 0.061, 0.259, 2.41, 0.128, 0.779, steel, Fx.stone);
  k.flat(0, 0.132, 0.382, 2.021, 0.451, 0x384655, Fx.rubber);
  for (const side of [-1, 1]) {
    k.box(1.037 * side, 1.354, 0.119, 0.104, 2.695, 0.14, metal);
    k.box(0.032 * side, 1.38, 0.149, 0.051, 2.414, 0.119, metal);
    k.box(0.19 * side, 1.203, 0.261, 0.047, 0.667, 0.046, cream, Fx.chrome);
    for (const y of [0.911, 1.498]) k.box(0.19 * side, y, 0.165, 0.047, 0.046, 0.199, steel);
    k.box(0.536 * side, 0.266, 0.135, 1.08, 0.219, 0.076, metal);
    k.front(0.546 * side, 0.291, 0.181, 0.912, 0.117, bronze, Fx.chrome);
    if (r() > 0.34) {
      k.box((half - 0.218) * side, 2.267, 0.174, 0.191, 0.552, 0.161, metal);
      k.box((half - 0.218) * side, 2.282, 0.199, 0.205, 0.403, 0.173, glow, Fx.lamp);
    }
  }
  const id =
    sign === 4 || sign === 16
      ? 11
      : sign === 0
        ? 10
        : sign === 2
          ? 12
          : sign === 17
            ? 21
            : sign === 15 || sign === 19
              ? 18
              : sign === 20
                ? 19
                : 13;
  notice(k, 0.548, 1.716, 0.161, 0.539, 0.311, 0);
  notice(k, -0.211, 1.69, 0.145, 0.188, 0.124, 1);
  for (let j = 0; j < 3; j++)
    k.front(0.563 + j * 0.134, 1.493, 0.115, 0.112, 0.077, [0x477ced, 0xfba950, 0xe05554][j], Fx.lamp);
  notice(k, -half * 0.694, 1.848, 0.045, 0.518, 0.727, id);
  if (r() > 0.38) notice(k, -half * 0.694 + 0.554, 1.866, 0.047, 0.499, 0.709, sign === 2 ? 6 : food ? 7 : 19);
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5) * width) / n - half;
    k.box(x, 3.29, 0.277, width / n - 0.163, 0.151, 0.346, metal);
    k.box(x, 3.21, 0.382, width / n - 0.393, 0.056, 0.167, glow, Fx.lamp);
    if (awning)
      for (const u of [-1, 1]) {
        k.rod(
          [x + ((u * width) / n) * 0.397, 2.427, 0.124],
          [x + ((u * width) / n) * 0.397, 2.923, 1.461],
          0.027,
          bronze,
          Fx.paint,
          5,
        );
      }
  }
  if (half > 4.121 && r() < 0.826)
    pot(k, -half + 0.776, 0.052, 0.588, 0.772 + r() * 0.714, seed + 33, food || sign === 17);
  if (half > 5.73 && [4, 13, 14, 17, 8, 10].includes(sign)) {
    for (const a of [0, 1]) {
      const x = -half + 1.91 + 0.93 * a;
      k.box(x, 0.382, 0.571, 0.827, 0.683, 0.712, wood, Fx.siding);
      k.box(x, 0.746, 0.571, 0.87, 0.062, 0.741, cream);
      k.box(x, 0.791, 0.571, 0.84, 0.067, 0.714, charcoal);
      notice(k, x, 0.421, 0.934, 0.652, 0.342, sign === 14 || sign === 17 ? 19 : 16);
      for (let i = 0; i < 8; i++)
        k.box(
          x - 0.336 + i * 0.091,
          0.923 + r() * 0.042,
          0.617,
          0.067,
          0.305,
          0.385,
          pick(r, [cream, 0x95ad73, 0x638699, 0xaf552e, 0xbacaac]),
          Fx.paint,
          0,
          0,
          0.084,
        );
    }
  }
}

export function windows(
  k: Kit,
  width: number,
  bays: number,
  glass: number,
  sill: number,
  levels: number,
  floor: number,
  paint: number,
  seed: number,
) {
  const r = dice(seed + 73);
  const hi = sill + levels * floor;
  const office = glass >= Fx.window + 16;
  const cell = width / bays / 2;
  const metal = tone(paint, office ? 0.624 : 0.869);
  const ledge = tone(paint, 1.057);
  const deco = pick(r, [0x363e56, 0x646377, 0xe9d1a9]);
  const stone = pick(r, [0x9f9287, 0xbbaf9e, 0x8e8890]);
  if (office) {
    const dense = seed % 3 === 1;
    for (let j = 0; j <= bays * 2; j++) {
      const x = j * cell - width * 0.5;
      const w = j % 2 === 0 ? 0.187 : 0.074;
      k.box(x, (hi + sill) * 0.5, 0.052, w, hi - sill, 0.178, metal, Fx.panel);
      if (dense || j % 2 === 0) k.front(x, (hi + sill) * 0.5, 0.142, w * 0.496, hi - sill, ledge, Fx.chrome);
    }
    for (let j = 0; j < levels; j++) {
      const y = sill + (j + 0.063) * floor;
      k.box(0, y, 0.079, width, 0.152, 0.228, seed % 3 === 0 ? stone : metal, Fx.panel);
      k.box(0, y + 0.066, 0.182, width, 0.049, 0.112, ledge);
    }
    return;
  }
  const w = (glass % 8 === 4 ? 0.614 : 0.805) * cell;
  const h = (glass % 8 === 5 ? 0.707 : 0.523) * floor;
  for (let j = 0; j < levels; j++) {
    const y = sill + floor * (j + 0.5);
    if (j !== 0 || sill > 0) {
      k.box(0, sill + floor * j + 0.039, 0.073, width, 0.151, 0.175, metal, Fx.concrete);
      k.box(0, sill + floor * j + 0.121, 0.113, width, 0.038, 0.09, ledge);
    }
    if (j >= 5) continue;
    for (let i = 0; i < bays * 2; i++) {
      const x = (i + 0.5) * cell - width * 0.5;
      const canopy = (seed + j * 93 + i * 52) % 9 === 0;
      k.box(x, y - h * 0.5 - 0.113, 0.094, w + 0.256, 0.127, 0.294, ledge, Fx.concrete);
      k.box(x, y + h * 0.5 + 0.071, 0.051, w + 0.209, 0.073, 0.124, metal);
      if (canopy) {
        k.box(x, y + h * 0.5 - 0.031, 0.266, w + 0.376, 0.099, 0.733, deco, Fx.paint, 0.218);
        k.box(x, y + h * 0.5 - 0.18, 0.58, w + 0.378, 0.181, 0.094, deco);
      }
      if ((sill < 2 && j === 0) || (i % 2 === 0 && seed % 6 === 0)) {
        const bottom = y - h * 0.5 - 0.067;
        for (let n = -2; n <= 2; n++) k.box(x + n * w * 0.211, bottom + 0.329, 0.197, 0.024, 0.621, 0.029, charcoal);
        k.box(x, bottom + 0.657, 0.197, w + 0.143, 0.052, 0.078, bronze);
      }
    }
  }
}
export function drainPipe(k: Kit, x: number, h: number) {
  k.post(x, 0.086, 0.177, 0.067, h, 0x73727b, Fx.paint, 7);
  for (let a = 0.421; a < h; a += 3.276) k.post(x, a, 0.177, 0.083, 0.092, iron);
  k.rod([x, 0.063, 0.347], [x, 0.307, 0.177], 0.076, steel);
  k.box(x, 0.067, 0.361, 0.284, 0.14, 0.453, charcoal);
}

export function rear(k: Kit, width: number, seed: number, brand: number) {
  const r = dice(seed ^ 1331);
  const door = -width * 0.28;
  k.box(door, 1.227, 0.059, 1.382, 2.488, 0.158, iron);
  k.front(door, 1.186, 0.139, 1.237, 2.339, 0x787c86, Fx.panel);
  k.front(door, 1.884, 0.154, 0.789, 0.533, 0x414958, Fx.glass);
  notice(k, door, 1.353, 0.157, 0.513, 0.223, 4);
  k.box(door + 0.433, 1.115, 0.178, 0.224, 0.04, 0.076, cream, Fx.chrome);
  k.box(door, 2.643, 0.266, 1.912, 0.146, 0.846, iron);
  k.box(door, 2.74, 0.501, 0.913, 0.134, 0.146, cream, Fx.lamp);
  const bx = width * 0.398;
  k.box(bx, 1.546, 0.097, 0.678, 1.257, 0.226, steel, Fx.panel);
  for (const dx of [bx - 0.154, bx + 0.154]) {
    k.post(dx, 0.04, 0.117, 0.055, 0.928, iron, Fx.paint, 6);
    k.box(dx, 1.806, 0.244, 0.154, 0.18, 0.151, charcoal);
    k.front(dx, 1.809, 0.327, 0.128, 0.124, 0xd9e1d3, Fx.glass);
  }
  for (let i = 0; i < 5; i++) k.box(bx, 1.271 + i * 0.062, 0.224, 0.456, 0.026, 0.062, iron);
  k.box(bx, 2.973, 0.204, 1.342, 0.787, 0.569, cream);
  k.front(bx, 2.983, 0.511, 1.248, 0.711, 0xffffff, Fx.poster + 2);
  if (seed % 5 !== 0) {
    const x = width * 0.084;
    k.box(x, 1.832, 0.044, width * 0.374, 2.011, 0.126, pick(r, [iron, wood, steel]));
    const art = brand === 4 ? 9 : brand === 19 ? 18 : brand === 2 ? 12 : pick(r, [10, 11, 13, 14, 15, 16, 17]);
    notice(k, x, 1.831, 0.12, width * 0.369, 1.937, art);
    k.box(x, 2.914, 0.159, width * 0.381, 0.154, 0.418, charcoal);
    k.box(x, 2.856, 0.279, width * 0.321, 0.077, 0.073, 0xffe6bd, Fx.lamp);
  } else {
    for (let i = 0; i < 3; i++) {
      const x = i * 1.782 - 1.54;
      k.box(x, 2.127, 0.021, 1.374, 0.938, 0.114, iron);
      for (let j = 0; j < 8; j++) k.box(x, 1.743 + j * 0.108, 0.107, 1.265, 0.067, 0.127, steel, Fx.paint, 0.27);
    }
  }
}
