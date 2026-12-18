import { Fx, type Kit, tone } from "./kit";
import { flyer, pot } from "./architecture";
import { person } from "./citizens";
import { register } from "./workshop-floor";
import { raisedLetters } from "./raised-letters";
import { dice } from "./map";
import { books } from "./makers";
import { type Grounds } from "./grounds";
import { stationBento } from "./rail-lunch";
import { suitcase } from "./sunset-terminal";
import { vending } from "./scenery";

const { PI } = Math;
const ink = 0x13263d,
  sea = 0x18526d,
  sage = 0x168675,
  cyan = 0x3ec9cd;
const cover = 0x683746,
  cherry = 0xb33036,
  walnut = 0x472e36,
  copper = 0x904326;
const brass = 0xe9a34b,
  amber = 0xffb75e,
  white = 0xffedca;
const wall = -32.11;
const paper = [0x376b80, 0xe7513b, 0xc44a79, 0xffba37, 0x4aa475, 0x2d3fab];

function kiosk(k: Kit, name: string, c: number) {
  k.box(0, 2.131, 0, 11.733, 4.23, 0.521, walnut, Fx.woodgrain);
  k.box(0, 2.321, 0.263, 11.136, 3.619, 0.093, 0xb87850, Fx.woodgrain);
  k.box(0, 3.56, 1.593, 12.059, 0.246, 3.698, c, Fx.lacquer);
  k.box(0, 3.429, 1.751, 11.877, 0.039, 2.81, white, Fx.lamp);
  k.box(0, 0.571, 2.518, 11.694, 1.109, 1.117, c, Fx.panel);
  k.box(0, 0.163, 2.559, 11.753, 0.252, 1.24, walnut, Fx.lacquer);
  k.box(0, 0.979, 3.138, 11.75, 0.08, 0.127, amber, Fx.lamp);
  k.box(0, 1.101, 2.567, 11.873, 0.133, 1.32, 0xe7bc7d, Fx.woodgrain);
  k.box(0, 1.115, 3.177, 11.93, 0.079, 0.151, brass, Fx.chrome);
  k.box(0, 3.917, 3.162, 12.283, 0.94, 0.734, c, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(0, 3.918 + d * 0.468, 3.25, 12.426, 0.083, 0.801, brass, Fx.chrome);
    k.box(0, 3.918 + d * 0.383, 3.531, 12.316, 0.042, 0.073, white, Fx.lamp);
    k.box(5.807 * d, 1.829, 1.449, 0.149, 3.589, 3.052, c, Fx.panel);
    k.box(5.706 * d, 1.911, 1.497, 0.118, 3.314, 2.768, copper, Fx.woodgrain);
    k.post(5.751 * d, 0.317, 3.039, 0.135, 3.281, brass, Fx.chrome, 9);
    for (const y of [1.348, 3.241]) k.post(5.751 * d, y, 3.039, 0.176, 0.139, white, Fx.lamp, 9);
    k.box(3.981 * d, 3.913, 3.59, 2.947, 0.079, 0.034, brass, Fx.chrome);
    for (let i = 0; i < 2; i++)
      k.oval(d * (2.552 + 2.784 * i), 3.918, 3.614, 0.281, 0.288, 0.078, white, Fx.lamp, 9, 5);
    k.rod([d * 5.267, 3.573, 3.221], [d * 5.267, 3.573, 3.677], 0.047, brass, Fx.chrome, 6);
    k.rod([d * 5.267, 2.94, 3.647], [d * 5.267, 3.578, 3.647], 0.022, brass, Fx.chrome);
    k.oval(d * 5.267, 2.748, 3.644, 0.437, 0.683, 0.439, white, Fx.lamp, 12, 8);
    k.post(d * 5.267, 2.976, 3.644, 0.213, 0.163, c, Fx.lacquer, 10, 0.097);
    k.post(d * 5.267, 2.366, 3.644, 0.064, 0.136, brass, Fx.chrome, 8, 0.187);
  }
  raisedLetters(k, name, 0, 3.901, 3.606, 0.488, white, 0.897, Fx.lamp);
}

function press(k: Kit) {
  const rand = dice(3318);
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.529;
    k.box(x + 0.731, 1.837, 0.522, 0.086, 3.194, 0.509, walnut, Fx.woodgrain);
    for (let j = 0; j < 5; j++) {
      k.box(x, 0.451 + j * 0.573, 0.538, 1.542, 0.076, 0.526, copper, Fx.woodgrain);
      if (j === 3 && i % 2 === 0) {
        for (let p = -1; p <= 1; p++) {
          k.box(x + p * 0.421, 2.448, 0.696, 0.388, 0.465, 0.151, ink);
          flyer(k, x + p * 0.421, 2.448, 0.781, 0.383, 0.454, (i * 3 + p + 19) % 24);
        }
      } else books(k, x, 0.496 + j * 0.573, 0.585, 10, 713 + j + i * 376);
    }
  }
  for (const d of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const z = 3.132 - j * 0.391;
      const y = 1.118 + 0.306 * j;
      const x = d * 3.217;
      k.box(x, y, z - 0.071, 4.247, 0.166 + j * 0.147, 0.424, walnut, Fx.woodgrain);
      k.box(x, y + 0.054 + j * 0.073, z + 0.139, 4.341, 0.083, 0.055, brass, Fx.chrome);
      for (let i = 0; i < 9; i++) {
        const u = x + (i - 4) * 0.455,
          v = y + 0.28 + j * 0.074;
        const id = (i + j * 9 + (d > 0 ? 13 : 0)) % 24;
        k.local(u, v, z - 0.022, 0, () => {
          k.pitch(0, -0.214, () => {
            k.box(0, 0, 0, 0.423, 0.579, 0.116, 0xfff6d6, Fx.ricePaper);
            k.box(0, 0.015, 0.062, 0.429, 0.584, 0.026, paper[id % 6]);
            flyer(k, 0, 0.026, 0.078, 0.411, 0.532, id);
          });
        });
        k.box(u, y + 0.098 + j * 0.073, z + 0.169, 0.223, 0.08, 0.029, white);
      }
    }
    for (let i = 0; i < 3; i++) {
      const x = (i * 0.739 + 2.447) * d;
      for (let j = 0; j < 3; j++) k.box(x, 0.555 + 0.154 * j, 3.117, 0.602, 0.089, 0.087, rand() > 0.33 ? white : cyan);
    }
    k.box(d * 3.242, 0.486, 3.105, 3.387, 0.111, 0.086, copper);
  }
}

function shops(g: Grounds) {
  for (let i = 0; i < 2; i++) {
    const x = -12.16 + 15.76 * i;
    const c = i ? cherry : sea;
    g.draw((k) => k.local(x, 0, wall, 0, () => kiosk(k, i ? "BAY BENTO" : "THE PRESS", c)));
    g.solid(x, wall + 1.552, 11.921, 3.406, 4.448);
    g.detail(x, wall, 84, (k) => {
      if (i) stationBento(k);
      else press(k);
      register(k, 0, 1.172, 2.727);
      k.local(-0.314, 0.063, 1.398, PI, () => person(k, 88125 + i * 381, "serve", false, i ? "agent" : undefined));
      k.local(i === 0 ? 2.734 : -3.184, 0.038, 1.288, i ? 0.047 : 2.331, () => person(k, 8190 + i * 521, "stand"));
      for (const d of [-1, 1]) {
        k.box(d * 0.656, 1.397, 2.721, 0.484, 0.433, 0.42, c, Fx.woodgrain);
        k.box(d * 0.656, 1.573, 2.945, 0.449, 0.058, 0.041, brass, Fx.chrome);
      }
    });
    g.guest(x + 0.127, wall + 4.051, -0.019);
    g.guest(x + 2.607, wall + 4.216, 0.274);
    g.guest(x - 3.22, wall + 4.614, -0.334);
    g.detail(x + 0.767, wall + 4.516, 79, (k) => suitcase(k, 0, 0, i ? ink : cherry, -0.353));
    g.solid(x + 0.767, wall + 4.516, 0.676, 0.495, 1.087);
    g.lamp(x, wall + 3.5, 8.841, 0xffc88a, 0.798);
  }
}

export function stationRow(g: Grounds) {
  shops(g);
  lockers(g, 19.36);
  travel(g, 50.88);
  luggage(g, 66.64);
  for (const [x, id] of [
    [35.12, 2],
    [82.4, 14],
  ]) {
    g.shop(x, wall + 0.321, 12.926, id, 0, cover);
    g.solid(x, wall + 0.426, 12.989, 1.117, 4.927);
    g.guest(x - 2.258, wall + 1.71, -0.36);
    g.guest(x + 1.624, wall + 1.833, 0.254);
  }
  for (let i = 0; i < 4; i++) {
    const x = 95.863;
    const z = wall + 6.947 + i * 1.384;
    g.solid(x, z, 1.131, 1.361, 2.192);
    g.detail(x, z, 126, (k) => vending(k, 0, 0.042, 0, -PI * 0.5, i % 3 === 0));
  }
}

function lockers(g: Grounds, x: number) {
  g.draw((k) =>
    k.local(x, 0, wall, 0, () => {
      k.box(0, 1.814, 0.741, 12.269, 3.578, 1.736, ink, Fx.panel);
      k.box(0, 0.162, 1.403, 12.346, 0.222, 0.583, sea, Fx.paint);
      k.box(0, 3.584, 1.184, 12.66, 0.254, 2.471, sea, Fx.panel);
      k.box(0, 3.466, 2.217, 12.641, 0.068, 0.391, cyan, Fx.lamp);
      k.box(0, 4.123, 1.436, 12.47, 0.841, 0.691, ink);
      k.box(0, 4.551, 1.438, 12.637, 0.112, 0.751, brass, Fx.chrome);
      raisedLetters(k, "LOCKERS", 0, 4.107, 1.842, 0.443, white, 1.32, Fx.lamp);
      for (const d of [-1, 1]) {
        k.box(d * 4.178, 4.108, 1.818, 2.931, 0.091, 0.061, amber, Fx.lamp);
        k.box(6.127 * d, 1.903, 1.528, 0.217, 3.36, 0.482, sea, Fx.paint);
      }
    }),
  );
  g.detail(x, wall, 146, (k) => {
    for (let i = -9; i <= 9; i++) {
      const u = i * 0.638;
      if (i === -3 || i === 3) {
        k.box(u, 1.841, 1.647, 0.637, 3.24, 0.318, white, Fx.panel);
        k.box(u, 1.944, 1.842, 0.526, 0.798, 0.184, ink);
        k.box(u, 2.019, 1.947, 0.386, 0.457, 0.043, cyan, Fx.lamp);
        k.box(u, 1.484, 1.927, 0.461, 0.084, 0.117, ink, Fx.lacquer);
        k.box(u, 1.289, 1.881, 0.223, 0.143, 0.171, cherry);
        k.box(u, 2.873, 1.863, 0.257, 0.384, 0.057, sea);
        continue;
      }
      const n = Math.abs(i) > 6 ? 3 : 4;
      const h = 3.131 / n;
      for (let j = 0; j < n; j++) {
        const y = 0.261 + (j + 0.5) * h;
        const tint = Math.abs(i) < 3 ? sage : i % 2 === 0 ? sea : 0x306a91;
        const c = tone(tint, 0.947 + 0.113 * ((13 * i + 303 * j + 129) % 3));
        k.box(u, y, 1.644, 0.611, h - 0.041, 0.196, c, Fx.lacquer);
        k.front(u - 0.164, y + h * 0.28, 1.744, 0.164, 0.083, white);
        k.box(u + 0.218, y, 1.767, 0.088, 0.296, 0.056, ink);
        k.box(u + 0.218, y + 0.087, 1.801, 0.05, 0.044, 0.021, (i * j) % 4 === 0 ? 0xff8954 : 0x67ff99, Fx.lamp);
        k.box(u + 0.211, y - 0.029, 1.824, 0.057, 0.071, 0.082, brass, Fx.chrome);
        k.front(u - 0.056, y - h * 0.27, 1.747, 0.281, 0.026, ink);
        k.front(u - 0.056, y - h * 0.21, 1.747, 0.281, 0.021, ink);
      }
    }
  });
  g.solid(x, wall + 0.864, 12.669, 1.97, 3.613);
  g.guest(x - 1.864, wall + 2.574, 0.048);
  g.detail(x - 0.907, wall + 2.737, 85, (k) => suitcase(k, 0, 0, 0xec762e, 0.451));
  g.solid(x - 0.907, wall + 2.737, 0.686, 0.551, 1.162);
  g.lamp(x, wall + 2.278, 10.312, 0xb7edff, 0.678);
}

function travel(g: Grounds, x: number) {
  const z = wall;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.box(0, 2.17, 0.01, 12.551, 4.353, 0.439, sea, Fx.panel);
      k.box(0, 3.97, 1.574, 13.179, 0.987, 3.794, sea, Fx.lacquer);
      k.box(0, 3.947, 3.49, 12.813, 0.818, 0.166, ink, Fx.lacquer);
      raisedLetters(k, "TRAVEL DESK", 0, 3.942, 3.643, 0.543, white, 1.154, Fx.lamp);
      for (const d of [-1, 1]) {
        k.box(d * 6.123, 1.948, 1.49, 0.302, 3.871, 3.283, sea, Fx.panel);
        k.box(0, 3.982 + d * 0.481, 1.656, 13.328, 0.134, 4.119, brass, Fx.chrome);
        k.box(d * 4.888, 3.951, 3.589, 2.096, 0.061, 0.084, amber, Fx.lamp);
      }
      k.box(0, 0.624, 2.551, 12.033, 1.21, 1.067, sea, Fx.panel);
      k.box(0, 0.677, 3.083, 11.753, 0.871, 0.061, ink, Fx.paint);
      k.box(0, 1.173, 2.612, 12.387, 0.136, 1.199, white, Fx.marble);
      k.box(0, 1.042, 3.113, 12.331, 0.067, 0.081, cyan, Fx.lamp);
      for (let i = 0; i <= 3; i++) {
        const u = 3.965 * (i - 1.5);
        k.post(u, 1.241, 2.811, 0.079, 2.417, brass, Fx.chrome, 10);
        k.post(u, 1.262, 2.819, 0.166, 0.641, ink, Fx.lacquer, 10, 0.089);
        k.box(u, 2.369, 1.573, 0.147, 2.261, 2.457, sage, Fx.lacquer);
        if (i === 3) break;
        const p = u + 1.983;
        k.box(p, 3.452, 1.636, 2.845, 0.134, 1.142, white, Fx.lamp);
        k.rod([p, 2.918, 2.442], [p, 2.918, 3.066], 0.377, sea, Fx.lacquer, 22);
        k.rod([p, 2.918, 2.96], [p, 2.918, 3.083], 0.343, white, Fx.lamp, 20);
        raisedLetters(k, String(i + 1), p, 2.917, 3.111, 0.371, ink, 1, Fx.paint);
        k.post(p, 3.143, 2.797, 0.063, 0.449, brass, Fx.chrome);
      }
    }),
  );
  g.solid(x, z + 1.564, 12.491, 3.317, 4.643);
  g.detail(x, z, 104, (k) => {
    for (let j = -1; j <= 1; j++) {
      const p = j * 3.965;
      k.local(p - 0.391, 0.031, 1.506, PI, () => person(k, 1742 + j * 128, "serve", false, "agent"));
      register(k, p + 0.603, 1.241, 2.451);
      const u = p - 1.344;
      k.box(u, 1.354, 2.618, 0.731, 0.231, 0.237, copper, Fx.woodgrain);
      for (let i = -1; i <= 1; i++) {
        k.box(u + 0.211 * i, 1.593, 2.659, 0.191, 0.427, 0.072, cyan, Fx.ricePaper, -0.109);
        flyer(k, u + 0.211 * i, 1.584, 2.731, 0.181, 0.321, 10 + 3 * j + i);
      }
      for (const d of [-1, 1]) {
        k.box(p + d * 0.862, 2.098, 0.357, 1.289, 1.956, 0.173, brass, Fx.chrome);
        flyer(k, p + d * 0.862, 2.099, 0.458, 1.164, 1.825, 6 + j * 4 + d);
        k.box(p + d * 0.952, 0.651, 3.138, 0.344, 0.571, 0.061, sea, Fx.lacquer);
      }
      k.box(p, 1.266, 2.723, 1.184, 0.041, 0.761, ink, Fx.rubber);
      k.box(p - 0.133, 1.298, 2.911, 0.481, 0.04, 0.27, white, Fx.ricePaper, 0, 0.22);
      k.box(p - 0.183, 1.334, 2.915, 0.171, 0.042, 0.272, amber, Fx.marking, 0, 0.22);
    }
  });
  for (const d of [-1, 1]) {
    g.guest(x + d * 3.857, z + 4.136, 0.243 * d);
    g.guest(x + d * 4.912, z + 4.284, 1.31 * d);
    g.lamp(x + 3.155 * d, z + 4.764, 9.91, 0xc1edf1, 0.676);
  }
}
function luggage(g: Grounds, x: number) {
  const z = wall;
  g.solid(x, z + 1.552, 11.921, 3.364, 4.449);
  g.draw((k) => k.local(x, 0, z, 0, () => kiosk(k, "BAGGAGE", sage)));
  g.detail(x, z, 94, (k) => {
    for (const d of [-1, 1]) {
      for (let i = 0; i < 2; i++) {
        const y = 0.221 + i * 1.443;
        k.box(d * 3.119, y, 0.616, 5.11, 0.113, 0.726, copper, Fx.woodgrain);
        k.box(d * 3.119, y + 0.051, 1.017, 5.116, 0.164, 0.056, amber, Fx.paint);
        for (let j = 0; j < 6; j++)
          k.local(d * (1 + j * 0.832), y + 0.046, 0.713, 0, () => suitcase(k, 0, 0, paper[(j * 3 + i) % 6], j * 0.123));
      }
      k.box(d * 3.437, 0.652, 3.124, 2.817, 0.526, 0.075, ink, Fx.panel);
      raisedLetters(k, d > 0 ? "CLAIM" : "CHECK", d * 3.437, 0.651, 3.191, 0.269, white, 1, Fx.lamp);
      k.box(d * 3.539, 1.224, 2.611, 2.856, 0.124, 0.971, walnut, Fx.rubber);
    }
    k.local(-3.562, 1.227, 2.624, 0.327, () => suitcase(k, 0, 0, copper, 0.35));
    k.local(3.637, 0.043, 1.572, PI, () => person(k, 4371, "serve", false, "agent"));
    k.local(-3.223, 0.046, 1.479, 2.82, () => person(k, 4374, "serve", false, "agent"));
    register(k, 1.271, 1.177, 2.472);
    pot(k, -0.343, 1.176, 2.691, 0.921, 1734, true);
  });
  g.guest(x - 3.349, z + 4.115, -0.011);
  g.lamp(x, z + 2.92, 9.773, 0xffd178, 0.592);
}
