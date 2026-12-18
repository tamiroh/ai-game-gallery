import * as T from "three";
import { festivalGuest } from "./dance";
import { prepareCounter } from "./festival-food";
import { Fx, Kit, tone } from "./kit";
import { person } from "./life";
import { dice } from "./map";
import { cream, lantern, wood, type Scenery } from "./scenery";
import { stallIcon } from "./stall-icons";
import { booths, dishes, hot, Menu, stallFront } from "./summer-menu";
import { Vapour } from "./steam";

const { cos, sin, PI } = Math;
const paper = 0xffffdb,
  night = 0x28223d,
  gold = 0xffac32,
  red = 0xd32d25;
const colors = [0xf08617, 0x187cbd, 0xb3225a, 0xc33124, 0xb65021, 0x04827e, 0x353772, 0xe95192];
function label(k: Kit, t: Menu, x: number, y: number, z: number, w: number, h: number) {
  k.front(x, y, z, w, h, paper, Fx.island + 17 + (t % 4), 1, 0.476, 0, t < 4 ? 0.512 : 0.012);
}
function valance(k: Kit, t: Menu, c: number) {
  const second = t % 3 === 0 ? night : t % 3 === 1 ? cream : gold;
  for (let i = -5; i <= 5; i++) {
    const use = Math.abs(i) === 4 || (i + t) % 3 === 0;
    const col = use ? second : c;
    k.box(i * 0.498, 2.322, 1.656, 0.469, 0.487, 0.062, col, Fx.silk);
    k.front(i * 0.498, 2.128, 1.691, 0.443, 0.029, cream);
    k.box(i * 0.498, 2.263, 1.694, 0.134, 0.134, 0.018, use ? c : cream, Fx.paint, 0, 0, 0.785);
  }
  for (const d of [-1, 1]) {
    k.box(0, 2.883, d * 0.812, 5.887, 0.151, 1.939, c, Fx.paint, d * 0.354);
    for (const side of [-1, 1]) {
      k.box(side * 2.521, 2.959, d * 0.831, 0.27, 0.067, 1.953, cream, Fx.paint, d * 0.354);
      k.box(side * 2.283, 2.961, d * 0.837, 0.069, 0.063, 1.956, second, Fx.paint, d * 0.354);
      k.box(side * 2.407, 2.731, d * 0.543, 0.092, 0.107, 2.171, wood, Fx.woodgrain, d * 0.354);
    }
    k.post(d * 2.424, 0.021, -0.951, 0.083, 2.781, wood, Fx.woodgrain);
    k.post(d * 2.424, 0.021, 1.152, 0.083, 2.781, wood, Fx.woodgrain);
    k.box(d * 2.417, 0.731, 0.024, 0.101, 0.131, 2.069, wood, Fx.woodgrain);
    k.box(d * 2.416, 2.157, 0.05, 0.096, 0.111, 2.211, wood, Fx.woodgrain);
    k.box(d * 2.417, 1.86, -0.682, 0.119, 0.873, 0.104, wood, Fx.woodgrain, 0.846);
    lantern(k, d * 2.398, 2.133, 1.723, hot(t) ? 0xff8525 : t === Menu.Ramune ? 0x87ffde : 0xff986f, 0.324);
  }
  k.box(0, 3.214, 0, 5.881, 0.139, 0.291, second, Fx.lacquer);
}
function stand(k: Kit, t: Menu) {
  const color = colors[t],
    post = tone(color, 0.62);
  k.box(0, 1.191, -1.048, 4.952, 2.311, 0.174, post, Fx.deck);
  k.box(0, 0.551, 0.83, 4.933, 1.061, 0.952, color, Fx.deck);
  k.box(0, 1.024, 0.808, 5.101, 0.098, 1.111, cream);
  k.box(0, 0.168, 1.318, 4.991, 0.073, 0.036, gold);
  k.box(0, 0.941, 1.318, 4.989, 0.056, 0.036, post);
  k.box(0, 0.579, 1.335, 2.681, 0.695, 0.043, night);
  label(k, t, 0, 0.579, 1.361, 2.576, 0.629);
  for (const d of [-1, 1]) {
    k.box(d * 1.871, 0.556, 1.316, 0.368, 0.372, 0.044, cream, Fx.paint, 0, 0, 0.785);
    k.box(d * 1.871, 0.556, 1.344, 0.259, 0.267, 0.028, post, Fx.lacquer, 0, 0, 0.785);
    k.box(d * 2.386, 0.516, 1.341, 0.088, 0.934, 0.05, post);
  }
  valance(k, t, color);
  k.box(0, 2.492, 1.26, 4.394, 0.114, 0.111, 0xffd395, Fx.neon);
  k.box(0, 2.917, 1.835, 4.196, 1.113, 0.107, night);
  label(k, t, 0, 2.917, 1.893, 4.084, 1.036);
  k.local(0, 0, -1.172, PI, () => {
    for (const d of [-1, 1]) {
      k.box(2.366 * d, 1.194, 0, 0.163, 2.341, 0.127, wood, Fx.woodgrain);
      k.box(1.611 * d, 0.627, 0.021, 0.129, 1.747, 0.088, wood, Fx.woodgrain, 0, 0, -d * 0.881);
    }
    for (const y of [0.185, 1.017, 2.191]) k.box(0, y, 0.095, 5.032, 0.147, 0.091, wood, Fx.woodgrain);
    k.box(0, 1.608, 0.041, 3.537, 0.966, 0.121, color, Fx.silk);
    label(k, t, 0, 1.626, 0.124, 3.451, 0.851);
  });
}
function supplies(k: Kit, t: Menu, seed: number) {
  const c = colors[t];
  k.box(0, 1.129, -0.81, 4.639, 0.083, 0.319, wood, Fx.woodgrain);
  for (const d of [-1, 1]) {
    const x = d * 1.726;
    for (let j = 0; j < 4; j++) {
      const u = x + (j - 1.5) * 0.211,
        y = 1.359 + 0.077 * ((j + seed) % 3);
      k.post(u, 1.173, -0.801, 0.081, y - 1.16, j % 2 ? gold : c, Fx.lacquer, 7);
      k.post(u, y, -0.801, 0.054, 0.072, paper, Fx.paint, 7);
      k.post(u, 1.212, -0.801, 0.084, 0.096, paper, Fx.paint, 7);
    }
    for (let j = 0; j < 3; j++) {
      const u = x + (j - 1) * 0.366;
      k.box(u, 1.923, -0.88, 0.287, 0.549, 0.039, cream);
      k.front(u, 2.121, -0.856, 0.211, 0.056, red);
      for (let i = 0; i < 3; i++) k.front(u, 2.003 - 0.097 * i, -0.856, 0.121 + 0.061 * cos(i + seed), 0.037, night);
    }
  }
  k.box(0, 1.905, -0.896, 2.155, 0.564, 0.047, night);
  label(k, t, 0, 1.905, -0.866, 2.057, 0.506);
  k.local(0, 0, -1.241, PI, () => {
    for (const d of [-1, 1]) {
      for (let j = 0; j < 2; j++) {
        const y = 1.671 + j * 0.306;
        k.box(d * 2.061, y, 0.092, 0.419, 0.302, 0.097, c, Fx.silk);
        k.rod([d * 2.057, y, 0.151], [d * 2.057, y, 0.167], 0.123, cream, Fx.paint, 10);
        k.rod([d * 2.057, y, 0.169], [d * 2.057, y, 0.187], 0.075, c, Fx.paint, 10);
      }
    }
    const s = seed % 2 ? 1 : -1;
    for (let j = 0; j < 1 + (seed % 3); j++) {
      const x = s * (1.635 - j * 1.217);
      k.box(x, 0.242, 0.311, 1.103, 0.418, 0.674, tone(c, 0.617), Fx.deck);
      for (let n = 0; n < 5; n++) {
        const u = x + 0.202 * (n - 2);
        k.post(u, 0.346, 0.332, 0.088, 0.316, n % 2 ? 0x35645b : c, Fx.lacquer, 7, 0.054);
        k.post(u, 0.639, 0.332, 0.061, 0.079, cream, Fx.paint, 7);
      }
      for (const h of [0.163, 0.36]) k.box(x, h, 0.672, 1.157, 0.164, 0.044, wood, Fx.woodgrain);
      for (const u of [-0.533, 0.533]) k.box(x + u, 0.286, 0.343, 0.066, 0.501, 0.673, 0xeb9e4a, Fx.woodgrain);
    }
  });
}
export function yatai(
  s: Scenery,
  x: number,
  z: number,
  angle: number,
  seed: number,
  t: Menu = seed % 4,
  cluster = false,
) {
  const ca = cos(angle),
    sa = sin(angle),
    side = Math.abs(sa) > 0.5;
  const r = dice(8214311 * seed);
  const seller = (r() - 0.5) * 1.816;
  const n = 1 + Math.floor(r() * 2.361);
  const dir = r() < 0.5 ? 1 : -1;
  const guests = Array.from({ length: n }, (_, i) => {
    const u = dir * ((i - (n - 1) * 0.5) * 1.02 + (n === 1 ? 0.751 : 0.263)) + 0.217 * (r() - 0.5);
    const v = 2.037 + r() * 0.673;
    return { u, v, yaw: u * 0.319 - 0.071, style: r() < 0.259 ? Math.floor(r() * 4) : -1 };
  });
  s.kit.local(x, 0, z, angle, () => stand(s.kit, t));
  s.city.solid(x, z, side ? 2.642 : 5.072, side ? 5.072 : 2.642, 3.422);
  const stock = 1 + (seed % 3);
  const offset = (seed % 2 ? -1 : 1) * (1.635 - (stock - 1) * 0.6085);
  const span = stock * 1.217;
  s.city.solid(
    x + ca * offset - 1.583 * sa,
    z - sa * offset - 1.583 * ca,
    side ? 0.681 : span,
    side ? span : 0.681,
    0.694,
  );
  s.view.lamps.lamp(x + sa * 2.228, z + ca * 2.228, 9.213, hot(t) ? 0xffb371 : 0xffce94, 1.087);
  for (const { u, v } of guests) s.city.solid(x + ca * u + sa * v, z - sa * u + ca * v, 0.521, 0.521, 1.873);
  s.detail(x, z, 67, (k) =>
    k.local(x, 0.033, z, angle, () => {
      k.local(seller, 0, -0.277, PI, () => person(k, 42671 * seed, "serve"));
      for (const [i, { u, v, yaw, style }] of guests.entries())
        k.local(u, 0, v, yaw, () => {
          if (style === -1) person(k, 42591 * seed + i * 73451, "stand");
          else festivalGuest(k, style);
        });
    }),
  );
  s.detail(x, z, 32, (k) =>
    k.local(x, 0, z, angle, () => {
      prepareCounter(k, t);
      supplies(k, t, seed);
    }),
  );
  if (!cluster) s.detail(x, z, 129, (k) => k.local(x, 0, z, angle, () => stallIcon(k, t)));
}
export function festivalStalls(s: Scenery) {
  const vapour = new Vapour();
  const spots = dishes.map(() => [] as T.Matrix4[]);
  for (const [i, b] of booths.entries()) {
    const { x, z, angle, t, seed } = b;
    yatai(s, x, z, angle, seed, t, true);
    spots[t].push(new T.Matrix4().makeRotationY(angle).setPosition(x, 0, z));
    if (hot(t)) {
      const front = stallFront(b);
      const side = Math.abs(sin(angle)) > 0.5;
      vapour.add(front.x, 1.303, front.z, 0.333, 18, side ? 0.447 : 3.483, side ? 3.483 : 0.447);
    }
    if (i % 4 === 3 || i === booths.length - 1) s.flush(374);
  }
  const k = new Kit();
  for (const [i, placements] of spots.entries()) {
    stallIcon(k, i);
    s.instances(k, placements, 178);
  }
  vapour.finish(s);
}
