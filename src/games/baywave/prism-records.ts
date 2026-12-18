import { Fx, Kit, type V } from "./kit";
import { dice, TAU } from "./map";
import { revolution } from "./prism-plan";
import type { PrismHall } from "./prism-hall";
import { raisedLetters } from "./raised-letters";
import { speaker } from "./venues";

const { sin, cos, PI } = Math;
const dark = 0x211c31,
  navy = 0x152e43,
  glaze = 0x235e75,
  honey = 0xf4be6e,
  sun = 0xff742d,
  white = 0xffedd4,
  lamp = 0xffcb7a,
  wood = 0x8a432c,
  maple = 0xc47f47,
  blue = 0x50d3d1,
  rose = 0xd9385f,
  pearl = 0xddd9cd,
  copper = 0xbd7448;
const styles = [
  [0x303e80, 0xff7850, 0xe499ba, 0xffdc89],
  [0x28769a, 0xe1db96, 0x3dc2af, 0xffba74],
  [0x4c2362, 0xf69f41, 0xce378a, 0x42d1df],
  [0x2e525b, 0xff7246, 0x499a75, 0xf8d264],
  [0xb13554, 0x242251, 0xda5939, 0xffeb91],
  [0xf0bb6b, 0x0f4781, 0xd45f4f, 0x813552],
  [0x111a42, 0xf4cd93, 0x3472bb, 0xe34b60],
];
function cover(k: Kit, x: number, y: number, z: number, size: number, id: number) {
  const [base, ink, c, d] = styles[id % styles.length];
  const kind = Math.floor(id / 2) % 6;
  const panel = (u: number, v: number, w: number, h: number, j: number, tint: number) =>
    k.front(x + u * size, y + v * size, z + 0.0019 * j, w * size, h * size, tint);
  const disc = (u: number, v: number, r: number, j: number, tint: number) => {
    const a = x + u * size,
      b = y + v * size;
    k.rod([a, b, z + 0.0019 * j - 0.001], [a, b, z + 0.0019 * j], r * size, tint, Fx.paint, 16);
  };
  panel(0, 0, 1, 1, 0, base);
  if (kind === 0) {
    disc(0.127, 0.083, 0.285, 1, ink);
    for (let i = 0; i < 5; i++) panel(0, -0.201 + i * 0.066, 0.91, 0.03, 2, base);
    for (let i = 0; i < 5; i++)
      panel(i % 2 === 1 ? -0.117 : 0.071, -0.327 + i * 0.051, 0.731 - i * 0.083, 0.034, 3, i % 2 ? d : c);
  } else if (kind === 1) {
    for (let j = 0; j < 5; j++) {
      const dx = (j - 2) * 0.175,
        h = 0.32 + 0.217 * cos(0.826 * j);
      panel(dx, h / 2 - 0.226, 0.143, h, 1, j % 2 ? ink : c);
      panel(dx, h - 0.187, 0.143, 0.031, 2, d);
    }
  } else if (kind === 2) {
    disc(-0.051, -0.041, 0.377, 1, c);
    disc(-0.036, -0.041, 0.31, 2, base);
    disc(0.014, -0.032, 0.259, 3, ink);
    disc(0.014, -0.032, 0.202, 4, base);
    disc(0.036, -0.032, 0.107, 5, d);
  } else if (kind === 3) {
    for (let i = 0; i < 6; i++) {
      const u = -0.45 + i * 0.139;
      const pt = (u: number, v: number): V => [x + size * u, y + size * v, z + 0.0021];
      k.quad(pt(u, -0.333), pt(u + 0.094, -0.333), pt(u + 0.191, 0.332), pt(u + 0.097, 0.332), [ink, c, d][i % 3]);
    }
  } else if (kind === 4) {
    disc(0.125, 0.015, 0.289, 1, ink);
    for (let j = 0; j < 7; j++) {
      const h = 0.164 + 0.261 * sin(j * 5.632) ** 2;
      panel(-0.348 + 0.114 * j, -0.306 + h * 0.5, 0.109, h, 2, j % 2 ? navy : c);
      panel(-0.349 + 0.114 * j, -0.375, 0.111, 0.122, 3, j % 2 ? c : d);
    }
  } else {
    k.front(x, y, z + 0.002, size * 0.958, size * 0.94, white, Fx.poster + 13 + (id % 8));
  }
  panel(-0.197, 0.442, 0.515, 0.034, 6, white);
  panel(-0.341, 0.394, 0.229, 0.013, 6, d);
  panel(0.376, -0.424, 0.133, 0.064, 6, white);
}
function collection(k: Kit, count: number, seed: number) {
  const random = dice(seed);
  for (let j = 0; j < count; j++) {
    const x = (j - (count - 1) / 2) * 0.491;
    k.box(x, 0.724, 0, 0.465, 0.758, 0.967, wood, Fx.siding);
    k.box(x, 0.948, 0.507, 0.476, 0.224, 0.118, maple);
    k.box(x, 1.071, 0.508, 0.485, 0.045, 0.131, honey);
    for (let i = 0; i < 14; i++) {
      const d = 0.381 - 0.063 * i,
        y = 1.202 + random() * 0.043;
      k.box(x, y, d, 0.421, 0.436, 0.034, styles[(seed + i + j) % 7][i % 4], Fx.paint, -0.084);
      if (!i) cover(k, x, y, d + 0.031, 0.417, j * 5 + seed);
    }
    k.box(x, 0.961, 0.573, 0.248, 0.092, 0.019, white);
    k.front(x, 0.98, 0.586, 0.184, 0.017, dark);
    k.front(x, 0.943, 0.586, 0.093, 0.009, rose);
    k.box(x, 1.304, -0.381, 0.317, 0.305, 0.036, honey);
    k.front(x, 1.415, -0.36, 0.186, 0.043, dark);
  }
}
function crate(g: PrismHall, x: number, z: number, count: number, seed: number, yaw = 0) {
  const w = count * 0.491 + 0.16;
  g.solid(x, z, yaw ? 1.162 : w, yaw ? w : 1.162, 1.471);
  g.draw((k) =>
    k.local(x, 0, z, yaw, () => {
      k.box(0, 0.371, 0, w, 0.596, 0.992, wood, Fx.deck);
      k.box(0, 0.15, 0, w + 0.056, 0.116, 1.041, dark, Fx.panel);
      k.box(0, 0.851, 0.047, w - 0.031, 0.438, 1.023, maple, Fx.deck);
      for (const d of [-1, 1]) {
        k.box(d * (w / 2 - 0.036), 0.778, 0.042, 0.093, 0.925, 1.079, maple, Fx.deck);
        k.box(d * (w / 2 - 0.036), 1.212, 0.042, 0.103, 0.061, 1.103, honey);
      }
    }),
  );
  g.detail(x, z, 44, (k) => collection(k, count, seed), yaw);
}

function player(k: Kit) {
  k.box(0, 0.081, 0, 1.174, 0.133, 0.859, wood, Fx.woodgrain);
  k.box(0, 0.165, 0, 1.192, 0.061, 0.881, 0xb9af9e, Fx.chrome);
  k.post(-0.101, 0.197, 0, 0.389, 0.039, dark, Fx.rubber, 32);
  k.post(-0.101, 0.23, 0, 0.38, 0.024, 0xbdb1ab, Fx.chrome, 36);
  k.post(-0.101, 0.253, 0, 0.358, 0.015, dark, Fx.lacquer, 40);
  k.post(-0.101, 0.271, 0, 0.014, 0.023, white, Fx.chrome);
  k.post(0.413, 0.187, -0.183, 0.103, 0.127, copper, Fx.bronze, 14);
  k.post(0.413, 0.311, -0.183, 0.068, 0.051, dark, Fx.paint, 11);
  k.rod([0.475, 0.347, -0.269], [0.249, 0.332, 0.084], 0.014, pearl, Fx.chrome);
  k.rod([0.249, 0.332, 0.084], [0.144, 0.314, 0.142], 0.014, pearl, Fx.chrome);
  k.box(0.142, 0.301, 0.135, 0.069, 0.046, 0.096, dark, Fx.rubber, 0, -0.713);
  k.post(0.142, 0.267, 0.135, 0.006, 0.028, rose);
  k.post(-0.489, 0.197, 0.306, 0.052, 0.016, dark, Fx.panel, 11);
  k.post(-0.489, 0.207, 0.306, 0.038, 0.013, sun, Fx.lamp, 11);
  k.box(0.466, 0.203, 0.261, 0.041, 0.017, 0.296, navy);
  k.box(0.466, 0.23, 0.212, 0.075, 0.044, 0.074, white);
  for (const sign of [-1, 1]) k.post(sign * 0.47, 0, 0.342, 0.084, 0.04, dark, Fx.rubber, 9);
}
function disc(k: Kit) {
  k.post(0, 0, 0, 0.109, 0.002, rose, Fx.lacquer, 32);
  k.post(0, 0.002, 0, 0.046, 0.003, honey, Fx.chrome, 24);
  k.flat(0, 0.004, -0.072, 0.112, 0.019, white);
  for (const d of [-1, 1])
    for (let j = 0; j < 3; j++) {
      const a = (d === 1 ? 0 : PI) + j * 0.084;
      const point = (a: number, r: number): V => [r * sin(a), 0.001, r * cos(a)];
      k.quad(
        point(a, 0.131),
        point(a, 0.339),
        point(a + 0.052, 0.339),
        point(a + 0.052, 0.131),
        j === 1 ? 0x685562 : 0x453e54,
        Fx.lacquer,
      );
    }
}
function headphones(k: Kit) {
  for (let i = 0; i < 16; i++) {
    const a = (i: number, r: number): V => [r * cos((i * PI) / 16), 0.412 + r * sin((i * PI) / 16), 0];
    k.rod(a(i, 0.206), a(i + 1, 0.206), i < 4 || i > 11 ? 0.014 : 0.033, dark, Fx.lacquer);
    k.rod(a(i, 0.233), a(i + 1, 0.233), 0.009, copper, Fx.bronze, 6);
  }
  for (const d of [-1, 1]) {
    k.rod([d * 0.133, 0.342, 0], [d * 0.201, 0.342, 0], 0.119, dark, Fx.rubber, 18);
    k.rod([d * 0.195, 0.342, 0], [d * 0.236, 0.342, 0], 0.113, sun, Fx.lacquer, 16, 0.089);
    k.rod([d * 0.233, 0.342, 0], [d * 0.248, 0.342, 0], 0.061, honey, Fx.chrome, 16);
  }
  k.post(0, 0, 0, 0.137, 0.039, dark, Fx.rubber, 12);
  k.post(0, 0.038, 0, 0.019, 0.548, dark, Fx.chrome, 8);
  k.rod([0, 0.578, -0.072], [0, 0.578, 0.051], 0.029, copper, Fx.bronze);
  let last: V = [-0.198, 0.231, 0];
  for (let i = 1; i <= 9; i++) {
    const b: V = [-0.249 - i * 0.021, 0.221 - i * 0.021, 0.116 * sin(i * 0.321)];
    k.rod(last, b, 0.011, dark, Fx.rubber, 5);
    last = b;
  }
}
function turntables(g: PrismHall) {
  const x = 18.297,
    z = -12.367;
  const axis = -PI / 2;
  g.solid(x, z, 1.523, 12.95, 1.986);
  g.draw((k) =>
    k.local(x, 0, z, axis, () => {
      k.box(0, 2.211, -0.616, 13.533, 4.492, 0.324, wood, Fx.brick);
      k.box(0, 0.649, 0, 12.951, 1.12, 1.173, navy, Fx.panel);
      k.box(0, 1.191, 0.026, 13.024, 0.118, 1.294, maple, Fx.deck);
      k.box(0, 1.049, 0.591, 12.992, 0.042, 0.053, honey, Fx.lamp);
      k.box(0, 0.111, 0.591, 12.992, 0.173, 0.052, copper, Fx.chrome);
      k.box(0, 3.764, -0.283, 13.137, 0.992, 0.284, dark, Fx.woodgrain);
      raisedLetters(k, "LISTEN", 0, 3.754, -0.095, 0.578, white, 1.072, Fx.lamp);
      for (const d of [-1, 1]) {
        k.box(d * 4.4, 3.764, -0.138, 4.023, 0.072, 0.069, lamp, Fx.lamp);
        speaker(k, d * 5.936, 2.221, -0.128);
        k.box(d * 5.94, 1.437, -0.136, 0.81, 0.291, 0.754, copper, Fx.woodgrain);
      }
      for (let i = -2; i <= 2; i++) {
        k.local(2.242 * i, 0, 0, 0, () => {
          k.box(0.044, 2.474, -0.409, 1.806, 1.134, 0.181, navy, Fx.chrome);
          k.front(0.045, 2.472, -0.31, 1.722, 1.031, 0x191629, Fx.spectrum);
          cover(k, -0.24, 2.453, -0.289, 0.882, 18 + i * 5);
          k.box(0.035, 3.115, -0.236, 1.997, 0.119, 0.582, dark);
          k.box(0.035, 3.062, -0.03, 1.82, 0.058, 0.122, white, Fx.lamp);
        });
      }
    }),
  );
  g.detail(
    x,
    z,
    53,
    (k) => {
      for (let i = -2; i <= 2; i++) {
        const u = 2.242 * i;
        k.local(u - 0.321, 1.25, 0.091, 0, () => player(k));
        k.local(u + 0.686, 1.25, 0.074, 0.282, () => headphones(k));
        k.box(u - 0.228, 1.377, -0.457, 0.34, 0.168, 0.046, navy);
        for (let j = 0; j < 5; j++) k.box(u + 0.094, 0.298 + j * 0.139, 0.595, 1.639, 0.018, 0.024, glaze);
      }
    },
    axis,
  );
  const k = new Kit();
  disc(k);
  const record = g.s.view.mesh(k);
  record.rotation.y = axis;
  const point = g.site.point(x - 0.091, z - 0.422);
  record.position.set(point.x, 1.519, point.z);
  const records = [record];
  for (const i of [-2, -1, 1, 2]) {
    const other = record.clone();
    const p = g.site.point(x - 0.091, z - 0.422 + 2.242 * i);
    other.position.set(p.x, 1.519, p.z);
    g.s.view.scene.add(other);
    records.push(other);
  }
  return records;
}

function stacks(g: PrismHall) {
  const x = 12.368,
    z = -18.876;
  g.solid(x, z, 13.36, 0.682, 4.1);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.box(0, 2.249, -0.111, 13.42, 4.501, 0.34, navy, Fx.deck);
      k.box(0, 3.646, 0.074, 13.267, 1.34, 0.16, wood, Fx.panel);
      k.box(0, 3.648, 0.167, 8.996, 1.03, 0.073, dark, Fx.panel);
      raisedLetters(k, "PRISM RECORDS", 0, 3.646, 0.22, 0.602, lamp, 0.972, Fx.neon);
      for (const d of [-1, 1]) {
        k.box(5.117 * d, 3.626, 0.181, 0.712, 0.061, 0.066, blue, Fx.lamp);
        k.rod([d * 5.914, 3.636, 0.141], [d * 5.914, 3.636, 0.203], 0.523, dark, Fx.lacquer, 30);
        k.rod([d * 5.914, 3.636, 0.199], [d * 5.914, 3.636, 0.225], 0.181, sun, Fx.lamp, 18);
        k.rod([d * 5.914, 3.636, 0.221], [d * 5.914, 3.636, 0.246], 0.038, white, Fx.chrome, 9);
      }
      for (let j = 0; j < 5; j++) {
        const y = 0.193 + j * 0.703;
        k.box(0, y, 0.193, 12.939, 0.102, 0.419, maple, Fx.deck);
        k.box(0, y + 0.052, 0.384, 12.94, 0.051, 0.072, copper, Fx.bronze);
        if (j) k.box(0, y - 0.071, 0.303, 12.91, 0.043, 0.157, white, Fx.lamp);
      }
      for (let j = -3; j <= 3; j++) k.box(j * 2.133, 1.496, 0.222, 0.121, 2.987, 0.427, wood, Fx.deck);
      for (let j = -2; j <= 2; j++) {
        k.rod([j * 2.527, 4.438, 1.082], [j * 2.527, 4.042, 0.876], 0.044, dark, Fx.chrome, 7);
        k.rod([j * 2.527, 4.209, 1.012], [j * 2.527, 4.007, 0.779], 0.175, dark, Fx.panel, 11, 0.211);
        k.rod([j * 2.527, 4.007, 0.78], [j * 2.527, 3.975, 0.745], 0.172, lamp, Fx.lamp, 11);
      }
    }),
  );
  g.detail(x, z, 52, (k) => {
    const rng = dice(8127);
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 18; i++) {
        const u = -6.4 + (Math.floor(i / 3) + 0.5) * 2.133 + ((i % 3) - 1) * 0.643;
        const y = 0.574 + j * 0.703;
        k.box(u, y, 0.162, 0.592, 0.596, 0.112, 0xffe2bb, Fx.paint);
        cover(k, u, y, 0.224, 0.558, Math.floor(rng() * 72));
      }
    }
  });
}
function cashier(g: PrismHall) {
  const x = 9.317,
    z = -16.743;
  g.solid(x, z, 5.38, 1.133, 1.167);
  g.guest(x - 0.826, z - 0.989, PI - 0.24, 9474);
  g.guest(14.711, -14.279, PI + 0.24, 3492, "admire");
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.box(0, 0.578, 0, 5.251, 1.072, 1.011, wood, Fx.deck);
      k.box(0, 1.123, 0, 5.416, 0.112, 1.136, maple, Fx.woodgrain);
      k.box(0, 0.942, 0.517, 5.281, 0.026, 0.03, lamp, Fx.lamp);
      k.box(0, 0.142, 0.494, 5.224, 0.107, 0.052, copper, Fx.chrome);
      k.front(0, 0.574, 0.513, 2.59, 0.618, 0xffffff, Fx.directory + 13);
      k.box(-0.932, 1.244, -0.099, 0.761, 0.131, 0.448, dark, Fx.panel);
      k.post(-0.936, 1.266, -0.152, 0.041, 0.216, navy, Fx.chrome, 6);
      k.box(-0.934, 1.642, -0.127, 0.719, 0.397, 0.073, dark, Fx.panel, -0.11);
      k.post(-0.177, 1.177, 0.229, 0.052, 0.324, navy, Fx.chrome, 6);
      k.box(-0.177, 1.53, 0.229, 0.461, 0.195, 0.086, dark, Fx.panel);
      k.front(-0.177, 1.53, 0.278, 0.349, 0.127, blue, Fx.spectrum);
    }),
  );
  g.detail(x, z, 47, (k) => {
    for (let i = 0; i < 5; i++)
      k.box(1.29, 1.196 + i * 0.028, 0.108, 0.518, 0.023, 0.516, styles[i][1], Fx.paint, 0, i * 0.093);
    for (let i = 0; i < 2; i++) {
      const x = 0.607 + i * 1.472;
      k.box(x, 1.479, 0.089, 0.541, 0.61, 0.071, white);
      cover(k, x, 1.477, 0.126, 0.514, i === 0 ? 9 : 24);
      k.box(x, 1.21, 0.147, 0.61, 0.071, 0.113, honey);
    }
    for (const d of [-1, 1])
      for (let i = 0; i < 5; i++) k.box(d * (1.482 + i * 0.245), 0.559, 0.521, 0.081, 0.632, 0.041, maple, Fx.deck);
  });
}
function ceiling(g: PrismHall) {
  g.pendant((k, i) => {
    k.post(0, 0.322, 0, 0.016, 0.77, dark, Fx.chrome, 6);
    k.post(0, 0.264, 0, 0.081, 0.162, copper, Fx.chrome, 8);
    k.post(0, 0.007, 0, 0.318, 0.274, i % 2 ? glaze : sun, Fx.lacquer, 16, 0.111);
    k.oval(0, 0, 0, 0.367, 0.259, 0.367, lamp, Fx.lamp, 10, 6);
  });
  g.draw((k) => {
    for (let i = 0; i < 5; i++) {
      const x = 6.513 + i * 2.711;
      k.box(x, 4.294, -12.18, 0.201, 0.181, 13.129, wood, Fx.deck);
    }
    k.box(11.964, 3.808, -5.783, 11.285, 0.449, 0.26, dark, Fx.woodgrain);
    k.box(5.914, 3.808, -11.913, 0.28, 0.449, 12.451, dark, Fx.woodgrain);
    k.box(5.914, 2.227, -5.789, 0.342, 4.417, 0.345, wood, Fx.deck);
    k.box(5.877, 1.528, -5.732, 0.411, 0.14, 0.416, copper, Fx.bronze);
    k.box(5.911, 0.261, -5.787, 0.416, 0.483, 0.411, dark, Fx.chrome);
    for (const [u, v, a] of [
      [11.837, -5.636, 0],
      [5.764, -11.876, -PI / 2],
    ])
      k.local(u, 0, v, a, () => {
        k.box(0, 3.766, 0, 6.556, 0.898, 0.147, navy, Fx.panel);
        raisedLetters(k, "VINYL", 0, 3.769, 0.098, 0.542, lamp, 1.144, Fx.neon);
        for (const d of [-1, 1]) {
          k.box(2.453 * d, 3.762, 0.078, 1.221, 0.055, 0.061, rose, Fx.neon);
          k.box(2.453 * d, 3.897, 0.078, 0.93, 0.042, 0.061, sun, Fx.neon);
          k.box(2.453 * d, 3.634, 0.078, 0.93, 0.042, 0.061, blue, Fx.neon);
        }
      });
  });
  g.solid(5.914, -5.788, 0.412, 0.418, 4.31);
  g.lamp(11.56, -11.21, 9.73, lamp, 0.617);
}
export function prismRecords(g: PrismHall) {
  stacks(g);
  cashier(g);
  ceiling(g);
  for (const [i, x] of [8.682, 14.715].entries()) {
    crate(g, x, -7.556, 5, i * 29 + 1);
    crate(g, x, -12.72, 5, i * 31 + 4);
  }
  const disks = turntables(g);
  g.path(11.69, -2.301, 11.69, -15.256, 2.026);
  g.path(2.301, -10.138, 16.616, -10.138, 2.57);
  g.s.flush(203);
  return (t: number) => {
    const near = disks[0].position.distanceToSquared(g.s.view.camera.position) < 44 * 44;
    for (let i = 0; i < disks.length; i++) {
      const d = disks[i];
      d.visible = near;
      if (near) d.rotation.y = (-t * TAU) / revolution + i * 0.753;
    }
  };
}
