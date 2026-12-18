import { Kit, Fx } from "./kit";
import type { Grounds } from "./grounds";
import { cap } from "./baseball";
import { jersey } from "./team-shop";
import { gameBall, shoe } from "./court-kit";
import { person } from "./citizens";
import { raisedLetters } from "./raised-letters";
import { sportsShop } from "./square-sites";
import { TAU } from "./map";

const { PI, cos, sin } = Math;
const navy = 0x192641,
  ruby = 0xd93733,
  orange = 0xfa6024,
  gold = 0xffb32e;
const blue = 0x2459af,
  teal = 0x089d9c,
  bone = 0xfff0cc,
  lemon = 0xffe496,
  silver = 0x9da9b9;
const colors = [blue, orange, ruby, 0x9746a4, teal, 0x4cbe88, 0x252942, 0xde524c, 0x9480ca, 0x30508d];

function mural(k: Kit) {
  k.local(0, 2.238, -4.112, PI, () => {
    k.box(0, 0, 0, 13.614, 3.891, 0.084, navy, Fx.panel);
    for (const d of [-1, 1]) {
      for (let j = 0; j < 5; j++) {
        const x = d * (0.432 + 0.533 * j);
        k.box(x, 0, 0.044, 0.409, 3.604, 0.064, [gold, orange, ruby, teal, blue][j], Fx.panel, 0, 0, -0.196);
      }
      k.local(4.739 * d, 0, 0.089, 0, () => {
        k.ring(0, 0, 0, 1.341, 0.076, bone, Fx.paint, 33);
        k.ring(0, 0, 0.014, 1.147, 0.032, blue, Fx.neon, 32);
        k.ring(0, 0, 0.034, 0.833, 0.039, orange, Fx.lacquer, 28);
        for (let j = 0; j < 8; j++) {
          const a = (TAU * j) / 8;
          k.box(
            1.578 * sin(a),
            1.578 * cos(a),
            0.02,
            0.187,
            0.21,
            0.041,
            j % 2 ? orange : gold,
            Fx.lacquer,
            0,
            0,
            -a + 0.739,
          );
        }
        k.local(0, 0, -0.013, d * 0.151, () => k.pitch(0, 0.341, () => gameBall(k, 0.637, 0xff7921, 26)));
      });
    }
    k.box(0, 0.601, 0.118, 4.798, 1.136, 0.093, navy, Fx.panel, 0, 0, 0.094);
    k.box(0, -0.581, 0.198, 5.995, 0.962, 0.127, navy, Fx.panel);
    raisedLetters(k, "PEARL", 0, 0.596, 0.236, 0.76, bone, 1.117, Fx.lamp);
    raisedLetters(k, "HEIGHTS", 0, -0.568, 0.277, 0.726, lemon, 0.984, Fx.lamp);
    k.box(0, -1.34, 0.166, 3.292, 0.119, 0.166, orange, Fx.neon);
  });
}

function shell(k: Kit) {
  k.flat(0, 0.018, 0.479, 14.423, 9.183, navy, Fx.tile);
  k.flat(0, 0.024, 0.388, 14.163, 8.932, 0xe2b070, Fx.deck);
  k.flat(0, 0.031, 3.762, 4.396, 1.441, navy, Fx.rubber);
  for (const d of [-1, 1]) {
    k.flat(0, 0.037, 3.78 + d * 0.552, 4.161, 0.092, orange, Fx.rubber);
    k.flat(d * 2.043, 0.039, 3.78, 0.082, 1.128, orange, Fx.rubber);
  }
  k.box(0, 1.995, -3.906, 13.971, 4.03, 0.413, blue, Fx.brick);
  k.box(0, 4.467, 0.291, 14.533, 1.172, 9.522, orange, Fx.panel);
  k.box(0, 5.107, 0.328, 14.721, 0.14, 9.691, navy, Fx.panel);
  k.box(0, 4.893, 0.314, 14.651, 0.066, 9.641, bone, Fx.lamp);
  k.box(0, 3.919, 0.299, 14.766, 0.199, 9.778, navy, Fx.chrome);
  k.box(0, 3.816, 0.317, 14.15, 0.033, 9.571, 0x264677, Fx.siding);
  k.box(0, 5.219, 0.287, 13.177, 0.127, 8.266, silver, Fx.roof);
  k.box(0, 4.427, 5.092, 8.653, 1.179, 0.293, navy, Fx.lacquer);
  raisedLetters(k, "FIELD HOUSE", 0, 4.449, 5.273, 0.696, bone, 1.032, Fx.lamp);
  mural(k);
  for (let j = -2; j <= 2; j++) {
    k.box(j * 2.782, 3.691, 0.219, 0.184, 0.27, 9.371, blue, Fx.siding);
    for (const z of [-2.014, 2.216]) {
      k.box(j * 2.782, 3.531, z, 0.274, 0.139, 3.182, navy, Fx.panel);
      k.box(j * 2.782, 3.448, z, 0.241, 0.056, 3.077, bone, Fx.lamp);
    }
  }
  for (const d of [-1, 1]) {
    k.local(6.828 * d, 0, -0.397, (d * PI) / 2, () => {
      k.box(0, 1.88, 0, 7.427, 3.88, 0.295, blue, Fx.siding);
      k.box(0, 0.347, 0.122, 7.611, 0.739, 0.168, navy, Fx.brick);
      k.box(0, 0.716, 0.237, 7.728, 0.112, 0.158, ruby, Fx.lacquer);
      k.box(0, 2.141, 0.231, 6.603, 2.165, 0.093, navy, Fx.lacquer);
      k.box(0, 2.154, 0.332, 6.612, 0.084, 0.147, gold, Fx.lamp);
      for (let j = -2; j <= 2; j++) {
        k.box(
          j * 1.246 - 0.089,
          2.166,
          0.344,
          0.841,
          1.916,
          0.125,
          [teal, blue, ruby, orange, gold][j + 2],
          Fx.paint,
          0,
          0,
          -0.173,
        );
      }
      k.box(0, 2.097, 0.423, 5.583, 1.011, 0.14, navy, Fx.panel);
      raisedLetters(k, "SKY KICKS", 0, 2.103, 0.526, 0.568, bone, 1.027, Fx.lamp);
    });
    const x = d * 6.817;
    k.box(x, 1.911, 4.231, 0.354, 3.822, 0.433, navy, Fx.panel);
    k.box(x, 1.927, 4.458, 0.097, 3.841, 0.058, bone, Fx.lamp);
    for (const y of [0.261, 3.231]) k.box(x, y, 4.233, 0.484, 0.441, 0.553, orange, Fx.lacquer);
    k.box(d * 4.381, 4.487, 5.184, 0.121, 1.184, 0.164, gold, Fx.lamp);
    for (let j = -1; j <= 1; j++) {
      k.box(d * (5.776 + j * 0.543), 4.397, 5.071, 0.266, 0.714, 0.111, bone, Fx.satin, 0, 0, -0.317);
    }
  }
}

function backWall(k: Kit) {
  const a = 1.61;
  for (const d of [-1, 1]) {
    k.local(d * 4.476, 0, -3.332, 0, () => {
      k.box(0, 1.741, 0, 3.239, 3.411, 0.669, navy, Fx.panel);
      k.box(0, 0.842, 0.308, 3.171, 1.342, 0.087, blue, Fx.woodgrain);
      k.box(0, 2.363, 0.321, 3.171, 1.443, 0.112, d > 0 ? teal : ruby, Fx.panel);
      for (let j = -1; j <= 1; j++) {
        const i = j + 1 + 3 * (d + 1);
        k.local(j * 0.916, 2.316, 0.593, 0, () => jersey(k, colors[i], i + 2, true));
        k.local(j * 0.916, 1.076, 0.592, 0, () => jersey(k, colors[i + 1], i, true));
      }
      for (const y of [0.301, 1.643, 2.974]) {
        k.box(0, y, 0.592, 3.231, 0.095, 0.719, navy, Fx.panel);
        k.box(0, y, 0.941, 3.212, 0.027, 0.038, lemon, Fx.lamp);
        k.rod([-a, y - 0.18, 0.574], [a, y - 0.18, 0.574], 0.023, silver, Fx.chrome, 7);
      }
      for (const f of [-1, 1]) k.box(1.61 * f, 1.767, 0.632, 0.073, 3.462, 0.679, orange, Fx.panel);
      raisedLetters(k, d > 0 ? "AWAY" : "HOME", 0, 3.221, 0.389, 0.268, bone, 1.012, Fx.lamp);
    });
  }
  k.local(0, 0, -3.327, 0, () => {
    k.box(0, 1.696, 0, 5.628, 3.392, 0.639, navy, Fx.siding);
    k.box(0, 1.284, 0.326, 5.356, 2.314, 0.121, 0xc47d43, Fx.woodgrain);
    for (let j = 0; j < 4; j++) {
      const y = 0.224 + j * 0.547;
      k.box(0, y, 0.669, 5.446, 0.078, 0.66, blue, Fx.lacquer);
      k.box(0, y, 0.974, 5.446, 0.026, 0.083, j % 2 ? lemon : bone, Fx.lamp);
      for (let i = -3; i <= 3; i++) {
        const n = (i + 3 + 7 * j) % colors.length;
        const x = i * 0.706;
        if (j === 3) k.local(x, y + 0.17, 0.708, PI + 0.264, () => cap(k, colors[n]));
        else {
          k.local(x, y + 0.043, 0.711, 0.243, () => shoe(k, colors[n], colors[(n + 3) % colors.length]));
          k.box(x, y + 0.381, 0.431, 0.356, 0.083, 0.031, bone, Fx.paint);
          k.box(x - 0.033, y + 0.377, 0.454, 0.221, 0.026, 0.012, navy, Fx.paint);
        }
      }
    }
    for (let j = -3; j <= 3; j++) {
      k.box(j * 0.692, 2.549, 0.681, 0.539, 0.228, 0.493, colors[j + 3], Fx.panel);
      k.box(j * 0.692, 2.673, 0.681, 0.553, 0.064, 0.509, bone, Fx.panel);
      k.box(j * 0.692, 2.564, 0.927, 0.278, 0.061, 0.036, bone, Fx.paint);
    }
    k.box(0, 2.391, 0.677, 5.433, 0.107, 0.671, orange, Fx.lacquer);
    raisedLetters(k, "FRESH PAIRS", 0, 3.07, 0.389, 0.32, bone, 1.02, Fx.lamp);
  });
}

function checkout(k: Kit) {
  k.box(0, 0.534, 0, 3.696, 0.971, 1.008, teal, Fx.panel);
  k.box(0, 0.164, 0, 3.767, 0.226, 1.103, navy, Fx.panel);
  k.box(0, 1.017, 0, 3.861, 0.131, 1.162, 0xb6784e, Fx.deck);
  k.box(0, 0.901, 0.518, 3.684, 0.039, 0.026, lemon, Fx.lamp);
  k.box(0, 0.592, 0.509, 2.56, 0.459, 0.043, blue, Fx.panel);
  raisedLetters(k, "SKY KICKS", 0, 0.589, 0.537, 0.232, bone, 1.009, Fx.lamp);
  k.box(0.796, 1.162, -0.011, 0.556, 0.143, 0.378, navy, Fx.lacquer);
  k.box(0.796, 1.356, -0.027, 0.681, 0.368, 0.164, navy, Fx.panel, -0.167);
  k.box(0.796, 1.363, 0.061, 0.596, 0.273, 0.041, 0x70c3ce, Fx.glass, -0.167);
  for (const d of [-1, 1]) {
    k.box(-0.877, 1.199, -0.012, 0.711, 0.263, 0.481, orange, Fx.panel);
    k.box(-0.877, 1.343, -0.012, 0.733, 0.049, 0.499, bone, Fx.panel);
    k.local(-0.911, 1.369, 0.126 * d, 0.213 * d, () => shoe(k, navy, orange, d));
  }
  k.local(0.337, 0.044, -1.173, PI - 0.105, () => person(k, 361993, "stand"));
  k.local(1.437, 1.205, 0.126, PI, () => cap(k, blue));
}

function shelves(k: Kit) {
  backWall(k);
  k.local(-3.844, 0, 1.322, 0, () => checkout(k));
  for (const d of [-1, 1]) {
    k.local(d * 6.453, 0, -0.011, (-d * PI) / 2, () => {
      k.box(0, 1.58, 0, 4.243, 3.154, 0.388, 0xbb7340, Fx.woodgrain);
      for (let j = 0; j < 4; j++) {
        const y = 0.383 + j * 0.686;
        k.box(0, y, 0.167, 4.28, 0.133, 0.647, navy, Fx.panel);
        k.box(0, y, 0.492, 4.28, 0.027, 0.057, bone, Fx.lamp);
        for (let i = -2; i <= 2; i++) {
          const x = i * 0.799;
          const n = (i + 4 + j * 7) % colors.length;
          if (d > 0 && j === 2) k.local(x, y + 0.239, 0.319, i * 0.292, () => gameBall(k, 0.164));
          else if (d < 0 && j === 3) k.local(x, y + 0.181, 0.309, PI + 0.287, () => cap(k, colors[n]));
          else
            for (let t = 0; t < (j === 1 ? 2 : 1); t++) {
              k.box(x, y + 0.17 + 0.206 * t, 0.284, 0.614, 0.217, 0.391, colors[(n + t) % colors.length], Fx.satin);
              k.box(x, y + 0.268 + 0.206 * t, 0.284, 0.63, 0.042, 0.406, t ? bone : orange, Fx.paint);
              k.box(x, y + 0.181 + 0.206 * t, 0.48, 0.264, 0.063, 0.021, silver, Fx.satin);
            }
        }
      }
    });
  }
  k.local(4.076, 0.056, 1.372, 0, () => {
    k.box(0, 0.392, 0, 2.887, 0.764, 1.317, blue, Fx.panel);
    k.box(0, 0.744, 0, 2.977, 0.114, 1.499, bone, Fx.satin);
    k.box(0, 0.141, 0, 2.937, 0.186, 1.395, navy, Fx.chrome);
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.552,
        j = i + 2,
        y = 1.004 + 0.241 * sin(j * 1.26) ** 2;
      k.post(x, 0.776, 0.014, 0.157, y - 0.782, j % 2 ? navy : orange, Fx.lacquer, 11);
      k.post(x, y, 0.014, 0.252, 0.043, gold, Fx.chrome, 15);
      k.local(x, y + 0.041, 0, -0.259, () => shoe(k, colors[5 + j], colors[j]));
      k.local(x, 0.917, 0.41, PI + 0.19, () => cap(k, colors[j]));
    }
    raisedLetters(k, "COURT CLUB", 0, 0.492, 0.681, 0.249, bone, 1.03, Fx.lamp);
  });
}

function basket(k: Kit) {
  k.rod([0, 5.26, 0], [0, 6.101, 0], 0.242, navy, Fx.chrome, 12);
  k.box(0, 7.111, -1.726, 6.738, 3.951, 0.415, navy, Fx.panel);
  k.box(0, 7.109, -1.486, 6.386, 3.609, 0.222, bone, Fx.satin);
  k.box(0, 6.923, -1.318, 2.961, 2.224, 0.157, orange, Fx.neon);
  k.box(0, 6.921, -1.213, 2.592, 1.87, 0.128, bone, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(3.164 * d, 7.129, -1.327, 0.088, 3.597, 0.11, blue, Fx.lamp);
    k.box(0, 7.129 + d * 1.741, -1.314, 6.276, 0.086, 0.144, blue, Fx.lamp);
    k.box(2.447 * d, 5.773, -1.759, 0.286, 1.047, 0.494, navy, Fx.panel);
  }
  k.box(0, 6.063, 0.154, 0.51, 0.199, 2.932, ruby, Fx.chrome);
  k.post(0, 5.219, 3.592, 0.44, 0.417, navy, Fx.chrome, 12, 0.197);
  k.post(0, 5.299, 3.592, 0.419, 0.064, orange, Fx.lamp, 12);
  k.local(0, 7.111, -1.973, PI, () => {
    for (const d of [-1, 1]) {
      k.box(0, 1.723 * d, 0, 6.288, 0.135, 0.142, orange, Fx.lacquer);
      k.rod([d * 2.814, -0.361, 0.127], [d * 2.288, -1.911, 1.376], 0.094, navy, Fx.chrome, 7);
      k.box(d * 2.526, 0.311, 0, 0.721, 1.841, 0.122, blue, Fx.siding, 0, 0, -0.342);
    }
    raisedLetters(k, "CITY", 0, 0.958, 0.09, 0.744, bone, 1.241, Fx.lamp);
    raisedLetters(k, "LEAGUE", 0, -0.382, 0.115, 0.662, gold, 1.032, Fx.lamp);
    k.box(0, -1.121, 0.02, 2.714, 0.139, 0.111, orange, Fx.neon);
  });
  const p = (j: number, r: number, y: number): [number, number, number] => [
    r * sin((TAU * j) / 22),
    y,
    3.592 + r * cos((TAU * j) / 22),
  ];
  for (let j = 0; j < 22; j++) {
    k.rod(p(j, 2.109, 6.063), p(j + 1, 2.109, 6.063), 0.117, orange, Fx.lacquer, 8);
    const u = p(j, 2.009, 6.05);
    k.rod(u, p(j + 1, 1.717, 5.076), 0.037, bone, Fx.lamp, 5);
    k.rod(u, p(j - 1, 1.717, 5.076), 0.037, bone, Fx.lamp, 5);
  }
}

export function fieldHouse(g: Grounds) {
  const x = sportsShop.x - g.x,
    z = sportsShop.z - g.z;
  const wall = (u: number, v: number, w: number, d: number, h: number) => g.solid(x + v, z - u, d, w, h);
  g.draw((k) =>
    k.local(x, 0, z, PI / 2, () => {
      shell(k);
      basket(k);
    }),
  );
  g.detail(x, z, 83, shelves, PI / 2);
  wall(0, -3.272, 13.937, 1.816, 4.423);
  for (const d of [-1, 1]) wall(d * 4.739, -4.448, 1.181, 0.518, 1.857);
  for (const d of [-1, 1]) {
    wall(6.326 * d, 0.424, 1.13, 5.521, 3.831);
    wall(6.817 * d, 4.231, 0.377, 0.45, 4.232);
    g.lamp(x + 0.124, z + d * 3.484, 8.611, 0xffe2b9, 0.467);
    g.lamp(x + 4.923, z + d * 5.401, 7.59, d > 0 ? 0x78e5ff : 0xff7751, 0.337);
  }
  wall(-3.844, 1.322, 3.664, 1.146, 1.452);
  wall(-3.507, 0.163, 0.524, 0.593, 1.742);
  wall(4.076, 1.372, 2.957, 1.422, 1.202);
  g.lamp(x - 5.127, z, 9.727, 0xffba67, 0.643);
  g.lamp(x + 2.376, z, 9.481, 0xc2f0ff, 0.268);
  const k = new Kit();
  gameBall(k, 1.923, 0xff7021, 54);
  const ball = g.s.view.mesh(k);
  ball.position.set(sportsShop.x + 3.592, 7.434, sportsShop.z);
  ball.name = "Field House";
  return (t: number) => {
    ball.visible = ball.position.distanceToSquared(g.s.view.camera.position) < 346 ** 2;
    if (ball.visible) ball.rotation.set(0.317 * sin(t * 1.43), t * 1.378, 0.311);
  };
}
