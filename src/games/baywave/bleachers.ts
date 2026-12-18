import { Kit, Fx, type V } from "./kit";
import { TAU, smooth } from "./map";
import { gameTime, period } from "./hoop-drill";
import { raisedLetters } from "./raised-letters";
import { person } from "./citizens";
import { rack } from "./court-kit";
import type { Grounds } from "./grounds";

const { PI, cos, sin } = Math;
const navy = 0x182540,
  iron = 0x455363,
  blue = 0x2251a9,
  red = 0xe8382a;
const yellow = 0xffb447,
  pearl = 0xfff0cf,
  smoke = 0x85929d;
const areaZ = -16.948;

function structure(k: Kit, home: boolean) {
  const club = home ? red : blue;
  const logo = home ? "PEARL" : "VISITORS";
  for (let j = 0; j < 3; j++) {
    const y = j * 0.479,
      z = 1.212 - 1.145 * j;
    k.box(0, y + 0.033, z, 9.614, 0.147, 1.195, iron, Fx.panel);
    k.box(0, y + 0.073, z, 9.64, 0.071, 1.209, j > 0 ? 0xb6825b : 0xbaa080, Fx.deck);
    if (j) k.box(0, y - 0.156, z + 0.524, 9.623, 0.481, 0.127, navy, Fx.panel);
    k.box(0, y + 0.503, z - 0.182, 9.312, 0.196, 0.547, j === 1 ? navy : club, Fx.lacquer);
    k.box(0, y + 0.526, z + 0.094, 9.28, 0.046, 0.039, pearl, Fx.paint);
    for (let i = -2; i <= 2; i++) {
      const x = i * 2.138;
      k.box(x, y + 0.254, z - 0.194, 0.148, 0.387, 0.483, smoke, Fx.chrome);
    }
    k.box(0, y + 0.104, z + 0.529, 9.587, 0.024, 0.113, yellow, Fx.paint);
  }
  for (const d of [-1, 1]) {
    k.box(4.787 * d, 0.62, -0.946, 0.124, 1.24, 1.577, club, Fx.panel);
    k.box(4.782 * d, 0.311, 0.125, 0.123, 0.621, 1.358, club, Fx.panel);
    k.rod([4.72 * d, 1.147, 1.792], [4.72 * d, 2.156, -1.213], 0.059, navy, Fx.chrome, 8);
    k.rod([4.72 * d, 2.152, -1.219], [4.72 * d, 2.151, -1.769], 0.059, navy, Fx.chrome, 8);
    for (let j = 0; j < 3; j++)
      k.post(d * 4.72, j * 0.466, 1.633 - j * 1.194, 0.063, 1.174 - 0.066 * j, navy, Fx.chrome, 8);
    k.post(4.72 * d, 0.171, -1.743, 0.069, 2.036, navy, Fx.chrome, 9);
  }
  k.box(0, 1.192, -1.783, 9.713, 2.329, 0.141, navy, Fx.siding);
  k.box(0, 2.368, -1.771, 9.834, 0.094, 0.173, smoke, Fx.chrome);
  k.local(0, 1.176, -1.878, PI, () => {
    k.box(0, 0, 0, 9.417, 1.769, 0.062, club, Fx.satin);
    for (const d of [-1, 1]) {
      k.box(d * 4.706, 0, 0.022, 0.089, 1.876, 0.053, yellow, Fx.paint);
      k.box(0, d * 0.891, 0.033, 9.521, 0.058, 0.056, yellow, Fx.paint);
      for (let i = -1; i <= 1; i++)
        k.box(d * (3.614 + i * 0.483), 0, 0.041, 0.228, 1.207, 0.077, pearl, Fx.satin, 0, 0, 0.288 * d);
    }
    raisedLetters(k, logo, 0, 0, 0.117, home ? 0.823 : 0.666, pearl, 1.036, Fx.lamp);
  });
}

function fanFlag(k: Kit, c: number, d: number) {
  k.post(0, -0.157, 0, 0.019, 0.987, navy, Fx.chrome, 6);
  k.oval(0, 0.839, 0, 0.073, 0.073, 0.073, yellow, Fx.chrome, 7, 5);
  const a: V = [0, 0.812, 0],
    b: V = [0, 0.531, 0],
    end: V = [d * 0.54, 0.719, 0.11];
  k.tri(a, b, end, c, Fx.satin);
  k.tri(end, b, a, c, Fx.satin);
  k.rod(a, end, 0.015, yellow, Fx.satin, 6);
  k.rod(b, end, 0.015, yellow, Fx.satin, 6);
  for (const pos of [0.109, 0.187])
    k.box(d * pos, 0.688, 0.203 * pos, 0.036, 0.142, 0.023, pearl, Fx.satin, 0, -0.201 * d, -0.333);
}

function stand(g: Grounds, home: boolean) {
  const x = home ? -9.331 : 9.331;
  g.draw((k) => k.local(x, 0, areaZ, 0, () => structure(k, home)));
  g.solid(x, areaZ, 9.626, 3.678, 2.336);
  g.lamp(x, areaZ + 1.021, 10.397, 0xffd492, 0.448);
  const people = home
    ? [
        [0, -3],
        [0, -2],
        [0, 0],
        [0, 3],
        [1, -2],
        [1, 1],
        [1, 2],
        [2, -3],
        [2, -1],
        [2, 2],
        [2, 3],
      ]
    : [
        [0, -2],
        [0, 2],
        [0, 3],
        [1, -3],
        [1, -1],
        [1, 0],
        [1, 2],
        [2, -2],
        [2, 0],
      ];
  const seats = people.map(([row, id], index) => ({
    u: id * 1.244,
    high: 0.601 + 0.479 * row - 0.786,
    v: 1.028 - 1.145 * row,
    angle: PI + 0.091 * sin(3.971 * index) + (home ? 0.373 : -0.127),
    person: (home ? 53264 : 82362) + 313 * index,
  }));
  const range = 84;
  const crowd = g.detail(x, areaZ, range, (k) => {
    for (const q of seats) {
      k.local(q.u, q.high, q.v, q.angle, () => person(k, q.person, "seated"));
    }
  });
  const group = g.s.view;
  const flags = [1, 4, 6, 8].map((idx, i) => {
    const d = i % 2 ? 1 : -1;
    const k = new Kit(),
      p = seats[idx];
    fanFlag(k, home ? red : blue, d);
    const flag = group.mesh(k);
    flag.name = "Pearl pennant";
    flag.position.set(
      g.x + x + p.u + 0.228 * d * cos(p.angle) - 0.463 * sin(p.angle),
      p.high + 1.174,
      g.z + areaZ + p.v - 0.463 * cos(p.angle) - 0.228 * d * sin(p.angle),
    );
    flag.rotation.y = p.angle;
    flag.rotation.order = "YXZ";
    return flag;
  });
  return (u: number, wet: number) => {
    const eye = group.camera.position;
    const nearby = (eye.x - x - g.x) ** 2 + (eye.z - g.z - areaZ) ** 2 < (range * (group.low ? 0.78 : 1)) ** 2;
    const show = nearby && !!crowd.mesh && wet < 0.773;
    if (crowd.mesh) crowd.mesh.visible = show;
    flags.forEach((m, i) => {
      m.visible = show;
      if (!show) return;
      const phase = u - i * 0.081;
      const cheer = smooth(3.611, 4.113, phase) * smooth(5.977, 5.256, phase);
      const breeze = sin((TAU * phase * 2) / period + i);
      m.rotation.x = -0.396 + 0.279 * cheer + 0.041 * breeze;
      m.rotation.z = (i % 2 ? 1 : -1) * (0.031 + 0.051 * breeze + 0.316 * cheer * sin(phase * 14.133 + i));
    });
  };
}

export function sidelines(g: Grounds) {
  const redEnd = stand(g, true),
    blueEnd = stand(g, false);
  const seed = g.s.courts.find((p) => p.x === g.x && p.z === g.z)?.seed ?? 0;
  g.detail(16.286, -15.859, 76, rack);
  g.solid(16.286, -15.859, 1.92, 0.566, 1.402);
  return (t: number, wet: number) => {
    const u = gameTime(t, seed) % period;
    redEnd(u, wet);
    blueEnd(u, wet);
  };
}
