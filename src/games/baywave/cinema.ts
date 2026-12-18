import * as T from "three";
import { airMail } from "./air-mail";
import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx, Kit } from "./kit";
import { walkway } from "./landscape";
import { cinemaCourt, dice, TAU } from "./map";
import { strings } from "./quayside";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
import { badge } from "./signs";

const { PI, sin, cos } = Math;
const navy = 0x222344,
  blue = 0x37575f,
  ink = 0x292633,
  red = 0xbc2c47,
  gold = 0xffbf3c;
const chrome = 0xb7ada0,
  cream = 0xfef1c6,
  teal = 0x10958e,
  wood = 0xad6542,
  warm = 0xffd58c;
const front = cinemaCourt.screen;
const w = 24,
  h = (w * 9) / 16,
  level = h * 0.5 + 2.837;

function star(k: Kit, x: number, y: number, z: number, r: number) {
  for (let j = 0; j < 5; j++) {
    const a = (TAU * j) / 5;
    k.tri(
      [x + sin(a) * r, y + cos(a) * r, z],
      [x + sin(a + 2.514) * r * 0.828, y + cos(a + 2.514) * r * 0.828, z],
      [x + sin(a - 2.514) * r * 0.828, y + cos(a - 2.514) * r * 0.828, z],
      warm,
      Fx.lamp,
    );
  }
}

function marquee(g: Grounds) {
  g.draw((k) =>
    k.local(0, 0, front, 0, () => {
      k.box(0, level, -0.522, 25.228, 14.682, 0.909, navy, Fx.panel);
      k.front(0, level, -0.052, w, h, 0x222943, Fx.panel);
      for (const side of [-1, 1]) {
        k.box(0, level + side * 7.234, -0.028, 27.933, 0.179, 0.153, chrome, Fx.chrome);
        k.box(0, level + side * 7.055, -0.041, 25.429, 0.073, 0.177, gold, Fx.lamp);
        const x = side * 12.941;
        k.box(x, 8.477, -0.449, 1.379, 16.998, 1.525, red, Fx.panel);
        k.box(x, 8.572, 0.311, 0.821, 16.838, 0.18, navy);
        for (const sign of [-1, 1]) k.box(x + sign * 0.503, 8.619, 0.481, 0.091, 16.78, 0.128, gold, Fx.lamp);
        for (let j = 0; j < 19; j++) k.oval(x, 1.041 + j * 0.837, 0.435, 0.298, 0.297, 0.21, warm, Fx.lamp, 6, 4);
        const p = side * 10.392;
        k.box(p, 1.213, -0.482, 3.655, 2.434, 1.054, navy, Fx.panel);
        for (const u of [-1, 1]) {
          k.rod([p + u * 0.877, 1.094, 0.036], [p + u * 0.877, 1.094, 0.212], 0.783, blue, Fx.chrome, 15);
          k.rod([p + u * 0.877, 1.094, 0.211], [p + u * 0.877, 1.094, 0.174], 0.654, ink, Fx.rubber, 15, 0.412);
          k.oval(p + u * 0.877, 1.094, 0.173, 0.538, 0.538, 0.257, chrome, Fx.chrome, 10, 6);
        }
        k.box(x, 17.248, -0.354, 1.842, 1.387, 1.93, red);
        k.box(x, 17.959, -0.354, 1.733, 0.117, 1.721, gold, Fx.lamp);
        star(k, x, 17.235, 0.643, 0.661);
      }
      k.box(0, 17.704, -0.39, 24.628, 1.715, 1.261, navy, Fx.panel);
      k.box(0, 18.541, -0.39, 24.674, 0.133, 1.438, red);
      raisedLetters(k, "STARLIGHT  CINEMA", 0, 17.702, 0.333, 1.071, cream, 1.19, Fx.lamp);
      for (const d of [-1, 1]) star(k, 11.323 * d, 17.681, 0.294, 0.628);
      k.box(0, 1.207, -0.42, 17.209, 2.414, 1.136, red, Fx.siding);
      k.box(0, 1.164, 0.217, 16.873, 1.907, 0.18, navy);
      raisedLetters(k, "OPEN AIR", 0, 1.182, 0.391, 0.847, cream, 1.28, Fx.lamp);
      for (const x of [-6.94, 6.94]) badge(k, x, 1.18, 0.328, 3.416, 1.554, 21);
    }),
  );
  g.structure(0, front - 0.317, 27.223, 1.595, 17.998);
  for (const x of [-10.51, 0, 10.51]) g.lamp(x, front + 2.81, 15.554, 0xffba83, 0.921);
}
function screen(s: Scenery, g: Grounds) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 432;
  const projection = airMail(canvas);
  const film = new T.CanvasTexture(canvas);
  film.minFilter = T.LinearFilter;
  film.generateMipmaps = false;
  const material = new T.MeshBasicMaterial({ map: film });
  const surface = new T.Mesh(new T.PlaneGeometry(w, h), material);
  surface.position.set(g.x, level, g.z + front);
  s.view.scene.add(surface);
  let tick = 0,
    last = -1;
  surface.onBeforeRender = () => {
    if (tick === last) return;
    projection(tick / 24);
    film.needsUpdate = true;
    last = tick;
  };
  return {
    tick(time: number) {
      const distance = surface.position.distanceTo(s.view.camera.position);
      surface.visible = distance < 248;
      if (!surface.visible) return;
      const step = distance < 74 ? (s.view.low ? 2 : 1) : distance < 131 ? 4 : 24;
      tick = Math.floor((time * 24) / step) * step;
      material.color.setScalar(0.779 + 0.021 * sin(tick * 4.319));
    },
    dispose() {
      film.dispose();
    },
  };
}

function popcorn(k: Kit) {
  k.post(0, 0, 0, 0.094, 0.223, red, Fx.paint, 12, 0.15);
  k.post(0, 0.151, 0, 0.14, 0.027, cream, Fx.paint, 12, 0.145);
  k.post(0, 0.222, 0, 0.154, 0.025, cream, Fx.paint, 12);
  for (let j = 0; j < 14; j++) {
    const q = j * 2.398,
      r = 0.032 * Math.sqrt(j);
    k.oval(
      r * cos(q),
      0.281 - 0.343 * r,
      r * sin(q),
      0.071,
      0.088,
      0.087,
      j % 3 ? 0xffdb7f : cream,
      Fx.paint,
      5,
      3,
      0,
      q,
    );
  }
}
function chair(k: Kit, tint: number, seed: number, seated: boolean) {
  for (const d of [-1, 1]) {
    k.rod([0.323 * d, 0.046, -0.371], [0.323 * d, 0.962, 0.303], 0.046, wood, Fx.woodgrain, 7);
    k.rod([0.323 * d, 0.046, 0.31], [0.323 * d, 0.746, -0.312], 0.046, wood, Fx.woodgrain, 7);
    k.rod([0.323 * d, 0.531, 0.176], [0.323 * d, 1.176, 0.289], 0.043, wood, Fx.woodgrain, 7);
    k.box(d * 0.323, 0.744, -0.044, 0.104, 0.066, 0.651, wood, Fx.woodgrain);
  }
  k.box(0, 0.517, -0.078, 0.628, 0.068, 0.693, tint);
  k.box(0, 0.988, 0.26, 0.724, 0.364, 0.052, tint, Fx.paint, 0.135);
  for (const y of [0.864, 1.116]) k.box(0, y, 0.294 + (y - 0.988) * 0.14, 0.643, 0.022, 0.012, cream);
  if (seated) {
    k.local(0, -0.213, 0, 0, () => person(k, seed, "seated"));
    if (seed % 3 === 1) k.local(0.134, 0.773, -0.343, 0, () => popcorn(k));
    else k.post(-0.214, 0.743, -0.432, 0.067, 0.236, seed % 2 === 0 ? teal : red, Fx.chrome, 9, 0.089);
  }
}
function audience(g: Grounds) {
  const rng = dice(218078);
  for (let i = 0; i < 6; i++)
    for (const side of [-1, 1]) {
      const z = -6.41 + i * 3.127;
      const tint = [red, teal, 0xd67838][Math.floor(i / 2)];
      for (let j = 0; j < 2; j++) {
        const x = (5.571 + 6.234 * j + i * 0.152) * side;
        const angle = side * (j ? 0.29 : 0.112);
        const n = 3;
        const seats = Array.from({ length: n }, () => rng() < 0.419);
        g.detail(
          x,
          z,
          97,
          (k) => {
            for (let seat = 0; seat < n; seat++)
              k.local((seat - 1) * 1.136, 0, 0, 0, () =>
                chair(k, tint, 510 + i * 12 + (side + 1) * 3 + 3 * j + seat, seats[seat]),
              );
          },
          angle,
        );
        for (let seat = 0; seat < n; seat++) {
          const u = (seat - 1) * 1.136;
          const q = seats[seat];
          g.solid(
            x + u * cos(angle),
            z - u * sin(angle) - (q ? 0.157 : 0),
            0.793,
            q ? 1.051 : 0.739,
            q ? 1.533 : 1.187,
          );
        }
      }
    }
}
function projectionist(g: Grounds) {
  const x = -10.47,
    z = 17.238;
  const angle = Math.atan2(x, z - front);
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.box(0, 0.573, 0, 3.39, 1.226, 2.249, blue, Fx.panel);
      k.box(0, 1.202, 0, 3.503, 0.134, 2.321, wood, Fx.deck);
      for (const d of [-1, 1]) {
        k.box(0, 0.613, d * 1.131, 3.328, 0.847, 0.047, navy);
        k.local(0, 0.608, d * 1.194, d > 0 ? 0 : PI, () => badge(k, 0, 0, 0, 2.048, 0.801, 21));
      }
      k.post(0, 1.204, 0, 0.218, 0.983, ink, Fx.chrome);
      k.box(0, 2.194, 0, 0.902, 0.886, 1.651, ink, Fx.panel);
      k.rod([0, 2.237, -0.631], [0, 2.363, -1.194], 0.226, chrome, Fx.chrome, 16, 0.317);
      k.rod([0, 2.363, -1.194], [0, 2.382, -1.271], 0.278, warm, Fx.lamp, 16);
      for (const d of [-1, 1]) {
        k.rod([0, 2.359, 0.313 * d], [0, 3.198, 0.911 * d], 0.072, chrome, Fx.chrome, 6);
        for (let j = -3; j <= 3; j++) k.box(0.457 * d, 2.234, j * 0.141, 0.037, 0.416, 0.042, chrome);
        const n = d < 0 ? 2 : 3;
        for (let j = 0; j < n; j++) {
          k.post(d * 1.116, 1.264 + 0.158 * j, -0.394, 0.467, 0.143, chrome, Fx.chrome, 13);
          k.post(d * 1.116, 1.349 + 0.158 * j, -0.394, 0.47, 0.041, red, Fx.chrome, 13);
        }
      }
    }),
  );
  g.solid(x, z, 3.613, 2.672, 2.647);
  g.lamp(x, z, 9.63, 0xffca84, 0.644);
  g.guest(x + 0.592, z + 1.697, angle);
  const camera = new T.Group();
  g.s.view.scene.add(camera);
  camera.position.set(x + g.x, 0, z + g.z);
  camera.rotation.y = angle;
  const rolls = [-1, 1].map((side) => {
    const k = new Kit();
    k.rod([-0.146, 0, 0], [0.146, 0, 0], 0.667, navy, Fx.panel, 22);
    k.rod([-0.188, 0, 0], [0.188, 0, 0], 0.131, gold, Fx.chrome, 12);
    for (const d of [-1, 1])
      for (let i = 0; i < 24; i++) {
        const a = (i * TAU) / 24,
          b = ((i + 1) * TAU) / 24,
          u = 0.174 * d;
        k.rod(
          [u, 0.752 * cos(a), 0.752 * sin(a)],
          [u, 0.752 * cos(b), 0.752 * sin(b)],
          0.062,
          chrome,
          Fx.chrome,
          6,
          0.062,
          false,
        );
        if (i % 4 === 0)
          k.rod([u, 0, 0], [u, 0.719 * cos(a), 0.719 * sin(a)], 0.061, chrome, Fx.chrome, 6, 0.053, false);
      }
    const m = g.s.view.mesh(k, camera);
    m.position.set(0, 3.198, side * 0.911);
    return m;
  });
  return (time: number) => {
    camera.visible = camera.position.distanceTo(g.s.view.camera.position) < 142;
    if (!camera.visible) return;
    rolls[0].rotation.x = time * 2.937;
    rolls[1].rotation.x = time * 3.118;
  };
}

function counter(g: Grounds) {
  const x = 14.27,
    z = 18.037;
  g.draw((k) =>
    k.local(x, 0, z, PI, () => {
      k.box(0, 0.738, 0, 5.391, 0.983, 1.773, red, Fx.siding);
      k.box(0, 1.184, 0, 5.636, 0.164, 2.034, cream);
      k.box(0, 2.939, 0, 6.053, 0.224, 2.693, red, Fx.panel);
      for (const d of [-1, 1]) {
        k.box(0, 3.317, d * 0.696, 6.163, 0.16, 1.621, red, Fx.panel, 0.402 * d);
        k.box(0, 3.561, d * 0.18, 6.247, 0.122, 0.51, cream, Fx.panel, 0.403 * d);
        k.box(0, 2.812, d * 1.324, 6.165, 0.303, 0.167, gold);
        k.box(0, 2.774, d * 1.397, 6.002, 0.092, 0.091, warm, Fx.lamp);
        k.box(d * 2.612, 2.028, 0, 0.117, 1.891, 1.672, red);
        k.local(0, 3.79, d * 1.222, d > 0 ? 0 : PI, () => {
          k.box(0, 0, 0, 5.367, 1.232, 0.239, navy);
          raisedLetters(k, "POPCORN", 0, 0, 0.129, 0.624, cream, 1.091, Fx.lamp);
        });
        for (const m of [-1, 1]) {
          k.rod([m * 1.892, 0.43, d * 0.811], [m * 1.892, 0.43, d * 1.009], 0.423, ink, Fx.rubber, 14);
          k.rod([m * 1.892, 0.43, d * 1.002], [m * 1.892, 0.43, d * 1.063], 0.291, gold, Fx.chrome, 11);
        }
      }
      badge(k, 0, 0.688, 0.903, 2.044, 0.809, 18);
      k.box(-1.362, 2.563, 0, 2.128, 0.117, 1.731, red, Fx.panel);
      k.box(-1.362, 2.496, 0, 2.091, 0.069, 1.72, warm, Fx.lamp);
      k.post(-1.412, 1.838, -0.196, 0.437, 0.298, chrome, Fx.chrome, 14, 0.579);
      k.post(-1.412, 2.127, -0.196, 0.592, 0.091, ink, Fx.panel, 14, 0.241);
      k.post(-1.412, 2.134, -0.196, 0.083, 0.413, chrome, Fx.chrome, 8);
      for (const j of [-1, 1]) k.post(-0.384, 1.234, 0.712 * j, 0.058, 1.362, gold, Fx.chrome);
    }),
  );
  g.solid(x, z, 5.711, 2.089, 3.216);
  g.lamp(x, z, 10.678, 0xffbd67, 0.732);
  g.guest(x - 0.913, z + 1.573, 0);
  g.guest(x + 0.428, z - 1.644, PI - 0.384);
  g.detail(
    x,
    z,
    76,
    (k) => {
      const rng = dice(2333);
      for (let i = 0; i < 144; i++) {
        const u = rng() * 1.762 - 0.881;
        k.oval(
          -1.378 + u,
          1.308 + 0.281 * rng() * (1 - 0.811 * Math.abs(u)),
          rng() * 1.423 - 0.7,
          0.171,
          0.146,
          0.179,
          i % 3 ? warm : cream,
          Fx.porcelain,
          5,
          3,
          i * 0.117,
          i,
        );
      }
      for (let j = 0; j < 6; j++) k.local(0.404 + j * 0.361, 1.274, 0.791, 0, () => popcorn(k));
    },
    PI,
  );
}
function court(g: Grounds) {
  const s = g.s;
  g.draw((k) => {
    k.flat(0, 0.011, -3.267, 40.19, 40.433, 0xdcb176, Fx.tile);
    k.flat(0, 0.016, -3.267, 36.797, 37.771, 0x9c6248, Fx.deck);
    k.flat(0, 0.022, -3.267, 5.191, 37.761, 0xa13440, Fx.silk);
    for (const side of [-1, 1]) {
      for (const u of [2.333, 2.449]) k.flat(u * side, 0.027, -3.267, 0.051, 37.769, cream);
      const pos = [-18.991, -4.317, 9.417, 21.833];
      for (let j = 0; j < pos.length; j++) {
        const x = 16.556 * side,
          z = pos[j];
        k.post(x, 0, z, 0.148, 6.741, blue, Fx.panel, 8, 0.077);
        k.post(x, 0, z, 0.269, 0.713, navy, Fx.panel, 8, 0.203);
        k.post(x, 6.521, z, 0.132, 0.22, gold, Fx.chrome, 9);
        k.oval(x, 6.872, z, 0.568, 0.582, 0.568, cream, Fx.lamp);
        if (j) strings(k, { x, z: pos[j - 1] }, { x, z }, 6.453, 1.436, 0xf96a55);
      }
    }
    strings(k, { x: -16.556, z: 21.833 }, { x: 16.556, z: 21.833 }, 6.454, 1.792, warm, true);
  });
  for (const sign of [-1, 1]) {
    for (const z of [-18.991, -4.317, 9.417, 21.833]) {
      g.solid(16.556 * sign, z, 0.358, 0.358, 6.991);
      g.lamp(16.556 * sign, z, 10.07, warm, 0.638);
    }
    for (const z of [-8.13, 2.42]) {
      g.planter(sign * 17.561, z, 1.775, 4.645, 0x9e705f, true);
      g.seat(sign * 15.921, z, (-sign * PI) / 2);
    }
    g.board(sign * 8.126, 23.371, 18, 0, 3.233, navy);
  }
  walkway(
    s,
    [
      [420.111, -473.26],
      [419.871, -453.61],
      [418.9, -446.613],
      [417.61, -430.77],
      [417.76, -410.7],
      [415, -398.67],
    ],
    4.438,
    Fx.tile,
    0xd69472,
    0.031,
  );
  walkway(
    s,
    [
      [469.111, -473.23],
      [465.331, -457.222],
      [464.391, -450.46],
      [464.439, -420.19],
      [465.36, -404.761],
      [470.616, -401.71],
    ],
    4.699,
    Fx.tile,
    0xd69472,
    0.033,
  );
  walkway(
    s,
    [
      [383.21, -409.1],
      [406.353, -409.89],
      [417.76, -410.7],
      [440.5, -410.72],
      [458.291, -410.74],
      [465, -405.77],
    ],
    4.073,
    Fx.cobble,
    0xdd9b68,
    0.041,
  );
  walkway(
    s,
    [
      [417.7, -436.771],
      [465, -436.771],
    ],
    3.946,
    Fx.tile,
    0xd19982,
    0.043,
  );
  walkway(
    s,
    [
      [440.5, -436.75],
      [440.5, -422.5],
      [440.501, -410.65],
      [441.188, -401.676],
      [446.227, -389.173],
      [446.557, -371.614],
    ],
    3.624,
    Fx.tile,
    0x9a3544,
    0.051,
  );
  s.flush(466);
  for (const d of [-1, 1]) {
    for (const z of [-17.94, -7.773, 6.84, 22.867]) g.tree(19.468 * d, z, 7.743, z < 0 ? 1 : 4);
    for (const z of [-35.774, -25.82, -16.139, -8.513, 3.534, 9.338, 27.74])
      g.tree(28.165 * d, z, 9.441, z > 0 ? 4 : 2);
    g.post(19.67 * d, -0.613, navy);
    g.post(19.39 * d, 18.417, navy);
  }
  g.board(-48.34, 9.181, 18, 0, 4.712, navy);
  g.tree(-53.211, 8.663, 8.871, 4);
  g.tree(-42.882, 8.677, 7.616, 4);
  g.guest(-14.537, 16.139, -0.323);
  g.guest(-15.677, 16.572, -0.221);
  g.guest(9.191, 18.303, -0.717);
  g.guest(9.291, 16.769, -2.772);
}
export function cinema(s: Scenery) {
  const g = new Grounds(s, cinemaCourt.x, cinemaCourt.z);
  court(g);
  marquee(g);
  audience(g);
  counter(g);
  const movie = screen(s, g);
  const reels = projectionist(g);
  g.finish(388);
  return {
    tick(time: number) {
      movie.tick(time);
      reels(time);
    },
    dispose: movie.dispose,
  };
}
