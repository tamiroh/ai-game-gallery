import { Grounds } from "./grounds";
import { glassGallery } from "./glass-gallery";
import { glassblower } from "./glassblower";
import { glassWorks as shop } from "./map";
import { walkway } from "./landscape";
import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { cream, iron, type Scenery } from "./scenery";

const wood = 0x79402e,
  oak = 0xb86d3b,
  gilt = 0xe7a541,
  blue = 0x195c69,
  coal = 0x2b283a,
  warm = 0xffda95,
  coral = 0xe85333,
  brick = 0xae543b;
const { sin, cos, PI } = Math;
function furnace(k: Kit) {
  const z = shop.furnace,
    front = shop.mouth;
  k.box(0, 1.813, z - 0.061, 3.799, 3.381, 2.311, brick, Fx.brick);
  k.box(0, 1.509, front - 0.023, 3.342, 2.715, 0.109, coal, Fx.panel);
  k.box(0, 2.996, front - 0.027, 3.731, 0.307, 0.262, oak, Fx.brick);
  k.front(0, 1.438, front + 0.064, 1.817, 1.273, 0xf47723, Fx.kiln);
  k.box(0, 0.667, front + 0.019, 2.377, 0.324, 0.337, iron, Fx.panel);
  k.box(0, 0.852, front + 0.074, 2.053, 0.096, 0.342, 0xcc5622, Fx.chrome);
  k.box(0, 2.228, front + 0.059, 1.767, 0.382, 0.258, 0x9c4121, Fx.brick);
  for (const d of [-1, 1]) {
    k.box(d * 0.986, 1.44, front + 0.064, 0.204, 1.243, 0.234, brick, Fx.limestone);
    k.box(d * 1.558, 1.639, front + 0.02, 0.148, 2.682, 0.209, iron, Fx.chrome);
    k.rod([d * 1.327, 0.316, front + 0.016], [d * 1.327, 2.777, front + 0.016], 0.061, gilt, Fx.chrome, 8);
    k.box(d * 1.642, 0.599, z - 0.112, 0.211, 1.062, 2.573, coal, Fx.panel);
    for (let j = 0; j <= 6; j++) {
      const a = (PI * (j - 3)) / 12;
      k.rod(
        [d * 1.559, 0.573 + 0.302 * j, front + 0.142],
        [d * 1.559, 0.573 + 0.302 * j, front + 0.188],
        0.055,
        gilt,
        Fx.chrome,
        7,
      );
      if (d === 1)
        k.box(
          1.208 * sin(a),
          1.605 + 0.613 * cos(a),
          front + 0.13,
          0.274,
          0.338,
          0.249,
          j % 2 ? brick : oak,
          Fx.limestone,
          0,
          0,
          -a,
        );
    }
  }
  k.box(0, 3.51, z, 4.18, 0.246, 2.777, coal, Fx.panel);
  k.box(0, 3.656, z, 4.183, 0.071, 2.787, gilt, Fx.chrome);
  k.local(0, 3.654, z, PI / 4, () => {
    k.post(0, 0, 0, 2.114, 1.371, coal, Fx.panel, 4, 0.821);
  });
  k.post(0, 4.886, z, 0.678, 5.418, brick, Fx.brick, 12);
  for (const y of [5.819, 6.778, 9.303, 10.209]) k.post(0, y, z, 0.762, 0.161, coal, Fx.chrome, 12);
  k.post(0, 10.358, z, 0.807, 0.209, oak, Fx.brick, 12, 0.834);
  k.post(0, 10.564, z, 0.656, 0.011, coal, Fx.rubber, 12);
  for (let j = -4; j <= 4; j++) k.box(0.227 * j, 0.449, front + 0.032, 0.132, 0.331, 0.071, 0xb63213, Fx.lamp);
}
function demo(g: Grounds) {
  g.draw((k) => {
    k.box(0, 0.092, -0.792, 8.752, 0.205, 8.031, 0x655354, Fx.stone);
    k.box(0, 0.092, 3.117, 8.748, 0.178, 0.088, oak, Fx.woodgrain);
    furnace(k);
    for (const d of [-1, 1]) {
      k.local(3.144 * d, 0, -4.587, 0, () => {
        for (const dx of [-1, 1]) k.box(dx * 0.93, 2.471, 0, 0.198, 1.893, 0.28, blue, Fx.panel);
        k.box(0, 2.392, 0, 1.848, 1.423, 0.18, coal, Fx.panel);
        for (let j = -2; j <= 2; j++) {
          const u = 0.348 * j;
          k.rod([u, 1.909, 0.219], [u, 2.973, 0.219], 0.037, iron, Fx.chrome, 8);
          k.rod([u, 1.857, 0.219], [u, 2.193, 0.219], 0.076, j % 2 ? coral : gilt, Fx.paint, 8, 0.062);
          if (j % 2) k.oval(u, 2.913, 0.227, 0.204, 0.354, 0.142, iron, Fx.chrome, 8, 6);
          else k.ring(u, 2.892, 0.233, 0.119, 0.033, cream, Fx.chrome, 9);
        }
        k.box(0, 3.151, 0.124, 2.126, 0.197, 0.641, oak, Fx.woodgrain);
        k.box(0, 3.017, 0.248, 1.856, 0.079, 0.136, warm, Fx.lamp);
        k.box(0, 2.223, 0.111, 1.861, 0.133, 0.143, wood, Fx.woodgrain);
      });
      k.local(4.061 * d, 0, -0.949, PI / 2, () => barrier(k, 7.972));
      k.box(d * 3.008, 0.781, -3.116, 1.677, 1.272, 1.412, wood, Fx.woodgrain);
      k.box(d * 3.008, 1.429, -3.116, 1.794, 0.139, 1.472, oak, Fx.woodgrain);
      for (let j = 0; j < 4; j++) {
        const x = d * (2.453 + 0.343 * j);
        k.box(x, 1.592, -3.114, 0.282, 0.219, 1.136, iron, Fx.panel);
        k.box(x, 1.694, -3.088, 0.223, 0.044, 1.017, [0x42add6, 0xc95541, 0x119c83, 0xf5ab39][j], Fx.lacquer);
      }
    }
    k.local(0, 0, 3.101, 0, () => barrier(k, 8.126));
    k.post(-2.062, 0.196, 0.964, 0.51, 0.679, iron, Fx.panel, 12, 0.611);
    k.post(-2.062, 0.872, 0.964, 0.632, 0.068, gilt, Fx.chrome, 12);
    k.post(-2.062, 0.941, 0.964, 0.582, 0.012, 0x369bb8, Fx.pond, 12);
    k.box(-2.931, 0.729, -0.672, 0.886, 1.066, 1.231, wood, Fx.deck);
    k.box(-2.931, 1.311, -0.672, 1.011, 0.121, 1.294, coal, Fx.panel);
    for (let j = 0; j < 6; j++) {
      const x = -3.239 + 0.122 * j;
      k.rod([x, 1.148, -0.918], [x + 0.286, 1.943 + j * 0.118, -1.433], 0.033, iron, Fx.chrome, 7);
    }
  });
  g.solid(0, -0.807, 8.401, 8.021, 1.219);
  g.lamp(0, -1.251, 10.247, 0xff7c2e, 1.116);
  g.lamp(1.513, 1.362, 8.652, 0xffbb66, 0.321);
}
function barrier(k: Kit, w: number) {
  k.box(0, 1.069, 0, w, 0.106, 0.134, wood, Fx.woodgrain);
  k.box(0, 0.363, 0, w, 0.071, 0.061, blue, Fx.panel);
  for (let i = -2; i <= 2; i++) {
    const x = i * w * 0.25;
    k.post(x, 0.134, 0, 0.073, 1.008, blue, Fx.panel, 8);
    k.post(x, 0.142, 0, 0.121, 0.147, coal, Fx.panel, 8);
    k.oval(x, 1.144, 0, 0.181, 0.176, 0.183, gilt, Fx.chrome, 8, 6);
  }
}
function showroom(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.055, 4.081, 13.68, 19.468, 0xdca56d, Fx.tile);
    k.flat(0, 0.062, 8.501, 13.308, 4.217, 0xae6248, Fx.cobble);
    k.flat(0, 0.066, 8.501, 4.683, 10.567, 0xd79452, Fx.deck);
    k.box(0, 2.358, -4.912, 12.954, 4.714, 0.512, brick, Fx.brick);
    k.box(0, 4.571, -4.798, 13.221, 0.312, 0.706, coal, Fx.panel);
    k.box(0, 5.018, 4.11, 13.739, 0.339, 19.824, coal, Fx.panel);
    k.box(0, 4.834, 4.11, 13.714, 0.121, 19.783, 0xb97551, Fx.deck);
    for (const d of [-1, 1]) {
      const x = d * 5.947;
      for (const z of [-4.477, 4.846, 12.413]) {
        k.post(x, 0, z, 0.411, 0.668, brick, Fx.brick, 10);
        k.post(x, 0.664, z, 0.328, 0.139, gilt, Fx.chrome, 10);
        k.post(x, 0.791, z, 0.241, 3.931, blue, Fx.panel, 10, 0.184);
        k.post(x, 4.231, z, 0.193, 0.576, blue, Fx.chrome, 10, 0.428);
        k.rod([x, 3.596, z], [x - 1.472 * d, 4.781, z], 0.081, blue, Fx.chrome, 7);
        if (d === 1) k.box(0, 4.634, z, 12.273, 0.317, 0.312, blue, Fx.panel);
        g.solid(x, z, 0.677, 0.71, 4.756);
      }
      k.box(d * 6.819, 4.964, 4.096, 0.197, 0.534, 19.912, blue, Fx.panel);
      k.box(d * 6.911, 4.831, 4.096, 0.089, 0.088, 19.971, warm, Fx.lamp);
      k.box(d * 3.886, 4.621, 4.112, 0.418, 0.112, 17.293, warm, Fx.lamp);
      k.local(0, 0, 4.078 + 9.728 * d, d === 1 ? 0 : PI, () => {
        k.box(0, 4.897, 0, 14.217, 0.58, 0.317, blue, Fx.lacquer);
        k.box(0, 4.844, 0, 10.413, 1.418, 0.497, coral);
        k.front(0, 4.844, 0.267, 10.215, 1.247, coal, Fx.panel);
        raisedLetters(k, "TIDE GLASS", 0, 4.846, 0.333, 0.846, cream, 1.037, Fx.lamp);
      });
      k.local(6.859 * d, 0, 0, (d * PI) / 2, () => {
        k.box(0, 4.693, 0.116, 7.762, 1.264, 0.277, blue, Fx.lacquer);
        raisedLetters(k, "GLASSWORKS", 0, 4.726, 0.281, 0.596, cream, 1.077, Fx.lamp);
      });
      k.box(d * 3.387, 6.113, 4.626, 7.277, 0.171, 18.712, 0xe4804a, Fx.pantile, 0, 0, -d * 0.306);
      k.box(d * 3.491, 5.477, 4.381, 0.145, 0.617, 19.062, blue, Fx.panel);
      k.local(0, 5.129, 4.626 + d * 9.298, d > 0 ? 0 : PI, () => {
        k.tri([-6.873, 0, 0], [6.873, 0, 0], [0, 2.152, 0], brick, Fx.brick);
        for (let i = -3; i <= 3; i++)
          k.box(1.364 * i, 0.501, 0.081, 0.911, 1.003 - 0.167 * Math.abs(i), 0.119, blue, Fx.glass);
        k.rod([-6.977, 0.024, 0.023], [0, 2.219, 0.023], 0.089, gilt, Fx.chrome, 8);
        k.rod([6.977, 0.024, 0.023], [0, 2.219, 0.023], 0.089, gilt, Fx.chrome, 8);
      });
    }
  });
  g.solid(0, -4.912, 12.953, 0.521, 4.71);
}
export function tideGlass(s: Scenery) {
  const g = new Grounds(s, shop.x, shop.z);
  walkway(
    s,
    [
      [79.692, 1190.775],
      [g.x, 1190.775],
      [104.378, 1190.775],
    ],
    2.697,
    Fx.cobble,
    0xcc8064,
    0.049,
  );
  walkway(
    s,
    [
      [g.x, 1186.935],
      [g.x, 1190.775],
      [g.x, 1202.513],
    ],
    3.126,
    Fx.deck,
    0xc8895b,
    0.041,
  );
  walkway(
    s,
    [
      [79.682, 1174.042],
      [g.x, 1174.042],
      [95.908, 1174.042],
    ],
    2.382,
    Fx.cobble,
    0xe3aa83,
    0.038,
  );
  walkway(
    s,
    [
      [95.908, 1174.042],
      [95.908, 1177.411],
      [95.908, 1190.775],
      [95.908, 1202.513],
    ],
    2.382,
    Fx.cobble,
    0xe3aa83,
    0.033,
  );
  demo(g);
  showroom(g);
  glassGallery(g);
  g.finish(471);
  return glassblower(g);
}
