import { hotelDoor, halfWidth, passageAxis, unitWidth } from "./prism-plan";
import type { Grounds } from "./grounds";
import { Group } from "three";
import { valise } from "./apron";
import { pot } from "./architecture";
import { person, reader } from "./citizens";
import { Kit, Fx, type V } from "./kit";
import { TAU } from "./map";
import type { PrismHall } from "./prism-hall";
import { raisedLetters } from "./raised-letters";

const { PI, cos, sin } = Math;
const wood = 0x693832,
  dark = 0x31242c,
  brass = 0xd79439,
  gold = 0xffc65e,
  pearl = 0xffecd2,
  olive = 0x375947,
  jade = 0x288073,
  green = 0x133f40,
  orange = 0xf08040,
  ruby = 0x9c3046,
  clay = 0xb15e35;
const desk = 11.271,
  back = -18.701;
function bayPainting(k: Kit, x: number, y: number, z: number, w: number, h: number, variant: number) {
  const blue = [0x2a6f83, 0x222854, 0x1f6497][variant],
    sky = [0xf19b53, 0x615990, 0xf1b667][variant];
  const panel = (u: number, v: number, s: number, b: number, c: number, n: number) =>
    k.front(x + u * w, y + v * h, z + n * 0.0015, s * w, b * h, c);
  panel(0, 0, 1, 1, sky, 0);
  const p = (u: number, v: number, n: number): V => [x + u * w, y + v * h, z + n * 0.0015];
  const a = variant === 0 ? 0.141 : -0.17;
  k.rod(p(a, 0.177, 1), p(a, 0.177, 2), Math.min(w, h) * 0.175, pearl, Fx.paint, 24);
  for (let i = 0; i < 3; i++) {
    const q = i * 0.286 - 0.496,
      v = -0.061 + 0.077 * cos(i * 4);
    k.tri(p(q, -0.157, 3), p(q + 0.41, -0.157, 3), p(q + 0.153, v + 0.231, 3), i % 2 ? jade : olive);
  }
  panel(0, -0.308, 1, 0.384, blue, 4);
  for (let i = 0; i < 8; i++)
    panel(a + 0.044 * sin(i * 4), -0.153 - i * 0.042, 0.238 - 0.015 * i, 0.012, i % 2 ? gold : sky, 5);
  const u = variant === 0 ? -0.227 : 0.231;
  for (let j = 0; j < 6; j++) panel(u, -0.102 + 0.058 * j, 0.089 - 0.006 * j, 0.061, j % 2 ? pearl : ruby, 6);
  panel(u, 0.234, 0.121, 0.037, dark, 7);
  panel(u, 0.294, 0.072, 0.093, pearl, 7);
  k.tri(p(u - 0.066, 0.338, 8), p(u + 0.066, 0.338, 8), p(u, 0.406, 8), ruby);
  panel(u, -0.182, 0.263, 0.109, dark, 7);
  panel(u - 0.091, -0.117, 0.087, 0.073, pearl, 8);
  panel(u - 0.093, -0.074, 0.108, 0.026, ruby, 9);
  for (let i = 0; i < 5; i++)
    panel(u + 0.106 * sin(i * 6.936), -0.313 - 0.035 * i, 0.178 + 0.177 * sin(2 * i), 0.014, jade, 9);
}
function cart(k: Kit) {
  k.box(0, 0.294, 0, 1.652, 0.138, 1.023, wood, Fx.lacquer);
  k.box(0, 0.336, 0, 1.618, 0.099, 1.006, ruby, Fx.rubber);
  k.box(0, 0.224, 0, 1.604, 0.036, 0.947, brass, Fx.chrome);
  for (const d of [-1, 1]) {
    k.box(0, 0.317, 0.497 * d, 1.627, 0.063, 0.064, gold, Fx.chrome);
    k.box(d * 0.801, 0.317, 0, 0.058, 0.064, 1.063, gold, Fx.chrome);
    k.post(d * 0.79, 0.266, 0, 0.067, 0.953, brass, Fx.chrome);
    k.rod([d * 0.792, 1.186, -0.446], [d * 0.792, 1.186, 0.446], 0.033, brass, Fx.chrome);
    const z = d * 0.434;
    for (const s of [-1, 1]) {
      const x = s * 0.676;
      k.post(x, 0.261, z, 0.035, 1.474, gold, Fx.chrome);
      k.post(x, 0.358, z, 0.069, 0.109, brass, Fx.chrome);
      k.rod([x, 0.145, z - 0.069], [x, 0.145, z + 0.067], 0.108, dark, Fx.rubber, 12);
      k.rod([x, 0.145, z - 0.084], [x, 0.145, z + 0.086], 0.06, brass, Fx.chrome, 12);
      const p = (a: number): V => [s * 0.679 * cos(a), 1.732 + 0.472 * sin(a), z];
      for (let i = 0; i < 8; i++)
        k.rod(p((i * PI) / 16), p(((i + 1) * PI) / 16), 0.033, gold, Fx.chrome, 8, 0.033, false);
      k.rod([x, 1.19, z], [s * 0.789, 1.195, z], 0.031, brass, Fx.chrome);
    }
    k.rod([0, 2.204, 0], [0, 2.204, z], 0.041, brass, Fx.chrome);
  }
  k.oval(0, 2.283, 0, 0.209, 0.208, 0.204, gold, Fx.chrome, 12, 8);
  for (const d of [-1, 1])
    for (const s of [-1, 1]) {
      const x = d * 0.342,
        z = s * 0.234;
      let y = 0.407;
      for (let i = 0; i < 2 + (d === s ? 1 : 0); i++) {
        const n = 4 + d + 2 * s + i;
        valise(k, x, y, z, n);
        y += 0.309 + 0.034 * (n % 2);
      }
    }
}

function keyWall(k: Kit) {
  for (const d of [-1, 1]) {
    const x = d * 3.148;
    k.box(x, 1.771, 0.072, 3.339, 2.496, 0.321, wood, Fx.deck);
    for (let i = 0; i < 9; i++) k.box(x + 0.391 * (i - 4), 1.738, 0.273, 0.046, 2.353, 0.282, clay, Fx.deck);
    for (let j = 0; j <= 5; j++) {
      const y = 0.646 + j * 0.441;
      k.box(x, y, 0.276, 3.186, 0.07, 0.314, clay, Fx.deck);
      if (!j) continue;
      for (let i = 0; i < 8; i++) {
        const u = x + (i - 3.5) * 0.391;
        k.front(u, y, 0.441, 0.146, 0.046, pearl);
        if ((i * 3 + j * 4 + d) % 5 < 2) continue;
        k.rod([u, y - 0.086, 0.211], [u, y - 0.086, 0.346], 0.02, brass, Fx.chrome, 6);
        k.ring(u, y - 0.137, 0.328, 0.053, 0.011, gold, Fx.chrome, 10);
        k.box(u, y - 0.225, 0.343, 0.087, 0.159, 0.024, d < 0 ? jade : ruby, Fx.lacquer, 0, 0, 0.136);
        k.front(u, y - 0.212, 0.361, 0.059, 0.046, pearl);
        k.rod([u, y - 0.178, 0.369], [u + 0.052, y - 0.336, 0.364], 0.014, brass, Fx.chrome, 7);
      }
    }
  }
}
function watch(g: PrismHall) {
  const y = 2.231,
    z = back + 0.426;
  g.draw((k) =>
    k.local(desk, y, z, 0, () => {
      for (const [r, a, b, c, fx] of [
        [1.137, -0.491, -0.244, dark, Fx.panel],
        [1.047, -0.244, -0.123, brass, Fx.chrome],
        [0.998, -0.123, -0.064, green, Fx.lacquer],
        [0.941, -0.064, 0.018, pearl, Fx.lamp],
      ]) {
        k.rod([0, 0, a], [0, 0, b], r, c, fx, 48);
      }
      const p = (i: number, r: number): V => [r * sin((i * TAU) / 60), r * cos((i * TAU) / 60), 0.044];
      for (let j = 0; j < 60; j++)
        k.rod(p(j, 0.87), p(j, j % 5 ? 0.816 : 0.688), j % 5 ? 0.008 : 0.035, dark, Fx.paint, 6);
      k.rod([0, 0, 0], [0, 0, 0.179], 0.094, brass, Fx.chrome, 12);
    }),
  );
  const frame = new Group();
  const q = g.site.point(desk, z);
  frame.position.set(q.x, y, q.z);
  frame.rotation.y = g.site.angle;
  g.s.view.scene.add(frame);
  const k = new Kit();
  const hands = [0.54, 0.811, 0.836].map((h, i) => {
    k.rod(
      [0, -0.127, 0.072 + i * 0.035],
      [0, h, 0.072 + i * 0.035],
      [0.062, 0.044, 0.016][i],
      i < 2 ? dark : ruby,
      Fx.paint,
      7,
      i < 2 ? 0.023 : 0.012,
    );
    return g.s.view.mesh(k, frame);
  });
  return (hour: number) => {
    frame.visible = frame.position.distanceToSquared(g.s.view.camera.position) < 62 * 62;
    if (!frame.visible) return;
    hands[0].rotation.z = (-TAU * hour) / 12;
    hands[1].rotation.z = -TAU * hour;
    hands[2].rotation.z = -TAU * hour * 60;
  };
}

function reception(g: PrismHall) {
  g.solid(12.388, -17.491, 13.261, 3.159, 1.49);
  g.draw((k) =>
    k.local(desk, 0, back, 0, () => {
      k.box(0.993, 2.243, -0.231, 13.441, 4.457, 0.173, green, Fx.panel);
      k.box(0.997, 0.748, -0.093, 13.326, 1.472, 0.212, wood, Fx.woodgrain);
      k.box(0, 3.772, 0.058, 10.346, 0.988, 0.412, green, Fx.lacquer);
      k.box(0, 3.772, 0.271, 10.259, 0.937, 0.047, dark, Fx.woodgrain);
      raisedLetters(k, "COAST HOTEL", 0, 3.75, 0.348, 0.537, pearl, 1.08, Fx.lamp);
      for (const d of [-1, 1]) {
        k.box(0, 3.768 + d * 0.438, 0.329, 10.252, 0.056, 0.092, gold, Fx.chrome);
        k.box(d * 4.386, 3.741, 0.328, 1.231, 0.067, 0.102, brass, Fx.chrome);
        k.box(d * 5.167, 2.226, 0.138, 0.273, 4.451, 0.632, wood, Fx.woodgrain);
        k.box(d * 5.156, 2.144, 0.461, 0.176, 4.069, 0.034, brass, Fx.chrome);
        k.box(d * 5.155, 2.328, 0.494, 0.103, 2.622, 0.051, pearl, Fx.lamp);
        k.box(d * 3.19, 3.194, 0.11, 3.618, 0.081, 0.727, wood, Fx.deck);
        k.box(d * 3.19, 3.142, 0.402, 3.147, 0.037, 0.121, pearl, Fx.lamp);
      }
      k.box(0, 0.642, 2.218, 8.748, 1.267, 1.042, wood, Fx.woodgrain);
      k.box(0, 1.222, 2.192, 8.967, 0.164, 1.281, 0xe3c19b, Fx.marble);
      k.box(0, 1.089, 2.297, 8.933, 0.079, 1.097, brass, Fx.bronze);
      k.box(0, 0.971, 2.303, 8.832, 0.054, 1.031, gold, Fx.lamp);
      k.box(0, 0.206, 2.321, 8.817, 0.107, 1.021, brass, Fx.chrome);
      k.box(0, 0.603, 2.821, 4.431, 0.584, 0.137, green, Fx.lacquer);
      raisedLetters(k, "RECEPTION", 0, 0.617, 2.929, 0.313, pearl, 1.052, Fx.chrome);
      for (const d of [-1, 1]) {
        for (let j = 0; j < 8; j++) k.box(d * (2.366 + j * 0.271), 0.601, 2.802, 0.069, 0.661, 0.151, brass, Fx.bronze);
        const x = 1.892 * d;
        k.box(x, 1.336, 2.079, 0.397, 0.068, 0.316, dark, Fx.panel);
        k.post(x, 1.327, 2.072, 0.036, 0.226, brass, Fx.chrome);
        k.box(x, 1.642, 2.066, 0.701, 0.361, 0.067, green, Fx.panel, -0.189);
        k.oval(x, 1.657, 2.117, 0.075, 0.083, 0.031, gold, Fx.chrome);
      }
      k.box(6.457, 2.224, -0.033, 2.172, 4.411, 0.426, wood, Fx.deck);
      k.box(6.441, 2.248, 0.215, 1.842, 3.017, 0.112, brass, Fx.chrome);
      bayPainting(k, 6.433, 2.244, 0.286, 1.669, 2.876, 2);
    }),
  );
  g.detail(desk, back, 52, (k) => {
    keyWall(k);
    for (const d of [-1, 1]) {
      k.local(d * 1.449, 0.057, 1.382, PI + d * 0.19, () => person(k, 7313 + d, "stand", false, "agent"));
      const x = d * 3.842;
      k.post(x, 1.302, 2.283, 0.162, 0.061, brass, Fx.bronze, 12);
      k.post(x, 1.34, 2.283, 0.061, 0.479, green, Fx.lacquer, 12, 0.041);
      k.post(x, 1.76, 2.283, 0.266, 0.336, pearl, Fx.lamp, 16, 0.147);
      k.post(x, 1.761, 2.283, 0.274, 0.039, brass, Fx.chrome, 16);
      k.post(x, 2.067, 2.283, 0.169, 0.033, brass, Fx.chrome, 16);
      k.oval(x, 2.139, 2.283, 0.104, 0.106, 0.104, gold, Fx.chrome, 10, 6);
      k.box(x * 0.165, 1.335, 2.312, 0.721, 0.066, 0.413, green, Fx.lacquer, 0, d * 0.176);
      k.box(x * 0.165, 1.375, 2.312, 0.683, 0.031, 0.387, pearl, Fx.paint, 0, d * 0.176);
      k.rod([x * 0.192, 1.406, 2.198], [x * 0.189 + 0.086, 1.406, 2.492], 0.014, brass, Fx.chrome);
      pot(k, d > 0 ? 6.293 : -4.901, 0.049, 1.563, 1.528, 273 + d, true);
    }
    k.post(0, 1.302, 2.418, 0.149, 0.07, dark, Fx.panel, 16);
    k.oval(0, 1.399, 2.418, 0.261, 0.19, 0.262, gold, Fx.chrome, 16, 7);
    k.post(0, 1.474, 2.418, 0.023, 0.061, brass, Fx.chrome, 7);
    k.post(0, 1.526, 2.418, 0.059, 0.019, gold, Fx.chrome, 12);
  });
  return watch(g);
}

export function liftDoors(k: Kit, name: string) {
  k.box(0, 2.192, -0.141, 4.667, 4.418, 0.481, green, Fx.lacquer);
  k.box(0, 1.676, 0.127, 3.375, 3.316, 0.138, dark, Fx.panel);
  k.box(0, 0.098, 0.18, 3.507, 0.11, 0.299, brass, Fx.bronze);
  for (const d of [-1, 1]) {
    k.box(d * 0.687, 1.631, 0.206, 1.348, 2.911, 0.134, brass, Fx.bronze);
    k.box(d * 0.687, 1.622, 0.283, 1.141, 2.684, 0.022, green, Fx.lacquer);
    k.box(d * 0.701, 1.626, 0.307, 1.076, 2.629, 0.032, 0xb2783d, Fx.panel);
    k.box(d * 1.618, 1.793, 0.198, 0.277, 3.571, 0.281, wood, Fx.woodgrain);
    k.box(d * 1.62, 1.783, 0.354, 0.174, 3.451, 0.04, gold, Fx.chrome);
    k.box(d * 1.941, 2.977, 0.161, 0.071, 2.143, 0.121, gold, Fx.lamp);
    for (let j = 0; j < 4; j++) {
      k.rod([d * (0.222 + j * 0.264), 1.016, 0.327], [d * 0.222, 2.161 - j * 0.22, 0.327], 0.02, gold, Fx.chrome, 6);
      k.rod([d * (0.222 + j * 0.264), 2.189, 0.327], [d * 0.222, 0.998 + j * 0.22, 0.327], 0.02, gold, Fx.chrome, 6);
    }
  }
  k.box(0, 3.311, 0.263, 3.324, 0.251, 0.112, brass, Fx.chrome);
  k.box(0, 3.85, 0.222, 4.563, 0.816, 0.323, dark, Fx.panel);
  raisedLetters(k, name, 0, 3.85, 0.448, 0.368, pearl, 1.044, Fx.lamp);
  k.box(1.962, 1.441, 0.117, 0.219, 0.533, 0.156, brass, Fx.chrome);
  for (const d of [-1, 1]) {
    k.rod(
      [1.96, 1.437 + d * 0.114, 0.19],
      [1.96, 1.437 + d * 0.114, 0.257],
      0.061,
      d < 0 ? dark : gold,
      d < 0 ? Fx.chrome : Fx.neon,
      12,
    );
    k.box(0, 3.854 + d * 0.338, 0.401, 4.423, 0.038, 0.041, gold, Fx.chrome);
  }
}
function waitingRoom(g: PrismHall) {
  const u = 18.484,
    v = -11.463;
  g.solid(u, v, 1.122, 5.018, 4.357);
  g.draw((k) =>
    k.local(u, 0, v, -PI / 2, () => {
      k.box(-0.789, 2.229, -0.436, 13.387, 4.483, 0.237, olive, Fx.panel);
      liftDoors(k, "ROOF LIFT");
      for (const [x, w] of [
        [-4.857, 4.917],
        [4.009, 3.231],
      ]) {
        k.box(x, 2.215, -0.253, w, 4.417, 0.241, wood, Fx.deck);
        for (const d of [-1, 1]) {
          k.box(x + d * (w * 0.5 - 0.119), 2.22, -0.107, 0.084, 4.479, 0.084, brass, Fx.chrome);
          k.box(x, 2.489 + d * 1.235, -0.092, w - 0.463, 0.069, 0.094, brass, Fx.chrome);
        }
        k.box(x, 2.546, -0.038, w - 0.596, 2.138, 0.131, dark, Fx.lacquer);
        bayPainting(k, x, 2.55, 0.042, w - 0.747, 1.991, x < 0 ? 0 : 1);
        k.box(x, 3.702, 0.09, w - 0.783, 0.096, 0.273, pearl, Fx.lamp);
      }
      const a = 3.947;
      k.box(a, 0.351, 0.528, 2.628, 0.606, 1.034, green, Fx.lacquer);
      k.box(a, 0.521, 0.41, 2.616, 0.278, 1.276, ruby, Fx.rubber);
      k.box(a, 0.986, 0.021, 2.642, 0.903, 0.342, ruby, Fx.rubber, -0.119);
      k.box(a, 0.201, 0.505, 2.689, 0.073, 1.213, brass, Fx.chrome);
      for (const d of [-1, 1]) {
        k.box(a + 1.262 * d, 0.714, 0.622, 0.179, 0.47, 0.961, ruby, Fx.rubber);
        k.box(a + 1.262 * d, 0.812, 0.597, 0.203, 0.173, 1.04, wood, Fx.lacquer);
        k.box(a + d * 0.947, 0.895, 0.468, 0.391, 0.426, 0.211, orange, Fx.brocade, -0.111, 0, -0.209 * d);
      }
    }),
  );
  g.detail(
    u,
    v,
    46,
    (k) => {
      k.local(3.844, -0.125, 0.576, PI - 0.18, () => reader(k, 7864));
      valise(k, 4.516, 0.045, 1.308, 2);
      valise(k, 4.516, 0.35, 1.308, 6);
    },
    -PI / 2,
  );
  g.solid(17.687, -7.47, 1.724, 2.897, 1.553);
  g.solid(17.456, -14.953, 1.314, 1.602, 1.786);
  g.detail(17.456, -14.981, 71, (k) => pot(k, 0, 0.042, 0, 1.711, 392, true));
  g.solid(7.271, -7.29, 1.797, 1.163, 2.347);
  g.detail(7.271, -7.29, 75, cart);
  g.guest(8.653, -7.164, 1.163, 12846);
  g.guest(8.373, -14.972, 0.15, 71293);
  g.guest(14.906, -14.567, 0.543, 18412);
}

function rotunda(g: PrismHall) {
  const x = 11.63,
    z = -11.46;
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.flat(0, 0.062, -0.109, 5.429, 10.762, ruby, Fx.rubber);
      for (const d of [-1, 1]) {
        k.flat(d * 2.597, 0.068, 0, 0.084, 10.543, gold, Fx.bronze);
        k.flat(d * 2.437, 0.071, 0, 0.057, 10.543, gold, Fx.bronze);
      }
      for (const [r, y, c] of [
        [3.516, 0.077, dark],
        [3.427, 0.082, brass],
        [3.372, 0.085, green],
        [3.148, 0.089, brass],
        [3.078, 0.092, green],
        [2.41, 0.095, brass],
        [2.343, 0.098, green],
      ]) {
        k.post(0, y - 0.032, 0, r, 0.032, c, Fx.rubber, 56);
      }
      for (let i = 0; i < 32; i++) {
        const a = (TAU * i) / 32;
        k.local(0, 0, 0, a, () => {
          k.flat(0, 0.106, 2.983, 0.071, 0.184, pearl, Fx.bronze);
          if (i % 2) return;
          const r = i % 4 ? 1.533 : i % 8 ? 2.497 : 2.839;
          const p: V = [0, 0.106, r];
          k.tri([-0.183, 0.106, 0.548], p, [0, 0.106, 0], gold, Fx.bronze);
          k.tri([0, 0.106, 0], p, [0.183, 0.106, 0.548], pearl);
        });
      }
      k.post(0, 0.098, 0, 0.34, 0.018, brass, Fx.chrome, 20);
      k.post(0, 0.113, 0, 0.25, 0.013, ruby, Fx.rubber, 20);
      for (const [r, y, h, c, fx] of [
        [2.763, 4.272, 0.144, wood, Fx.woodgrain],
        [2.442, 4.183, 0.12, gold, Fx.bronze],
        [2.331, 4.057, 0.141, green, Fx.panel],
        [1.741, 3.982, 0.131, gold, Fx.chrome],
        [1.639, 3.881, 0.146, pearl, Fx.lamp],
      ]) {
        k.post(0, y, 0, r, h, c, fx, 48);
      }
      k.post(0, 3.315, 0, 0.11, 0.572, gold, Fx.chrome, 14);
      k.oval(0, 3.113, 0, 0.791, 0.656, 0.799, pearl, Fx.lamp, 14, 9);
    }),
  );
  g.detail(x, z, 64, (k) => {
    for (let j = 0; j < 3; j++) {
      const r = 1.533 - j * 0.419,
        y = 3.716 - j * 0.221;
      const n = 36 - j * 8;
      const pt = (i: number, h: number): V => [r * sin((TAU * i) / n), h, r * cos((TAU * i) / n)];
      for (let i = 0; i < n; i++) {
        k.rod(pt(i, y), pt(i + 1, y), 0.057, brass, Fx.chrome, 8, 0.057, false);
        k.rod(pt(i, y), pt(i, 3.971), 0.013, gold, Fx.chrome, 6);
        k.rod(pt(i, y - 0.01), pt(i, y - 0.211), 0.071, i % 2 ? pearl : gold, Fx.lamp, 6, 0.108);
        k.rod(pt(i, y - 0.21), pt(i, y - 0.447 + (i % 2) * 0.119), 0.109, i % 2 ? gold : pearl, Fx.lamp, 6, 0.014);
      }
    }
  });
  g.lamp(x, z, 9.777, 0xffb84f, 0.326);
  g.pendant((k, i, j) => {
    if (i === 4 || j === 2) {
      k.post(0, 1.013, 0, 0.256, 0.196, brass, Fx.chrome, 14);
      k.post(0, 0.967, 0, 0.203, 0.057, pearl, Fx.lamp, 14);
      return;
    }
    if (j === 1 && i > 0 && i < 4) return;
    k.post(0, 0.602, 0, 0.018, 0.611, brass, Fx.chrome, 6);
    k.post(0, 0.597, 0, 0.149, 0.113, brass, Fx.chrome, 11);
    k.oval(0, 0.428, 0, 0.44, 0.417, 0.44, pearl, Fx.lamp, 12, 7);
    k.post(0, 0.223, 0, 0.098, 0.061, gold, Fx.chrome, 10);
  });
}
export function coastHotel(g: PrismHall) {
  const update = reception(g);
  waitingRoom(g);
  rotunda(g);
  g.path(11.63, -2.301, 11.63, -14.991, 3.254);
  g.path(2.301, -11.463, 16.927, -11.463, 3.738);
  g.s.flush(217);
  return update;
}

function portico(k: Kit) {
  k.box(0, 4.854, 4.917, 10.716, 0.493, 9.294, green, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0, 4.686 + d * 0.124, 5.866, 10.844, 0.077, 7.512, gold, Fx.chrome);
    k.box(0, 4.663 + d * 0.198, 6.234, 10.871, 0.021, 6.764, pearl, Fx.lamp);
    k.box(d * 4.59, 4.307, 6.086, 0.472, 0.357, 6.744, jade, Fx.panel);
    k.box(d * 4.59, 4.126, 6.086, 0.486, 0.042, 6.744, brass, Fx.chrome);
    for (const z of [2.781, 8.957]) {
      const x = d * 4.59;
      k.post(x, 0, z, 0.254, 4.353, green, Fx.marble, 12);
      for (const y of [0.061, 0.601, 3.643, 3.943, 4.126]) {
        const r = y < 0.09 || y > 3.89 ? 0.419 : 0.318;
        k.post(x, y, z, r, 0.143, brass, Fx.chrome, 12);
      }
      k.post(x, 0.193, z, 0.329, 0.413, green, Fx.lacquer, 12);
      k.post(x, 3.776, z, 0.317, 0.162, pearl, Fx.lamp, 12);
      for (let j = 0; j < 8; j++)
        k.local(x, 0, z, (j * PI) / 4, () => k.box(0, 2.19, 0.247, 0.043, 2.903, 0.046, gold, Fx.chrome));
      for (const sign of [-1, 1]) {
        const arc = (a: number): V => [x + sign * (0.959 - 0.773 * cos(a)), 3.314 + 0.882 * sin(a), z];
        for (let i = 0; i < 7; i++) k.rod(arc((PI * i) / 14), arc((PI * (i + 1)) / 14), 0.055, brass, Fx.chrome, 7);
      }
    }
    k.local(d * 5.35, 4.895, 5.706, (d * PI) / 2, () => {
      k.box(0, 0, 0, 7.887, 0.961, 0.197, green, Fx.panel);
      raisedLetters(k, "COAST", 0, 0, 0.113, 0.547, gold, 0.98, Fx.lamp);
      for (const sign of [-1, 1]) {
        k.box(sign * 2.636, 0.018, 0.111, 1.997, 0.081, 0.055, brass, Fx.chrome);
        k.box(0, sign * 0.435, 0.038, 7.938, 0.083, 0.201, gold, Fx.chrome);
      }
    });
  }
  k.box(0, 4.807, 9.614, 10.927, 1.472, 0.338, green, Fx.panel);
  k.box(0, 4.792, 9.804, 9.743, 1.079, 0.069, olive, Fx.marble);
  raisedLetters(k, "COAST HOTEL", 0, 4.836, 9.857, 0.739, pearl, 0.959, Fx.lamp);
  for (const d of [-1, 1]) {
    k.box(0, 4.807 + d * 0.669, 9.636, 11.04, 0.106, 0.455, brass, Fx.chrome);
    k.box(0, 4.808 + d * 0.615, 9.827, 10.983, 0.057, 0.103, gold, Fx.lamp);
    for (let j = 0; j < 3; j++)
      k.box(d * (4.933 + 0.143 * j), 4.808, 9.847, 0.066, 0.972 - 0.186 * j, 0.081, gold, Fx.chrome);
    k.box(d * 4.41, 4.806, 9.865, 0.397, 0.397, 0.067, gold, Fx.lamp, 0, 0, PI / 4);
  }
  for (let i = -7; i <= 7; i++) {
    k.box(i * 0.542, 4.426, 6.104, 0.098, 0.115, 7.132, brass, Fx.chrome);
    for (let j = 0; j < 9; j++) {
      if (Math.abs(i) <= 3 && j >= 2 && j <= 5) continue;
      k.post(i * 0.542, 4.253, 3.103 + j * 0.766, 0.094, 0.134, gold, Fx.lamp, 7);
    }
  }
  for (const [r, y, c] of [
    [1.806, 4.364, green],
    [1.426, 4.246, brass],
    [1.173, 4.171, pearl],
    [0.871, 4.126, brass],
    [0.521, 4.02, gold],
  ])
    k.post(0, y, 5.863, r, 0.131, c, c === pearl ? Fx.lamp : Fx.chrome, 28);
  for (let i = 0; i < 21; i++)
    k.local(0, 0, 5.863, (TAU * i) / 21, () => {
      k.post(0, 3.848, 1.308, 0.034, 0.427, brass, Fx.chrome, 6);
      k.oval(0, 3.773, 1.311, 0.169, 0.291, 0.176, pearl, Fx.lamp, 7, 5);
    });
  k.oval(0, 3.935, 5.864, 0.926, 0.866, 0.923, gold, Fx.lamp, 14, 8);
}
export function forecourt(g: Grounds) {
  const { x, z } = hotelDoor;
  g.detail(x, z, 154, portico);
  for (const d of [-1, 1]) {
    for (const u of [2.781, 8.957]) g.solid(x + d * 4.59, z + u, 0.722, 0.722, 4.336);
    g.detail(x + d * 5.844, z + 8.868, 93, (k) => pot(k, 0, 0.034, 0, 1.742, d + 413, true));
    g.solid(x + d * 5.844, z + 8.868, 0.909, 0.938, 1.77);
    g.lamp(x + d * 3.677, z + 6.57, 9.348, gold, 0.427);
  }
  g.detail(x, z, 101, (k) => {
    for (const d of [-1, 1]) {
      const w = halfWidth - passageAxis * d - unitWidth * 0.5;
      const step = w / Math.round(w / 2.682);
      for (let j = 0; j < 2; j++) {
        const u = d * (unitWidth * 0.5 + step * (j + 0.5));
        k.box(u, 2.118, 0.189, step - 0.086, 3.839, 0.081, green, Fx.marble);
        k.box(u, 2.16, 0.248, step - 0.392, 2.933, 0.061, brass, Fx.chrome);
        if (!j) {
          k.box(u, 2.16, 0.281, step - 0.497, 2.81, 0.036, olive, Fx.panel);
          k.front(u, 2.206, 0.304, step - 0.683, 0.997, 0xffffff, Fx.directory + 9);
          for (const sign of [-1, 1])
            for (let i = -2; i <= 2; i++)
              k.box(u + i * 0.248, 2.17 + sign * 0.935, 0.313, 0.127, 0.127, 0.019, gold, Fx.chrome, 0, 0, PI / 4);
        } else bayPainting(k, u, 2.174, 0.286, step - 0.538, 2.806, d > 0 ? 1 : 0);
        k.box(u, 3.818, 0.262, step - 0.561, 0.109, 0.285, brass, Fx.chrome);
        k.box(u, 3.759, 0.329, step - 0.718, 0.043, 0.17, pearl, Fx.lamp);
      }
    }
  });
  g.detail(x + 6.61, z + 2.155, 86, cart, 0.119);
  g.solid(x + 6.61, z + 2.155, 1.827, 1.236, 2.14);
  g.guest(x + 5.338, z + 1.783, -1.213);
  g.guest(x - 5.713, z + 2.139, -1.99);
  g.guest(x - 6.819, z + 2.517, 1.633);
}
