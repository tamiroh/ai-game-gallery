import { Group } from "three";
import { person } from "./citizens";
import { Fx, Kit, type V } from "./kit";
import { TAU, dice, clamp } from "./map";
import { spoolTurns } from "./prism-plan";
import type { PrismHall } from "./prism-hall";
import { raisedLetters } from "./raised-letters";
import { speaker } from "./venues";

const { PI, sin, cos } = Math;
const ink = 0x171b36,
  black = 0x111721,
  blue = 0x285d83,
  navy = 0x143453,
  sky = 0x39cfe8,
  white = 0xfff1cd,
  gold = 0xffbc52,
  red = 0xfa4354,
  jade = 0x3affe6,
  silver = 0xb9c7cc,
  crimson = 0x892744,
  maple = 0xbf8153,
  foam = 0x374264;
const stand = 12.171,
  rail = -16.074,
  tape = -11.886;
const panel = 18.438;

function rotor(k: Kit) {
  k.rod([0, 0, -0.031], [0, 0, 0.009], 0.192, silver, Fx.chrome, 24);
  k.ring(0, 0, 0.026, 0.576, 0.039, silver, Fx.chrome, 40);
  k.ring(0, 0, 0.028, 0.196, 0.025, silver, Fx.chrome, 28);
  k.rod([0, 0, 0.003], [0, 0, 0.092], 0.084, ink, Fx.chrome, 12);
  k.rod([0, 0, 0.089], [0, 0, 0.117], 0.06, silver, Fx.chrome, 10);
  for (let j = 0; j < 3; j++) {
    const a = (j * TAU) / 3;
    const p = (u: number, v: number): V => [u * cos(a) + v * sin(a), v * cos(a) - u * sin(a), 0.028];
    k.quad(p(-0.071, 0.137), p(0.084, 0.137), p(0.16, 0.573), p(-0.14, 0.573), silver, Fx.chrome);
    k.rod(p(0, 0.33), p(0, 0.488), 0.017, j ? navy : red, Fx.paint, 6);
    k.rod(p(-0.148, 0.561), p(-0.071, 0.145), 0.009, silver, Fx.chrome, 6);
    k.rod(p(0.154, 0.561), p(0.082, 0.145), 0.009, silver, Fx.chrome, 6);
  }
}

function deck(k: Kit) {
  k.box(0, 1.754, 0, 3.424, 3.361, 0.648, silver, Fx.chrome);
  k.box(0, 1.817, 0.339, 3.179, 3.207, 0.088, ink, Fx.panel);
  k.box(0, 1.988, 0.38, 3.083, 2.688, 0.081, foam, Fx.panel);
  k.box(0, 2.441, 0.439, 2.992, 1.514, 0.064, black, Fx.rubber);
  k.box(0, 0.367, 0.393, 3.133, 0.331, 0.083, black, Fx.panel);
  for (const d of [-1, 1]) {
    const x = d * 0.731;
    k.rod([x, 2.447, 0.438], [x, 2.447, 0.512], 0.613, silver, Fx.chrome, 40);
    k.rod([x, 2.447, 0.501], [x, 2.447, 0.576], 0.573, black, Fx.rubber, 40);
    k.rod([x, 2.447, 0.563], [x, 2.447, 0.622], 2.455 / spoolTurns[d < 0 ? 0 : 1], crimson, Fx.woodgrain, 36);
    k.rod([x, 2.447, 0.606], [x, 2.447, 0.64], 0.28, ink, Fx.panel, 24);
    k.rod([d * 0.813, 1.637, 0.416], [d * 0.813, 1.637, 0.548], 0.111, silver, Fx.chrome, 12);
    k.rod([d * 0.813, 1.637, 0.543], [d * 0.813, 1.637, 0.616], 0.062, black, Fx.rubber, 12);
    k.rod([d * (d < 0 ? 1.212 : 1.11), 2.391, 0.585], [d * 0.911, 1.593, 0.565], 0.021, 0x934c34, Fx.paint, 6);
    k.rod([d * 0.911, 1.589, 0.565], [0, 1.439, 0.535], 0.021, 0x934c34, Fx.paint, 6);
    k.box(d * 1.364, 1.274, 0.403, 0.187, 0.936, 0.136, black);
    for (let i = 0; i < 9; i++) {
      k.front(
        d * 1.364,
        0.916 + i * 0.091,
        0.476,
        0.135,
        0.054,
        i < 5 ? jade : i < 7 ? gold : red,
        i < 6 ? Fx.neon : Fx.paint,
      );
    }
    const u = d * 0.581;
    k.box(u, 1.07, 0.418, 0.919, 0.488, 0.124, black, Fx.panel);
    k.front(u, 1.081, 0.484, 0.834, 0.401, white, Fx.lamp);
    for (let i = -6; i <= 6; i++) {
      const a = i * 0.147;
      const p = (r: number): V => [u + r * sin(a), 0.822 + r * cos(a), 0.496];
      k.rod(p(0.407), p(i % 3 ? 0.366 : 0.317), 0.008, i < 4 ? ink : red, Fx.paint, 5);
    }
    k.front(u, 1, 0.493, 0.106, 0.023, ink);
    k.box(d * 1.693, 1.763, 0.317, 0.129, 3.384, 0.219, blue, Fx.panel);
  }
  k.box(0, 1.545, 0.484, 1.278, 0.368, 0.237, black, Fx.rubber);
  k.box(0, 1.536, 0.611, 1.029, 0.26, 0.052, silver, Fx.chrome);
  raisedLetters(k, "TAPE", 0, 1.536, 0.646, 0.149, navy);
  for (let i = -4; i <= 4; i++) {
    k.box(
      i * 0.273,
      0.394,
      0.463,
      0.201,
      0.171,
      0.098,
      i < 3 ? silver : i === 3 ? jade : red,
      i > 2 ? Fx.neon : Fx.chrome,
    );
    k.front(i * 0.273, 0.405, 0.517, 0.068, 0.017, black);
  }
}

function machine(g: PrismHall) {
  g.detail(panel, tape, 61, deck, -PI / 2);
  const mount = new Group();
  const q = g.site.point(panel, tape);
  mount.position.set(q.x, 0, q.z);
  mount.rotation.y = g.site.angle - PI / 2;
  g.s.view.scene.add(mount);
  const wheel = new Kit();
  rotor(wheel);
  const left = g.s.view.mesh(wheel, mount),
    right = left.clone();
  mount.add(right);
  const meters = new Kit();
  meters.rod([0, 0, 0], [0, 0.36, 0], 0.011, red, Fx.paint, 7);
  meters.box(0, 0.042, 0, 0.107, 0.087, 0.022, black);
  const l = g.s.view.mesh(meters, mount),
    r = l.clone();
  mount.add(r);
  left.position.set(-0.731, 2.447, 0.662);
  right.position.set(0.731, 2.447, 0.662);
  l.position.set(-0.581, 0.867, 0.507);
  r.position.set(0.581, 0.867, 0.507);
  const bands = g.s.view.light.bands.value;
  return (t: number) => {
    mount.visible = g.s.view.camera.position.distanceToSquared(mount.position) < 60 * 60;
    if (!mount.visible) return;
    left.rotation.z = (t * TAU * spoolTurns[0]) / 16;
    right.rotation.z = (t * TAU * spoolTurns[1]) / 16;
    const level = (b: number) =>
      clamp(
        0.149 +
          0.152 * sin(t * 8.1 + b) +
          0.039 * sin(t * 25.782 - b) +
          0.37 * (bands[b] + bands[b + 3] + bands[b + 6]),
      );
    l.rotation.z = 0.813 - 1.64 * level(3);
    r.rotation.z = 0.813 - 1.64 * level(5);
  };
}

function amplifier(k: Kit, seed: number) {
  const rand = dice(seed);
  k.box(0, 1.757, 0, 2.141, 3.439, 0.773, black, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0.996 * d, 1.748, 0.396, 0.076, 3.344, 0.094, silver, Fx.chrome);
    for (let i = 0; i < 8; i++) k.front(0.996 * d, 0.427 + i * 0.38, 0.452, 0.037, 0.042, ink);
  }
  for (let j = 0; j < 7; j++) {
    const y = 0.35 + j * 0.47;
    k.box(0, y, 0.419, 1.867, 0.434, 0.066, j === 5 ? blue : foam, Fx.panel);
    if (j === 4 || j === 5) {
      k.front(-0.113, y, 0.46, 1.426, 0.317, ink, Fx.spectrum);
      k.rod([0.745, y, 0.449], [0.745, y, 0.523], 0.119, black, Fx.rubber, 12);
      k.rod([0.745, y, 0.519], [0.745, y, 0.544], 0.103, silver, Fx.chrome, 12);
      continue;
    }
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * 0.224;
      k.rod([x, y + 0.033, 0.442], [x, y + 0.033, 0.514], 0.067, black, Fx.panel, 10);
      if (j > 1) k.rod([x, y + 0.033, 0.507], [x, y + 0.033, 0.537], 0.043, i % 3 ? silver : gold, Fx.chrome, 9);
      k.front(x, y - 0.134, 0.457, 0.118, 0.038, rand() > 0.29 ? (rand() > 0.5 ? red : jade) : gold, Fx.lamp);
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = (i - 3.5) * 0.224;
    const y = 0.383 + (i % 2) * 0.47;
    let a: V = [x, y, 0.533];
    const b = rand() * 0.203 + 0.137;
    for (let n = 1; n <= 12; n++) {
      const u = n / 12;
      const p: V = [
        x + 0.448 * u,
        y + (0.383 + 0.47 * (1 - (i % 2)) - y) * u - sin(PI * u) * b,
        0.533 + 0.218 * sin(PI * u),
      ];
      k.rod(a, p, 0.016, [red, blue, gold, sky, ink, jade][i], Fx.rubber, 6);
      a = p;
    }
  }
}

function archive(g: PrismHall) {
  g.solid(18.442, -12.462, 1.347, 12.982, 3.512);
  g.draw((k) =>
    k.local(panel, 0, tape, -PI / 2, () => {
      k.box(-0.467, 2.233, -0.473, 13.356, 4.398, 0.302, navy, Fx.panel);
      k.box(-0.221, 0.088, 0.126, 12.891, 0.138, 1.032, ink, Fx.rubber);
      k.box(-0.211, 3.518, 0.019, 12.732, 0.149, 1.129, blue, Fx.lacquer);
      k.box(-0.211, 3.496, 0.588, 12.663, 0.081, 0.052, jade, Fx.neon);
      k.box(0, 1.842, -0.19, 3.449, 3.307, 0.287, black, Fx.panel);
      raisedLetters(k, "TAPE ARCHIVE", -0.129, 3.946, 0.036, 0.462, white, 1.001, Fx.lamp);
      for (const d of [-1, 1]) {
        k.box(d * 4.302, 3.941, -0.114, 3.156, 0.069, 0.143, red, Fx.neon);
        k.box(d * 2.931, 1.783, -0.058, 2.236, 3.411, 0.548, black, Fx.panel);
        const x = 4.069 * d;
        for (const j of [0, 1, 2]) k.box(x + 1.047 * d * j, 1.75, 0.077, 0.103, 3.367, 0.781, navy, Fx.panel);
        for (let j = 0; j <= 5; j++) k.box(x + 1.042 * d, 0.144 + j * 0.66, 0.107, 2.102, 0.078, 0.747, blue, Fx.panel);
      }
    }),
  );
  g.detail(
    panel,
    tape,
    49,
    (k) => {
      const r = dice(213);
      for (const d of [-1, 1]) {
        k.local(d * 2.908, 0, 0, 0, () => amplifier(k, d < 0 ? 1002 : 2084));
        for (let j = 0; j < 5; j++)
          for (let i = 0; i < 16; i++) {
            const x = d * (4.191 + 0.116 * i + (i >= 8 ? 0.122 : 0)),
              y = 0.47 + j * 0.66;
            const tint = [sky, blue, maple, white, red, crimson, jade][(Math.floor(r() * 4) + j) % 7];
            k.box(x, y, 0.082, 0.104, 0.563, 0.531, tint);
            k.front(x, y + 0.069, 0.351, 0.079, 0.301, white);
            k.front(x, y + 0.152, 0.356, 0.051, 0.029, ink);
            k.front(x, y - 0.113, 0.358, 0.081, 0.047, ink);
          }
      }
    },
    -PI / 2,
  );
  return machine(g);
}

function microphone(k: Kit, d: number) {
  for (const shift of [0, 0.062]) {
    k.rod([d * 0.704, 0, -0.139], [d * 0.625, 0.529 + shift, -0.193], 0.016, black, Fx.chrome);
    k.rod([d * 0.617, 0.529 + shift, -0.193], [d * 0.267, 0.431 + shift, -0.366], 0.016, black, Fx.chrome);
  }
  for (const [x, y, z] of [
    [0.704, 0.021, -0.139],
    [0.62, 0.558, -0.193],
    [0.267, 0.478, -0.366],
  ]) {
    k.rod([x * d, y, z - 0.053], [x * d, y, z + 0.049], 0.043, silver, Fx.chrome, 9);
    k.rod([x * d, y, z + 0.041], [x * d, y, z + 0.061], 0.027, ink, Fx.paint, 9);
  }
  k.rod([0.306 * d, 0.479, -0.358], [0.145 * d, 0.391, -0.478], 0.061, silver, Fx.chrome, 12);
  k.rod([0.186 * d, 0.417, -0.429], [0.114 * d, 0.375, -0.497], 0.071, ink, Fx.rubber, 12);
  k.post(d * 0.702, 0, -0.139, 0.068, 0.101, navy, Fx.chrome);
  k.box(d * 0.295, 0.46, -0.355, 0.123, 0.113, 0.118, red, Fx.lacquer);
  k.front(d * 0.295, 0.461, -0.29, 0.104, 0.057, white);
}

function hosts(k: Kit) {
  for (const d of [-1, 1]) {
    const x = d * 1.371;
    k.local(x, 0.297, -0.972, PI + d * 0.195, () => person(k, d < 0 ? 7235 : 9149, "dj"));
    k.local(x, 1.417, -0.163, 0, () => {
      microphone(k, d);
      k.box(0, 0.021, -0.205, 0.973, 0.046, 0.429, ink, Fx.panel);
      for (let i = -3; i <= 3; i++) {
        const xx = i * 0.117;
        k.flat(xx, 0.047, -0.279, 0.024, 0.199, silver);
        k.box(xx, 0.062, -0.267 + 0.055 * cos(i * 3.4 + d), 0.065, 0.041, 0.066, red, Fx.lacquer);
        for (let j = 0; j < 2; j++) k.post(xx, 0.044, -0.147 + 0.096 * j, 0.027, 0.071, j ? jade : gold, Fx.lamp, 7);
      }
      k.box(d * 0.249, 0.145, 0.134, 0.467, 0.211, 0.029, navy, Fx.panel, -0.125);
      k.post(d * 0.249, 0, 0.134, 0.023, 0.114, silver, Fx.chrome);
      k.front(d * 0.249, 0.158, 0.18, 0.402, 0.159, black, Fx.spectrum);
      for (let i = 0; i < 4; i++)
        k.box(-d * 0.642, 0.007 + i * 0.004, 0.114, 0.392, 0.004, 0.293, white, Fx.paint, 0, i * 0.188);
      k.post(-d * 0.994, 0, 0.294, 0.087, 0.174, white, Fx.paint, 16, 0.101);
      k.post(-d * 0.994, 0.169, 0.294, 0.111, 0.028, black, Fx.rubber, 16);
      k.post(-d * 0.994, 0.035, 0.294, 0.097, 0.084, blue, Fx.lacquer, 16);
    });
  }
}

function broadcast(g: PrismHall) {
  g.solid(11.885, -16.932, 11.636, 4.085, 2.523);
  g.draw((k) =>
    k.local(stand, 0, rail, 0, () => {
      k.box(-0.118, 2.216, -2.761, 12.729, 4.374, 0.482, blue, Fx.panel);
      k.box(-0.232, 0.145, -0.866, 11.687, 0.294, 4.041, navy, Fx.panel);
      k.box(-0.232, 0.27, -0.866, 11.768, 0.063, 4.051, maple, Fx.deck);
      k.box(-0.226, 0.153, 1.153, 11.66, 0.051, 0.087, sky, Fx.neon);
      k.box(0, 0.794, 0.013, 6.978, 1.025, 1.032, navy, Fx.panel);
      k.box(0, 1.352, 0, 7.334, 0.122, 1.286, maple, Fx.deck);
      k.box(0, 1.251, 0.022, 7.37, 0.052, 1.292, jade, Fx.neon);
      k.box(0, 0.353, 0.022, 7.27, 0.062, 1.081, sky, Fx.chrome);
      k.box(0, 0.827, 0.528, 2.989, 0.792, 0.139, ink, Fx.panel);
      k.box(0, 0.821, 0.612, 2.731, 0.606, 0.056, crimson, Fx.lacquer);
      raisedLetters(k, "ON AIR", 0, 0.837, 0.681, 0.355, red, 1.024, Fx.neon);
      k.box(0, 2.984, -2.356, 6.382, 1.237, 0.494, ink, Fx.panel);
      raisedLetters(k, "BAYWAVE FM", 0, 2.971, -2.014, 0.605, jade, 0.961, Fx.neon);
      for (const d of [-1, 1]) {
        k.front(d * 2.472, 0.803, 0.546, 1.736, 0.621, ink, Fx.spectrum);
        k.box(d * 3.484, 0.807, 0.41, 0.144, 0.987, 0.529, sky, Fx.chrome);
        k.box(d * 2.881, 1.655, -0.36, 0.938, 0.474, 0.071, ink, Fx.panel);
        k.front(d * 2.881, 1.646, -0.311, 0.834, 0.373, black, Fx.spectrum);
        for (let j = 0; j < 5; j++) {
          k.box(d * (3.329 + j * 0.527), 2.267, -2.22, 0.436, 3.956, 0.614, foam, Fx.rubber);
          k.box(d * (3.329 + j * 0.527), 2.267, -1.89, 0.047, 3.91, 0.064, j % 2 ? sky : blue, Fx.lamp);
        }
        k.box(d * 4.689, 2.829, -1.792, 2.491, 1.271, 0.173, black, Fx.panel);
        k.front(d * 4.689, 2.827, -1.686, 2.336, 1.126, ink, Fx.spectrum);
        k.box(d * 4.623, 0.842, -0.419, 1.295, 1.108, 1.152, ink, Fx.rubber);
        k.box(d * 4.623, 0.872, 0.106, 1.116, 0.956, 0.173, navy, Fx.panel);
        k.rod([d * 4.623, 0.846, 0.181], [d * 4.623, 0.846, 0.234], 0.391, black, Fx.rubber, 20);
        k.ring(d * 4.623, 0.846, 0.246, 0.377, 0.027, sky, Fx.chrome, 24);
        speaker(k, d * 4.608, 2.069, -0.38);
        for (const j of [-1, 1]) {
          const z = -0.761 + j * 1.884;
          k.box(d * 5.479, 2.369, z, 0.184, 4.112, 0.188, blue, Fx.panel);
          k.box(d * 5.481, 2.347, z + 0.115, 0.115, 3.956, 0.049, jade, Fx.neon);
        }
        k.box(0, 2.955 + d * 0.591, -2.094, 6.281, 0.041, 0.089, red, Fx.neon);
      }
      for (let i = -15; i <= 15; i++) {
        k.box(i * 0.191, 1.263, -2.384, 0.104, 1.934, 0.294, maple, Fx.deck);
        const h = 0.146 + 0.704 * sin(i * 1.464) ** 2;
        k.box(i * 0.198, 1.295, -2.211, 0.069, h, 0.061, i % 4 ? sky : gold, Fx.lamp);
      }
      k.box(-0.236, 4.137, 1.148, 11.471, 0.268, 0.271, navy, Fx.panel);
      k.box(-0.214, 4.117, 1.293, 11.227, 0.063, 0.047, sky, Fx.lamp);
    }),
  );
  g.detail(stand, rail, 58, hosts);
}

function camera(k: Kit) {
  for (let i = 0; i < 3; i++) {
    const a = (TAU * i) / 3;
    const u = sin(a),
      v = cos(a);
    k.rod([u * 0.078, 1.338, v * 0.078], [u * 0.521, 0.164, v * 0.521], 0.035, silver, Fx.chrome, 8);
    k.rod([u * 0.051, 1.378, v * 0.051], [u * 0.354, 0.61, v * 0.354], 0.059, ink, Fx.rubber, 8);
    k.rod([u * 0.52, 0.142, v * 0.52], [0, 0.148, 0], 0.022, ink, Fx.chrome);
    k.rod([u * 0.52 - 0.044, 0.101, v * 0.52], [u * 0.52 + 0.044, 0.101, v * 0.52], 0.073, black, Fx.rubber, 9);
  }
  k.post(0, 1.277, 0, 0.084, 0.186, blue, Fx.panel);
  k.post(0, 1.382, 0, 0.131, 0.049, black, Fx.chrome);
  k.box(0, 1.58, -0.027, 0.309, 0.337, 0.574, navy, Fx.panel);
  k.box(0, 1.709, -0.116, 0.32, 0.061, 0.424, silver, Fx.chrome);
  k.rod([0, 1.588, 0.236], [0, 1.588, 0.606], 0.128, black, Fx.rubber, 16);
  k.rod([0, 1.588, 0.346], [0, 1.588, 0.386], 0.131, red, Fx.lacquer, 16);
  k.rod([0, 1.588, 0.549], [0, 1.588, 0.613], 0.153, black, Fx.panel, 16, 0.163);
  k.rod([0, 1.588, 0.611], [0, 1.588, 0.62], 0.128, blue, Fx.chrome, 16);
  k.post(0, 1.732, -0.104, 0.028, 0.187, black, Fx.chrome);
  k.box(0, 1.912, -0.119, 0.374, 0.245, 0.116, ink, Fx.panel);
  k.box(0, 2.052, -0.101, 0.124, 0.047, 0.047, red, Fx.neon);
  k.local(0, 1.912, -0.181, PI, () => k.front(0, 0, 0, 0.335, 0.181, white, Fx.sign + 24));
  for (const d of [-1, 1]) {
    k.rod([0.11 * d, 1.452, -0.127], [d * 0.217, 1.248, -0.579], 0.014, silver, Fx.chrome);
    k.rod([0.188 * d, 1.284, -0.482], [d * 0.248, 1.205, -0.699], 0.028, black, Fx.rubber);
    k.rod([d * 0.102, 1.809, -0.213], [d * 0.182, 1.883, -0.416], 0.034, black, Fx.chrome);
  }
}

function radios(g: PrismHall) {
  g.solid(15.382, -7.271, 3.337, 1.462, 2.197);
  g.draw((k) =>
    k.local(15.382, 0, -7.271, 0, () => {
      k.box(0, 0.634, 0, 3.181, 1.15, 1.293, navy, Fx.panel);
      k.box(0, 0.207, 0, 3.229, 0.081, 1.319, sky, Fx.neon);
      k.box(0, 1.146, 0, 3.334, 0.116, 1.416, blue, Fx.panel);
      k.box(0, 0.351, 0, 3.243, 0.123, 1.347, silver, Fx.chrome);
      for (let j = 0; j < 2; j++) {
        k.local(0, 0, 0, j * PI, () => {
          k.front(0, 0.762, 0.653, 2.481, 0.506, 0xffffff, Fx.sign + 24);
        });
      }
    }),
  );
  g.detail(15.382, -7.271, 48, (k) => {
    for (const d of [-1, 1])
      for (let i = -1; i <= 1; i++) {
        k.local(i * 1.065, 1.209, d * 0.33, d === 1 ? 0 : PI, () => {
          const c = [red, maple, white, jade, sky][i + 2 + d];
          k.box(0, 0.258, 0, 0.839, 0.516, 0.398, c, Fx.lacquer);
          k.box(0.197, 0.274, 0.21, 0.381, 0.414, 0.048, ink, Fx.panel);
          for (let j = 0; j < 9; j++) k.front(0.197, 0.137 + 0.034 * j, 0.236, 0.362, 0.015, silver);
          k.box(-0.21, 0.341, 0.207, 0.323, 0.241, 0.061, black, Fx.rubber);
          k.front(-0.211, 0.341, 0.242, 0.299, 0.163, gold, Fx.lamp);
          for (let j = 0; j < 9; j++) k.front(-0.343 + 0.033 * j, 0.382, 0.247, 0.008, j % 2 ? 0.031 : 0.066, ink);
          k.front(-0.208, 0.347, 0.252, 0.019, 0.139, red);
          for (const u of [-0.313, -0.122]) {
            k.rod([u, 0.122, 0.173], [u, 0.122, 0.244], 0.07, silver, Fx.chrome, 9);
            k.rod([u, 0.122, 0.239], [u, 0.122, 0.269], 0.054, ink, Fx.panel, 9);
          }
          k.rod([-0.282, 0.489, -0.096], [-0.036, 0.986, -0.126], 0.013, silver, Fx.chrome, 6);
          for (const u of [-0.277, 0.277]) k.post(u, 0.511, 0, 0.018, 0.174, ink, Fx.panel);
          k.box(0, 0.671, 0, 0.621, 0.061, 0.084, black, Fx.rubber);
        });
      }
  });
}

function carpet(g: PrismHall) {
  const a = 11.819,
    b = -10.417;
  g.draw((k) =>
    k.local(a, 0, b, 0, () => {
      for (const [y, w, d, c] of [
        [0.057, 11.789, 8.577, ink],
        [0.061, 11.492, 8.183, blue],
        [0.064, 11.318, 8.012, sky],
        [0.067, 11.227, 7.917, navy],
      ]) {
        k.flat(0, y, 0, w, d, c, Fx.rubber);
      }
      for (const [r, y, c] of [
        [3.034, 0.071, blue],
        [2.914, 0.074, sky],
        [2.813, 0.077, ink],
        [2.447, 0.08, blue],
        [2.394, 0.084, navy],
      ]) {
        k.post(0, y - 0.017, 0, r, 0.017, c, Fx.rubber, 48);
      }
      for (let j = -13; j <= 13; j++) {
        const h = 0.197 + (0.641 + 0.937 * sin(j * 0.933) ** 2) * cos(j * 0.106);
        k.flat(j * 0.157, 0.087, 0, 0.097, h, j % 3 ? sky : jade, Fx.rubber);
      }
      for (const d of [-1, 1]) {
        for (let j = 0; j < 3; j++)
          k.flat(0, 0.071, d * (3.226 + 0.174 * j), 10.487 - 0.423 * j, 0.053, j % 2 ? red : blue);
        for (let i = 0; i < 8; i++) k.flat(d * (3.48 + 0.204 * i), 0.074, 0, 0.107, 5.619 - i * 0.33, blue, Fx.rubber);
      }
    }),
  );
}
function lighting(g: PrismHall) {
  g.pendant((k, i, j) => {
    const color = j === 2 ? white : (i + j) % 2 ? sky : jade;
    k.post(0, 0.543, 0, 0.024, 0.628, silver, Fx.chrome);
    k.box(0, 0.548, 0, 0.547, 0.078, 0.14, blue, Fx.chrome);
    for (const d of [-1, 1]) k.box(d * 0.277, 0.419, 0, 0.061, 0.312, 0.11, blue, Fx.chrome);
    k.post(0, 0.099, 0, 0.256, 0.411, ink, Fx.panel, 12);
    k.post(0, 0.055, 0, 0.264, 0.101, blue, Fx.chrome, 12);
    k.post(0, 0.014, 0, 0.202, 0.048, color, Fx.neon, 12);
    for (const d of [-1, 1]) k.box(0.267 * d, 0.018, 0, 0.028, 0.224, 0.276, black, Fx.panel, 0, 0, 0.331 * d);
  });
  g.draw((k) => {
    for (const v of [-8.317, -12.236, -16.233]) {
      k.box(12.222, 4.321, v, 13.096, 0.172, 0.182, blue, Fx.panel);
    }
    for (const [x, z, yaw] of [
      [10.876, -5.888, 0],
      [5.883, -10.682, -PI / 2],
    ]) {
      k.local(x, 3.766, z, yaw, () => {
        k.box(0, 0, 0, 8.771, 0.942, 0.29, navy, Fx.panel);
        k.box(0, 0, 0.147, 8.589, 0.681, 0.103, ink, Fx.panel);
        raisedLetters(k, "RADIO STUDIO", 0, 0, 0.221, 0.49, white, 1.029, Fx.lamp);
        for (const d of [-1, 1]) {
          k.box(0, d * 0.431, 0.152, 8.767, 0.066, 0.052, jade, Fx.neon);
          k.rod([d * 3.827, 0, 0.189], [d * 3.827, 0, 0.239], 0.192, red, Fx.neon, 16);
          k.post(d * 3.679, 0.456, 0, 0.042, 0.254, silver, Fx.chrome);
        }
      });
    }
  });
}
export function prismStudio(g: PrismHall) {
  carpet(g);
  broadcast(g);
  lighting(g);
  radios(g);
  g.solid(7.229, -13.174, 1.173, 1.153, 2.076);
  g.detail(7.229, -13.174, 62, camera, 2.365);
  g.guest(6.634, -12.56, -0.759, 13472, "admire");
  g.guest(8.102, -8.379, -0.398, 3726, "camera");
  g.guest(15.991, -12.916, -1.706, 1824);
  g.path(2.301, -10.483, 16.699, -10.483, 2.509);
  g.path(11.32, -2.301, 11.32, -13.854, 3.774);
  const update = archive(g);
  g.lamp(11.277, -14.782, 8.221, sky, 0.394);
  g.lamp(16.641, -9.249, 6.037, red, 0.283);
  g.s.flush(197);
  return update;
}
