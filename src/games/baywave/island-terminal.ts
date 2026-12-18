import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { islandAir, TAU } from "./map";
import { cream, iron, type Scenery } from "./scenery";
import { terminalSeat, tickets, routeChart } from "./air-waiting";
import { medallion } from "./air-lounge";
import { raisedLetters } from "./raised-letters";
import { valise } from "./apron";
import { person } from "./citizens";

const petrol = 0x0d6164,
  sea = 0x18aba2,
  navy = 0x143552,
  amber = 0xf4b449,
  glow = 0xffda87,
  cherry = 0xef452d;
const { PI, cos, sin } = Math;
const core = 6.376,
  radius = 6.174;
function capsule(k: Kit, y: number, h: number, r: number, c: number, fx = Fx.lacquer, a = core) {
  k.box(0, y + h * 0.5, 0, a * 2, h, r * 2, c, fx);
  for (const d of [-1, 1])
    k.local(a * d, y, 0, d === 1 ? 0 : PI, () => {
      const p = (i: number, u = 0): V => [r * sin((PI * i) / 18), u, r * cos((PI * i) / 18)];
      for (let i = 0; i < 18; i++) {
        k.quad(p(i), p(i + 1), p(i + 1, h), p(i, h), c, fx);
        k.tri([0, h, 0], p(i, h), p(i + 1, h), c, fx);
        k.tri([0, 0, 0], p(i + 1), p(i), c, fx);
      }
    });
}
function roof(k: Kit) {
  capsule(k, 4.817, 0.266, radius - 0.031, cream, Fx.limestone);
  capsule(k, 5.083, 0.134, radius + 0.093, glow, Fx.lamp);
  capsule(k, 5.217, 0.79, radius + 0.095, petrol);
  capsule(k, 6.007, 0.163, radius + 0.193, amber, Fx.bronze);
  capsule(k, 6.17, 0.293, radius + 0.209, cream);
  capsule(k, 6.461, 0.374, radius - 1.123, sea);
  capsule(k, 6.832, 0.138, radius - 1.011, navy);
  capsule(k, 6.966, 0.231, radius - 1.067, cream);
  capsule(k, 7.197, 0.079, radius - 1.374, glow, Fx.lamp);
  capsule(k, 7.275, 0.074, radius - 1.345, petrol);
  for (const d of [-1, 1]) {
    k.local(0, 5.631, (radius + 0.159) * d, d === 1 ? 0 : PI, () => {
      k.box(0, 0, 0, 10.921, 1.832, 0.456, cream, Fx.lacquer);
      k.box(0, 0, 0.179, 10.644, 1.594, 0.213, navy, Fx.panel);
      raisedLetters(k, "ISLAND AIR", 0, 0, 0.371, 0.92, glow, 1.079, Fx.lamp);
      k.box(0, -0.968, 0, 10.417, 0.124, 0.332, amber, Fx.chrome);
      for (const a of [-1, 1]) k.box(a * 5.139, 0, 0.283, 0.074, 1.141, 0.123, cherry, Fx.neon);
      k.local(0, -0.643, -0.326, PI, () => {
        k.box(0, -0.29, 0, 5.026, 1.051, 0.219, petrol);
        raisedLetters(k, d > 0 ? "HELIPORT" : "AIR PARK", 0, -0.285, 0.142, 0.509, cream, 1.069, Fx.lamp);
      });
    });
    for (let j = -2; j <= 2; j++) {
      k.local(core * d, 0, 0, d * PI * 0.5 + j * 0.224, () => {
        k.box(0, 5.604, radius + 0.111, 0.892, 0.114, 0.132, glow, Fx.lamp);
        k.box(0, 4.834, radius - 1.824, 1.157, 0.109, 2.756, amber, Fx.chrome);
        k.box(0, 4.777, radius - 1.806, 0.881, 0.084, 2.373, glow, Fx.lamp);
      });
    }
    k.local(d * (core + radius + 0.218), 5.8, 0, (d * PI) / 2, () => medallion(k, 1.154));
  }
  k.post(0, 4.542, 0, 2.571, 0.278, petrol, Fx.panel, 32, 2.77);
  k.post(0, 4.427, 0, 2.437, 0.116, glow, Fx.lamp, 32);
  k.post(0, 4.257, 0, 1.91, 0.171, amber, Fx.chrome, 32);
  k.post(0, 4.169, 0, 1.742, 0.099, cream, Fx.lamp, 32);
  for (const d of [-1, 1]) k.box(0, 4.713, 3.773 * d, 10.975, 0.188, 0.357, glow, Fx.lamp);
}
function lookout(k: Kit) {
  for (const [y, h, r, r2, c, fx] of [
    [7.302, 0.582, 4.434, 4.146, navy, Fx.panel],
    [7.884, 0.081, 4.121, 4.121, glow, Fx.lamp],
    [7.965, 0.403, 4.422, 4.681, cream, Fx.lacquer],
    [8.368, 0.208, 4.707, 4.707, amber, Fx.chrome],
    [8.576, 2.386, 3.742, 4.211, 0x387499, Fx.glass],
    [10.962, 0.277, 4.444, 4.655, petrol, Fx.lacquer],
    [11.239, 0.147, 4.642, 4.642, glow, Fx.lamp],
    [11.386, 0.236, 4.836, 4.761, cream, Fx.lacquer],
    [11.622, 0.724, 4.687, 2.693, sea, Fx.panel],
    [12.346, 0.292, 2.706, 2.698, navy, Fx.lacquer],
    [12.638, 0.319, 2.711, 1.789, amber, Fx.chrome],
    [12.957, 0.454, 1.236, 0.671, navy, Fx.lacquer],
  ])
    k.post(0, y, 0, r, h, c, fx, 24, r2);
  for (let j = 0; j < 24; j++) {
    const a = (j * TAU) / 24;
    k.rod(
      [sin(a) * 3.743, 8.527, cos(a) * 3.743],
      [sin(a) * 4.263, 11.139, cos(a) * 4.263],
      0.094,
      j % 3 ? cream : navy,
      Fx.panel,
      7,
    );
    k.post(4.471 * sin(a), 8.532, 4.471 * cos(a), 0.036, 0.714, iron, Fx.chrome, 6);
    k.rod(
      [4.471 * sin(a), 9.211, 4.471 * cos(a)],
      [4.471 * sin(a + TAU / 24), 9.211, 4.471 * cos(a + TAU / 24)],
      0.044,
      cherry,
      Fx.lacquer,
      6,
    );
  }
  k.post(0, 13.391, 0, 0.159, 2.611, amber, Fx.chrome, 9, 0.103);
  k.post(0, 13.499, 0, 0.614, 0.355, cherry, Fx.neon, 12, 0.511);
  k.oval(0, 13.886, 0, 1.11, 0.358, 1.121, petrol, Fx.lacquer, 12, 6);
  for (let i = 0; i < 4; i++) {
    k.local(0, 0, 0, i * PI * 0.5, () => {
      k.rod([0, 14.341, 0], [0, 14.341, 2.637], 0.058, navy, Fx.chrome, 7);
      k.oval(0, 14.348, 2.627, 0.274, 0.267, 0.298, glow, Fx.neon);
      raisedLetters(k, ["S", "E", "N", "W"][i], 0, 14.793, 2.423, 0.629, navy);
      k.local(0, 14.792, 2.357, PI, () => raisedLetters(k, ["S", "E", "N", "W"][i], 0, 0, 0.054, 0.629, navy));
    });
  }
}
function vane(g: Grounds) {
  const k = new Kit();
  k.oval(0, 0, 0, 0.724, 0.773, 4.909, cherry, Fx.lacquer, 13, 9);
  k.oval(0, 0.259, -0.006, 0.706, 0.826, 1.688, navy, Fx.lacquer, 12, 8);
  k.oval(0, 0, -0.356, 5.586, 0.227, 1.074, amber, Fx.chrome, 16, 7, 0, 0, 0, 0.637);
  k.oval(0, 0, 1.833, 2.097, 0.164, 0.853, amber, Fx.chrome, 12, 6, 0, 0, 0, 0.722);
  k.oval(0, 0.436, 1.941, 0.213, 1.397, 0.864, cherry, Fx.lacquer, 10, 7, 0.234);
  k.oval(0, 0.019, -2.277, 0.614, 0.587, 0.716, glow, Fx.lamp, 10, 7);
  for (const d of [-1, 1]) k.oval(2.577 * d, 0, -0.358, 0.283, 0.259, 0.533, d > 0 ? 0x42ffff : cherry, Fx.lamp, 8, 5);
  const model = g.s.view.mesh(k);
  model.position.set(g.x, 15.987, g.z);
  return (t: number) => {
    model.visible = model.position.distanceToSquared(g.s.view.camera.position) < 327 ** 2;
    if (model.visible) model.rotation.y = 1.461 + 0.664 * sin(0.328 * t) + 0.217 * cos(t * 0.979);
  };
}

function pillars(g: Grounds, x: number, z: number) {
  g.draw((k) => {
    k.post(x, 0.009, z, 0.561, 0.357, navy, Fx.marble, 12);
    k.post(x, 0.349, z, 0.581, 0.152, amber, Fx.chrome, 12);
    k.post(x, 0.501, z, 0.499, 0.734, petrol, Fx.lacquer, 12, 0.418);
    k.post(x, 1.235, z, 0.443, 0.173, glow, Fx.lamp, 12, 0.411);
    k.post(x, 1.399, z, 0.407, 2.846, cream, Fx.limestone, 12, 0.361);
    k.post(x, 4.245, z, 0.364, 0.217, sea, Fx.lacquer, 12, 0.512);
    k.post(x, 4.462, z, 0.516, 0.361, amber, Fx.bronze, 12, 0.79);
    for (const d of [-1, 1]) k.box(x, 2.844, z + d * 0.387, 0.101, 2.898, 0.087, petrol, Fx.lacquer);
  });
  g.solid(x, z, 1.019, 1.039, 4.798);
}
function lobby(g: Grounds) {
  g.draw((k) => {
    capsule(k, -0.319, 0.376, radius, 0xdca46a, Fx.marble);
    capsule(k, 0.061, 0.009, radius - 0.186, petrol, Fx.marble);
    capsule(k, 0.071, 0.007, radius - 0.551, 0xe4d3a4, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(d * 1.803, 0.082, 0, 0.207, radius * 2, petrol);
      k.flat(0, 0.083, d * 1.743, (core + radius) * 2 - 0.47, 0.162, petrol);
    }
    k.post(0, 0.079, 0, 2.965, 0.007, navy, Fx.marble, 40);
    k.post(0, 0.086, 0, 2.719, 0.007, amber, Fx.marble, 40);
    k.post(0, 0.093, 0, 2.487, 0.008, petrol, Fx.marble, 40);
    k.flat(0, 0.107, 0, 2.177, 0.492, cream);
    for (const d of [-1, 1]) {
      k.flat(d * 0.931, 0.109, 0, 0.472, 2.68, cream);
      for (let j = 0; j < 3; j++) k.flat(3.081 * d, 0.113, (j - 1) * 0.391, 2.131 - 0.49 * j, 0.206, amber);
    }
  });
  for (const d of [-1, 1]) {
    for (const v of [-1, 1]) {
      pillars(g, 10.283 * d, 3.171 * v);
      pillars(g, 4.017 * d, 5.496 * v);
    }
    g.lamp(d * 6.11, 0, 10.908, glow, 0.662);
  }
  g.lamp(0, 0, 9.333, ivory, 0.435);
}
function checkIn(g: Grounds) {
  const x = -6.716,
    z = -2.886;
  g.draw((k) => {
    k.local(x, 0.031, z, 0, () => tickets(k, "ISLAND"));
    k.local(x, 0, -5.139, 0, () => routeChart(k));
    k.local(x, 0, -5.328, PI, () => {
      k.front(0, 2.144, 0, 4.308, 2.487, cream, Fx.directory + 12);
    });
  });
  g.solid(x, z, 4.218, 1.171, 1.413);
  g.solid(x, -5.139, 4.453, 0.491, 3.531);
  g.detail(x + 0.367, -4.061, 117, (k) => k.local(0, 0.078, 0, PI, () => person(k, 4148, "stand", false, "agent")));
  g.solid(x + 0.367, -4.061, 0.538, 0.548, 1.762);
  g.guest(x + 1.121, -1.771, 0.217, 0.078);
  g.detail(x - 0.907, -1.874, 84, (k) => valise(k, 0, 0.077, 0, 0));
  g.solid(x - 0.907, -1.874, 0.531, 0.452, 0.396);
}
const ivory = 0xfff3cb;
function seats(g: Grounds, x: number, z: number, facing: number, id: number) {
  const a = facing === 1 ? 0 : PI;
  for (let j = -1; j <= 1; j++) {
    const u = x + j * 1.183;
    g.detail(u, z, 93, (k) => k.local(0, 0.047, 0, 0, () => terminalSeat(k, j + id + 3)), a);
    if (j === 1 - id || (j === 1 && id === 2)) g.sitter(u, z, a, 0.784);
    g.solid(u, z, 1.126, 1.077, 1.503);
    g.draw((k) => {
      k.post(u, 0.071, z, 0.144, 0.341, iron, Fx.chrome, 7);
      k.post(u, 0.078, z, 0.29, 0.121, navy, Fx.panel, 9, 0.186);
    });
  }
  g.draw((k) => k.box(x, 0.423, z, 3.489, 0.173, 0.347, navy, Fx.chrome));
  const u = x + (x > 0 ? 2.134 : -2.134);
  g.detail(
    u,
    z,
    93,
    (k) => {
      valise(k, 0, 0.073, 0, id * 2 + 1);
      valise(k, 0.041, 0.378, 0, id * 2 + 2);
    },
    a,
  );
  g.solid(u, z, 0.731, 0.484, 0.687);
}
export function islandTerminal(s: Scenery) {
  const g = new Grounds(s, islandAir.x, islandAir.z);
  g.draw(roof);
  g.draw(lookout);
  lobby(g);
  checkIn(g);
  seats(g, -6.296, 3.421, 1, 1);
  seats(g, 6.296, 3.421, 1, 0);
  seats(g, 6.296, -3.421, 1, 2);
  g.guest(3.681, -2.552, -1.396, 0.079);
  g.guest(-4.019, 3.232, -1.014, 0.079);
  g.finish(628);
  return vane(g);
}
