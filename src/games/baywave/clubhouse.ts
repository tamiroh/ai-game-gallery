import { Fx, Kit, type V } from "./kit";
import { Grounds } from "./grounds";
import { greens, links } from "./links";
import { TerracePlants } from "./bougainvillea";
import { badge } from "./signs";
import { patio } from "./piazza";
import { stripes, terracotta } from "./stucco";
import { vending, type Scenery } from "./scenery";

const { PI, sin, cos } = Math;
const reed = 0x145244,
  foam = 0xfff8d9,
  gold = 0xf9bd41,
  ink = 0x163a3a,
  jade = 0x2d9079,
  red = 0xe74d3d,
  slate = 0x343f59;
const sides = [-1, 1];
function cross(k: Kit, j: number) {
  const grip: V = [j * 2.27, 5.231, 0];
  const hosel: V = [-j * 2.246, 8.274, 0];
  k.rod(grip, hosel, 0.073, foam, Fx.chrome, 10);
  k.rod(grip, [j * 1.126, 6.007, 0], 0.131, red, Fx.lacquer, 10);
  k.oval(hosel[0] + 0.086 * j, 8.343, 0, 0.521, 1.151, 0.417, gold, Fx.bronze, 10, 7, 0, 0, -0.84 * j, 0.564);
}
function entrance(s: Scenery) {
  const g = new Grounds(s, links.x, 966.83, links.y);
  g.draw((k) => {
    k.flat(0, 0.048, 1, 30.341, 9.817, 0xd8b993, Fx.tile);
    k.flat(0, 0.082, 7.171, 12.829, 9.683, 0xcba77b, Fx.tile);
    for (const d of sides) {
      const x = d * 5.616;
      k.flat(x, 0.094, 6.884, 0.474, 15.179, greenTile, Fx.azulejo);
      k.box(x, 0.427, 0, 1.479, 0.911, 1.446, 0x93693b, Fx.brick);
      k.box(x, 0.927, 0, 1.541, 0.151, 1.526, foam);
      for (const n of sides) {
        k.box(x, 3.116, n * 0.397, 0.617, 4.32, 0.441, reed, Fx.panel);
        k.box(x, 5.255, n * 0.417, 0.717, 0.212, 0.611, gold, Fx.chrome);
        k.rod([x, 3.695, n * 0.379], [d * 4.038, 5.243, n * 0.379], 0.116, reed);
        k.post(x, 6.212, n * 0.12, 0.036, 2.561, slate);
      }
      k.oval(x, 6.346, 0, 1.051, 1.051, 1.051, foam, Fx.dimple, 16, 12);
      k.sheet(
        8,
        4,
        (u, v) => [x + u * 1.713, 8.739 - 0.983 * v * (1 - 0.883 * u), 0.125 * sin(u * PI)],
        () => (d === 1 ? red : gold),
        Fx.flag,
      );
      k.box(x, 2.192, 0.641, 0.449, 1.771, 0.127, 0xffde92, Fx.lamp);
      for (let m = 0; m < 6; m++) k.box(x, 1.332 + m * 0.341, 0.722, 0.514, 0.051, 0.141, ink);
      k.box(x, 2.619, 0.01, 0.289, 3.613, 0.274, gold);
    }
    k.box(0, 5.716, 0, 12.573, 1.251, 1.197, reed, Fx.panel);
    k.box(0, 6.346, 0, 12.871, 0.121, 1.387, ink);
    k.box(0, 5.117, 0, 12.723, 0.141, 1.357, foam, Fx.lamp);
    for (const a of [0, PI])
      k.local(0, 0, 0, a, () => {
        for (const d of sides) {
          k.local(0, 0, 0.683, 0, () => cross(k, d));
          for (let i = 0; i < 3; i++)
            k.box(
              d * (4.498 - 0.252 * i),
              5.4 + 0.331 * i,
              0.661,
              3.411 - 0.612 * i,
              0.152,
              0.076,
              i === 1 ? gold : foam,
            );
        }
        k.box(0, 5.536, 0.826, 5.71, 1.498, 0.237, ink);
        badge(k, 0, 5.523, 0.956, 5.596, 1.441, "links");
      });
    k.oval(0, 7.047, 0, 2.461, 2.461, 2.461, foam, Fx.dimple, 32, 23);
  });
  for (const d of sides) {
    g.solid(d * 5.616, 0, 1.461, 1.435, 6.744);
    g.lamp(d * 5.616, 0.71, 8.143, 0xffe2a2, 0.832);
    g.planter(d * 8.763, 1.377, 4.815, 1.721, reed, true);
  }
  g.guest(-6.928, 2.947, 0.461);
  g.guest(-8.176, 3.657, 2.356);
  g.finish(557);
}
const greenTile = 0x16674f;
function buggy(k: Kit, c: number) {
  k.box(0, 0.414, 0, 1.424, 0.189, 2.458, ink, Fx.panel);
  k.oval(0, 0.623, 0.829, 1.501, 0.517, 0.963, c, Fx.lacquer, 16, 8, 0.065, 0, 0, 0.34);
  k.oval(0, 0.599, -0.736, 1.525, 0.414, 0.927, c, Fx.lacquer, 16, 8, 0, 0, 0, 0.371);
  k.box(0, 0.496, 1.284, 1.489, 0.108, 0.121, slate);
  k.box(0, 0.491, -1.25, 1.456, 0.113, 0.161, ink);
  k.box(0, 0.712, 1.312, 1.251, 0.171, 0.054, ink);
  k.box(0, 0.722, -0.412, 1.294, 0.133, 0.687, 0x8d5d40, Fx.rubber);
  k.oval(0, 0.879, -0.407, 1.322, 0.197, 0.716, foam, Fx.silk, 11, 6, 0, 0, 0, 0.378);
  k.oval(0, 1.143, -0.713, 1.313, 0.631, 0.193, foam, Fx.silk, 12, 6, -0.112, 0, 0, 0.412);
  for (const d of sides) {
    k.box(d * 0.681, 1.391, 0.751, 0.052, 1.172, 0.055, ink, Fx.chrome, -0.24);
    k.box(d * 0.681, 1.381, -0.852, 0.062, 1.191, 0.051, ink);
    k.oval(d * 0.491, 0.717, 1.34, 0.234, 0.131, 0.083, creamLamp, Fx.lamp, 8, 6, 0, 0, 0, 0.71);
    k.box(d * 0.489, 0.632, -1.188, 0.263, 0.119, 0.085, red, Fx.lamp);
    for (const m of sides) {
      const z = m * 0.859;
      k.rod([d * 0.529, 0.353, z], [d * 0.797, 0.353, z], 0.298, 0x2a2a34, Fx.rubber, 16);
      k.rod([d * 0.791, 0.353, z], [d * 0.811, 0.353, z], 0.183, foam, Fx.chrome, 14);
      k.rod([d * 0.81, 0.353, z], [d * 0.844, 0.353, z], 0.086, c, Fx.paint, 10);
    }
  }
  k.box(0, 1.069, 0.698, 1.328, 0.409, 0.038, 0x8dccce, Fx.acrylic, -0.238);
  k.rod([-0.38, 0.729, 0.57], [-0.38, 1.109, 0.233], 0.048, ink);
  for (let i = 0; i < 12; i++) {
    const p = (j: number): V => [
      -0.38 + 0.21 * cos((j * PI) / 6),
      1.109 + 0.16 * sin((j * PI) / 6),
      0.233 + 0.157 * sin((j * PI) / 6),
    ];
    k.rod(p(i), p(i + 1), 0.024, ink);
  }
  k.oval(0, 1.957, -0.117, 1.714, 0.182, 2.321, foam, Fx.lacquer, 16, 7, 0, 0, 0, 0.315);
  for (let j = 0; j < 2; j++) {
    const x = 0.261 + j * 0.291;
    k.post(x, 0.681, -1.088, 0.149, 0.684, j ? red : reed, Fx.silk, 10, 0.19);
    for (let i = 0; i < 4; i++) {
      const p = x + 0.103 * cos(i * 1.571),
        z = -1.089 + 0.103 * sin(i * 1.571);
      const top = 1.693 - (0.314 * i) / 5;
      k.rod([p, 1.131, z], [p, top, z - 0.291], 0.017, foam, Fx.chrome);
      k.oval(p, top, z - 0.301, 0.153, 0.081, 0.077, j ? ink : slate, Fx.paint, 7, 4);
    }
  }
}
const creamLamp = 0xffe6a9;

function timepiece(k: Kit) {
  k.box(0, 10.791, 0, 4.511, 8.17, 4.511, foam, Fx.siding);
  for (const y of [11.168, 14.721]) {
    k.box(0, y, 0, 5.117, 0.291, 5.117, reed, Fx.panel);
    k.box(0, y + 0.216, 0, 4.937, 0.141, 4.937, gold);
  }
  for (let i = 0; i < 4; i++)
    k.local(0, 0, 0, (i * PI) / 2, () => {
      const center: V = [0, 13.061, 2.484];
      k.rod([0, 13.061, 2.233], [0, 13.061, 2.363], 1.451, reed, Fx.bronze, 24);
      k.rod([0, 13.061, 2.367], [0, 13.061, 2.437], 1.28, foam, Fx.lamp, 24);
      for (let h = 0; h < 12; h++) {
        const a = (h * PI) / 6;
        k.box(1.031 * sin(a), 13.061 + 1.031 * cos(a), 2.454, 0.091, 0.219, 0.072, ink, Fx.paint, 0, 0, -a);
      }
      k.rod(center, [0.426, 13.626, 2.486], 0.068, ink);
      k.rod(center, [-0.881, 13.421, 2.481], 0.051, ink);
      k.oval(0, 13.061, 2.531, 0.144, 0.144, 0.177, red);
      for (const d of sides) k.box(d * 2.117, 13.079, 2.264, 0.186, 3.318, 0.159, jade);
    });
  k.local(0, 0, 0, PI * 0.25, () => {
    k.post(0, 14.937, 0, 3.944, 2.337, reed, Fx.pantile, 4, 1.274);
    k.post(0, 17.138, 0, 1.32, 0.182, gold, Fx.chrome, 4);
    k.post(0, 17.337, 0, 0.891, 0.913, reed, Fx.paint, 8, 0.427);
    k.oval(0, 18.236, 0, 0.934, 0.844, 0.934, gold, Fx.chrome);
    k.post(0, 18.326, 0, 0.068, 2.118, ink);
    k.sheet(
      10,
      5,
      (u, v) => [2.844 * u, 20.362 - 1.314 * v, 0.211 * sin(u * PI)],
      (u) => (u > 0.711 ? red : foam),
      Fx.flag,
    );
  });
}
function house(s: Scenery) {
  const g = new Grounds(s, 2942, 1015, links.y);
  g.structure(0, 0, 23.197, 15.164, 10.2);
  g.draw((k) => {
    k.flat(0, 0.031, 0.237, 30.334, 35.497, 0xca9a69, Fx.tile);
    k.flat(0, 0.049, -11.928, 30.212, 8.626, 0xba8741, Fx.deck);
    k.flat(0, 0.039, -32.266, 29.091, 10.661, 0xcdb890, Fx.stone);
    k.box(0, 4.197, 0, 23.197, 8.36, 15.164, foam, Fx.limewash);
    k.box(0, 0.446, 0, 23.23, 0.861, 15.339, 0xaf6944, Fx.brick);
    k.box(0, 5.012, 0, 23.623, 0.449, 15.77, reed, Fx.siding);
    terracotta(k, 23.966, 16.014, 8.262, reed);
    for (const d of sides) {
      k.local(0, 0, 0, d === 1 ? 0 : PI, () => {
        k.box(0, 4.83, 8.988, 25, 0.303, 3.251, foam, Fx.siding);
        k.box(0, 4.966, 10.653, 25.046, 0.341, 0.199, reed);
        k.box(0, 4.796, 10.773, 25.063, 0.073, 0.081, creamLamp, Fx.lamp);
        k.box(0, 8.234, 7.831, 24.587, 0.22, 0.527, foam, Fx.siding);
        for (let j = -3; j <= 3; j++) {
          const x = j * 3.318;
          k.box(x, 6.644, 7.638, 1.917, 2.422, 0.179, reed);
          k.front(x, 6.651, 7.748, 1.616, 2.145, 0x467389, Fx.glass);
          k.box(x, 6.658, 7.784, 0.079, 2.27, 0.117, foam);
          k.box(x, 6.658, 7.784, 1.743, 0.091, 0.117, foam);
          k.box(x, 5.663, 7.984, 2.187, 0.247, 0.594, reed);
        }
        for (let j = 0; j < 8; j++) {
          const x = (j - 3.5) * 3.323;
          k.box(x, 2.418, 10.247, 0.424, 4.722, 0.387, foam, Fx.siding);
          for (const y of [0.459, 4.266]) k.box(x, y, 10.247, 0.631, 0.773, 0.647, reed, Fx.panel);
          k.box(x, 4.266, 10.247, 0.654, 0.084, 0.665, gold, Fx.bronze);
          k.post(x, 4.361, 8.838, 0.033, 0.521, ink);
          k.oval(x, 4.079, 8.838, 0.419, 0.631, 0.419, creamLamp, Fx.lamp);
        }
      });
      k.local(d * 11.581, 0, 0, (d * PI) / 2, () => {
        for (const y of [2.58, 6.619]) {
          for (let i = -1; i <= 1; i++) {
            k.box(i * 4.516, y, 0.096, 2.871, 2.613, 0.174, reed);
            k.front(i * 4.516, y, 0.196, 2.657, 2.267, 0x19577e, Fx.glass);
            for (const f of sides) k.box(i * 4.516 + f * 0.513, y, 0.224, 0.113, 2.347, 0.128, foam);
          }
        }
      });
    }
    k.local(0, 0, -4.236, 0, () => timepiece(k));
  });
  for (const d of sides) {
    for (const n of [-1, 0, 1]) {
      g.shop(n * 7.737, d * 7.643, 7.619, n === 1 ? 16 : n ? 2 : 6, d === 1 ? 0 : PI, reed, n === 0 ? "nine" : "links");
      g.detail(n * 7.739, d * 10.667, 132, (k) => stripes(k, 7.733, 5.032, 0, reed, 1.171), d === 1 ? 0 : PI);
      g.lamp(n * 7.73, d * 12.471, 12.046, 0xffd992, 0.513);
    }
    for (let j = 0; j < 8; j++) g.solid((j - 3.5) * 3.323, d * 10.247, 0.657, 0.676, 4.86);
    for (let j = 0; j < 3; j++) {
      patio(
        g,
        -8.172 + j * 8.172,
        d * 14.626,
        j === 1 ? greenTile : red,
        0,
        (d + 1) * 713 + j * 171 + 159,
        j === 0 ? 0 : 2,
      );
    }
    g.planter(13.478 * d, 1.121, 2.151, 20.454, reed, true);
    g.planter(d * 11.69, -31.446, 1.723, 6.16, reed, true);
    for (const j of [-1, 1]) g.post(d * 11.631, -31.446 + j * 3.911, reed);
    g.draw((k) => vending(k, d * 10.771, 0.021, -8.19, PI, d > 0));
    g.solid(d * 10.771, -8.19, 1.351, 0.791, 2.294);
    g.guest(d * 5.562, -30.936, d * 1.178);
    g.guest(d * 6.648, -30.191, -d * 1.974);
  }
  g.board(0, -30.781, "nine", PI, 6.572, reed, 2.899);
  g.finish();
}
function hire(g: Grounds) {
  g.structure(0, 3.961, 15.328, 12.476, 7.389);
  g.draw((k) => {
    k.flat(0, 0.034, 0, 27.09, 45.741, 0xbfa48a, Fx.tile);
    k.box(0, 2.723, 3.961, 15.328, 5.4, 12.476, 0xca9168, Fx.brick);
    k.box(0, 4.916, 3.897, 15.641, 0.639, 12.861, ink, Fx.panel);
    k.local(0, 0, 3.951, 0, () => terracotta(k, 15.531, 13.11, 5.436, red));
    for (let j = 0; j < 5; j++) {
      const px = (j - 2) * 4.78;
      k.flat(px, 0.053, -14.84, 0.151, 8.157, creamLamp);
    }
    for (const z of [-7.523, -12.67]) k.flat(0, 0.051, z, 22.311, 0.251, jade, Fx.lamp);
    k.box(0, 3.375, -10.441, 24.89, 0.217, 7.86, reed, Fx.panel, 0.061);
    k.box(0, 3.673, -14.332, 24.917, 0.339, 0.283, gold);
    for (const d of sides) {
      for (const a of sides) {
        k.post(11.817 * d, 0, -10.817 + a * 3, 0.129, 3.49, ink);
        k.post(11.817 * d, 0, -10.817 + a * 3, 0.244, 0.531, reed);
      }
      k.box(7.694 * d, 2.698, 4.184, 0.14, 2.929, 9.468, foam);
      k.box(7.773 * d, 2.743, 4.184, 0.136, 2.651, 9.181, slate, Fx.glass);
      for (let j = 0; j < 7; j++) k.box(7.878 * d, 2.729, 0.354 + j * 1.273, 0.154, 2.672, 0.079, reed);
    }
    k.local(0, 0, -14.621, PI, () => badge(k, 0, 3.478, 0, 6.441, 1.533, "caddy"));
  });
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 4.782;
    g.detail(x, -12.248, 241, (k) => buggy(k, [red, jade, 0xffb316, 0x69afd7][i]), PI);
    g.solid(x, -12.248, 1.624, 2.664, 2.124);
    g.lamp(x, -13.615, 7.921, creamLamp, 0.536);
  }
  for (const d of sides) {
    g.shop(d * 3.81, -2.346, 7.51, 12, PI, reed, "caddy");
    for (const a of sides) g.solid(d * 11.817, -10.817 + a * 3, 0.489, 0.489, 3.539);
    g.post(d * 9.334, -17.653, reed);
    g.planter(d * 10.253, 6.483, 2.576, 18.366, greenTile, true);
  }
  g.guest(-1.239, -8.473, 2.621);
  g.guest(-2.079, -9.647, 0.861);
  g.finish();
}

function palmCourt(s: Scenery, p: TerracePlants) {
  const g = new Grounds(s, 2974, 1016, links.y);
  g.draw((k) => {
    k.flat(0, 0.019, 0, 22.129, 39.31, 0xcdaf7a, Fx.stone);
    k.post(0, 0, 0, 9.579, 0.221, foam, Fx.cutStone, 32, 9.401);
    k.post(0, 0.222, 0, 8.736, 0.041, 0x33926b, Fx.fairway, 32);
    k.post(0, 0.241, 0, 3.791, 0.249, jade, Fx.porcelain, 24);
    k.post(0, 0.486, 0, 3.522, 0.118, foam, Fx.porcelain, 24);
    k.post(0, 0.593, 0, 3.307, 0.227, reed, Fx.marble, 24);
    k.post(0, 0.816, 0, 2.764, 3.924, red, Fx.lacquer, 24, 1.673);
    k.post(0, 4.72, 0, 1.683, 2.142, red, Fx.lacquer, 24, 2.59);
    k.post(0, 6.84, 0, 2.649, 0.247, gold, Fx.chrome, 26, 2.692);
    k.oval(0, 9.583, 0, 7.124, 7.124, 7.124, foam, Fx.dimple, 34, 22);
    for (let j = 0; j < 11; j++) {
      const a = (j * 2 * PI) / 11;
      k.local(0, 0, 0, a, () => {
        k.post(0, 0.256, 7.994, 0.249, 0.142, creamLamp, Fx.lamp, 10, 0.161);
        const x = sin(a) * 1.434;
        k.oval(0, 1.399, 5.139, 0.469 + x * 0.042, 1.271, 0.474 + x * 0.042, j % 2 ? red : foam, Fx.lacquer, 10, 8);
        k.post(0, 0.314, 5.139, 0.116, 0.697, reed, Fx.chrome);
        k.post(0, 0.249, 5.139, 0.351, 0.152, jade, Fx.lacquer, 12);
      });
    }
  });
  g.solid(0, 0, 5.836, 5.836, 12.932);
  for (const d of sides) {
    g.planter(0, 17.813 * d, 19.627, 1.486, reed, true);
    for (const i of sides) {
      g.post(i * 6.776, d * 12.489, ink);
      const x = i * 8.796,
        z = d * 7.658;
      p.tree(g.x + x, g.z + z, 7.825 + d * 2.11, i + 1);
      g.seat(i * 4.153, d * 13.627, d > 0 ? PI : 0);
    }
  }
  g.finish(611);
}
export function clubhouse(s: Scenery) {
  const p = new TerracePlants(s);
  entrance(s);
  house(s);
  hire(new Grounds(s, 2908, 1016, links.y));
  palmCourt(s, p);
  const g = new Grounds(s, 0, 0, links.y);
  for (const [j, h] of greens.entries()) {
    const x = h.x - 5.944,
      z = h.z + 17.898;
    g.board(x, z, 161 + j, 0, 3.071, reed, 1.091);
    if (j % 3 !== 2) g.guest(h.x + 7.339, z - 0.237, -2.326);
  }
  for (const [x, z, a] of [
    [2897, 966.211, 0],
    [2898, 850, 1.621],
    [2902, 807, 2.81],
    [2969, 810, 3.141],
  ]) {
    g.detail(x, z, 218, (k) => buggy(k, 0xd95b33), a);
    g.solid(x, z, 2.19, 2.56, 1.933);
  }
  for (let j = 0; j < 16; j++) {
    const z = 808.172 + j * 9.681 - ([5, 11].includes(j) ? 3.27 : 0);
    p.tree(2987.68, z, 9.068 + 3.531 * sin(j * 43.78), j);
    if (j % 3 === 0) p.tree(2887.19, z, 9.167 + 3.614 * sin(j * 43.78), j);
  }
  for (const d of sides) {
    const x = 2942 + d * 12.996;
    for (let j = 0; j < 4; j++) p.tree(x, 1006 + j * 5.271, 6.831 + 1.911 * sin(j * 3.83), j, false, false);
  }
  for (let j = 0; j < 8; j++) p.tree(2896 + j * 11.219, 1047, 8.579 + 2.738 * cos(j * 4.9), j);
  g.finish(268);
  p.finish();
}
