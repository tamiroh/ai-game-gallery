import { campfire, campHut } from "./coast-walk";
import { campFlags, campLamp, boxSeat } from "./camp-canvas";
import { campColors } from "./camp-colors";
import { campGrove } from "./camp-grove";
import { fireflies } from "./fireflies";
import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx, type Kit, pick, tone } from "./kit";
import { dice, TAU } from "./map";
import type { Scenery } from "./scenery";
import { wildflowers } from "./landscape";

const { PI, cos, sin } = Math;
const { wood, midnight, cedar, steel, white, pine, cherry, ochre, lemon } = campColors;
function ring(k: Kit) {
  const r = dice(814649);
  k.post(0, 0.008, 0, 1.495, 0.052, 0x916954, Fx.sand, 32);
  k.post(0, 0.03, 0, 1.073, 0.039, 0x3d3031, Fx.rubble, 22);
  k.post(0, 0.068, 0, 0.696, 0.016, 0x972e1a, Fx.lamp, 22);
  for (let j = 0; j < 18; j++) {
    const a = (TAU * j) / 18;
    k.oval(
      0.999 * sin(a),
      0.151,
      0.999 * cos(a),
      0.374,
      0.273 + 0.144 * r(),
      0.451,
      pick(r, [0x8e6e5b, 0x907b6d, 0x635450, 0x84777a]),
      Fx.basalt,
      8,
      6,
      r() * 0.28,
      a,
      r() * 0.437,
      0.683,
    );
  }
  for (let i = 0; i < 48; i++) {
    const t = TAU * r(),
      u = r() * 0.822;
    k.oval(
      u * sin(t),
      0.115,
      u * cos(t),
      0.168,
      0.132,
      0.184,
      i % 3 ? 0x492826 : 0xff6335,
      i % 3 ? Fx.basalt : Fx.lamp,
      7,
      4,
      t,
      0,
      u,
    );
  }
  for (let i = 0; i < 7; i++) {
    const a = (TAU * i) / 7;
    k.local(0, 0, 0, a, () => {
      k.rod([0.113, 0.223, 0.796], [0.039, 0.583, -0.217], 0.099, i % 2 ? 0x613322 : 0x8e4e34, Fx.bark, 8, 0.081);
      k.rod([0.113, 0.222, 0.794], [0.121, 0.215, 0.816], 0.089, 0xd2975b, Fx.woodgrain, 9);
      k.rod([0.088, 0.506, -0.162], [0.057, 0.58, -0.267], 0.087, 0xfd4a22, Fx.lamp, 8);
      k.rod([0.054, 0.41, 0.346], [0.072, 0.636, -0.082], 0.016, 0xff6f27, Fx.lamp, 5);
    });
  }
}

function chocolate(k: Kit, seed: number) {
  person(k, seed, "seated");
  k.rod([0.244, 1.206, -0.307], [0.081, 1.009, -1.692], 0.019, wood, Fx.woodgrain, 6, 0.011);
  for (let i = 0; i < 2; i++) {
    const z = -1.453 - i * 0.119;
    k.rod([0.109, 1.045, z], [0.094, 1.031, z - 0.104], 0.072, i ? 0xfadea8 : white, Fx.paint, 10);
    k.rod([0.097, 1.031, z - 0.104], [0.098, 1.028, z - 0.112], 0.064, 0xe7b672, Fx.paint, 10);
  }
  k.post(-0.236, 1.102, -0.485, 0.091, 0.173, cherry, Fx.lacquer, 12, 0.098);
  k.post(-0.236, 1.259, -0.485, 0.1, 0.022, white, Fx.porcelain, 12);
  k.post(-0.236, 1.276, -0.485, 0.083, 0.009, wood, Fx.paint, 12);
}
function rest(g: Grounds, d: number) {
  const x = 2.143 * d;
  g.draw((k) => {
    k.rod([x, 0.319, -1.291], [x, 0.319, 1.291], 0.283, cedar, Fx.bark, 13);
    k.box(x, 0.551, 0, 0.507, 0.091, 2.672, 0xb97644, Fx.woodgrain);
    for (const sign of [-1, 1]) {
      k.post(x, 0, sign * 0.762, 0.336, 0.236, wood, Fx.bark, 12);
      k.rod([x, 0.322, 1.286 * sign], [x, 0.322, 1.314 * sign], 0.228, 0xcf9864, Fx.woodgrain, 12);
    }
  });
  g.solid(x, 0, 0.692, 2.652, 0.622);
  g.solid(x - d * 0.271, d * 0.134, 0.874, 0.639, 1.69);
  g.detail(x, d * 0.134, 89, (k) => k.local(0, -0.194, 0, 0, () => chocolate(k, d === 1 ? 842 : 357)), d * PI * 0.5);
  g.detail(x, d * -0.97, 91, (k) => campLamp(k, 0, 0.602, 0, d === 1 ? pine : cherry));
}
export function campsite(s: Scenery) {
  const g = new Grounds(s, campfire.x, campfire.z);
  g.draw(ring);
  g.solid(0, 0, 1.866, 1.861, 0.996);
  g.lamp(0, 0, 7.331, 0xff7433, 0.421);
  g.draw((k) => {
    k.post(0, 0.013, 0, 3.732, 0.018, 0xba9263, Fx.sand, 42);
    for (let j = 0; j < 8; j++) {
      const a = PI * j * 0.25;
      k.local(0, 0, 0, a, () => k.flat(0, 0.035, 3.491, 0.197, 0.387, 0xf7cb8a, Fx.marking));
    }
  });
  for (const d of [-1, 1]) {
    rest(g, d);
    const x = 6.211 * d,
      z = 4.792;
    g.draw((k) => {
      k.post(x, 0.017, z, 0.127, 4.432, cedar, Fx.woodgrain, 9, 0.086);
      k.post(x, 0.017, z, 0.176, 0.613, steel, Fx.chrome, 8);
      k.post(x, 0.609, z, 0.137, 0.119, lemon, Fx.lamp, 9);
      k.post(x, 4.322, z, 0.111, 0.244, cherry, Fx.lacquer, 10, 0.031);
      const u = d * campHut.half,
        v = campHut.z - campfire.z + campHut.depth;
      campFlags(k, [u, 3.452, v], [x, 4.271, z], 0.775, d + 1);
      campFlags(k, [u, 3.243, v], [x, 4.079, z], 0.791, 2, true);
    });
    g.lamp(x, z, 8.81, 0xffcd79, 0.639);
    g.solid(x, z, 0.327, 0.33, 4.541);
    wildflowers(s, g.x + x, g.z + z, 0.966, 881 + d * 327, 1.49);
    g.detail(
      x - d * 0.884,
      2.763,
      87,
      (k) => {
        boxSeat(k, d > 0 ? pine : midnight);
        if (d < 0) campLamp(k, -0.097, 0.616, 0, cherry);
        for (let j = 0; j < 3; j++) {
          k.post(-0.222 + j * 0.222, 0.621, -0.156, 0.062, 0.131, white, Fx.paint, 9);
          k.post(-0.222 + j * 0.222, 0.739, -0.156, 0.064, 0.019, tone(ochre, 1 - 0.127 * j), Fx.lacquer, 9);
        }
      },
      0.19 * d,
    );
    g.solid(x - d * 0.884, 2.763, 0.893, 0.844, 0.764);
  }
  g.draw((k) => campFlags(k, [-6.211, 4.267, 4.792], [6.211, 4.267, 4.792], 0.667, 1, true));
  g.finish(514);
  const grill = campGrove(s);
  const glow = fireflies(s);
  return () => {
    glow();
    grill();
  };
}
