import { type Scenery, cream } from "./scenery";
import { foundry } from "./machine";
import { Grounds } from "./grounds";
import { TAU, dice } from "./map";
import { Fx, tone, type Kit, type V } from "./kit";
import { arch, fanlight } from "./arcades";
import { badge, type Emblem } from "./signs";

const brick = 0xb55741,
  stone = 0xdcaf87,
  clay = 0x8f4231,
  iron = 0x363343,
  marine = 0x255165;
const amber = 0xffac39,
  brass = 0xdb9849,
  copper = 0xb5692a,
  steel = 0x516377,
  beam = 0xffd279;

function bays(k: Kit, w: number, y: number, seed: number, inside: boolean) {
  const col = inside ? 0xffb77e : 0x4d87a8;
  const base = inside ? 0x835436 : brick;
  fanlight(k, 0, y, 0.001, w, 13.52, marine, stone, col, inside && seed % 3 !== 0);
  for (let j = 1; j < 5; j++) k.box(0, y + j * 2.33, 0.167, w, 0.107, 0.166, iron);
  for (const d of [-1, 1]) k.box(d * w * 0.393, y + 4.59, 0.177, 0.117, 9.153, 0.131, iron);
  k.box(0, y - 1.659, 0.057, w + 0.731, 1.846, 0.179, base, Fx.brick);
  k.box(0, y - 1.659, 0.263, w * 0.931, 0.623, 0.176, marine);
  for (let i = 0; i < 3; i++) k.box(0, y - 1.431 - i * 0.228, 0.376, w * 0.886, 0.077, 0.142, iron);
}

function gate(g: Grounds, side: number) {
  const z = side * foundry.length;
  const angle = side > 0 ? 0 : Math.PI;
  g.draw((k) =>
    k.local(0, 0, z, angle, () => {
      k.box(0, 21.663, 0, 84.14, 7.37, 1.857, brick, Fx.brick);
      arch(k, 9.113, 7.791, 2.21, 1.229, stone, brick, Fx.brick, 25);
      for (const d of [-1, 1]) {
        k.box(26.176 * d, 9, 0, 31.72, 18, 1.86, brick, Fx.brick);
        k.box(26.169 * d, 1.26, 0, 31.82, 2.52, 2.011, clay, Fx.stone);
        k.box(26.134 * d, 2.417, 0, 32.124, 0.5, 2.51, stone, Fx.stone);
        for (let j = 0; j < 3; j++) {
          const x = d * (16.337 + 9.811 * j);
          for (const s of [-1, 1])
            k.local(x, 0, 0.951 * s, s === 1 ? 0 : Math.PI, () => {
              bays(k, 6.54, 6.663, j + (d < 0 ? 1 : 0), s < 0);
            });
        }
        for (let i = 0; i < 4; i++) {
          const x = d * (11.443 + i * 9.811);
          k.box(x, 12.658, 0, 1.352, 25.316, 2.739, clay, Fx.brick);
          k.box(x, 2.041, 0, 1.843, 4.086, 2.941, 0x8a604d, Fx.stone);
          k.box(x, 4.132, 0, 2.031, 0.448, 3.32, stone, Fx.stone);
          k.box(x, 21.31, 0, 1.721, 0.631, 3.18, stone, Fx.stone);
          k.box(x, 24.157, 0, 1.969, 1.83, 3.029, stone, Fx.stone);
          k.box(x, 13.171, 1.474, 0.419, 15.427, 0.212, brass, Fx.chrome);
          k.oval(x, 8.17, 1.824, 0.864, 1.316, 0.847, beam, Fx.lamp, 9, 6);
        }
        k.box(d * 21.122, 31.637, 0, 44.984, 1.224, 3.011, stone, Fx.stone, 0, 0, -d * 0.287);
        k.box(d * 21.182, 31.813, 0.042, 45.467, 0.511, 3.577, iron, Fx.panel, 0, 0, -d * 0.287);
        const a: V = [-42, 25.276, d * 0.943],
          b: V = [42, 25.276, d * 0.943],
          c: V = [0, 37.84, d * 0.943];
        if (d > 0) k.tri(a, b, c, brick, Fx.brick);
        else k.tri(b, a, c, brick, Fx.brick);
      }
      k.box(0, 24.491, 0, 85.634, 0.486, 3.166, stone, Fx.stone);
      k.box(0, 24.039, 0, 85.733, 0.342, 3.294, iron, Fx.panel);
      k.box(0, 20.268, 1.467, 22, 6.411, 0.928, brass, Fx.chrome);
      badge(k, 0, 20.273, 1.946, 21.428, 5.969, "foundry");
      k.box(0, 20.268, -1.333, 22.12, 6.316, 0.779, iron);
      k.local(0, 20.27, -1.739, Math.PI, () => badge(k, 0, 0, 0, 21.528, 5.913, "works"));
      for (const d of [-1, 1]) {
        k.rod([0, 30.281, d * 0.893], [0, 30.281, d * 1.29], 5.219, stone, Fx.stone, 32);
        k.rod([0, 30.281, d * 1.241], [0, 30.281, d * 1.431], 4.624, iron, Fx.panel, 32);
        k.rod(
          [0, 30.281, d * 1.422],
          [0, 30.281, d * 1.468],
          4.271,
          d > 0 ? 0x396780 : 0xffb455,
          d > 0 ? Fx.glass : Fx.lamp,
          32,
        );
        for (let j = 0; j < 16; j++) {
          const a = (j * TAU) / 16;
          k.rod(
            [0, 30.281, d * 1.511],
            [4.633 * Math.cos(a), 30.281 + 4.633 * Math.sin(a), d * 1.511],
            0.099,
            iron,
            Fx.panel,
            6,
          );
        }
        k.rod([0, 30.281, d * 1.532], [0, 30.281, d * 1.718], 1.441, iron, Fx.panel, 24);
        k.rod([0, 30.281, d * 1.659], [0, 30.281, d * 1.861], 1.16, amber, Fx.lamp, 24);
      }
    }),
  );
  for (const d of [-1, 1]) {
    g.structure(d * 25.54, z, 32.832, 2.64, 27);
    g.lamp(d * 9.61, z, 19.5, 0xffaf57, 0.73);
    g.lamp(d * 23.6, z + side * 2, 17.719, beam, 0.681);
  }
}

function mill(g: Grounds) {
  const span = foundry.span;
  g.draw((k) => {
    k.flat(0, 0, 0, 202, 242, 0xae9a89, Fx.concrete);
    k.flat(0, 0.017, 0, 83.67, 106, 0xa4613a, Fx.deck);
    for (const d of [-1, 1]) {
      const angle = (d * Math.PI) / 2;
      k.local(d * span, 0, 0, angle, () => {
        k.box(0, 12.731, 0, 104.62, 25.462, 1.938, brick, Fx.brick);
        k.box(0, 1.644, 0, 104.46, 3.288, 2.11, clay, Fx.stone);
        k.box(0, 3.281, 0, 104.46, 0.451, 2.433, stone, Fx.stone);
        k.box(0, 23.97, 0, 106.33, 1.099, 3.217, stone, Fx.stone);
        for (let i = 0; i < 10; i++) {
          const u = (i - 4.5) * 10.4;
          k.box(u + 5.2, 12.438, 0, 1.33, 24.876, 2.711, clay, Fx.brick);
          for (const sign of [-1, 1])
            k.local(u, 0, sign * 0.992, sign < 0 ? Math.PI : 0, () => {
              bays(k, 7.197, 7.623, i, sign < 0);
            });
        }
      });
      k.box(d * 21.156, 31.451, 0, 45.823, 1.393, 108.886, 0x496677, Fx.roof, 0, 0, -d * 0.287);
      k.box(d * 30.241, 0.019, 0, 10.4, 0.013, 104, 0x735241, Fx.tile);
      for (const i of [-1, 0, 1]) k.box(d * (24.733 + i * 0.54), 0.04, 0, 0.217, 0.018, 104, brass, Fx.chrome);
      for (let j = 0; j < 10; j++) {
        k.box(d * 23.276, 31.872, (j - 4.5) * 10.363, 28.334, 0.366, 6.621, 0x61a1c9, Fx.glass, 0, 0, -d * 0.287);
      }
    }
    k.box(0, 37.78, 0, 1.741, 0.917, 108.833, iron, Fx.panel);
  });
  for (const d of [-1, 1]) {
    g.structure(d * span, 0, 2.544, 104, 27);
    gate(g, d);
  }
  g.s.flush(966);
  g.structure(0, -0.321, 43.91, 26, 26.87);
  g.detail(0, 0, 226, (k) => {
    for (let i = 0; i <= 8; i++) {
      const z = 12.593 * (i - 4);
      k.box(0, 23.707, z, 82, 0.68, 0.847, iron, Fx.panel);
      for (const d of [-1, 1]) {
        const x = d * 38.544;
        k.box(x, 12, z, 0.823, 24.176, 0.974, marine, Fx.panel);
        k.box(x, 12, z, 1.041, 24.177, 0.476, iron, Fx.panel);
        k.box(x, 1.03, z, 1.18, 2.023, 1.126, brass, Fx.panel);
        k.box(x - d * 4.882, 19.121, z, 13.67, 0.493, 0.384, iron, Fx.panel, 0, 0, -d * 0.78);
        k.box(d * 19.33, 30.143, z, 40.836, 0.43, 0.646, iron, Fx.panel, 0, 0, -d * 0.287);
        for (let j = 0; j < 9; j++) {
          const a = j * 4.281,
            b = (j + 1) * 4.281;
          const y = (p: number) => 35.861 - p * 0.293;
          k.rod([a * d, j % 2 ? y(a) : 23.711, z], [b * d, j % 2 ? 23.711 : y(b), z], 0.185, steel, Fx.panel, 6);
        }
        const s = d * 27.273;
        k.rod([s, 23.711, z], [s, 14, z], 0.063, iron);
        k.post(s, 13.349, z, 1.141, 0.751, marine, Fx.panel, 12, 0.273);
        k.post(s, 13.244, z, 1.156, 0.176, beam, Fx.lamp, 14);
        k.oval(s, 13.151, z, 0.774, 0.844, 0.774, 0xffb740, Fx.lamp, 8, 6);
      }
    }
  });
  for (const sign of [-1, 1]) {
    for (let i = 0; i <= 8; i++) {
      const z = 12.593 * (i - 4);
      g.lamp(sign * 27.273, z, 17.837, 0xffbea0, 0.573);
      g.solid(sign * 38.544, z, 1.131, 1.133, 26);
    }
    for (let i = 1; i < 6; i++) {
      g.seat(sign * 24.9, 15 + 5.13 * i, (-sign * Math.PI) / 2);
      g.guest(sign * (22.59 + (i % 2)), 13.716 + i * 3.783, Math.PI + sign * 0.686);
    }
    g.planter(sign * 28, 43, 6.231, 2.87, iron, true);
    g.post(sign * 10.218, 16.461, iron, beam, 2.7);
    g.board(sign * 11.032, 41.268, "brass", 0, 7.19, iron, 2.392);
    g.guest(sign * 8.322, 19.371, sign * 0.473 + Math.PI);
    g.guest(sign * 7.246, 19.088, sign * 0.263 + Math.PI);
  }
  g.lamp(0, 23.1, 16, 0xf9d296, 0.418);
  g.lamp(0, 8.22, 17, 0xff854c, 0.655);
}

export function workshops(s: Scenery) {
  const g = new Grounds(s, foundry.x, foundry.z);
  mill(g);
  yard(g);
  gantry(g);
  g.finish();
}

function stack(g: Grounds, x: number, z: number, h: number, seed: number) {
  const r = 4.539;
  g.draw((k) => {
    k.post(x, 0, z, 6.766, 7.31, clay, Fx.brick, 12, 6);
    k.post(x, 7.272, z, 6.301, 0.67, stone, Fx.stone, 12);
    const radius = (a: number) => r * (1 - 0.429 * a);
    for (let i = 0; i < 12; i++) {
      const y = i / 12;
      const a = radius(y),
        b = radius((i + 1) / 12);
      const band = i > 8 && i % 2 === 1;
      k.post(x, 7.89 + h * y, z, a, h / 12, band ? cream : brick, band ? Fx.stone : Fx.brick, 20, b);
      if (i % 2 === 0) k.post(x, 7.844 + h * y, z, a + 0.14, 0.284, iron, Fx.panel, 20);
    }
    k.post(x, 7.815 + h, z, 3.045, 0.857, clay, Fx.brick, 20);
    k.post(x, 8.693 + h, z, 2.548, 0.03, iron, Fx.paint, 20);
    for (let j = 0; j < 4; j++) {
      const a = (j * TAU) / 4;
      k.oval(x + Math.sin(a) * 2.771, h + 8.843, z + Math.cos(a) * 2.771, 0.317, 0.514, 0.317, 0xff321c, Fx.neon, 8, 6);
    }
  });
  g.detail(x, z, 289, (k) => {
    const slope = (t: number) => r * (1 - 0.429 * t);
    const a = seed * 0.6183;
    k.local(0, 8, 0, a, () => {
      for (const d of [-1, 1])
        k.rod([d * 0.456, 0, slope(0) + 0.176], [d * 0.456, h, slope(1) + 0.176], 0.083, iron, Fx.chrome, 5);
      for (let i = 0; i < h * 2; i++)
        k.rod(
          [-0.46, i * 0.5, slope((i * 0.5) / h) + 0.182],
          [0.46, i * 0.5, slope((i * 0.5) / h) + 0.182],
          0.051,
          iron,
          Fx.chrome,
          5,
        );
    });
    for (const t of [0.374, 0.833]) {
      const y = h * t + 7.91;
      const size = slope(t) + 1.106;
      k.post(0, y, 0, size + 0.193, 0.25, iron, Fx.panel, 20);
      for (let i = 0; i < 20; i++) {
        const a = (TAU * i) / 20,
          b = (TAU * (i + 1)) / 20;
        const rail = (q: number, u: number): V => [Math.sin(q) * size, y + u, Math.cos(q) * size];
        k.rod(rail(a, 0), rail(a, 1.117), 0.066, amber, Fx.paint, 5);
        for (const u of [0.533, 1.117]) k.rod(rail(a, u), rail(b, u), 0.046, amber, Fx.paint, 5, 0.046, false);
      }
    }
  });
  g.structure(x, z, 11.231, 11.232, h + 8.91);
  g.lamp(x, z, 13.557, 0xff8b3a, 0.677);
}

function workshopsRow(g: Grounds, x: number, z: number, angle: number, n: number, shops: number[], brand: Emblem) {
  const w = n * 13.56,
    h = 12.637;
  const d = 23.54;
  const length = 2.164;
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.box(0, h * 0.5, 0, w, h, d, brick, Fx.brick);
      k.box(0, 1, 0, w + 0.32, 2, d + 0.117, clay, Fx.stone);
      k.box(0, 5.429, 0, w + 0.34, 0.466, d + 0.413, stone, Fx.stone);
      k.box(0, h - 0.23, 0, w + 0.34, 0.539, d + 0.56, iron, Fx.panel);
      for (let i = 0; i < n; i++) {
        const u = 13.56 * (i + 0.5 - n / 2);
        for (const side of [-1, 1]) {
          const b = d * 0.5 * side;
          const a: V = [u - 6.78, h - 0.1, b],
            v: V = [u + 6.78, h - 0.1, b],
            p: V = [u - 6.78 + length, h + 5.24, b];
          if (side === 1) k.tri(a, v, p, brick, Fx.brick);
          else k.tri(v, a, p, brick, Fx.brick);
          k.local(u, 0, b, side < 0 ? Math.PI : 0, () => {
            k.front(0, 8.869, 0.082, 11.427, 5.318, 0x377393, Fx.window + 19 + (i % 11), 4, 1);
            if (side === -1) k.front(0, 2.741, 0.144, 10.321, 4.54, marine, Fx.window + 17 + (i % 9), 4, 1);
            k.box(6.73, 6.206, 0.041, 0.836, 12.413, 0.536, clay, Fx.brick);
            k.box(6.73, 5.461, 0.218, 1.168, 0.571, 0.611, iron);
            k.oval(6.73, 5.444, 0.621, 0.644, 0.392, 0.514, beam, Fx.lamp, 6, 4);
          });
        }
        k.box(u - 5.741, h + 2.441, 0, 5.891, 0.302, d + 0.841, 0x437090, Fx.glass, 0, 0, 1.183);
        k.box(u + 0.977, h + 2.5, 0, 12.992, 0.446, d + 0.779, marine, Fx.roof, 0, 0, -0.427);
        k.box(u - 4.775, h + 5.193, 0, 0.813, 0.667, d + 0.917, iron, Fx.panel);
        for (let j = 0; j < 9; j++)
          k.box(u - 5.774, h + 2.563, (j - 4) * 2.873, 5.947, 0.338, 0.161, steel, Fx.panel, 0, 0, 1.183);
      }
      for (const side of [-1, 1])
        k.local(w * 0.5 * side, 0, 0, (side * Math.PI) / 2, () => {
          k.front(0, 8.916, 0.176, 19.46, 5.62, 0x598296, Fx.window + 21, 6, 1);
          k.box(0, 3.253, 0.165, 14.365, 3.951, 0.203, iron);
          badge(k, 0, 3.253, 0.314, 13.869, 3.665, brand);
          for (const d of [-1, 1]) {
            k.box(d * 8.663, 2.861, 0.243, 0.353, 5.722, 0.723, marine);
            k.box(d * 8.663, 4.984, 0.614, 0.731, 0.773, 0.473, beam, Fx.lamp);
          }
        });
    }),
  );
  const flip = Math.abs(Math.sin(angle)) > 0.5;
  g.structure(x, z, flip ? d : w, flip ? w : d, h + 4.913);
  for (let i = 0; i < n; i++) {
    const u = 13.56 * (i + 0.5 - n / 2);
    const a = x + Math.cos(angle) * u + Math.sin(angle) * d * 0.5,
      b = z + Math.cos(angle) * d * 0.5 - Math.sin(angle) * u;
    const id = shops[i % shops.length];
    g.shop(a, b, 13.173, id, angle, id % 2 === 0 ? marine : iron);
    if (i % 2 === 0) g.guest(a + Math.sin(angle) * 3.371, b + Math.cos(angle) * 3.371, angle + 2.541);
  }
  g.s.flush(799);
}

function yard(g: Grounds) {
  const r = dice(3819);
  g.draw((k) => {
    for (const rail of [-83.6, 88.94, 95.227]) {
      k.flat(0, 0.008, rail, 202, 3.161, 0x937d70, Fx.deck);
      for (const d of [-1, 1]) {
        const z = rail + 0.845 * d;
        k.box(0, 0.017, z, 202, 0.029, 0.242, iron, Fx.panel);
        k.box(0, 0.034, z, 202, 0.016, 0.117, 0x8b8172, Fx.chrome);
      }
    }
    for (const s of [-1, 1]) {
      k.flat(57.568 * s, 0.009, -4, 14.06, 109, 0xb4a695, Fx.tile);
      for (const d of [-1, 1]) k.flat((57.568 + 7.417 * d) * s, 0.013, -4, 0.503, 109, 0xa06742, Fx.brick);
      for (let i = 0; i < 27; i++) {
        const x = (3.241 * i + 10) * s;
        for (const p of [55, 104]) k.flat(x, 0.017, p, 1.876, 0.288, 0xffcd74, Fx.marking);
      }
      for (let i = 0; i < 10; i++) {
        const z = -42 + i * 9.551;
        k.post(65.697 * s, 0, z, 0.473, 0.219, iron, Fx.paint, 8);
        k.post(65.697 * s, 0.213, z, 0.284, 1.023, i % 2 ? brass : copper, Fx.chrome, 10);
        k.post(65.697 * s, 1.163, z, 0.352, 0.142, cream, Fx.lamp, 10);
        g.solid(65.697 * s, z, 0.611, 0.611, 1.316);
      }
    }
  });
  g.detail(0, 0, 214, (k) => {
    for (const z of [-83.6, 88.94, 95.227])
      for (let i = 0; i < 198; i++) {
        k.flat(-99 + i, 0.022, z, 0.364, 2.949, tone(0x6c4532, 0.719 + r() * 0.628), Fx.deck);
      }
  });
  for (const s of [-1, 1]) {
    const x = 87.771 * s;
    workshopsRow(
      g,
      x,
      -9.441,
      (-s * Math.PI) / 2,
      7,
      s === 1 ? [4, 3, 7, 20, 1, 16, 19] : [12, 14, 10, 13, 23, 8, 15],
      "gallery",
    );
    workshopsRow(g, x, 63.871, (-s * Math.PI) / 2, 2, s === 1 ? [13, 17] : [6, 8], "works");
    workshopsRow(g, s * 42.232, -105.564, 0, 5, s === 1 ? [19, 4, 6, 8, 21] : [2, 15, 10, 14, 7], "foundry");
    for (let i = 0; i < 3; i++) {
      const z = -66.931 - 17.46 * i;
      stack(g, x - 0.215 * s, z, 53.61 + 7.862 * i, 7 + i);
    }
    g.draw((k) => {
      for (let j = 0; j < 4; j++) {
        const h = 14.841 + j * 1.52;
        const x0 = (86.616 + j * 1.644) * s;
        k.rod([x0, h, -57.213], [x0, h, -98.773], 0.718, j % 2 ? iron : copper, Fx.chrome, 12);
      }
      for (const dz of [-76.55, -93.761]) {
        k.rod([x, 15.716, dz], [44.416 * s, 15.716, dz], 1.776, copper, Fx.panel, 16);
        for (let i = 0; i < 12; i++)
          k.rod([(46 + i * 3.523) * s, 15.716, dz], [(46.218 + i * 3.523) * s, 15.716, dz], 2.032, iron, Fx.chrome, 16);
      }
      for (let i = 0; i < 7; i++) {
        const q = (26 + i * 7.756) * s;
        k.post(q, 0, -67.661, 3.472, 3.864, iron, Fx.panel, 16);
        k.post(q, 3.844, -67.661, 3.264, 9.57, steel, Fx.panel, 16);
        k.post(q, 13.377, -67.661, 3.286, 0.927, brass, Fx.chrome, 16, 2.422);
        k.post(q, 14.27, -67.661, 2.472, 0.558, iron, Fx.panel, 16);
        for (let j = 0; j < 4; j++) k.post(q, 4.732 + 2.3 * j, -67.661, 3.409, 0.24, amber, Fx.panel, 16);
        g.structure(q, -67.661, 6.754, 6.629, 16.9);
      }
    });
    for (let j = 0; j < 10; j++) {
      const z = -44 + j * 9.117;
      if (j % 3 === 1) g.post(48 * s, z, iron, beam);
      else g.tree(48 * s, z, 6.287 + r() * 2.669, j % 2 ? 5 : 3);
      if (j % 2 < 1) g.seat(s * 49, z + 3.371, (-s * Math.PI) / 2);
    }
    for (const z of [62.76, 78.45, 111.22]) {
      g.post(11.71 * s, z, iron, beam, 6.411);
      for (let j = 0; j < 6; j++) {
        const x = (15.536 + j * 9.672) * s;
        g.tree(x, z, 8.221 + 1.273 * r(), z === 78.45 ? 5 : 1);
        if (j % 2 === 1) g.seat(x - 3.77 * s, z + 1.592);
      }
    }
    g.board(14.771 * s, 118.19, "foundry", 0, 9.414, iron, 3.029);
    g.planter(s * 42.7, 118.633, 39.51, 4.134, clay, true);
    g.planter(s * 41.42, 70.21, 32.53, 4.313, clay, true);
    g.s.flush(798);
  }
}

function gantry(g: Grounds) {
  const z = 92;
  g.draw((k) =>
    k.local(0, 0, z, 0, () => {
      for (const sign of [-1, 1]) {
        for (const s of [-1, 1]) {
          const a: V = [sign * 68, 0, s * 8.721],
            b: V = [sign * 67, 21.637, s * 3.361];
          k.box(a[0], 0.751, a[2], 3.221, 1.502, 3.711, iron, Fx.chrome);
          k.rod(a, b, 1.183, amber, Fx.panel, 6, 0.944);
          g.solid(a[0], a[2] + z, 3.23, 4.31, 22);
          k.box(b[0], 21.741, b[2], 4.27, 1.31, 5.774, brass, Fx.chrome);
          for (let j = 0; j < 12; j++) {
            const t = j / 33;
            k.box(
              sign * (68 - t),
              0.844 + t * 21.637,
              s * (8.721 - 5.36 * t),
              2.491,
              0.313,
              2.26,
              j % 2 ? iron : amber,
              Fx.paint,
              -s * 0.234,
            );
          }
        }
        k.box(sign * 67, 22.086, 0, 5.334, 0.697, 14.11, iron, Fx.chrome);
        for (let j = 0; j < 3; j++) {
          const y = 5.81 * j + 6;
          const radius = 8.721 - y * 0.241;
          k.box(sign * 67.551, y, 0, 0.891, 0.874, radius * 2.11, brass, Fx.panel);
          for (const side of [-1, 1]) {
            k.rod(
              [sign * 67.72, y, 0.771 * radius * side],
              [sign * 67.17, y + 5.271, -0.683 * radius * side],
              0.297,
              amber,
              Fx.panel,
              6,
            );
          }
        }
        for (const height of [22.37, 26.31]) {
          k.box(0, height, sign * 3.71, 165, 0.748, 1.173, amber, Fx.panel);
          k.box(0, height - 0.321, sign * 4.199, 165, 0.123, 0.183, beam, Fx.lamp);
        }
        for (let i = 0; i < 36; i++) {
          const a: V = [-82.5 + (165 * i) / 36, i % 2 ? 22.241 : 26.315, sign * 3.687];
          k.rod(a, [a[0] + 165 / 36, i % 2 ? 26.315 : 22.241, a[2]], 0.332, amber, Fx.panel, 5);
          if (sign > 0 && i % 2 === 0) {
            k.box(a[0], 26.316, 0, 0.471, 0.527, 7.17, iron, Fx.panel);
            k.box(a[0], 22.54, 0, 0.483, 0.494, 7.071, iron, Fx.panel);
          }
        }
        k.box(30.351 * sign, 24.733, sign * 4.34, 15.467, 4.988, 0.316, iron, Fx.paint);
        k.local(30.351 * sign, 24.766, sign * 4.531, sign < 0 ? Math.PI : 0, () =>
          badge(k, 0, 0, 0, 15.144, 4.653, "works"),
        );
        for (const offset of [-1, 1])
          k.rod([20 * sign + offset * 1.621, 21, 0], [20 * sign, 15.121, 0], 0.089, iron, Fx.wire, 5);
        k.box(20 * sign, 21.33, 0, 6.513, 1.895, 6.36, steel, Fx.panel);
        k.post(20 * sign, 13.61, 0, 0.681, 1.773, amber, Fx.chrome);
        k.oval(20 * sign, 13.132, 0, 1.814, 1.964, 1.541, amber, Fx.chrome);
        k.oval(20 * sign, 12.412, 0, 1.41, 1.051, 1.248, beam, Fx.lamp);
      }
    }),
  );
  for (const sign of [-1, 1]) {
    for (let j = 0; j < 2; j++) {
      const x = (30 + 17 * j) * sign;
      const brand = (["jazz", "piano", "cafe", "works"] as const)[j + (sign > 0 ? 2 : 0)];
      carriage(g, x, j % 2 === 0 ? 88.945 : 95.227, j === 0 ? 4 : 2, brand);
    }
  }
}

function carriage(g: Grounds, x: number, z: number, shop: number, brand: Emblem) {
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.box(0, 1.711, 0, 15.641, 1.77, 4.271, shop === 2 ? clay : marine, Fx.panel);
      k.box(0, 0.946, 0, 15.918, 0.374, 4.41, iron, Fx.panel);
      k.box(0, 4.156, 0, 15.624, 0.597, 4.316, brick, Fx.panel);
      k.oval(0, 4.69, 0, 16.332, 1.261, 4.617, cream, Fx.paint, 16, 7, 0, 0, 0, 0.447);
      for (const s of [-1, 1]) {
        k.box(7.682 * s, 3.244, 0, 0.33, 1.388, 4.318, marine, Fx.panel);
        k.local(0, 0, s * 2.153, s < 0 ? Math.PI : 0, () => {
          k.front(0, 3.181, 0, 15.211, 1.341, cream, Fx.shop, 3, 1, 0, shop + 1);
          k.box(0, 2.431, 0.089, 15.879, 0.17, 0.266, brass, Fx.chrome);
          k.box(0, 4.121, 0.059, 15.768, 0.061, 0.116, beam, Fx.lamp);
          for (let i = 0; i <= 10; i++) k.box((i - 5) * 1.542, 3.331, 0.05, 0.131, 1.648, 0.234, marine);
          badge(k, 0, 1.676, 0.048, 4.611, 1.177, brand);
          for (const offset of [-6, -4.7, 4.7, 6]) {
            k.rod([offset, 0.64, -3.181], [offset, 0.64, -0.416], 0.643, iron, Fx.paint, 12);
            k.rod([offset, 0.617, -0.624], [offset, 0.617, -0.347], 0.41, brass, Fx.chrome, 12);
          }
          k.box(0, 2.08, 0.416, 12.847, 0.173, 1.021, 0xc27951, Fx.deck);
          k.box(0, 4.147, 0.612, 11.785, 0.164, 1.373, iron, Fx.panel);
        });
      }
    }),
  );
  g.solid(x, z, 15.875, 4.715, 5.331);
  g.guest(x + 1.291, z + 3.641, Math.PI - 0.75);
  g.guest(x + 2.666, z + 3.423, Math.PI + 0.816);
  g.lamp(x, z + 3.411, 12.38, 0xffc051, 0.513);
}
