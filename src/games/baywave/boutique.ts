import type { Grounds } from "./grounds";
import { Kit, Fx, tone } from "./kit";
import { person } from "./citizens";
import { pot } from "./architecture";
import { raisedLetters } from "./raised-letters";

const gold = 0xd29b51,
  ivory = 0xffe2b1;
const { PI } = Math;

export type Collection = {
  name: string;
  mark: string;
  noir: number;
  ink: number;
  card: number;
  glow: number;
  stone: number;
  feature: (k: Kit, d: number) => void;
  stand: (k: Kit, i: number) => void;
  shelves: (k: Kit, i: number) => void;
  tall: boolean;
};

function island(g: Grounds, q: Collection, d: number) {
  const x = 7.348 * d,
    z = -9.151;
  g.draw((k) => {
    k.post(x, 0.026, z, 1.961, 0.184, q.noir, Fx.marble, 32);
    k.post(x, 0.201, z, 1.938, 0.071, gold, Fx.chrome, 32);
    k.post(x, 0.264, z, 1.864, 0.051, q.glow, Fx.lamp, 32);
    k.post(x, 0.309, z, 1.767, 0.187, q.ink, Fx.marble, 32, 1.627);
    k.post(x, 0.496, z, 1.624, 0.052, ivory, Fx.marble, 32);
    k.post(x, 0.545, z, 1.471, 0.089, q.noir, Fx.paint, 32);
    k.post(x, 3.822, z, 1.711, 0.416, q.ink, Fx.panel, 32);
    k.post(x, 3.788, z, 1.741, 0.078, gold, Fx.bronze, 32);
    k.post(x, 3.731, z, 1.646, 0.075, ivory, Fx.lamp, 32);
    k.post(x, 3.678, z, 1.536, 0.065, q.noir, Fx.panel, 32);
    for (let j = 0; j < 12; j++) {
      k.local(x, 0, z, (j * PI) / 6, () => {
        k.post(0, 3.614, 1.344, 0.107, 0.119, gold, Fx.chrome, 8);
        k.post(0, 3.607, 1.344, 0.083, 0.012, ivory, Fx.lamp, 8);
      });
    }
  });
  for (const [w, depth] of [
    [3.88, 1.68],
    [3.091, 3.091],
    [1.68, 3.88],
  ])
    g.solid(x, z, w, depth, 0.612);
  g.solid(x, z, 2.073, 2.077, 3.312);
  g.lamp(x, z, 5.962, ivory, 0.344);
  const k = new Kit();
  q.feature(k, d);
  const mesh = g.s.view.mesh(k);
  mesh.position.set(g.x + x, 0.632, g.z + z);
  return (time: number) => {
    mesh.visible = mesh.position.distanceToSquared(g.s.view.camera.position) < 110 * 110;
    if (mesh.visible) mesh.rotation.y = -d * ((time * PI) / 16 - 0.375);
  };
}

function niche(k: Kit, q: Collection, width: number, front: boolean, open = false) {
  const y = front ? 0.544 : 0.421;
  k.box(0, y / 2, 0, width, y, 1.816, q.noir, Fx.marble);
  k.box(0, y - 0.087, 0, width + 0.011, 0.082, 1.855, gold, Fx.chrome);
  k.box(0, y + 0.023, 0, width - 0.051, 0.058, 1.748, q.stone, Fx.marble);
  if (!open) {
    k.box(0, 1.896, -0.815, width, 3.654, 0.182, q.ink, Fx.panel);
    k.box(0, 1.851, -0.706, width - 0.243, 2.984, 0.142, gold, Fx.bronze);
    k.box(0, 1.833, -0.609, width - 0.359, 2.882, 0.089, q.card, Fx.marble);
    for (let i = -5; i <= 5; i++) {
      const h = 1.599 + 1.095 * (1 - Math.abs(i) / 6);
      k.box(
        (i * width) / 12.821,
        0.486 + h * 0.5,
        -0.54,
        0.162,
        h,
        0.071,
        i % 2 === 0 ? q.ink : tone(q.card, 0.688),
        Fx.marble,
      );
      k.box((i * width) / 12.821, 0.524 + h * 0.5, -0.483, 0.026, h, 0.061, gold, Fx.chrome);
    }
  } else {
    k.box(0, 3.173, -0.554, width - 0.221, 0.09, 0.288, ivory, Fx.lamp);
    for (const d of [-1, 1]) k.box(d * (width / 2 - 0.112), 1.896, -0.919, 0.071, 3.117, 0.056, gold, Fx.bronze);
  }
  k.box(0, 3.382, 0, width, 0.341, 1.898, q.noir, Fx.panel);
  k.box(0, 3.277, 0, width + 0.024, 0.055, 1.956, gold, Fx.chrome);
  k.box(0, 3.173, 0.366, width - 0.211, 0.09, 0.451, ivory, Fx.lamp);
  for (const d of [-1, 1]) {
    k.box(d * (width / 2 - 0.112), 1.901, 0, 0.209, 3.299, 1.831, q.ink, Fx.marble);
    k.box(d * (width / 2 - 0.112), 1.907, 0.926, 0.059, 3.273, 0.071, gold, Fx.chrome);
    k.box(d * (width / 2 - 0.242), 1.895, -0.326, 0.047, 2.725, 0.191, q.glow, Fx.lamp);
  }
}

function wall(g: Grounds, q: Collection) {
  const rear = -26.16;
  g.draw((k) => {
    k.box(0, 2.173, rear, 28.626, 4.368, 0.653, q.ink, Fx.marble);
    k.box(0, 3.657, rear + 0.305, 28.672, 0.313, 0.251, gold, Fx.bronze);
    k.box(0, 3.604, rear + 0.456, 28.713, 0.064, 0.072, q.glow, Fx.lamp);
    for (let j = -12; j <= 12; j++) {
      const n = Math.abs(j),
        h = 2.124 + 1.15 * Math.cos(j * 0.301);
      k.box(j * 0.307, h * 0.5 + 0.155, rear + 0.427, 0.236, h, 0.291, q.card, Fx.marble);
      k.box(j * 0.307, h + 0.177, rear + 0.476, 0.212, 0.039, 0.226, gold, Fx.chrome);
      if (n < 6 || n > 10) k.box(j * 0.307, 1.911, rear + 0.602, 0.049, 2.949, 0.012, gold, Fx.chrome);
    }
    k.box(0, 1.984, rear + 0.61, 5.631, 1.622, 0.224, gold, Fx.chrome);
    k.box(0, 1.984, rear + 0.658, 5.504, 1.506, 0.235, q.noir, Fx.marble);
    raisedLetters(k, q.mark, 0, 2.162, rear + 0.809, 0.58, ivory, 1.498, Fx.lamp);
    raisedLetters(k, "HIBIKI", 0, 1.544, rear + 0.817, 0.192, q.glow, 1.642, Fx.lamp);
  });
  g.solid(0, rear + 0.259, 28.123, 1.079, 4.243);
  g.lamp(0, rear + 1.757, 8.914, ivory, 0.499);
  for (const d of [-1, 1])
    for (let i = 0; i < 2; i++) {
      const x = d * (6.554 + i * 5.046),
        z = rear + 1.243;
      g.solid(x, z, 4.994, 1.907, 3.66);
      g.draw((k) => k.local(x, 0, z, 0, () => niche(k, q, 4.962, false)));
      g.detail(x, z, 71, (k) => q.shelves(k, i + (d > 0 ? 0 : 2)));
    }
}

function cases(g: Grounds, q: Collection, d: number) {
  const front = 8.899 * d;
  for (let i = 0; i < 2; i++) {
    const x = front + (i - 0.5) * 4.694;
    const index = i + (d < 0 ? 0 : 2);
    g.draw((k) => k.local(x, 0, -1.691, 0, () => niche(k, q, 4.693, true)));
    g.detail(x, -1.691, 84, (k) => q.stand(k, index));
    g.solid(x, -1.691, 4.698, 1.854, 3.574);
  }
  g.detail(front, -2.633, 74, (k) => {
    k.local(0, 0, 0, PI, () => {
      k.box(0, 1.828, 0.017, 9.164, 2.943, 0.07, q.noir, Fx.marble);
      k.box(0, 1.82, 0.093, 5.936, 0.962, 0.117, q.ink);
      for (const sign of [-1, 1]) {
        k.box(0, 1.819 + 0.511 * sign, 0.099, 5.979, 0.053, 0.129, gold, Fx.bronze);
        for (let i = 0; i < 7; i++)
          k.box(
            (3.107 + i * 0.204) * sign,
            1.84,
            0.079,
            0.127,
            2.568 - Math.abs(i - 3) * 0.477,
            0.125,
            i % 2 ? gold : q.glow,
            i % 2 ? Fx.chrome : Fx.lamp,
          );
      }
      raisedLetters(k, q.name, 0, 1.843, 0.187, 0.358, ivory, 1.091, Fx.lamp);
    });
  });
  for (let i = 0; i < 3; i++) {
    const z = -5.109 - i * 5.281,
      angle = (-d * PI) / 2;
    g.draw((k) => k.local(13.052 * d, 0, z, angle, () => niche(k, q, 5.261, false, true)));
    g.detail(d * 13.052, z, 73, (k) => q.shelves(k, 4 + i + (d < 0 ? 0 : 3)), angle);
    g.solid(13.052 * d, z, 1.871, 5.281, 3.594);
  }
  g.lamp(front, -2.462, 7.935, ivory, 0.6);
}

function desk(g: Grounds, q: Collection) {
  const x = -7.437,
    z = -15.34;
  g.draw((k) => {
    k.box(x, 0.527, z, 6.463, 0.975, 1.236, q.ink, Fx.marble);
    k.box(x, 0.946, z, 6.55, 0.068, 1.279, gold, Fx.chrome);
    k.box(x, 1.032, z, 6.641, 0.121, 1.368, q.noir, Fx.marble);
    k.box(x, 0.865, z + 0.623, 6.356, 0.043, 0.055, q.glow, Fx.lamp);
    k.box(x, 0.178, z + 0.623, 6.341, 0.037, 0.042, gold, Fx.chrome);
  });
  g.detail(x, z, 74, (k) => {
    for (let j = -13; j <= 13; j++) k.box(j * 0.224, 0.503, 0.644, 0.092, 0.581, 0.055, q.card, Fx.panel);
    k.box(0, 0.498, 0.667, 2.321, 0.528, 0.106, q.noir);
    raisedLetters(k, q.mark, 0, 0.506, 0.744, 0.247, ivory, 1.2, Fx.lamp);
    k.box(-0.891, 1.241, -0.299, 0.117, 0.317, 0.115, gold, Fx.chrome);
    k.box(-0.891, 1.483, -0.291, 0.678, 0.464, 0.066, q.noir, Fx.paint, -0.11);
    k.box(-0.9, 1.472, -0.248, 0.103, 0.096, 0.042, gold, Fx.chrome);
    k.box(0.974, 1.114, 0.338, 0.846, 0.042, 0.497, q.ink, Fx.rubber);
    k.box(0.974, 1.144, 0.338, 0.472, 0.021, 0.342, ivory, Fx.paint, 0, 0.441);
    k.rod([0.824, 1.164, 0.141], [0.639, 1.161, 0.32], 0.012, gold, Fx.chrome);
    for (let i = 0; i < 3; i++) {
      const c = i % 2 ? q.glow : q.card;
      k.box(-2.252, 1.211 + i * 0.259, 0, 0.619 - 0.069 * i, 0.222, 0.527, c);
      k.box(-2.252, 1.312 + i * 0.259, 0, 0.632 - 0.069 * i, 0.079, 0.552, gold, Fx.bronze);
      k.box(-2.252, 1.214 + i * 0.259, 0, 0.082, 0.271, 0.569, ivory, Fx.silk);
    }
    pot(k, 2.68, 1.093, 0.052, 0.736, 122, true);
    k.local(-0.311, 0.042, -1.212, PI, () => person(k, q.tall ? 9811 : 918, "serve", false, "agent"));
  });
  g.solid(x, z, 6.654, 1.389, 1.16);
  g.solid(x - 0.311, z - 1.212, 0.64, 0.603, 1.786);
  g.lamp(x, z, 7.748, ivory, 0.571);
}

export function boutique(g: Grounds, q: Collection) {
  wall(g, q);
  for (const d of [-1, 1]) cases(g, q, d);
  desk(g, q);
  teaTable(g, q);
  const left = island(g, q, -1),
    right = island(g, q, 1);
  return (t: number) => {
    left(t);
    right(t);
  };
}

function teaTable(g: Grounds, q: Collection) {
  const x = 7.48,
    z = -16.183;
  g.draw((k) => {
    k.post(x, 0.013, z, 2.631, 0.046, q.ink, Fx.rubber, 40);
    k.post(x, 0.042, z, 2.423, 0.023, gold, Fx.marble, 40);
    k.post(x, 0.049, z, 2.321, 0.025, q.noir, Fx.rubber, 40);
    k.post(x, 0.074, z, 0.432, 0.455, gold, Fx.bronze, 19, 0.154);
    k.post(x, 0.509, z, 0.742, 0.066, gold, Fx.chrome, 24);
    k.post(x, 0.575, z, 0.711, 0.038, ivory, Fx.marble, 24);
  });
  g.solid(x, z, 1.392, 1.39, 0.72);
  for (const d of [-1, 1]) {
    const cx = x + d * 1.693,
      turn = (-d * PI) / 2;
    g.solid(cx, z, 1.087, 2.434, 1.184);
    g.detail(
      cx,
      z,
      89,
      (k) => {
        const c = tone(q.card, 0.911);
        k.oval(0, 0.325, 0, 2.411, 0.476, 1.033, q.ink, Fx.paint, 16, 7, 0, 0, 0, 0.327);
        k.oval(0, 0.743, -0.371, 2.364, 0.924, 0.361, c, Fx.paint, 16, 7, -0.076, 0, 0, 0.449);
        for (const e of [-1, 1]) {
          k.oval(0.496 * e, 0.506, 0.092, 0.994, 0.274, 0.868, c, Fx.paint, 12, 6, 0, 0, 0, 0.311);
          k.oval(1.114 * e, 0.493, 0.061, 0.269, 0.474, 1.017, q.ink, Fx.paint, 12, 6, 0, 0, 0, 0.374);
          k.post(e * 0.966, 0.066, -0.325, 0.062, 0.201, gold, Fx.chrome);
          k.post(e * 0.966, 0.066, 0.387, 0.062, 0.201, gold, Fx.chrome);
        }
        k.post(0, 0.614, 1.263, 0.149, 0.016, ivory, Fx.porcelain, 16);
        k.post(0, 0.626, 1.263, 0.062, 0.105, ivory, Fx.porcelain, 14, 0.082);
        k.post(0, 0.732, 1.263, 0.071, 0.002, 0x914525, Fx.paint, 14);
        k.ring(0.082, 0.683, 1.263, 0.024, 0.011, ivory, Fx.porcelain, 10);
      },
      turn,
    );
    if (d === 1) g.sitter(cx - 0.066, z + 0.431, turn, 0.652);
  }
  g.detail(x, z, 87, (k) => pot(k, 0, 0.613, -0.216, 0.407, 3781, true));
}
