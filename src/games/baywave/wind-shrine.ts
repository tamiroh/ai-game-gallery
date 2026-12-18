import { type Scenery, lantern, cream, wood, ground } from "./scenery";
import { shrineDeck, height, dice, TAU, type Block } from "./map";
import { Fx, tone, type Kit, type V } from "./kit";
import type { Grounds } from "./grounds";
import { bambooGrove, stoneWalk, stone, groundcover, lanternStone } from "./garden-craft";
import { canopy, lattice } from "./timber";

const { cos, sin, PI } = Math;
const gold = 0xffbc49,
  vermilion = 0xdd3a27,
  black = 0x392739,
  cedar = 0x87362a;
const indigo = 0x374057,
  amber = 0xffad53;
const { rail, level, edge, steps, back, gap } = shrineDeck;
const center = (edge + back) * 0.5;

function crest(k: Kit, r: number) {
  k.rod([0, 0, 0], [0, 0, 0.081], r, black, Fx.paint, 24);
  k.rod([0, 0, 0.079], [0, 0, 0.098], r * 0.886, gold, Fx.chrome, 24);
  k.rod([0, 0, 0.097], [0, 0, 0.109], r * 0.795, cedar, Fx.paint, 24);
  for (let i = 0; i < 8; i++) {
    const a = (TAU * i) / 8;
    k.oval(
      r * 0.417 * sin(a),
      r * 0.417 * cos(a),
      0.142,
      r * 0.23,
      r * 0.561,
      r * 0.123,
      gold,
      Fx.chrome,
      8,
      4,
      0,
      0,
      -a,
    );
  }
  k.oval(0, 0, 0.136, r * 0.412, r * 0.412, r * 0.181, cream, Fx.paint, 9, 4);
}

function paper(k: Kit, x: number, y: number, z: number, w: number, h: number, c: number, turn: number) {
  const p = (u: number, v: number): V => [x + (v - 0.5) * w * cos(turn), y - h * u, z + (v - 0.5) * w * sin(turn)];
  for (const d of [-1, 1]) k.sheet(4, 1, p, () => c, Fx.streamer, 1, 1, d === 1 ? 1 : 0);
}

function chime(k: Kit, u: number, v: number, h: number, i: number) {
  const c = [0x40c4bf, 0xffb135, 0xff7049, 0xf592b5, 0x82b4ec][Math.abs(i) % 5];
  const a = i * 1.379;
  const top = h + 0.077 * sin(a);
  k.post(u, top + 0.068, v, 0.011, h - top + 0.371, cedar, Fx.paint, 5);
  k.post(u, top + 0.151, v, 0.043, 0.088, gold, Fx.chrome, 7);
  k.oval(u, top, v, 0.301, 0.331, 0.305, c, Fx.glass, 9, 5, 0, 0, 0, 0.736);
  k.post(u, top - 0.119, v, 0.164, 0.029, tone(c, 1.16), Fx.lamp, 10);
  k.oval(u, top - 0.181, v, 0.074, 0.073, 0.073, gold, Fx.chrome, 7, 4);
  k.post(u, top - 0.31, v, 0.01, 0.222, black, Fx.paint, 4);
  paper(k, u, top - 0.291, v, 0.141, 0.478 + 0.111 * sin(a), i % 3 ? c : cream, 0.62 * sin(a));
}

function rope(k: Kit, span: number, h: number, drop: number, z: number, n: number) {
  const at = (u: number, t: number): V => [span * u, h - drop * (1 - u * u) + 0.043 * sin(t), z + 0.041 * cos(t)];
  for (let i = 0; i < 32; i++)
    for (const rot of [0, PI]) {
      k.rod(
        at(i / 16 - 1, rot + i * 1.451),
        at((i + 1) / 16 - 1, rot + (i + 1) * 1.451),
        0.071,
        rot ? 0xbd8548 : 0xe6bc6d,
        Fx.paint,
        6,
        0.071,
        false,
      );
    }
  for (let i = -n; i <= n; i++) {
    const u = i / (n + 1),
      x = span * u,
      y = h - drop * (1 - u * u);
    if (i % 2) {
      k.post(x, y - 0.489, z, 0.123, 0.477, 0xe7b45b, Fx.paint, 7, 0.044);
      k.post(x, y - 0.21, z, 0.097, 0.056, vermilion);
    } else
      for (let j = 0; j < 4; j++)
        k.box(
          x + (j % 2 ? -0.099 : 0),
          y - 0.131 - j * 0.157,
          z,
          0.296,
          0.192,
          0.017,
          cream,
          Fx.paint,
          0,
          0.01,
          -0.372,
        );
  }
}

function torii(g: Grounds, offset: number, main: boolean) {
  const y = main ? 7.24 : 6.616;
  g.draw((k) =>
    k.local(0, 0, offset, 0, () => {
      for (const d of [-1, 1]) {
        const x = d * 3.781;
        k.post(x, 0, 0, 0.349, y + 0.099, vermilion, Fx.paint, 12, 0.279);
        k.post(x, 0.021, 0, 0.479, 0.371, indigo, Fx.stone, 10);
        k.post(x, 0.384, 0, 0.375, 1.041, black, Fx.paint, 10, 0.362);
        k.post(x, 1.395, 0, 0.383, 0.081, gold, Fx.chrome, 10);
        k.post(x, y - 0.509, 0, 0.513, 0.416, black, Fx.paint, 12, 0.427);
        k.post(x, y - 1.614, 0, 0.36, 0.118, black);
        k.box(5.138 * d, y + 0.067, 0, 2.89, 0.472, 0.991, vermilion, Fx.paint, 0, 0, 0.112 * d);
        k.box(5.138 * d, y + 0.468, 0, 2.982, 0.334, 1.092, black, Fx.paint, 0, 0, 0.112 * d);
        k.box(6.589 * d, y + 0.417, 0, 0.093, 0.803, 1.139, gold, Fx.chrome, 0, 0, 0.112 * d);
      }
      k.box(0, y - 0.079, 0, 7.699, 0.518, 1.037, vermilion);
      k.box(0, y + 0.316, 0, 7.696, 0.342, 1.126, black);
      k.box(0, y - 1.848, 0, 10.219, 0.361, 0.48, vermilion);
      k.box(0, y - 1.063, 0, 1.276, 1.839, 0.539, gold);
      k.box(0, y - 1.063, 0, 1.135, 1.724, 0.561, black);
      k.local(0, y - 1.067, 0.288, 0, () => crest(k, 0.536));
      if (main) rope(k, 3.754, y - 2.132, 0.79, 0, 5);
      else for (const d of [-1, 1]) lantern(k, d * 2.874, y - 2.731, 0, 0xff672a, 0.346);
    }),
  );
  for (const d of [-1, 1]) {
    g.solid(d * 3.781, offset, 0.738, 0.738, y + 0.448);
    g.lamp(d * 3.264, offset, 10.213, amber, 0.742);
  }
}

function bellWalk(g: Grounds) {
  const width = 4.926;
  for (const d of [-1, 1]) {
    const x = d * width;
    g.draw((k) => {
      k.box(x, 4.426, 11.51, 0.154, 0.228, 18.95, cedar);
      k.box(x, 4.296, 11.51, 0.087, 0.051, 18.62, 0xffbc58, Fx.lamp);
    });
    for (let i = 0; i < 4; i++) {
      const v = 2.382 + 6.119 * i;
      g.draw((k) => {
        k.post(x, 0, v, 0.114, 4.431, cedar);
        k.post(x, 0, v, 0.212, 0.673, indigo, Fx.stone);
        k.box(d * 4.402, 4.403, v, 1.542, 0.151, 0.129, wood);
      });
      g.solid(x, v, 0.349, 0.349, 4.56);
    }
  }
  for (let j = 0; j < 10; j++) {
    const v = 3.21 + j * 1.841;
    const p = (u: number): V => [u * width, 4.448 - 0.391 * (1 - u * u), v];
    g.draw((k) => {
      for (let n = -6; n < 6; n++) k.rod(p(n / 6), p((n + 1) / 6), 0.023, cedar, Fx.paint, 4, 0.023, false);
    });
    g.detail(0, v, 94, (k) => {
      for (let i = 0; i < 10; i++) {
        const [x, y] = p((i - 4.5) / 5.271);
        chime(k, x, 0, y - 0.434, j * 10 + i);
      }
    });
  }
}

function fox(k: Kit, side: number) {
  const c = 0xbdb6a7;
  k.box(0, 0.367, 0, 1.084, 0.734, 1.421, 0x706876, Fx.stone);
  k.box(0, 0.774, 0, 1.264, 0.161, 1.554, indigo, Fx.stone);
  k.oval(0, 1.204, -0.159, 0.731, 0.78, 0.967, c, Fx.stone, 11, 6);
  k.oval(0, 1.535, 0.157, 0.62, 1.089, 0.613, c, Fx.stone, 10, 6, -0.318, 0);
  k.rod([0, 1.781, 0.249], [0, 1.58, 0.189], 0.327, vermilion, Fx.paint, 9, 0.351);
  k.oval(0, 1.538, 0.487, 0.444, 0.421, 0.111, vermilion, Fx.paint, 9, 6);
  k.oval(0, 1.572, 0.546, 0.129, 0.148, 0.123, gold, Fx.chrome, 8, 4);
  k.rod([0, 1.161, -0.362], [side * 0.413, 1.751, -0.714], 0.186, c, Fx.stone, 8, 0.193);
  k.rod([side * 0.413, 1.723, -0.714], [side * 0.239, 2.123, -0.483], 0.198, c, Fx.stone, 9, 0.038);
  k.oval(0, 2.053, 0.213, 0.736, 0.649, 0.659, c, Fx.stone, 12, 7);
  k.rod([0, 2.022, 0.394], [0, 1.949, 0.821], 0.204, c, Fx.stone, 10, 0.113);
  k.oval(0, 1.997, 0.82, 0.169, 0.121, 0.133, black, Fx.paint, 8, 4);
  for (const d of [-1, 1]) {
    k.rod([d * 0.152, 1.678, 0.248], [d * 0.211, 0.916, 0.436], 0.125, c, Fx.stone, 9, 0.088);
    k.oval(d * 0.211, 0.939, 0.494, 0.25, 0.188, 0.296, c, Fx.stone, 8, 4);
    k.rod([d * 0.168, 2.197, 0.208], [d * 0.341, 2.661, 0.271], 0.185, c, Fx.stone, 6, 0.019);
    k.oval(d * 0.177, 2.087, 0.491, 0.137, 0.056, 0.062, black, Fx.paint, 7, 4, 0, d * 0.35, d * 0.232);
  }
}
function offering(k: Kit) {
  for (const d of [-1, 1]) {
    k.post(1.132 * d, 0, -0.17, 0.169, 1.057, cedar, Fx.deck);
    k.box(1.219 * d, 0.571, 0, 0.117, 0.916, 1.27, wood, Fx.deck);
    k.box(0, 0.617, 0.557 * d, 2.519, 0.826, 0.153, wood, Fx.deck);
    k.box(0, 0.924, 0.577 * d, 2.751, 0.188, 0.204, black);
    k.box(0, 1.032, 0.571 * d, 2.771, 0.064, 0.246, gold, Fx.chrome);
  }
  for (let j = 0; j < 14; j++) k.box(-1.151 + j * 0.173, 0.958, 0, 0.078, 0.116, 1.117, cedar);
  k.local(0, 0.608, 0.616, 0, () => crest(k, 0.277));
  k.oval(0, 3.894, 0, 0.666, 0.581, 0.666, gold, Fx.chrome, 12, 7);
  for (let i = 0; i < 28; i++) {
    const a = cos(i * 0.637) * 0.046,
      b = sin(i * 0.637) * 0.046;
    k.rod(
      [a, 1.322 + i * 0.09, b],
      [cos((i + 1) * 0.637) * 0.046, 1.412 + i * 0.09, sin((i + 1) * 0.637) * 0.046],
      0.071,
      i % 4 < 2 ? cream : vermilion,
      Fx.paint,
      6,
    );
  }
  k.post(0, 1.159, 0, 0.188, 0.26, gold, Fx.chrome, 10, 0.081);
}

function sanctuary(g: Grounds) {
  const k = g.s.kit;
  g.draw((k) => {
    const w = 2 * rail,
      d = edge - back;
    k.box(0, level * 0.5 - 0.468, center, w, level + 0.883, d, 0x776761, Fx.stone);
    k.box(0, level - 0.104, center, w + 0.263, 0.273, d + 0.191, cedar, Fx.deck);
    k.flat(0, level + 0.041, center, w, d, 0xb27543, Fx.deck);
    for (let j = 0; j < 15; j++) {
      const dz = (steps - edge) / 15;
      const h = ((j + 0.784) * level) / 15;
      k.box(0, h / 2 - 0.046, steps - (j + 0.5) * dz, 2 * gap, h + 0.097, dz + 0.014, 0xb7ae9f, Fx.stone);
    }
    for (const sign of [-1, 1]) {
      for (let j = 0; j <= 5; j++) {
        const h = (j / 5) * level;
        const v = steps + ((edge - steps) * j) / 5;
        k.post(gap * sign, h, v, 0.11, 1.211, vermilion);
        k.post(gap * sign, h + 1.149, v, 0.15, 0.132, gold, Fx.chrome);
        k.oval(gap * sign, h + 1.314, v, 0.201, 0.25, 0.201, black);
      }
      for (const rise of [0.619, 1.013])
        k.rod([gap * sign, rise, steps], [gap * sign, rise + level, edge], 0.081, vermilion, Fx.paint, 7);
      k.box(sign * rail, level + 0.713, center, 0.116, 0.927, d, vermilion, Fx.siding);
      k.box(sign * rail, level + 1.164, center, 0.226, 0.141, d, black);
      k.box((sign * (rail + gap)) / 2, level + 0.73, edge, rail - gap, 0.826, 0.186, vermilion, Fx.panel);
      k.box((sign * (rail + gap)) / 2, level + 1.139, edge, rail - gap, 0.118, 0.218, black);
      k.local(sign * 5.641, 0, -7.316, -sign * 0.245, () => fox(k, sign));
      k.local(sign * 5.347, level + 0.037, -15.14, 0, () => {
        lattice(k, 0, 2.241, 0, 2.417, 3.063, true, cedar);
        k.box(0, 0.431, 0, 2.714, 0.814, 0.238, cedar, Fx.deck);
      });
    }
  });
  for (const d of [-1, 1]) {
    g.solid(d * rail, center, 0.312, edge - back, 3.462);
    g.solid((d * (rail + gap)) / 2, edge, rail - gap, 0.28, 3.327);
    g.solid(d * gap, (edge + steps) / 2, 0.237, steps - edge, level + 1.321);
    g.solid(d * 5.641, -7.316, 1.32, 1.764, 2.684);
    g.solid(d * 5.341, -15.14, 2.686, 0.338, level + 4.182);
    g.lamp(d * 3.421, -14.478, 9.63, 0xffa448, 0.769);
    g.lamp(d * 4.936, -6.412, 7.51, amber, 0.501);
  }
  g.structure(0, -22.741, 14.43, 3.328, 22);
  g.solid(0, -18.876, 2.733, 1.56, level + 1.134);
  k.local(g.x, g.base + level, g.z + center, 0, () => {
    k.box(0, 2.407, -4.866, 13.716, 4.774, 3.193, vermilion, Fx.panel);
    for (let i = -2; i <= 2; i++) {
      lattice(k, i * 2.589, 2.172, -3.194, 2.49, 3.815, i % 2 !== 0, cedar);
      k.post(i * 2.589 + 1.286, 0, -3.126, 0.149, 4.741, vermilion);
    }
    k.local(0, 2.253, -3.048, 0, () => crest(k, 1.074));
    k.local(0, 0.072, -0.931, 0, () => offering(k));
    k.box(0, 4.293, 3.091, 13.634, 0.439, 0.421, vermilion);
    k.box(0, 4.643, 3.141, 13.911, 0.134, 0.493, gold);
    rope(k, 3.626, 4.228, 0.481, 3.207, 4);
    for (const d of [-1, 1]) {
      for (const v of [-4.871, 0.172, 3.171, 5.171]) {
        const x = 6.612 * d;
        k.post(x, 0, v, 0.251, 4.889, vermilion, Fx.paint, 10, 0.201);
        k.post(x, 0.051, v, 0.281, 0.419, black, Fx.stone, 9);
        k.box(x, 4.284, v, 0.628, 0.431, 1.016, cedar);
        k.box(x, 4.531, v, 1.046, 0.211, 0.665, gold);
        g.solid(x, v + center, 0.512, 0.512, level + 4.97);
      }
      k.post(d * 3.756, 0, 3.143, 0.231, 4.614, vermilion);
      k.post(d * 3.756, 0.037, 3.143, 0.279, 0.352, black);
      g.solid(d * 3.756, center + 3.143, 0.537, 0.537, level + 4.688);
      lantern(k, d * 3.748, 3.151, 3.838, 0xf75a27, 0.422);
      lantern(k, d * 2.266, 2.782, -2.348, 0xffbe4f, 0.341);
      k.box(d * 6.394, 4.291, 0.034, 0.477, 0.416, 10.54, cedar);
    }
    canopy(k, 19.052, 15.878, 5.144, 2.442, indigo);
    for (let i = 0; i < 2; i++) {
      const h = 6.443 + 5.162 * i,
        w = 12.821 - 3.81 * i,
        d = 10.729 - i * 3.174;
      k.box(0, h + 1.617, 0, w, 3.446, d, vermilion, Fx.panel);
      for (let j = 0; j < 4; j++) {
        const dist = j % 2 ? w : d,
          l = j % 2 ? d : w;
        k.local(0, h, 0, (j * PI) / 2, () =>
          k.local(0, 0, dist / 2 + 0.051, 0, () => {
            k.box(0, 0.269, 0, l + 0.847, 0.293, 0.563, black);
            k.box(0, 3.236, 0, l + 1.211, 0.287, 0.773, gold);
            const columns = i ? 3 : 5;
            for (let n = 0; n < columns; n++) {
              const u = ((n + 0.5) / columns - 0.5) * l;
              lattice(k, u, 1.745, 0.088, l / columns - 0.364, 2.107, n % 2 === 1, black);
              if (n % 2 === 0) lantern(k, u, 2.479, 0.98, 0xff5934, 0.287);
            }
            for (let n = 0; n <= columns; n++) k.post(l * (n / columns - 0.5), 0.29, 0.237, 0.155, 3.09, vermilion);
          }),
        );
      }
      canopy(k, w + 4.293, d + 4.221, h + 3.809, 2.717, indigo);
    }
    k.post(0, 18.158, 0, 0.182, 4.02, gold, Fx.chrome, 9, 0.041);
    for (let i = 0; i < 7; i++) k.post(0, 18.379 + i * 0.348, 0, 0.889 - 0.094 * i, 0.184, gold, Fx.chrome, 14);
    k.oval(0, 22.09, 0, 0.341, 0.483, 0.34, amber, Fx.lamp);
  });
}

function orchard(g: Grounds) {
  const r = dice(524);
  for (const d of [-1, 1]) {
    for (const x of [11.37, 22.813]) {
      ground(g.s.kit, g.x + x * d, g.z + 4.796, 2.779, 30.734, 0.027, 0xd5b58b, Fx.sand);
      for (const z of [4.891, 16.473]) lanternStone(g, x * d + 1.84 * d, z, 1.97);
    }
    ground(g.s.kit, g.x + d * 17.331, g.z + 19.541, 13.741, 2.384, 0.037, 0xb79b77, Fx.sand);
    for (const v of [-25.134, -16.117, -6.04, 4.632, 9.074, 15.547, 22.187]) {
      const x = v < -4 ? 16.69 : 8.107;
      if (v < -15) bambooGrove(g, d * 24.723, v, 8.794, 1.861);
      g.tree(d * x, v, 7.33 + 3.927 * r(), 4);
      g.tree(d * (v < 0 ? 21.177 : 16.937), v + 1.338, 6.59 + 4.39 * r(), 3);
      groundcover(g, d * x, v + 1.267, 2.187, 0xf5778b, r() * 33333);
      groundcover(g, d * (v < 0 ? 23.177 : 16.937), v - 0.879, 2.324, cream, r() * 3553);
    }
    for (const z of [-23, -18.718, -12.818, 22.42]) {
      const x = d * (z < 0 ? 10.247 : 23.178);
      const y = height(g.x + x, g.z + z) - g.base;
      g.detail(x, z, 142, (k) => stone(k, 0, y + 0.226, 0, 2.299, 2.413, 2.841, x + z));
      g.solid(x, z, 1.782, 2.054, 1.84, y);
    }
    for (const v of [-1.393, 4.812, 10.871, 16.852, 22.228]) lanternStone(g, d * 6.106, v, 2.242);
    for (const v of [20.232, 8.683, -2.727]) bambooGrove(g, d * 26.367, v, 8.724);
  }
  g.guest(2.359, -2.58, 0.191);
  g.guest(-3.187, 15.106, -0.742);
  g.guest(-2.006, 15.519, 0.89);
  g.guest(-1.915, -18.985, -0.286, level + 0.04);
  g.s.city.promenade(g.x, g.z - 4.52, g.x, g.z + 29.77, 3.751);
  for (const d of [-1, 1]) g.s.city.promenade(g.x + d * 11.34, g.z - 10.24, g.x + d * 11.34, g.z + 20.76, 1.668);
}
export function windShrine(s: Scenery, b: Block) {
  const g = stoneWalk(s, b, 5.331, 3.917);
  for (const v of [24.163, 12.361, 1.769]) torii(g, v, v === 24.163);
  bellWalk(g);
  sanctuary(g);
  orchard(g);
  g.finish(648);
  const r = dice(4192);
  for (let i = 0; i < 431; i++) {
    const x = (r() < 0.5 ? -1 : 1) * (6.039 + r() * 17.012) - 5.771;
    const z = -25 + r() * 47.73,
      y = height(g.x + x + 5, g.z + z) + 7.424 + r() * 2.424;
    const a = TAU * r(),
      u = 0.073 * cos(a),
      v = 0.126 * sin(a);
    const p: V = [b.x + x + u, y, b.z + z - v],
      l: V = [b.x + x + 0.707 * v, y - 0.027, b.z + z + 0.714 * u],
      q: V = [b.x + x - u, y, b.z + z + v],
      o: V = [b.x + x - 0.6 * v, y + 0.017, b.z + z - 0.65 * u];
    const c = i % 3 ? 0xff94aa : 0xffd4d5,
      m = r(),
      n = r();
    s.kit.quad(p, l, q, o, c, Fx.petal, 0, 0, m, n);
    s.kit.quad(o, q, l, p, c, Fx.petal, 0, 0, m, n);
  }
  s.flush(116, false);
}
