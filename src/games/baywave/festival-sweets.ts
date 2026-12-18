import { person, reader } from "./citizens";
import { festivalGuest } from "./dance";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { cream, lantern, type Scenery } from "./scenery";
import { strings } from "./quayside";
import type { Parasols } from "./wagasa";
import { walkway } from "./landscape";
import { TAU } from "./map";

const { sin, cos, PI } = Math;
const cedar = 0x8f4224,
  bamboo = 0xd59151,
  gold = 0xffb92a,
  ink = 0x221d33,
  indigo = 0x19496a,
  tea = 0x127264,
  cherry = 0xe8212d,
  red = 0xc82624;
const rice = [0x94c550, 0xfff6d6, 0xff99ad];

function apple(k: Kit, x: number, y: number, z: number, r: number, tint: number) {
  for (const d of [-1, 1]) {
    k.oval(x + r * 0.179 * d, y, z, r * 1.49, r * 1.751, r * 1.863, tint, Fx.lacquer, 12, 8, 0, 0, -d * 0.219, 0.836);
  }
  k.oval(
    x - 0.38 * r,
    y + 0.39 * r,
    z + 0.811 * r,
    0.284 * r,
    0.446 * r,
    0.076 * r,
    cream,
    Fx.ricePaper,
    8,
    5,
    -0.531,
    -0.316,
    -0.357,
  );
  k.oval(x + 0.349 * r, y + 0.228 * r, z + 0.929 * r, 0.126 * r, 0.197 * r, 0.051 * r, cream, Fx.ricePaper, 7, 4);
  k.post(x, y - 0.857 * r, z, r * 0.081, r * 3.129, bamboo, Fx.woodgrain);
}
function dango(k: Kit, x: number, y: number, z: number, r: number, tilt: number) {
  const dy = r * 1.871 * cos(tilt),
    dz = r * 1.871 * sin(tilt);
  k.rod(
    [x, y - 0.3 * dy, z - 0.3 * dz],
    [x, y + (r > 0.2 ? 2.647 : 4.162) * dy, z + (r > 0.2 ? 2.647 : 4.162) * dz],
    r * 0.112,
    bamboo,
    Fx.woodgrain,
    6,
  );
  for (let i = 0; i < 3; i++)
    k.oval(
      x,
      y + i * dy,
      z + i * dz,
      r * 1.986,
      r * 1.983,
      r * 1.989,
      rice[2 - i],
      Fx.porcelain,
      12,
      9,
      tilt,
      0,
      0,
      0.881,
    );
}
function matcha(k: Kit, x: number, y: number, z: number, c: number) {
  k.post(x, y, z, 0.069, 0.022, c, Fx.porcelain, 10);
  k.post(x, y + 0.02, z, 0.084, 0.101, c, Fx.porcelain, 12, 0.126);
  k.post(x, y + 0.104, z, 0.124, 0.016, cream, Fx.porcelain, 12);
  k.post(x, y + 0.119, z, 0.11, 0.003, 0x789131, Fx.paint, 12);
}
function tableware(k: Kit, candy: boolean) {
  for (const d of [-1, 1]) {
    const x = d * 1.313;
    k.box(x, 1.109, 1.872, 1.891, 0.072, 1.029, ink, Fx.lacquer);
    k.flat(x, 1.154, 1.873, 1.832, 0.988, 0xffde9e, Fx.washi);
    for (let i = 0; i < 6; i++) {
      const u = x + (i - 2.5) * 0.292;
      if (candy) {
        for (let j = 0; j < 3; j++) {
          apple(k, u, 1.266, 1.517 + j * 0.35, 0.124, [0xe51321, 0xfe771c, 0xf42742][(j + Math.floor(i / 2)) % 3]);
        }
      } else dango(k, u, 1.252, 2.182, 0.096, -1.501);
    }
    for (let i = 0; i < 4; i++) {
      const u = x + (i - 1.51) * 0.374;
      k.box(u, 1.926, -1.879, 0.243, 0.551, 0.063, cream, Fx.washi);
      for (let j = 0; j < 3; j++) {
        k.front(u, 2.033 - j * 0.09, -1.844, 0.141 - j * 0.025, 0.045, j === 0 ? cherry : ink, Fx.paint);
      }
    }
  }
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 8; i++) {
      const x = -1.584 + 0.451 * i;
      const y = 0.935 + j * 0.529;
      if (!candy) matcha(k, x, y, -1.417, i % 2 ? tea : 0xffaf72);
      else {
        k.post(x, y, -1.443, 0.139, 0.274, i % 2 ? indigo : cream, Fx.porcelain, 12, 0.111);
        k.post(x, y + 0.141, -1.443, 0.136, 0.109, cherry, Fx.silk, 11, 0.132);
        k.post(x, y + 0.269, -1.443, 0.119, 0.059, gold, Fx.chrome, 11);
      }
    }
  k.box(0, 1.206, 1.916, 0.448, 0.265, 0.349, ink, Fx.panel, -0.176);
  k.front(0, 1.227, 2.112, 0.368, 0.184, 0x88d398, Fx.lamp);
  for (const d of [-1, 1]) k.local(d * 1.846, 0.052, 0.691, PI, () => person(k, candy ? 655 + d : 34 + d, "serve"));
}
function sweetStall(g: Grounds, candy: boolean) {
  const tint = candy ? cherry : tea;
  const title = candy ? "CANDY APPLES" : "MATCHA DANGO";
  g.draw((k) => {
    k.flat(0, 0.036, 0, 9.479, 5.514, 0xa86440, Fx.deck);
    k.box(0, 1.683, -2.271, 8.934, 3.37, 0.179, cedar, Fx.siding);
    for (const h of [0.862, 1.396]) k.box(0, h, -1.766, 7.979, 0.139, 1.097, bamboo, Fx.woodgrain);
    k.box(0, 0.576, 1.829, 8.752, 0.987, 1.131, tint, Fx.woodgrain);
    k.box(0, 1.051, 1.866, 8.923, 0.101, 1.291, bamboo, Fx.woodgrain);
    k.box(0, 1.093, 2.523, 8.911, 0.056, 0.049, cream, Fx.ricePaper);
    k.box(0, 0.212, 2.413, 8.786, 0.158, 0.091, ink, Fx.lacquer);
    for (const d of [-1, 1]) {
      k.box(d * 4.315, 0.671, 0, 0.148, 1.362, 4.493, cedar, Fx.siding);
      for (const z of [-2.191, 0, 2.191]) {
        k.box(4.37 * d, 1.727, z, 0.206, 3.454, 0.203, bamboo, Fx.woodgrain);
        k.box(4.37 * d, 0.38, z, 0.261, 0.719, 0.255, ink, Fx.lacquer);
      }
      k.box(0, 3.726, d * 1.535, 10.116, 0.154, 3.311, tint, Fx.silk, d * 0.316);
      k.box(0, 3.232, d * 3.119, 10.19, 0.237, 0.131, ink, Fx.lacquer);
      k.box(0, 3.114, d * 3.119, 10.182, 0.058, 0.096, gold, Fx.ricePaper);
      k.local(0, 0, d * 3.213, d < 0 ? PI : 0, () => {
        k.box(0, 3.739, 0, 6.592, 1.114, 0.183, ink, Fx.lacquer);
        k.box(0, 3.759, 0.106, 6.41, 0.929, 0.058, indigo, Fx.lacquer);
        raisedLetters(k, title, 0, 3.784, 0.156, 0.421, cream, 1.086, Fx.lamp);
        for (const side of [-1, 1]) {
          k.rod([side * 2.634, 4.102, -0.096], [side * 2.634, 3.856, -1.334], 0.059, ink);
          lantern(k, side * 4.149, 2.557, 0, candy ? 0xff4229 : 0xffb23a, 0.416);
        }
        for (let i = -5; i <= 5; i++) {
          k.box(0.622 * i, 2.776, -0.114, 0.586, 0.733, 0.054, i === 0 || Math.abs(i) === 5 ? cream : tint, Fx.brocade);
          k.box(
            0.622 * i,
            2.769,
            -0.064,
            0.211,
            0.211,
            0.026,
            i === 0 || Math.abs(i) === 5 ? tint : cream,
            Fx.washi,
            0,
            0,
            PI / 4,
          );
        }
      });
      k.box(0, 2.849, d * 1.177, 7.983, 0.098, 0.126, 0xffe490, Fx.lamp);
      if (d === 1)
        for (let j = -6; j < 7; j++) k.box(j * 0.617, 0.611, 2.418, 0.091, 0.759, 0.069, bamboo, Fx.woodgrain);
    }
    k.box(0, 4.229, 0, 10.341, 0.214, 0.339, ink, Fx.lacquer);
    for (const d of [-1, 1]) {
      const x = d * 3.161;
      k.post(x, 1.072, 1.888, 0.612, 0.146, ink, Fx.lacquer, 16);
      k.post(x, 1.212, 1.888, 0.371, 0.051, gold, Fx.chrome, 15);
      if (candy) {
        apple(k, x, 1.676, 1.896, 0.523, cherry);
      } else {
        dango(k, x, 1.584, 1.912, 0.331, 0);
      }
    }
  });
  g.solid(0, 0, 8.996, 5.117, 4.219);
  g.draw((k) => k.local(0, 0, -2.374, PI, () => rear(k, candy)));
  g.detail(0, 0, 66, (k) => tableware(k, candy));
  g.lamp(0, 2.683, 10.742, 0xffc57e, 0.64);
  g.lamp(0, -2.776, 8.671, candy ? 0xff8156 : 0x71efb4, 0.538);
}

function teaSeat(g: Grounds, p: Parasols, x: number, z: number, id: number, occupied: boolean) {
  g.solid(x, z, 2.736, 1.831, 1.107);
  g.draw((k) => {
    k.box(x, 0.34, z + 0.491, 2.629, 0.321, 0.818, cedar, Fx.deck);
    k.box(x, 0.532, z + 0.491, 2.701, 0.108, 0.881, id % 2 ? indigo : cherry, Fx.silk);
    for (const d of [-1, 1]) k.box(x + d * 1.074, 0.187, z + 0.481, 0.152, 0.328, 0.701, ink, Fx.lacquer);
    k.post(x, 0, z - 0.647, 0.284, 0.256, ink, Fx.lacquer);
    k.post(x, 0.253, z - 0.647, 0.061, 2.731, bamboo, Fx.woodgrain);
    k.oval(x, 2.218, z - 0.647, 0.264, 0.288, 0.266, 0xffd47a, Fx.lamp, 11, 6);
  });
  g.detail(x, z, 66, (k) => {
    if (occupied) k.local(-0.695, -0.168, 0.443, PI, () => reader(k, 8751 + id));
    k.box(0.461, 0.604, 0.482, 0.628, 0.042, 0.527, ink, Fx.lacquer);
    matcha(k, 0.654, 0.624, 0.512, id % 2 ? 0x75b8a6 : cherry);
    for (let i = 0; i < 2; i++) dango(k, 0.289 + i * 0.121, 0.693, 0.639, 0.051, -1.588);
  });
  p.place(g.x + x, 3.024, g.z + z - 0.647, 1.841, id);
  g.lamp(x, z, 7.937, 0xff9754, 0.367);
}
function customer(g: Grounds, x: number, z: number, id: number, yaw = 0) {
  g.detail(x, z, 84, (k) => k.local(0, 0.024, 0, 0, () => festivalGuest(k, id)), yaw);
  g.solid(x, z, 0.554, 0.558, 1.881);
}
function pavilion(s: Scenery, p: Parasols, d: number) {
  const g = new Grounds(s, -96 + 17.434 * d, 1371.616);
  sweetStall(g, d > 0);
  customer(g, -2.632, 4.422, d === 1 ? 0 : 1, -0.481);
  customer(g, -1.731, 4.287, d === 1 ? 2 : 3, -0.12);
  g.guest(2.248, 4.141, 0.18, 0.13, "admire");
  g.draw((k) => {
    k.flat(0, 0.013, 0, 18.326, 13.529, 0xca9469, Fx.tile);
    k.flat(0, 0.019, 4.977, 15.162, 3.511, 0x985734, Fx.deck);
    for (const q of [-1, 1]) {
      const x = 7.312 * q;
      for (const z of [-4.666, 5.496]) {
        k.post(x, 0, z, 0.086, 5.241, ink, Fx.panel, 7);
        k.post(x, 0.017, z, 0.183, 0.631, red, Fx.lacquer);
        k.post(x, 5.179, z, 0.122, 0.237, gold, Fx.chrome);
        k.oval(x, 5.432, z, 0.182, 0.244, 0.181, 0xffb84d, Fx.lamp);
        g.solid(x, z, 0.331, 0.33, 5.391);
      }
      strings(k, { x, z: -4.666 }, { x, z: 5.496 }, 5.211, 0.723, d > 0 ? cherry : 0xff9232);
    }
    strings(k, { x: -7.312, z: 5.496 }, { x: 7.312, z: 5.496 }, 5.211, 0.778, d > 0 ? cherry : 0xff852e);
  });
  for (const side of [-1, 1]) {
    const x = side * 6.792;
    teaSeat(g, p, x, 0.916, d === side ? 0 : side < 0 ? 2 : 1, d === side);
    g.planter(x, -2.571, 2.401, 1.117, tea, true);
    if (d === side) g.tree(8.849 * side, -4.881, 5.516, 1);
    g.tree(4.974 * side, -6.691, 6.331, d !== side ? 4 : 3);
  }
  g.finish(414);
}
function lookout(g: Grounds, p: Parasols) {
  const radius = 6.637;
  for (const q of [-1, 1]) {
    g.tree(radius * q, -6.618, 7.143, 4);
    g.tree(radius * q, 2.716, 6.743, 0);
    g.draw((k) => {
      k.flat(q * 4.597, 0.016, -1.451, 7.698, 14.387, 0xc08b68, Fx.tile);
      k.flat(q * 4.597, 0.032, 0.446, 6.974, 8.771, 0x965f48, Fx.deck);
      for (let i = 0; i < 9; i++) {
        const x = (i - 4) * 0.695 + q * 4.57;
        k.post(x, 0.031, -4.136, 0.147, 0.827 + 0.364 * cos(0.741 * i), i % 2 ? 0xeda43c : 0xe14c2e, Fx.ricePaper, 10);
        k.post(x, 0.807 + 0.364 * cos(0.741 * i), -4.136, 0.16, 0.151, ink, Fx.lacquer);
      }
    });
    g.solid(q * 4.57, -4.136, 5.896, 0.314, 1.297);
    teaSeat(g, p, q * 4.496, -1.917, q < 0 ? 0 : 5, q > 0);
    teaSeat(g, p, q * 3.586, 2.667, q < 0 ? 3 : 1, q < 0);
    g.lamp(q * 4.66, -4.258, 10.17, 0xffb85a, 0.677);
    for (const u of [2.923, 5.109]) g.planter(q * u, -6.184, 1.982, 1.416, tea, true);
    g.guest(q * 6.414, 0.118, 1.128 * q, 0.054, "camera");
  }
  customer(g, 2.973, 4.795, 3, -0.338);
  g.finish(372);
}
export function festivalSweets(s: Scenery, p: Parasols) {
  for (const d of [-1, 1]) {
    pavilion(s, p, d);
    const x = -96 + 7.143 * d;
    walkway(
      s,
      [
        [x, 1362.732],
        [x, 1371.991],
        [x, 1379.979],
        [x, 1387.613],
      ],
      2.916,
      Fx.cobble,
      0xeab577,
      0.076,
    );
  }
  const viewX = -53.416;
  const g = new Grounds(s, viewX, 1372.469);
  walkway(
    s,
    [
      [viewX, 1362.687],
      [viewX, 1379.979],
      [viewX, 1387.63],
    ],
    2.629,
    Fx.cobble,
    0xe5b561,
    0.07,
  );
  lookout(g, p);
}

function rear(k: Kit, candy: boolean) {
  const base = candy ? 0x8b1a2d : 0x11584f;
  k.box(0, 1.379, 0.032, 8.211, 2.416, 0.067, base, Fx.siding);
  for (const d of [-1, 1]) {
    k.box(0, 1.371 + d * 1.164, 0.067, 8.316, 0.091, 0.084, gold, Fx.chrome);
    k.box(d * 4.063, 1.392, 0.068, 0.077, 2.379, 0.091, gold, Fx.chrome);
    for (let i = 0; i < 3; i++) {
      const x = d * (1.593 + i * 0.489);
      for (const h of [1.043, 1.639]) k.box(x, h, 0.118, 0.291, 0.289, 0.087, cream, Fx.washi, 0, 0, PI * 0.25);
    }
    for (const y of [0.618, 0.887, 1.162, 1.438, 1.71, 1.986]) {
      k.box(3.416 * d, y, 0.111, 0.62, 0.077, 0.088, bamboo, Fx.woodgrain);
    }
  }
  k.rod([0, 1.417, 0.065], [0, 1.417, 0.144], 1.113, ink, Fx.lacquer, 26);
  k.ring(0, 1.417, 0.158, 1.046, 0.048, gold, Fx.ricePaper, 27);
  k.rod([0, 1.417, 0.149], [0, 1.417, 0.163], 0.947, cream, Fx.ricePaper, 28);
  if (candy) {
    k.box(0.116, 1.948, 0.187, 0.097, 0.638, 0.066, cedar, Fx.woodgrain, 0, 0, -0.372);
    k.oval(-0.223, 1.904, 0.211, 0.481, 0.232, 0.054, tea, Fx.lacquer, 10, 6, 0, 0, -0.463);
    for (const d of [-1, 1])
      k.oval(d * 0.181, 1.253, 0.207, 0.851, 1.047, 0.194, cherry, Fx.lacquer, 16, 11, 0, 0, -d * 0.281, 0.794);
    k.oval(-0.367, 1.458, 0.309, 0.091, 0.241, 0.047, cream, Fx.ricePaper, 8, 5, 0, 0, -0.381);
  } else {
    k.box(0, 1.417, 0.185, 0.084, 1.624, 0.044, cedar, Fx.woodgrain, 0, 0, -0.726);
    for (let i = -1; i <= 1; i++) {
      const x = i * 0.344,
        y = 1.433 + i * 0.373;
      k.oval(x, y, 0.201, 0.584, 0.561, 0.066, ink, Fx.lacquer, 12, 7);
      k.oval(x, y, 0.231, 0.518, 0.512, 0.071, rice[i + 1], Fx.porcelain, 12, 7);
    }
  }
  for (let j = 0; j < 12; j++) {
    const a = (TAU * j) / 12;
    k.oval(1.031 * cos(a), 1.417 + 1.031 * sin(a), 0.194, 0.071, 0.071, 0.068, 0xffd589, Fx.lamp, 6, 4);
  }
}
