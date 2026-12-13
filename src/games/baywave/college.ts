import { arch, fanlight } from "./arcades";
import { carillon, clockFace, timepiece } from "./carillon";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { clockTower } from "./visits";
import { TAU, dice } from "./map";
import { cream, iron, type Scenery } from "./scenery";
import { badge } from "./signs";
import { develop } from "./streetlife";
import type { Simulation } from "./simulation";

const ashlar = 0xf1d2ab,
  brick = 0xa55244,
  earth = 0x874034,
  copper = 0x34746a,
  slate = 0x384657;
const bronze = 0xa66b3a,
  gilt = 0xe6a54c,
  amber = 0xffcb82,
  glass = 0x26526e;

function hipped(k: Kit, w: number, d: number, y: number, h: number, col = slate) {
  const u = w * 0.5,
    v = d * 0.5,
    r = Math.max(0.101, u - v);
  for (const n of [-1, 1]) {
    const a: V = [-n * u, y, n * v],
      b: V = [n * u, y, n * v],
      c: V = [n * r, y + h, 0],
      f: V = [-n * r, y + h, 0];
    k.quad(a, b, c, f, col, Fx.roof);
    k.tri(b, [n * u, y, -n * v], c, col, Fx.roof);
    k.rod(a, f, 0.11, copper, Fx.chrome, 5);
    k.rod(b, c, 0.11, copper, Fx.chrome, 5);
  }
  k.box(0, y + h, 0, 2 * r + 0.231, 0.271, 0.294, copper);
  k.box(0, y - 0.168, 0, w, 0.336, d, ashlar, Fx.stone);
}
function tower(g: Grounds) {
  const { floor } = clockTower;
  g.draw((k) => {
    for (const dir of [-1, 1]) {
      k.box(dir * 7.625, 4.832, 0, 4.791, 9.621, 23.616, brick, Fx.brick);
      g.structure(dir * 7.625, 0, 4.791, 23.616, 33.28);
      for (const s of [-1, 1]) {
        k.box(dir * 7.681, 0.774, s * 11.823, 4.796, 1.529, 0.379, 0xd5b593, Fx.rubble);
        k.box(dir * 9.375, 15.619, s * 11.766, 1.16, 31.237, 0.808, ashlar, Fx.rubble);
        k.box(dir * 7.543, 4.047, s * 11.966, 1.746, 4.237, 0.444, earth, Fx.concrete);
        k.box(dir * 7.543, 4.137, s * 12.244, 0.518, 3.366, 0.344, amber, Fx.lamp);
      }
      k.local(0, 0, 11.286 * dir, dir > 0 ? 0 : Math.PI, () => {
        arch(k, 4.51, 4.69, 1.003, 0.792, ashlar, brick, Fx.brick, 23);
        k.box(0, 10.689, 0.767, 13.761, 2.771, 0.461, earth);
        k.box(0, 10.673, 1.028, 11.036, 2.173, 0.327, gilt, Fx.chrome);
        badge(k, 0, 10.673, 1.227, 10.697, 1.947, "college");
      });
      for (let j = -2; j <= 2; j++) k.box(dir * 5.179, 4.811, 4.372 * j, 0.441, 9.621, 0.896, ashlar, Fx.stone);
      g.lamp(dir * 6.291, 11.877, 13.64, 0xffb768, 0.891);
    }
    k.flat(0, 0.027, 0, 10.678, 25.611, 0x8b604d, Fx.tile);
    k.box(0, 19.482, 0, 20.141, 20.211, 23.627, brick, Fx.brick);
    g.solid(0, 0, 20.141, 23.627, 32.117, 9.38);
    k.box(0, 9.752, 0, 20.719, 0.719, 24.364, ashlar, Fx.stone);
    k.box(0, 12.194, 0, 20.742, 0.541, 24.273, ashlar, Fx.stone);
    k.box(0, 24.331, 0, 20.681, 0.777, 24.381, ashlar, Fx.stone);
    for (let j = 0; j < 4; j++) {
      const d = j % 2 === 0 ? 11.813 : 10.073;
      k.local(0, 0, 0, (j * TAU) / 4, () => {
        for (let i = -2; i <= 2; i++) {
          fanlight(k, i * 3.341, 13.637, d + 0.078, 2.046, 8.434, slate, ashlar, glass, (i + j) % 3 === 0);
          k.box(i * 3.341, 23.251, d + 0.273, 2.49, 0.462, 0.537, earth);
        }
        for (const sign of [-1, 1]) {
          k.box(sign * 8.764, 18.258, d + 0.193, 0.739, 11.941, 0.779, ashlar, Fx.stone);
          k.box(sign * 8.763, 24.761, d - 0.388, 1.149, 1.661, 1.494, ashlar);
          k.post(sign * 8.763, 25.531, d - 0.388, 0.82, 6.747, copper, Fx.roof, 6, 0.003);
          k.oval(sign * 8.763, 32.174, d - 0.388, 0.462, 0.581, 0.462, gilt, Fx.chrome);
        }
      });
    }
    hipped(k, 20.798, 23.918, 25.331, 5.478, copper);
    k.box(0, 33.242, 0, 15.626, 14.117, 15.626, earth, Fx.brick);
    for (const h of [27.27, 28.336, 39.418, 40.918]) {
      k.box(0, h, 0, 17.127, 0.741, 17.127, ashlar, Fx.stone);
      k.box(0, h + 0.269, 0, 17.314, 0.133, 17.314, copper, Fx.chrome);
    }
    for (let i = 0; i < 4; i++) {
      k.local(0, 0, 0, (i * TAU) / 4, () => {
        k.local(0, 33.86, 7.843, 0, () => clockFace(k, 4.466));
        for (const side of [-1, 1]) {
          k.box(side * 6.612, 33.971, 7.849, 1.266, 10.449, 0.813, ashlar, Fx.stone);
          for (let j = 0; j < 7; j++)
            k.box(side * 6.612, 29.544 + j * 1.388, 8.293, 0.94, 0.272, 0.337, bronze, Fx.chrome);
        }
      });
    }
    k.box(0, floor - 0.359, 0, 16.791, 0.718, 16.791, 0xa77b5d, Fx.deck);
    for (let i = 0; i < 4; i++) {
      k.local(0, floor, 0, (i * TAU) / 4, () => {
        for (const d of [-1, 1]) {
          k.box(d * 7.401, 3.521, 7.387, 1.364, 7.041, 1.367, earth, Fx.brick);
          k.post(d * 6.291, 0, 7.33, 0.454, 6.748, ashlar, Fx.stone, 13);
          k.post(d * 6.291, 6.612, 7.33, 0.637, 0.386, gilt, Fx.chrome, 12);
        }
        for (let j = -9; j <= 9; j++) k.post(j * 0.621, 0.114, 7.487, 0.087, 0.813, iron, Fx.panel, 6);
        for (const y of [0.162, 1.011]) k.box(0, y, 7.475, 13.466, 0.191, 0.234, bronze, Fx.chrome);
        k.box(0, 6.874, 7.343, 15.263, 0.433, 1.507, gilt, Fx.chrome);
        k.box(0, 6.648, 7.337, 14.741, 0.066, 0.426, amber, Fx.lamp);
      });
    }
    k.box(0, floor + 7.311, 0, 17.531, 0.839, 17.531, ashlar, Fx.stone);
    k.post(0, 49.182, 0, 9.447, 1.791, slate, Fx.panel, 8, 8.08);
    k.post(0, 50.967, 0, 8.593, 8.794, copper, Fx.roof, 16, 2.531);
    k.oval(0, 55.321, 0, 15.261, 10.476, 15.262, copper, Fx.chrome, 24, 16);
    k.post(0, 59.946, 0, 3.568, 1.376, bronze, Fx.chrome, 14, 3.119);
    k.post(0, 61.26, 0, 2.799, 7.383, copper, Fx.roof, 10, 0.124);
    k.oval(0, 68.77, 0, 0.974, 0.967, 0.975, gilt, Fx.lamp, 12, 8);
    k.post(0, 68.378, 0, 0.153, 3.527, bronze, Fx.chrome);
    for (let i = 0; i < 6; i++) {
      const a = (i * TAU) / 6;
      k.rod(
        [7.821 * Math.cos(a), 50.941, 7.821 * Math.sin(a)],
        [2.531 * Math.cos(a), 60.918, 2.531 * Math.sin(a)],
        0.113,
        gilt,
        Fx.chrome,
        6,
      );
    }
    k.quad([0, 69.844, 0], [4.159, 69.844, 0], [4.159, 71.671, 0], [0, 71.671, 0], redCloth, Fx.flag);
    k.quad([4.159, 69.844, 0], [0, 69.844, 0], [0, 71.671, 0], [4.159, 71.671, 0], redCloth, Fx.flag, -1, 1, 1);
  });
  g.s.flush(1176);
}
const redCloth = 0xd13832;
function school(g: Grounds, x: number, z: number, w: number, d: number, angle: number, floors: number, seed: number) {
  const r = dice(seed),
    h = 5.317 + (floors - 1) * 4.236,
    vertical = Math.abs(Math.sin(angle)) > 0.5;
  const ash = r() > 0.41 ? ashlar : 0xccad8a;
  const red = r() > 0.37 ? brick : earth;
  const dx = Math.sin(angle),
    dz = Math.cos(angle);
  g.structure(x, z, vertical ? d : w, vertical ? w : d, h + 4.623);
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.box(0, h * 0.5, 0, w, h, d, red, Fx.brick);
      k.box(0, 0.444, 0, w + 0.121, 0.913, d + 0.133, 0x955d4b, Fx.rubble);
      for (let j = 0; j < 4; j++) {
        const a = j % 2 === 0 ? w : d,
          b = (j % 2 === 0 ? d : w) * 0.5;
        const n = Math.max(1, 2 * Math.floor((a - 3) / 7.221) + 1);
        k.local(0, 0, 0, j * Math.PI * 0.5, () => {
          k.front(
            0,
            5.081 + (floors - 1) * 2.113,
            b + 0.074,
            a - 1.94,
            (floors - 1) * 4.232,
            red,
            Fx.window + (seed % 14),
            n,
            floors - 1,
          );
          for (const q of [-1, 1]) {
            k.box(q * (a * 0.5 - 0.489), h * 0.5, b + 0.14, 0.934, h, 0.426, ash, Fx.rubble);
            k.box(q * (a * 0.5 - 0.489), h - 0.521, b + 0.17, 1.294, 0.847, 0.553, ash);
          }
          if (j === 1 || j === 3) {
            k.front(0, 2.971, b + 0.061, a - 1.698, 4.002, brick, Fx.window + 2 + (seed % 4), n, 1);
          } else {
            for (let i = 0; i < n; i++) {
              const u = ((i + 0.5) / n - 0.5) * (a - 2.481);
              if (i === (n - 1) * 0.5 && j === 0) {
                k.box(u, 2.172, b + 0.196, 3.317, 4.383, 0.39, ash, Fx.stone);
                k.front(u, 1.962, b + 0.429, 2.851, 3.746, 0x64443e, Fx.deck);
                k.box(u, 1.828, b + 0.527, 0.116, 3.584, 0.124, bronze, Fx.chrome);
                for (const d of [-1, 1]) k.front(u + 0.653 * d, 2.58, b + 0.466, 1.122, 1.441, glass, Fx.glass);
                k.box(u, 4.372, b + 0.59, 4.196, 0.351, 1.778, copper, Fx.roof);
              } else fanlight(k, u, 1.013, b + 0.052, 2.053, 3.436, slate, ash, glass, r() < 0.236);
            }
          }
          if (j === 0)
            for (let i = 1; i <= 4; i++) {
              const u = (i / 5 - 0.5) * (a - 2.326);
              k.box(u, h * 0.5 + 1.121, b + 0.241, 0.533, h - 2.527, 0.641, red, Fx.brick);
              k.box(u, h - 0.281, b + 0.267, 1.204, 1.362, 0.916, ash, Fx.stone);
            }
        });
      }
      for (const y of [0.894, 5.217, h - 0.047]) k.box(0, y, 0, w + 0.568, 0.257, d + 0.616, ash, Fx.stone);
      hipped(k, w + 1.187, d + 1.712, h + 0.731, 4.622);
      for (let i = 0; i < 4; i++) {
        const u = (i / 3 - 0.5) * (w - 8.478);
        k.box(u, h + 3.871, -2.191, 1.626, 6.917, 1.198, brick, Fx.brick);
        k.box(u, h + 7.179, -2.191, 1.984, 0.488, 1.562, ash);
        if (justBanner(i)) {
          const v = d * 0.5 + 0.776;
          k.box(u, h - 3.79, v - 0.379, 0.148, 0.132, 1.403, bronze);
          k.box(u, h - 6.693, v, 1.733, 5.533, 0.081, redCloth);
          k.front(u, h - 6.329, v + 0.068, 1.412, 0.774, cream, Fx.lamp);
        }
      }
    }),
  );
  g.lamp(x + dx * d * 0.5, z + dz * d * 0.5, 14.411, 0xffc785, 0.831);
  g.detail(
    x,
    z,
    112,
    (k) => {
      for (const s of [-1, 1]) {
        k.post(s * 1.84, 0.021, d * 0.5 + 0.776, 0.133, 4.426, ash, Fx.stone, 8);
        k.box(s * 0.126, 1.263, d * 0.5 + 0.589, 0.093, 0.493, 0.114, bronze, Fx.chrome);
        k.oval(s * 2.118, 2.894, d * 0.5 + 0.313, 0.411, 0.652, 0.381, amber, Fx.lamp);
      }
      for (let i = 0; i < w / 1.347; i++)
        k.box(i * 1.347 - w * 0.5 + 0.386, h - 0.319, d * 0.5 + 0.311, 0.21, 0.817, 0.621, ash, Fx.stone);
    },
    angle,
  );
}
function justBanner(i: number) {
  return i === 0 || i === 3;
}
function garden(g: Grounds) {
  const r = dice(82424);
  g.draw((k) => {
    k.flat(0, 0.002, 48, 204, 230, 0xd6bb9b, Fx.stone);
    k.flat(0, 0.013, 88, 18.52, 149, 0xcdaa74, Fx.tile);
    k.flat(0, 0.013, -38, 17.56, 54, 0xba8662, Fx.brick);
    for (const d of [-1, 1]) {
      k.flat(d * 35.66, 0.02, 82.49, 44.331, 83.427, 0x81b146, Fx.grass);
      k.flat(d * 34.317, 0.025, 82.331, 54, 4.813, 0xe7bf8d, Fx.sand);
      k.flat(d * 36.782, 0.026, 81.349, 4.911, 92.692, 0xeaca96, Fx.sand);
      k.flat(d * 48.45, 0.014, -40.776, 67.447, 39.321, 0x87b64b, Fx.grass);
      k.flat(d * 53.641, 0.022, -42.212, 74.134, 4.689, 0xe0bb8c, Fx.sand);
      k.flat(d * 68.723, 0.014, 140.222, 46.778, 19.889, 0x83ae4c, Fx.grass);
    }
  });
  g.s.flush(849);
  for (const d of [-1, 1]) {
    const side = d === 1 ? -Math.PI / 2 : Math.PI / 2;
    for (let i = -1; i <= 1; i++) {
      const z = 74 + i * 47;
      school(g, d * 78.742, z, 40.346, 23.667, side, i === 0 ? 4 : 3, 13531 + i * 641 + d * 1317);
      develop(g.s, {
        x: g.x + d * 64.48,
        z: g.z + z + 8.674,
        angle: side,
        kind: "bicycles",
        w: 3.366,
        d: 6.227,
        y: 0.031,
        seed: 13537 + i * 319 + d * 1313,
      });
      g.s.flush(971);
    }
    for (let j = 0; j < 7; j++) {
      const u = d * (13.544 + j * 12.812);
      g.tree(u, -53.736, 8.153 + 3.46 * r(), j % 3);
      if (j > 0) g.tree(u, -33.781, 7.461 + r() * 5.71, j % 2 === 0 ? 4 : 1);
      if (j > 1) {
        g.tree(u, 151.774, 7.194 + r() * 3.17, j === 5 ? 5 : 0);
        g.tree(u, 137.317, 8.441 + r() * 3.877, 5);
        g.tree(u, 17.673, 10.351, 1);
      }
    }
    for (let i = 0; i < 9; i++) {
      const z = 31.237 + i * 13.532;
      g.tree(d * 11.314, z, 8.764 + r() * 4.213, i % 2 ? 0 : 5);
      g.tree(d * 95.117, z - 6.374, 9.416, 0);
      if (i % 2 === 0) g.post(d * 8.214, z - 4.718, iron, amber);
      if (i < 7) g.seat(d * 13.373, z - 1.822, side + Math.PI);
      if (i === 4 || i > 6) continue;
      g.planter(d * 56, z + 4.617, 1.891, 9.681, ashlar, i % 2 === 0);
      g.tree(d * 56, z + 4.617, 9.384, 1);
      g.seat(d * 58.336, z + 4.617, side + Math.PI);
    }
    g.board(d * 15.163, 23.233, "clock", 0, 5.87, slate);
    g.board(d * 11.241, 156.334, "college", 0, 6.029, earth);
    g.board(d * 20.769, -52.116, "college", Math.PI);
    for (let j = 0; j < 5; j++) g.post(d * 64.334, 23.174 + 26.363 * j, iron, amber);
    for (const [x, z] of [
      [4.31, 21.921],
      [3.781, 22.776],
      [15.41, 63],
      [8.683, 81.16],
      [55.112, 68.547],
      [17.316, 128.113],
      [18.374, 127.861],
      [27.136, 19.323],
      [27.442, 18.125],
      [36.96, 83.071],
    ])
      g.guest(x * d, z, r() * TAU);
    for (const z of [52.3, 109.861]) {
      const x = d * 26;
      develop(g.s, {
        x: g.x + x,
        z: g.z + z,
        angle: 0,
        kind: "lunch",
        w: 10.34,
        d: 8.368,
        y: 0.056,
        seed: Math.floor(346611 + z * d * 214),
      });
      g.tree(x + d * 3, z - 5.131, 10.331, 0);
    }
    for (const z of [58.41, 105.283]) {
      g.draw((k) => {
        const x = d * 47.18;
        k.post(x, 0.018, z, 5.994, 0.163, ashlar, Fx.rubble, 20);
        k.post(x, 0.179, z, 4.832, 0.538, brick, Fx.brick, 20);
        k.post(x, 0.681, z, 4.962, 0.124, ashlar, Fx.stone, 20);
        k.post(x, 0.798, z, 4.682, 0.021, 0x36a4b5, Fx.pool, 20);
        k.post(x, 0.821, z, 0.939, 3.198, 0xb39377, Fx.stone, 10, 0.371);
        k.post(x, 3.552, z, 1.042, 0.368, 0xba9156, Fx.chrome, 16, 1.847);
        k.post(x, 3.918, z, 1.876, 0.131, cream, Fx.stone, 16);
        k.post(x, 4.044, z, 0.288, 1.412, 0x377b83, Fx.cascade, 9, 0.073);
        for (let j = 0; j < 14; j++) {
          const a = (TAU * j) / 14;
          k.post(x + 1.749 * Math.sin(a), 0.803, z + 1.749 * Math.cos(a), 0.113, 3.227, 0x74adc5, Fx.cascade, 6, 0.062);
        }
      });
      g.solid(d * 47.18, z, 8.891, 8.896, 1.21);
      g.solid(d * 47.18, z, 3.171, 3.117, 4.937);
      g.lamp(d * 47.18, z, 10.847, 0x72dfff, 0.494);
    }
  }
}
export function college(s: Scenery) {
  const g = new Grounds(s, clockTower.x, clockTower.z);
  tower(g);
  for (const d of [-1, 1]) {
    school(g, 40.231 * d, 0, 60.334, 21.641, 0, 4, 34142 + d * 337);
    school(g, 81.739 * d, -18.043, 25.473, 38.661, 0, 3, 237342 + d * 5127);
    g.s.flush(973);
  }
  garden(g);
  g.finish();
  const hands = timepiece(s, 33.86, 4.466, 7.843);
  const bells = carillon(s);
  return (sim: Simulation, t: number, active: boolean) => {
    hands(sim.clockHour);
    bells(sim.p, t, active);
  };
}
