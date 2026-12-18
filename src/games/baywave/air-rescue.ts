import { Beacons } from "./beacons";
import { Grounds } from "./grounds";
import { Fx, Kit } from "./kit";
import { tender, boomCheck } from "./rescue-arm";
import { TAU } from "./map";
import { iron, cream, type Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";
import { cone } from "./apron";
import { person } from "./citizens";

const { sin, cos, PI } = Math;
const lime = 0xdaef2c,
  deep = 0x1e3045,
  ink = 0x151d2a,
  salt = 0xfffde8,
  ash = 0x96a3b2,
  red = 0xe73119,
  amber = 0xff841d,
  blue = 0x214664;
const axles = [-4.163, -2.301, 3.537];
const yaw = -PI / 2;

function wheel(k: Kit, d: number, z: number, detail: boolean) {
  const cap = (x: number, size: number, span: number, c: number, fx: number, n = 16) => {
    k.rod([x * d, 0.688, z], [(x + span) * d, 0.688, z], size, c, fx, n);
  };
  if (!detail) {
    cap(0.909, 0.653, 0.607, ink, Fx.rubber, 22);
    cap(1.504, 0.411, 0.049, deep, Fx.chrome);
    cap(1.538, 0.336, 0.04, ash, Fx.chrome);
    return;
  }
  cap(1.578, 0.217, 0.033, iron, Fx.panel);
  cap(1.61, 0.128, 0.069, ash, Fx.chrome);
  for (let i = 0; i < 24; i++) {
    const a = (i * TAU) / 24;
    const x = d * 1.229;
    k.box(x, 0.689 + 0.649 * cos(a), z + 0.649 * sin(a), 0.571, 0.041, 0.074, 0x222532, Fx.rubber, a, d * 0.161);
    if (i % 3 === 0) {
      const y = 0.688 + 0.271 * cos(a),
        v = z + 0.271 * sin(a);
      k.rod([d * 1.561, y, v], [d * 1.602, y, v], 0.046, ink, Fx.rubber, 7);
    }
  }
}
function driver(k: Kit) {
  k.box(0, 1.039, 5.148, 3.072, 1.046, 1.759, lime, Fx.lacquer);
  k.box(0, 1.492, 4.039, 3.059, 0.366, 3.821, deep, Fx.lacquer);
  k.box(0, 1.626, 4.021, 3.079, 0.131, 3.88, lime, Fx.lacquer);
  k.box(0, 2.406, 3.739, 2.987, 1.528, 3.297, blue, Fx.motorGlass);
  k.box(0, 2.415, 5.408, 2.963, 1.563, 0.336, blue, Fx.motorGlass, -0.294);
  k.box(0, 3.212, 3.618, 3.16, 0.216, 3.592, lime, Fx.lacquer);
  k.box(0, 3.068, 3.586, 3.123, 0.106, 3.826, ink, Fx.chrome);
  k.box(0, 2.389, 5.61, 0.062, 1.497, 0.077, deep, Fx.rubber, -0.294);
  k.box(0, 1.711, 5.812, 3.06, 0.179, 0.288, ink, Fx.rubber);
  k.box(0, 0.743, 5.941, 3.156, 0.586, 0.457, deep, Fx.panel);
  k.box(0, 0.556, 6.084, 3.174, 0.117, 0.328, ash, Fx.chrome);
  k.box(0, 1.108, 6.013, 1.804, 0.826, 0.131, deep, Fx.rubber);
  k.box(0, 1.356, 6.099, 1.841, 0.364, 0.087, red, Fx.lacquer);
  for (const d of [-1, 1]) {
    k.box(d * 1.474, 2.371, 5.527, 0.132, 1.547, 0.171, ink, Fx.chrome, -0.294);
    k.box(d * 1.48, 2.326, 3.701, 0.123, 1.481, 0.104, deep, Fx.rubber);
    k.box(d * 1.507, 2.331, 2.118, 0.117, 1.519, 0.228, lime, Fx.lacquer);
    k.box(d * 1.486, 1.416, 4.986, 0.116, 0.627, 0.124, deep, Fx.chrome, 0.431);
    k.box(d * 1.251, 1.053, 6.016, 0.564, 0.701, 0.224, ink, Fx.rubber);
    k.box(d * 1.253, 1.329, 6.138, 0.462, 0.095, 0.061, amber, Fx.lamp);
    k.box(d * 1.251, 0.905, 6.136, 0.448, 0.073, 0.083, salt, Fx.lamp);
    k.box(1.097 * d, 3.344, 4.911, 0.85, 0.134, 0.621, ink, Fx.rubber);
    k.box(1.101 * d, 3.509, 4.927, 0.813, 0.221, 0.464, red, Fx.neon);
    k.box(1.407 * d, 1.303, 5.974, 0.198, 0.463, 0.106, lime);
    k.box(1.461 * d, 0.954, 4.683, 0.171, 0.853, 0.223, deep, Fx.rubber, -0.499);
    k.box(1.454 * d, 0.838, 2.298, 0.157, 0.922, 0.821, lime, Fx.lacquer);
    k.box(1.456 * d, 0.827, 2.475, 0.186, 0.957, 0.191, deep, Fx.rubber, 0.43);
  }
}
function cabDetail(k: Kit) {
  raisedLetters(k, "RESCUE", 0, 1.365, 6.164, 0.206, salt, 1.111, Fx.lamp);
  k.front(0, 0.964, 6.147, 0.578, 0.214, cream, Fx.plate + 5);
  for (let i = 0; i < 4; i++) k.box(0, 0.683 + 0.126 * i, 6.085, 1.676, 0.039, 0.081, iron, Fx.chrome);
  for (const d of [-1, 1]) {
    for (const x of [1.131, 1.361]) k.rod([d * x, 1.146, 6.127], [d * x, 1.146, 6.188], 0.097, 0xfff1cd, Fx.lamp, 12);
    k.rod([d * 0.27, 1.806, 5.803], [d * 0.693, 2.024, 5.735], 0.031, ink, Fx.chrome, 7);
    k.box(d * 0.686, 2.029, 5.737, 1.093, 0.051, 0.059, ink, Fx.rubber, -0.294, 0, d * 0.046);
    for (const y of [2.016, 2.876]) k.rod([d * 1.392, y, 5.462], [d * 1.895, y, 5.782], 0.037, iron, Fx.chrome, 6);
    k.box(d * 1.908, 2.432, 5.772, 0.264, 0.973, 0.181, deep, Fx.panel, 0, -d * 0.206);
    k.box(d * 1.919, 2.434, 5.694, 0.218, 0.824, 0.057, ash, Fx.chrome, 0, -d * 0.206);
    k.box(d * 1.283, 0.831, 6.241, 0.294, 0.143, 0.118, red, Fx.chrome);
    k.box(d * 1.536, 1.481, 3.715, 0.094, 0.334, 0.454, ink, Fx.chrome);
    k.box(d * 1.587, 1.494, 3.742, 0.071, 0.052, 0.318, salt, Fx.chrome);
    for (let i = 0; i < 4; i++)
      k.box((0.831 + 0.181 * i) * d, 3.511, 5.166, 0.108, 0.134, 0.024, i % 2 ? salt : 0xff3226, Fx.lamp);
  }
}

function pump(k: Kit) {
  k.box(0, 2.252, -1.777, 2.988, 1.749, 7.662, lime, Fx.lacquer);
  k.box(0, 3.143, -1.821, 3.048, 0.189, 7.818, iron, Fx.panel);
  k.box(0, 3.25, -1.816, 2.887, 0.167, 7.662, lime, Fx.lacquer);
  k.box(0, 1.461, -1.849, 3.12, 0.179, 7.722, deep, Fx.panel);
  k.box(0, 1.003, 0.122, 2.776, 1.263, 3.267, lime, Fx.lacquer);
  k.box(0, 1.211, -5.413, 2.931, 1.529, 0.971, deep, Fx.lacquer);
  k.box(0, 2.489, -5.58, 3.027, 1.419, 0.318, deep, Fx.panel);
  k.box(0, 0.549, -5.849, 3.128, 0.193, 0.452, ash, Fx.chrome);
  for (const d of [-1, 1]) {
    k.box(d * 1.458, 1.069, -4.998, 0.176, 0.86, 0.219, ink, Fx.rubber, 0.407);
    k.box(d * 1.475, 0.967, -1.384, 0.209, 0.847, 0.248, ink, Fx.rubber, -0.499);
    k.box(d * 1.462, 1.037, -3.238, 0.238, 0.767, 0.251, deep, Fx.rubber);
    k.box(d * 1.481, 0.912, 0.323, 0.204, 0.815, 2.628, deep, Fx.panel);
    k.box(d * 1.504, 0.446, 0.326, 0.309, 0.103, 2.687, ash, Fx.chrome);
    k.box(d * 1.506, 2.116, 0.314, 0.129, 1.239, 3.08, ink, Fx.rubber);
    k.box(d * 1.574, 2.067, 0.307, 0.044, 1.117, 2.833, ash, Fx.panel);
    k.box(d * 1.508, 2.273, -3.209, 0.118, 0.907, 4.076, deep, Fx.panel);
    k.box(d * 1.481, 3.084, -1.776, 0.179, 0.173, 7.621, cream, Fx.paint);
    k.box(d * 1.096, 3.382, -5.254, 0.684, 0.19, 0.537, red, Fx.neon);
    k.box(1.172 * d, 1.235, -5.926, 0.449, 0.798, 0.123, red, Fx.lamp);
    k.box(1.183 * d, 1.459, -6.012, 0.363, 0.131, 0.084, amber, Fx.lamp);
    for (const z of axles) wheel(k, d, z, false);
  }
  k.box(0, 0.891, -0.301, 1.734, 0.584, 10.338, ink, Fx.rubber);
}
function pumpDetail(k: Kit) {
  for (const d of [-1, 1]) {
    for (const z of axles) wheel(k, d, z, true);
    k.local(1.604 * d, 0.951, 0.239, (d * PI) / 2, () => {
      for (const x of [-1, 0, 1]) {
        const u = 0.714 * x;
        k.rod([u, -0.113, -0.096], [u, -0.113, 0.126], 0.229, ash, Fx.chrome, 10);
        k.rod([u, -0.113, 0.123], [u, -0.113, 0.191], 0.19, x === 1 ? amber : red, Fx.lacquer, 12);
        k.box(u, -0.119, 0.203, 0.284, 0.061, 0.077, salt, Fx.chrome, 0, 0, x * 0.73);
        k.rod([u, 0.264, -0.031], [u, 0.264, 0.061], 0.114, cream, Fx.paint, 12);
        k.rod([u, 0.265, 0.067], [u - 0.03, 0.342, 0.067], 0.016, ink, Fx.rubber, 6);
      }
    });
    k.local(1.602 * d, 2.241, -3.209, (PI / 2) * d, () => {
      raisedLetters(k, "SKYPORT", 0, 0, 0.003, 0.349, cream, 1.135, Fx.lamp);
      for (const side of [-1, 1]) {
        k.box(side * 1.718, 0, 0, 0.451, 0.561, 0.129, red, Fx.lacquer);
        raisedLetters(k, "2", side * 1.719, 0, 0.076, 0.346, salt, 1.04);
      }
    });
    for (let i = -5; i <= 5; i++) k.box(1.591 * d, 2.081 + 0.092 * i, 0.295, 0.062, 0.023, 2.844, deep, Fx.chrome);
    k.box(1.646 * d, 1.677, 0.271, 0.084, 0.096, 0.939, ash, Fx.chrome);
    for (let j = 0; j < 28; j++) {
      const z = -5.389 + 0.264 * j;
      k.box(1.549 * d, 2.811 + 0.114 * (j % 2), z, 0.026, 0.12, 0.264, red, Fx.lacquer);
      k.box(1.548 * d, 2.927 - 0.114 * (j % 2), z, 0.026, 0.12, 0.264, salt, Fx.lacquer);
    }
    for (let i = 0; i < 5; i++) {
      const z = -5.352 + i * 1.658;
      k.post(1.322 * d, 3.264, z, 0.044, 0.369, ash, Fx.chrome, 7);
    }
    k.box(1.322 * d, 3.598, -2.043, 0.081, 0.068, 6.723, ash, Fx.chrome);
    k.rod([1.07 * d, 3.358, -5.48], [1.07 * d, 3.394, 0.07], 0.117, ink, Fx.rubber, 9);
    k.rod([1.07 * d, 3.356, -5.617], [1.07 * d, 3.356, -5.318], 0.149, ash, Fx.chrome, 10);
  }
  k.local(0, 0, -5.958, PI, () => {
    k.front(0, 0.881, 0.019, 0.561, 0.256, cream, Fx.plate + 5);
    for (let i = -3; i <= 3; i++) {
      k.box(0, 2.436 + 0.146 * i, -0.123, 2.438, 0.086, 0.279, iron, Fx.chrome, 0.216);
    }
    for (const d of [-1, 1]) {
      k.box(0.6 * d, 1.483, 0.026, 1.121, 0.612, 0.068, lime, Fx.paint);
      for (let i = -1; i <= 1; i++)
        k.box(0.6 * d + i * 0.298, 1.461, 0.076, 0.146, 0.649, 0.057, red, Fx.lacquer, 0, 0, d * 0.313);
    }
  });
}

function mast(g: Grounds) {
  const { view } = g.s;
  const k = new Kit();
  k.post(0, -0.573, 0, 0.827, 0.181, iron, Fx.chrome, 13, 0.78);
  k.box(0, -0.339, 0.29, 1.183, 0.251, 1.326, deep, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0.479 * d, -0.173, 0, 0.197, 0.677, 0.977, red, Fx.lacquer);
    k.rod([0, 0, 0], [d * 0.722, 0, 0], 0.251, ash, Fx.chrome, 14);
    k.rod([d * 0.719, 0, 0], [d * 0.739, 0, 0], 0.191, ink, Fx.rubber, 10);
  }
  const stand = view.mesh(k);
  stand.position.set(g.x - tender.hinge, tender.y, g.z);
  stand.rotation.y = yaw;
  k.box(0, 0, 2.44, 0.714, 0.441, 4.971, red, Fx.lacquer);
  k.box(0, 0.224, 2.478, 0.682, 0.091, 4.973, ink, Fx.chrome);
  k.box(0, 0, 4.877, 0.856, 0.574, 0.282, ash, Fx.chrome);
  for (const d of [-1, 1]) {
    k.rod([0.443 * d, 0, 0.771], [0.443 * d, 0, 4.847], 0.082, ink, Fx.rubber, 8);
    k.box(0.361 * d, -0.016, 2.631, 0.019, 0.071, 3.972, cream, Fx.paint);
    for (let i = 0; i < 4; i++) k.box(0.409 * d, 0, 1.19 + 1.138 * i, 0.151, 0.262, 0.087, ash, Fx.chrome);
  }
  const arm = view.mesh(k, stand);
  k.box(0, 0, -2.449, 0.499, 0.326, 4.897, lime, Fx.lacquer);
  k.box(0, -0.01, -0.168, 0.682, 0.478, 0.35, red, Fx.lacquer);
  k.rod([-0.412, 0, 0], [0.412, 0, 0], 0.176, deep, Fx.rubber, 10);
  const tip = view.mesh(k, arm);
  k.post(0, 0.064, 0, 0.254, 0.422, red, Fx.lacquer, 10);
  k.rod([0, 0.503, -0.389], [0, 0.503, 0.503], 0.208, deep, Fx.chrome, 12, 0.129);
  k.rod([0, 0.503, 0.496], [0, 0.503, 0.831], 0.135, amber, Fx.lacquer, 12, 0.109);
  k.rod([0, 0.503, 0.808], [0, 0.503, 0.926], 0.112, iron, Fx.panel, 12);
  k.box(0, 0.718, 0.112, 0.268, 0.167, 0.323, cream, Fx.panel);
  k.box(0, 0.722, 0.272, 0.212, 0.144, 0.067, 0xffffff, Fx.lamp);
  const head = view.mesh(k, tip);
  const braces = [-1, 1].map((d) => {
    k.rod([0, 0, 0], [0, 0, 1.118], 0.106, iron, Fx.panel, 8);
    k.rod([0, 0, 1.029], [0, 0, 1.166], 0.142, amber, Fx.chrome, 9);
    const body = view.mesh(k, stand);
    body.position.set(0.441 * d, -0.246, 0.816);
    k.rod([0, 0, 0], [0, 0, 1], 0.065, ash, Fx.chrome, 8);
    const piston = view.mesh(k, body);
    piston.position.z = 1.071;
    return { body, piston };
  });
  return (t: number) => {
    stand.visible = view.camera.position.distanceToSquared(stand.position) < 322 ** 2;
    if (!stand.visible) return;
    const { tilt, pan, length, test } = boomCheck(t);
    stand.rotation.y = yaw + pan;
    arm.rotation.x = -tilt;
    tip.position.z = length;
    head.rotation.set(tilt, test, 0, "XYZ");
    const dz = 2.334 * cos(tilt) - 0.816,
      dy = 2.334 * sin(tilt) + 0.246;
    for (const { body, piston } of braces) {
      body.rotation.x = -Math.atan2(dy, dz);
      piston.scale.z = Math.hypot(dy, dz) - 1.07;
    }
  };
}

export function airRescue(s: Scenery) {
  const g = new Grounds(s, tender.x, tender.z);
  const bulbs = new Beacons();
  g.draw((k) => {
    k.local(0, 0, 0, yaw, () => {
      driver(k);
      pump(k);
      k.post(0, 3.317, tender.hinge, 0.941, 0.257, red, Fx.lacquer, 12);
      k.flat(0, 0.061, 0, 7.43, 17.316, 0x808187, Fx.concrete);
      for (const d of [-1, 1]) {
        k.flat(d * 3.578, 0.078, 0, 0.161, 17.151, amber, Fx.marking);
        k.flat(0, 0.078, d * 8.519, 7.293, 0.162, cream, Fx.marking);
        for (let j = -4; j <= 4; j++)
          k.local(d * 3.066, 0, j * 1.903, 0.654, () => k.flat(0, 0.086, 0, 0.191, 1.326, amber, Fx.marking));
        bulbs.add(g.x - 4.927, 3.561, g.z + 1.101 * d, 0xff3714, 0.948, d > 0 ? 1 : 10);
        bulbs.add(g.x + 5.254, 3.541, g.z + 1.092 * d, 0xff3714, 0.912, d > 0 ? 10 : 1);
      }
    });
  });
  g.detail(
    0,
    0,
    131,
    (k) => {
      cabDetail(k);
      pumpDetail(k);
    },
    yaw,
  );
  g.solid(0, 0, 12.292, 3.193, 3.471);
  g.lamp(-6.107, 0, 10.106, 0xffe289, 0.574);
  for (const d of [-1, 1]) {
    for (const x of [-8.109, 7.935]) cone(g, x, d * 3.172);
    g.lamp(4.322, d * 2.286, 10.324, 0xff7432, 0.449);
  }
  g.solid(0.531, -2.361, 0.544, 0.557, 1.857);
  g.detail(0.531, -2.361, 112, (k) => person(k, 14431, "stand", false, "crew"), PI - 0.138);
  g.finish(494);
  bulbs.install(s);
  return mast(g);
}
