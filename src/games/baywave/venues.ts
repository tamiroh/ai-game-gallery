import { listeningRooms } from "./listening-rooms";
import { rear } from "./alley-wall";
import { drainPipe } from "./architecture";
import { Kit, Fx, pick } from "./kit";
import { person } from "./life";
import { dice, venues } from "./map";
import { cream, iron, shrub, wood, type Scenery } from "./scenery";

const ink = 0x1b1b34;
const paper = 0xfff4d8;
const amber = 0xffbf57;
const plum = 0x553453;
const aqua = 0x5ff4ec;
const rose = 0xff4168;
const sleeve = [0xf66c58, 0xf59f62, 0xffd551, 0xc42a67, 0x50c3c1, 0xbbd3ae, 0x515483, 0x613555, 0x4b80bd];
const neon = [aqua, amber, rose];

export function speaker(k: Kit, x: number, y: number, z: number) {
  k.box(x, y, z, 0.697, 1.348, 0.563, ink);
  for (const [h, r] of [
    [-0.217, 0.267],
    [0.331, 0.137],
  ]) {
    k.rod([x, y + h, z + 0.274], [x, y + h, z + 0.311], r, iron, Fx.chrome, 14);
    k.rod([x, y + h, z + 0.309], [x, y + h, z + 0.336], r * 0.881, 0x211d31, Fx.rubber, 14, r * 0.77);
    k.rod([x, y + h, z + 0.335], [x, y + h, z + 0.372], r * 0.338, 0xaa9479, Fx.chrome, 9, r * 0.194);
  }
  k.front(x, y - 0.582, z + 0.288, 0.112, 0.041, amber, Fx.lamp);
}
export function piano(k: Kit, id: number) {
  const jazz = id === 1,
    pads = id === 2;
  const panel = jazz ? 0x823f32 : 0x2a304f;
  const edge = jazz ? amber : pads ? rose : aqua;
  k.box(0, 1.024, 0, 2.683, 0.368, 1.058, ink);
  k.box(0, 1.289, -0.267, 2.747, 0.163, 0.538, panel, Fx.paint, -0.156);
  k.front(0, 1.336, -0.004, 0.489, 0.081, edge, Fx.neon);
  for (const side of [-1, 1]) {
    k.box(1.349 * side, 1.123, 0, 0.099, 0.462, 1.088, jazz ? wood : ink);
    k.box(1.258 * side, 0.485, 0, 0.149, 0.947, 0.883, panel);
    k.box(1.778 * side, 0.46, -0.406, 0.734, 0.88, 0.677, plum);
    speaker(k, 1.778 * side, 1.546, -0.404);
    if (!jazz) k.box(1.778 * side, 0.647, -0.041, 0.682, 0.045, 0.045, edge, Fx.neon);
  }
  if (pads) {
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 4; i++) {
        const x = i * 0.569 - 0.858,
          z = j * 0.23 + 0.14;
        const c = [aqua, rose, amber, 0xb18bff][i];
        k.box(x, 1.224, z, 0.523, 0.042, 0.196, c, Fx.neon);
        k.box(x, 1.243, z, 0.461, 0.046, 0.143, c, Fx.key + j * 4 + i);
      }
  } else {
    const whites = [0, 2, 4, 5, 7, 9, 11, 12];
    for (let i = 0; i < 28; i++) {
      const x = (i - 13.5) * 0.089,
        n = i - 10,
        note = (i + 4) % 7;
      const key = whites[n] === undefined ? Fx.paint : Fx.key + whites[n];
      k.box(x, 1.218, 0.274, 0.085, 0.059, 0.491, paper, key);
      if (note !== 2 && note !== 6)
        k.box(x + 0.044, 1.264, 0.198, 0.053, 0.05, 0.316, ink, n >= 0 && n < 7 ? key + 1 : Fx.paint);
    }
  }
  for (let i = 0; i < 12; i++) {
    k.post(-1.082 + i * 0.191, 1.347, -0.229, 0.044, 0.107, i > 8 ? edge : iron, Fx.paint, 7);
    k.box(-1.083 + i * 0.191, 1.342, -0.046, 0.074, 0.031, 0.06, i % 3 === 0 ? rose : edge, Fx.lamp);
  }
  if (jazz) {
    k.box(0, 1.564, -0.436, 2.776, 0.686, 0.32, panel, Fx.siding);
    k.box(0, 1.943, -0.446, 2.872, 0.101, 0.433, wood);
    k.box(0, 1.756, -0.114, 1.267, 0.713, 0.05, paper, Fx.paint, -0.23);
    for (let j = 0; j < 8; j++) k.box(0, 1.543 + j * 0.066, -0.029 - j * 0.015, 1.169, 0.009, 0.016, ink);
    for (let i = 0; i < 21; i++) {
      const y = 1.551 + ((i * 73) % 8) * 0.066;
      k.oval(-0.559 + 0.052 * i, y, -0.026 - (y - 1.564) * 0.23, 0.039, 0.032, 0.028, ink, Fx.paint, 5, 3);
    }
  }
}
function catalogue(k: Kit, length: number, seed: number) {
  const rng = dice(172 + seed);
  k.box(0, 1.673, -0.213, length, 3.261, 0.46, ink);
  for (let j = 0; j < 4; j++) {
    const y = 0.353 + j * 0.697;
    k.box(0, y, 0.091, length + 0.103, 0.062, 0.561, wood);
    const n = Math.floor(length / 0.642);
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * length;
      const c = pick(rng, sleeve);
      k.box(x, y + 0.341, 0.136, 0.578, 0.568, 0.08, c);
      if (rng() > 0.35) {
        k.front(x, y + 0.357, 0.184, 0.531, 0.511, paper, Fx.poster + 15 + Math.floor(rng() * 8));
      } else {
        k.rod([x, y + 0.352, 0.172], [x, y + 0.352, 0.194], 0.244, 0x15172d, Fx.rubber, 12);
        k.rod([x, y + 0.352, 0.192], [x, y + 0.352, 0.21], 0.081, cream, Fx.paint, 9);
      }
    }
  }
  k.box(0, 3.151, 0.084, length, 0.041, 0.102, amber, Fx.lamp);
}
function vinyl(k: Kit, seed: number) {
  const rng = dice(seed);
  k.box(0, 0.524, 0, 3.432, 0.948, 1.096, wood, Fx.siding);
  k.box(0, 1.014, 0, 3.515, 0.107, 1.19, cream);
  for (let i = -2; i <= 2; i++) {
    k.box(0.648 * i, 1.143, 0.455, 0.618, 0.266, 0.093, wood);
    for (let j = 0; j < 7; j++) {
      const z = -0.491 + 0.133 * j;
      const c = pick(rng, sleeve);
      k.box(0.647 * i, 1.299, z, 0.573, 0.57, 0.034, c, Fx.paint, -0.21);
      if (j === 6) k.front(0.647 * i, 1.389, z + 0.091, 0.55, 0.359, paper, Fx.sign + (((i + 3) * 4 + seed) % 23));
    }
  }
}
function coffee(k: Kit) {
  k.post(0, 0.061, 0, 0.372, 0.097, ink);
  k.post(0, 0.092, 0, 0.073, 0.722, iron);
  k.post(0, 0.796, 0, 0.727, 0.089, wood, Fx.paint, 14);
  for (const side of [-1, 1]) {
    const x = side * 0.427;
    k.post(x, 0.887, 0, 0.132, 0.033, cream);
    k.post(x, 0.92, 0, 0.078, 0.152, paper, Fx.paint, 12, 0.091);
    k.post(x, 1.073, 0, 0.083, 0.004, 0x5d3326);
    k.ring(x + 0.088 * side, 1.005, 0, 0.047, 0.012, cream, Fx.paint, 7);
    k.post(side * 1.017, 0.04, 0, 0.235, 0.092, ink);
    k.post(side * 1.017, 0.13, 0, 0.056, 0.401, iron);
    k.post(side * 1.017, 0.524, 0, 0.362, 0.112, 0xc74638);
    k.box(side * 1.304, 0.788, 0, 0.127, 0.646, 0.632, wood);
  }
  k.post(0, 0.887, 0, 0.087, 0.205, 0x398792, Fx.chrome);
  k.rod([0, 1, 0], [0.07, 1.443, 0], 0.014, 0x559144);
  k.oval(0.07, 1.45, 0, 0.183, 0.166, 0.152, amber);
}
export function cabinet(k: Kit, seed: number) {
  const c = [rose, aqua, amber, 0xd774fc][seed % 4];
  k.box(0, 0.479, 0, 1.592, 0.923, 1.47, ink);
  k.box(0, 1.621, -0.372, 1.521, 1.567, 0.878, plum);
  k.box(0, 1.724, 0.021, 1.303, 1.057, 0.226, ink);
  k.front(0, 1.725, 0.145, 1.194, 0.898, white, Fx.marquee);
  k.box(0, 1.043, 0.469, 1.529, 0.214, 0.698, c, Fx.paint, 0.192);
  k.box(0, 2.443, -0.173, 1.613, 0.486, 1.213, ink);
  k.front(0, 2.467, 0.452, 1.538, 0.387, white, Fx.sign + [19, 10, 18, 15, 39][seed % 5]);
  k.post(-0.297, 1.105, 0.451, 0.036, 0.149, iron);
  k.oval(-0.297, 1.271, 0.451, 0.137, 0.137, 0.137, rose);
  for (let i = 0; i < 3; i++) k.post(0.135 + i * 0.127, 1.142, 0.463, 0.049, 0.052, i > 0 ? aqua : amber, Fx.lamp, 7);
  for (const side of [-1, 1]) {
    k.box(side * 0.774, 1.548, -0.213, 0.079, 1.427, 1.016, ink);
    k.box(side * 0.78, 1.548, 0.304, 0.028, 1.427, 0.033, c, Fx.neon);
    k.box(side * 0.726, 0.479, 0.744, 0.036, 0.861, 0.045, c, Fx.lamp);
  }
  k.front(0, 0.555, 0.742, 0.386, 0.221, c);
  k.front(0, 0.601, 0.746, 0.141, 0.067, ink);
}
const white = 0xffffff;
export function venue(s: Scenery, id: number) {
  const { x, z, width: w, depth: d, shop } = venues[id];
  const k = s.kit;
  const hit = (u: number, v: number, a: number, b: number, h: number) => s.city.solid(x + 2 + v, z - u, b, a, h, 0);
  const theme = neon[id];
  const body = [0x46344c, 0x825338, 0x30204c][id];
  const wall = [0x415275, 0xd59c67, 0x512e72][id];
  const records = id === 0,
    jazz = id === 1,
    arcade = id === 2;
  const gap = 2.458;
  k.local(x + 2, 0, z, Math.PI * 0.5, () => {
    k.box(0, 0.094, -d * 0.5, w, 0.076, d, arcade ? 0x4c3e67 : jazz ? 0xbc7853 : 0xbe8256, arcade ? Fx.tile : Fx.deck);
    k.box(0, 3.989, -d * 0.5, w, 0.227, d, arcade ? 0x1d1d39 : body);
    k.box(0, 1.951, -d + 0.088, w, 3.92, 0.223, wall, jazz ? Fx.brick : Fx.siding);
    hit(0, -d + 0.088, w, 0.232, 18.71);
    for (const side of [-1, 1]) {
      const u = side * (w * 0.5 - 0.093);
      k.box(u, 1.94, -d * 0.5, 0.204, 3.93, d, wall, jazz ? Fx.brick : Fx.siding);
      hit(u, -d * 0.5, 0.2, d, 18.71);
      k.local(u + side * 0.114, 0, -d * 0.5, side * Math.PI * 0.5, () => {
        rear(k, d, 783 + id * 132 + side, shop);
        drainPipe(k, -d * 0.447, 4.276);
      });
      const a = side * (w * 0.5 + gap) * 0.5;
      const length = w * 0.5 - gap;
      k.box(a, 0.471, -0.049, length, 0.917, 0.33, body, Fx.brick);
      k.box(a, 0.944, 0.014, length, 0.137, 0.574, cream);
      k.box(a, 3.276, -0.016, length, 0.422, 0.372, body);
      for (let i = -2; i <= 2; i++) k.box(a + (i * length) / 4, 2.043, 0, 0.093, 2.154, 0.139, body);
      hit(a, -0.041, length, 0.335, 3.82);
      k.box(side * gap, 1.805, 0, 0.23, 3.807, 0.533, body);
      k.box(side * gap, 1.918, 0.257, 0.061, 3.161, 0.084, theme, Fx.neon);
      const planter = side * (gap + 0.719);
      k.post(planter, 0.017, 0.754, 0.272, 0.69, body, Fx.paint, 9, 0.452);
      shrub(k, planter, 0.631, 0.772, 0.833, 1.083, 0.921);
      hit(planter, 0.761, 0.817, 0.826, 1.098);
      for (let j = 0; j < 3; j++) {
        const p = -d * (0.23 + 0.293 * j);
        k.box(side * w * 0.271, 3.789, p, 4.32, 0.233, 0.68, ink);
        k.box(side * w * 0.271, 3.651, p, 4.09, 0.061, 0.534, jazz ? 0xffb857 : arcade ? 0xae5bff : cream, Fx.neon);
      }
      k.box(side * w * 0.421, 3.717, -d * 0.5, 0.162, 0.15, d, theme, Fx.neon);
      const count = arcade ? 7 : 3;
      for (let i = 0; i < count; i++) {
        const u = side * (w * 0.5 - 2.362);
        const zz = -2.184 - (i * (d - 4.31)) / (count - 1);
        if (!arcade) {
          k.rod([u, 3.93, zz], [u, 2.731, zz], 0.032, iron, Fx.paint, 5);
          k.post(u, 2.534, zz, 0.393, 0.257, jazz ? 0xb34327 : body, Fx.paint, 11, 0.121);
          k.oval(u, 2.554, zz, 0.287, 0.251, 0.29, 0xffbb76, Fx.neon);
        }
      }
    }
    k.box(0, 3.586, 0.213, w + 0.231, 0.921, 0.615, body);
    k.box(0, 3.16, 0.507, w + 0.384, 0.107, 0.091, theme, Fx.lamp);
    k.box(0, 3.819, 0.538, 7.148, 1.514, 0.382, ink);
    k.front(0, 3.819, 0.746, 6.991, 1.376, white, Fx.sign + shop);
    k.box(0, 4.616, 0.536, 7.163, 0.094, 0.382, theme, Fx.lamp);
    k.local(-gap - 0.416, 2.94, 1.324, Math.PI / 2, () => {
      k.box(0, 0, 0, 1.773, 1.289, 0.137, body);
      for (const side of [0, Math.PI])
        k.local(0, 0, 0, side, () => k.front(0, 0, 0.088, 1.676, 1.181, white, Fx.sign + shop));
    });
    k.box(0, 0.147, -0.734, 4.684, 0.021, 1.412, body);
    for (const zz of [-1.292, -0.141]) k.box(0, 0.164, zz, 4.664, 0.016, 0.066, theme);
    k.box(0, 0.075, -d + 1.83, 6.972, 0.242, 3.692, body, Fx.deck);
    k.box(0, 0.19, -d + 3.692, 6.936, 0.038, 0.117, theme, Fx.lamp);
    k.local(0, 0.197, -d + 1.717, 0, () => piano(k, id));
    hit(0, -d + 1.287, 4.416, 2.493, 1.877);
    k.box(0, 2.641, -d + 0.238, 6.484, 1.717, 0.15, ink);
    k.front(0, 2.501, -d + 0.333, 6.112, 1.378, ink, Fx.spectrum, 1, 1);
    for (const side of [-1, 1]) {
      if (records) {
        const x = side * (w * 0.5 - 1.212);
        k.local(x, 0.123, -d * 0.5, (-side * Math.PI) / 2, () => catalogue(k, d - 1.681, 762 * side));
        hit(x, -d * 0.5, 0.864, d - 1.533, 3.28);
        for (let i = 0; i < 2; i++) {
          const u = side * 4.373,
            v = -3.428 - i * 3.093;
          k.local(u, 0.111, v, 0, () => vinyl(k, 72 + side * 7 + i));
          hit(u, v, 3.535, 1.187, 1.49);
        }
        for (let j = 0; j < 4; j++) {
          const xx = side * (3.685 + 1.141 * j);
          const y = 2.632 + 0.394 * Math.sin(2.34 * j);
          k.rod([xx, y, -d + 0.235], [xx, y, -d + 0.31], 0.523, ink, Fx.rubber, 15);
          k.rod([xx, y, -d + 0.318], [xx, y, -d + 0.342], 0.166, pick(dice(j * 114), sleeve), Fx.paint, 9);
        }
      } else if (jazz) {
        for (let j = 0; j < 2; j++) {
          const u = side * 4.234,
            v = -3.058 - j * 3.567;
          k.local(u, 0.119, v, 0, () => coffee(k));
          hit(u, v, 2.796, 1.127, 1.031);
        }
        const u = side * (w * 0.5 - 1.766);
        if (side === 1) {
          k.box(u, 0.628, -5.753, 0.875, 1.025, 7.08, body, Fx.siding);
          k.box(u, 1.173, -5.753, 1.113, 0.116, 7.179, cream);
          hit(u, -5.753, 1.142, 7.12, 1.173);
          k.local(u + 0.792, 0.116, -4.493, -Math.PI * 0.5, () => person(k, 26, "serve"));
          k.box(u, 1.578, -6.004, 0.924, 0.682, 1.582, iron);
          k.box(u - 0.489, 1.848, -6.01, 0.213, 0.265, 1.613, cream);
          for (const v of [-5.533, -6.471]) k.post(u - 0.35, 1.341, v, 0.103, 0.372, 0xc6c4be, Fx.chrome);
          k.local(w * 0.5 - 0.214, 2.278, -6, Math.PI * -0.5, () =>
            k.front(0, 0, 0, 5.54, 1.96, white, Fx.sign + shop),
          );
        } else {
          for (let i = 0; i < 3; i++) {
            k.local(u - 1.076, 2.214, -2.768 - i * 3.128, Math.PI * 0.5, () => {
              k.box(0, 0, 0, 2.382, 2.166, 0.127, body);
              k.front(0, 0, 0.071, 2.173, 1.973, white, Fx.poster + 17 + i);
            });
          }
        }
      } else {
        for (let i = 0; i < 8; i++) {
          const u = side * (w * 0.5 - 1.632),
            v = -2.641 - i * 2.258;
          k.local(u, 0.127, v, (-side * Math.PI) / 2, () => cabinet(k, i + (side === 1 ? 0 : 6)));
        }
        hit(side * (w * 0.5 - 1.627), -10.481, 1.639, 17.481, 2.68);
        for (let i = 0; i < 3; i++) {
          const v = -4 - i * 5.459;
          for (const a of [0, Math.PI])
            for (const dx of [-0.827, 0.827])
              k.local(4.404 * side + dx, 0.131, v + 0.75 * Math.cos(a), a, () => cabinet(k, 7 + i));
          hit(4.404 * side, v, 3.269, 3.127, 2.734);
        }
        for (let i = 0; i < 14; i++)
          k.box(side * 2.01, 0.14, -i * 1.172 - 1.321, 0.063, 0.013, 0.787, i % 2 ? rose : aqua, Fx.neon);
      }
    }
    for (let i = 0; i < 3; i++) {
      const u = i === 1 ? -6.73 : 6.591;
      const v = -2.146 - i * (arcade ? 5.232 : 3.679);
      k.local(u, 0.132, v, jazz && i !== 1 ? -1.684 : i === 1 ? -1.521 : 1.525, () =>
        person(k, 2369 + id * 227 + i * 1721, "stand"),
      );
    }
  });
  for (let i = 0; i < 3; i++)
    for (const side of [-1, 1]) {
      const zz = z + side * 4.157;
      s.view.lamps.lamp(
        x + 2 - ((i + 0.5) * d) / 3,
        zz,
        7.216,
        jazz ? 0xffb06a : arcade ? (i === 1 ? 0xff528d : 0x7553ff) : 0xffcb94,
        0.912,
      );
    }
  s.flush(354);
  listeningRooms(s, id);
}
