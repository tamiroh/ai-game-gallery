import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { portHalls } from "./map";
import { person } from "./citizens";
import { raisedLetters } from "./raised-letters";
import { cream, iron, type Scenery } from "./scenery";
import { Vapour } from "./steam";
import { roaster } from "./roaster";

const { PI } = Math;
const copper = 0xbc632a,
  oak = 0x984f27,
  pine = 0xb57839,
  ink = 0x1f2b33,
  brass = 0xe9a447,
  green = 0x1a5748,
  vermilion = 0xce3721,
  bean = 0x5e2d18,
  latte = 0xd89a5f;
const lights = 0xffc074;
export function cup(k: Kit, x: number, z: number, n: number, base: number) {
  const c = [cream, green, vermilion][n % 3];
  k.post(x, base, z, 0.174, 0.021, cream, Fx.porcelain, 15, 0.201);
  k.post(x, base + 0.026, z, 0.104, 0.193, c, Fx.porcelain, 15, 0.143);
  k.post(x, base + 0.216, z, 0.13, 0.005, latte, Fx.lacquer, 16);
  k.ring(x + 0.149, base + 0.13, z, 0.054, 0.014, c, Fx.porcelain, 10);
  for (let j = -1; j <= 1; j++)
    k.oval(
      x + 0.03 * j,
      base + 0.224,
      z,
      0.039,
      0.012,
      0.144 - 0.037 * Math.abs(j),
      cream,
      Fx.porcelain,
      7,
      4,
      0,
      -0.5 * j,
    );
}
export function sack(k: Kit, x: number, y: number, z: number, id: number) {
  const c = [0xbb833e, 0xb79564, 0xdbae69, 0xe3c78f][id % 4];
  k.oval(x, y + 0.585, z, 0.966, 1.203, 0.874, c, Fx.wicker, 12, 8, 0, 0, 0, 0.637);
  if (id % 3) {
    k.post(x, y + 1.073, z, 0.31, 0.311, c, Fx.wicker, 11, 0.129);
    k.post(x, y + 1.381, z, 0.117, 0.128, c, Fx.wicker, 11, 0.221);
    k.post(x, y + 1.33, z, 0.157, 0.061, green, Fx.paint, 11);
  } else {
    k.post(x, y + 0.89, z, 0.423, 0.264, c, Fx.wicker, 12, 0.397);
    k.post(x, y + 1.114, z, 0.408, 0.13, c, Fx.wicker, 13, 0.47);
    k.post(x, y + 1.231, z, 0.41, 0.028, id % 2 ? bean : 0x98954e, Fx.wicker, 13);
  }
  k.oval(x, y + 0.648, z + 0.424, 0.503, 0.519, 0.042, green, Fx.paint, 11, 5);
  for (const d of [-1, 1])
    k.oval(x + 0.07 * d, y + 0.649, z + 0.468, 0.127, 0.303, 0.021, cream, Fx.paint, 8, 5, 0, 0, -0.459);
}
function rack(g: Grounds, x: number, z: number, id: number) {
  g.solid(x, z, 2.517, 12.551, 4.018);
  g.draw((k) => {
    for (const n of [-1, 1])
      for (let j = -2; j <= 2; j++) k.box(x + n * 1.144, 1.958, z + 3.019 * j, 0.15, 3.962, 0.177, green, Fx.panel);
    for (let i = 0; i < 3; i++)
      k.box(x, 0.182 + 1.826 * i, z, 2.477, 0.159, 12.418, i === 2 ? green : pine, Fx.woodgrain);
    for (const j of [-1, 1]) {
      k.box(x, 3.087, z + 6.046 * j, 2.352, 1.597, 0.156, oak, Fx.woodgrain);
      k.local(x, 3.072, z + 6.15 * j, j > 0 ? 0 : PI, () =>
        raisedLetters(k, id > 0 ? "ROAST" : "GREEN", 0, 0, 0, 0.369, cream, 1.011, Fx.lamp),
      );
    }
  });
  for (let i = -2; i <= 1; i++) {
    g.detail(x, z + 3.019 * (i + 0.5), 105, (k) => {
      for (let q = 0; q < 2; q++) {
        for (const j of [-1, 1]) {
          const a = (j * PI) / 2;
          const t = 6 + i + q + j;
          k.local(0.575 * j, 0.261 + 1.827 * q, 0, a, () => {
            if ((t + id) % 4 === 0) {
              k.box(0, 0.502, 0, 2.679, 0.984, 0.934, oak, Fx.woodgrain);
              for (let h = -1; h <= 1; h++) k.box(h * 1.1, 0.509, 0, 0.081, 1.033, 0.961, ink);
              k.front(0.563, 0.512, 0.501, 0.692, 0.418, cream, Fx.decal, 1, 1, 0, 6);
            } else for (let l = 0; l < 2; l++) sack(k, l - 0.489, 0, 0, t + id + l);
          });
        }
      }
    });
  }
}
function espresso(k: Kit) {
  k.box(0, 1.919, 0.046, 2.156, 0.399, 0.837, vermilion, Fx.lacquer);
  k.box(0, 2.118, 0.046, 2.174, 0.073, 0.871, brass, Fx.chrome);
  k.box(0, 1.501, -0.294, 2.062, 0.674, 0.193, green, Fx.panel);
  k.box(0, 1.147, 0.066, 2.135, 0.176, 0.902, ink, Fx.rubber);
  k.box(0, 1.235, 0.093, 1.959, 0.041, 0.742, iron, Fx.mesh);
  for (const d of [-1, 1]) {
    const x = 0.502 * d;
    k.post(x, 1.616, 0.228, 0.141, 0.13, brass, Fx.chrome, 11);
    k.post(x, 1.555, 0.228, 0.036, 0.108, iron, Fx.chrome, 8);
    k.rod([x, 1.67, 0.23], [x + 0.157 * d, 1.667, 0.726], 0.043, ink, Fx.rubber, 8);
    k.rod([x, 1.922, 0.43], [x, 1.922, 0.512], 0.167, brass, Fx.chrome, 12);
    k.rod([x, 1.922, 0.512], [x, 1.922, 0.518], 0.134, cream, Fx.porcelain, 12);
    k.rod([x, 1.9, 0.525], [x + d * 0.068, 1.999, 0.525], 0.012, ink, Fx.paint, 6);
    cup(k, x, 0.228, d + 2, 1.255);
    for (let j = 0; j < 3; j++) k.post(0.251 * d, 2.161 + 0.124 * j, 0, 0.151, 0.127, cream, Fx.porcelain, 10, 0.101);
  }
  k.post(1.482, 1.524, 0, 0.173, 0.423, iron, Fx.chrome, 11, 0.329);
  k.post(1.482, 1.081, 0, 0.211, 0.542, green, Fx.panel, 12);
  k.post(1.482, 1.917, 0, 0.334, 0.469, bean, Fx.wicker, 14);
  k.post(1.482, 2.37, 0, 0.366, 0.062, brass, Fx.chrome, 13);
}
function counter(g: Grounds, steam: Vapour) {
  const x = -12.629,
    z = -13.694;
  g.solid(x, z, 1.467, 12.515, 1.133);
  g.solid(x - 3.197, z, 1.21, 11.811, 2.17);
  g.solid(x - 1.51, z + 0.724, 0.52, 0.506, 1.86);
  g.draw((k) =>
    k.local(x, 0, z, PI / 2, () => {
      k.flat(0, 0.027, -0.575, 17.212, 13.754, 0xb27d59, Fx.deck);
      for (const v of [0, -3.197]) {
        k.box(0, 0.561, v, 11.771, 1.081, 1.037, green, Fx.siding);
        k.box(0, 1.074, v, 11.976, 0.11, 1.21, oak, Fx.woodgrain);
        k.box(0, 1.029, v, 11.997, 0.055, 1.276, brass, Fx.chrome);
      }
      k.box(0, 4.785, 0, 12.612, 0.484, 5.364, green, Fx.panel);
      for (const d of [-1, 1]) {
        k.box(5.968 * d, 2.464, 0, 0.283, 4.992, 0.34, oak, Fx.woodgrain);
        k.box(6.023 * d, 4.168, 0, 0.676, 1.128, 0.61, green, Fx.panel);
        k.box(0, 4.492, d * 2.693, 12.625, 0.219, 0.184, brass, Fx.chrome);
        k.box(0, 5.537, d * 1.379, 12.894, 0.231, 3.087, green, Fx.roof, 0.324 * d);
        k.local(0, 4.881, 2.846 * d, d > 0 ? 0 : PI, () => {
          k.box(0, 0, 0, 8.931, 1.462, 0.24, ink, Fx.panel);
          raisedLetters(k, "BEAN BAR", 0, 0, 0.152, 0.883, cream, 1.182, Fx.lamp);
        });
      }
      for (let j = -3; j <= 3; j++) {
        const q = j * 1.698;
        k.post(q, 3.257, 0.523, 0.022, 1.356, ink);
        k.post(q, 3.028, 0.523, 0.407, 0.329, brass, Fx.chrome, 12, 0.128);
        k.oval(q, 3.047, 0.523, 0.467, 0.233, 0.467, lights, Fx.lamp, 10, 6);
      }
    }),
  );
  g.detail(
    x,
    z,
    106,
    (k) => {
      k.local(0.14, 0.03, -3.193, 0, () => espresso(k));
      k.local(-0.726, 0.043, -1.541, PI, () => person(k, 7166, "serve"));
      for (let j = -3; j <= 3; j++) {
        const u = 1.688 * j;
        cup(k, u, 0.067, j + 3, 1.137);
        k.box(u + 0.496, 1.211, -0.307, 0.473, 0.23, 0.121, oak, Fx.woodgrain);
        k.front(u + 0.496, 1.21, -0.234, 0.431, 0.192, cream, Fx.decal, 1, 1, 0, 7);
        for (let h = 0; h < 5; h++)
          k.post(u - 0.417, 1.13 + 0.068 * h, -0.322, 0.161, 0.109, cream, Fx.porcelain, 10, 0.169);
      }
      for (const d of [-1, 1])
        for (let i = 0; i < 6; i++) {
          const u = d * (2.412 + i * 0.533);
          k.post(u, 1.114, -3.19, 0.219, 0.579, i % 3 ? copper : green, Fx.lacquer, 10);
          k.post(u, 1.681, -3.19, 0.232, 0.11, brass, Fx.chrome, 10);
          k.front(u, 1.378, -2.969, 0.287, 0.244, cream, Fx.decal, 1, 1, 0, 5);
        }
    },
    PI / 2,
  );
  for (let j = -2; j <= 2; j++) {
    const t = z + j * 1.688;
    g.solid(x + 1.689, t, 0.735, 0.724, 1.448);
    g.detail(x + 1.689, t, 82, (k) => {
      k.post(0, 0.041, 0, 0.317, 0.101, iron, Fx.chrome, 10, 0.28);
      k.post(0, 0.134, 0, 0.077, 0.599, brass, Fx.chrome, 9);
      k.post(0, 0.694, 0, 0.341, 0.124, vermilion, Fx.lacquer, 13);
      if (j === -1 || j === 2) k.local(0, 0.041, 0, PI / 2, () => person(k, 671 + j, "seated"));
    });
    steam.add(g.x + x + 0.042, 1.352, g.z + t, 0.154, 6, 0.133, 0.162);
  }
  g.lamp(x + 1, z, 12.383, lights, 0.791);
}
function tables(g: Grounds) {
  const x = -12.416,
    z = 13.842;
  g.draw((k) => {
    k.flat(x, 0.024, z, 15.557, 17.243, 0xad7554, Fx.deck);
    for (const a of [-1, 1]) {
      k.box(x + a * 6.98, 0.979, z, 0.269, 1.989, 16.511, green, Fx.panel);
      k.box(x + a * 6.98, 1.963, z, 0.334, 0.09, 16.576, brass, Fx.chrome);
      g.solid(x + 6.98 * a, z, 0.327, 16.537, 2.052);
      for (const v of [-6.489, 0, 6.489]) {
        k.post(x + 6.98 * a, 1.877, z + v, 0.194, 1.977, green, Fx.lacquer, 9);
        k.oval(x + 6.98 * a, 3.929, z + v, 0.692, 0.821, 0.692, lights, Fx.lamp, 10, 6);
      }
    }
  });
  for (const d of [-1, 1]) {
    const u = x + 3.452 * d;
    g.planter(u, z + 7.21, 5.474, 1.15, green, true);
    g.planter(u, z - 7.21, 5.474, 1.15, green, true);
    for (let j = -1; j <= 1; j++) {
      const v = z + 4.424 * j;
      g.solid(u, v, 3.125, 1.414, 1.201);
      g.detail(u, v, 98, (k) => {
        k.post(0, 0.027, 0, 0.442, 0.119, green, Fx.lacquer, 11, 0.373);
        k.post(0, 0.121, 0, 0.084, 0.701, brass, Fx.chrome, 10);
        k.post(0, 0.789, 0, 0.689, 0.102, oak, Fx.woodgrain, 16);
        for (const n of [-1, 1]) {
          const a = 1.157 * n;
          cup(k, 0.404 * n, 0.049, 2 + n, 0.891);
          k.box(a, 0.519, 0, 0.66, 0.093, 0.747, green, Fx.panel);
          k.box(1.48 * n, 0.799, 0, 0.134, 0.74, 0.761, pine, Fx.woodgrain, 0, 0, -n * 0.121);
          for (const t of [-1, 1])
            for (const p of [-1, 1]) k.post(a + t * 0.264, 0.02, p * 0.279, 0.043, 0.471, iron, Fx.panel, 6);
          if (n !== d || j === d)
            k.local(a, -0.213, 0, (n * PI) / 2, () => person(k, 1319 + j * 3 + d + 12 * n, "seated"));
        }
      });
    }
    g.lamp(u, z, 12.337, lights, 0.782);
  }
}
export function coffeeHall(s: Scenery) {
  const site = portHalls[1];
  const g = new Grounds(s, site.x, site.z);
  const mist = new Vapour();
  const turn = roaster(g, mist);
  counter(g, mist);
  tables(g);
  for (const [j, x] of [7.316, 12.451, 17.832].entries()) rack(g, x, 14.764, j);
  for (const n of [-1, 1]) {
    const x = 12.916 + n * 3.826;
    g.solid(x, 6.301, 3.316, 1.592, 1.767);
    g.detail(
      x,
      6.301,
      116,
      (k) => {
        k.box(0, 0.118, 0, 3.33, 0.176, 1.456, pine, Fx.woodgrain);
        for (let j = -1; j <= 1; j++) sack(k, 1.017 * j, 0.192, 0, 4 + j + n);
      },
      PI,
    );
  }
  g.guest(9.657, 15.47, -1.261);
  g.guest(5.383, -11.918, -1.617, 0.027, "admire");
  g.guest(-9.128, -8.863, 1.864);
  g.finish(357);
  mist.finish(s);
  return turn;
}
