import { person, reader } from "./citizens";
import { coastSite, coastTop, roofBeds, terraceBar, lounges, binoculars } from "./coast-route";
import { Kit, Fx, type V } from "./kit";
import { TAU, dice } from "./map";
import { pot } from "./architecture";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
const { PI, sin, cos } = Math;
const green = 0x19463d,
  leaf = 0x46895c,
  gold = 0xf6c057,
  orange = 0xff6a36,
  cream = 0xffedd7,
  ink = 0x182b37,
  brass = 0xc48f45,
  red = 0xd74044,
  pink = 0xff758a,
  aqua = 0x32eed9,
  blue = 0x23628a,
  maple = 0xa96332,
  oak = 0x64332a;
function stem(k: Kit, x: number, y: number, z: number, c: number) {
  k.post(x, y, z, 0.079, 0.021, cream, Fx.chrome, 11);
  k.post(x, y + 0.019, z, 0.011, 0.116, gold, Fx.chrome, 6);
  k.post(x, y + 0.111, z, 0.023, 0.142, c, Fx.lacquer, 12, 0.11);
  k.post(x, y + 0.236, z, 0.114, 0.027, cream, Fx.chrome, 14);
  k.rod([x + 0.023, y + 0.22, z + 0.038], [x + 0.089, y + 0.422, z + 0.067], 0.008, red, Fx.paint, 6);
  k.rod([x - 0.08, y + 0.259, z], [x - 0.08, y + 0.259, z + 0.033], 0.067, gold, Fx.paint, 10);
  k.oval(x + 0.031, y + 0.266, z, 0.065, 0.069, 0.065, red, Fx.lacquer, 8, 5);
}
function pergola(k: Kit) {
  const [, , w, d] = terraceBar;
  k.box(0, 3.722, 0, w + 0.624, 0.291, d + 0.811, green, Fx.panel);
  k.box(0, 3.626, 0, w + 0.674, 0.117, d + 0.874, gold, Fx.bronze);
  k.box(0, 3.835, 0, w + 0.739, 0.117, d + 0.925, oak, Fx.deck);
  k.box(0, 2.876, -2.319, w, 1.425, 0.248, oak, Fx.woodgrain);
  k.box(0, 1.032, -2.369, w, 2.195, 0.268, green, Fx.panel);
  for (const a of [-1, 1]) {
    k.box(a * (w / 2 - 0.142), 1.567, -1.817, 0.171, 3.622, 1.236, maple, Fx.deck);
    for (const b of [-1, 1]) {
      const x = a * (w / 2 - 0.197),
        z = b * (d / 2 - 0.184);
      k.box(x, 1.806, z, 0.295, 3.592, 0.292, oak, Fx.woodgrain);
      k.box(x, 0.317, z, 0.373, 0.649, 0.386, ink, Fx.panel);
      for (const y of [0.57, 3.371]) k.box(x, y, z, 0.421, 0.112, 0.414, brass, Fx.chrome);
      k.rod([x, 2.496, z], [x - a * 1.131, 3.689, z], 0.085, maple, Fx.deck, 8);
      k.rod([x, 2.496, z], [x, 3.689, z - b * 1.131], 0.085, maple, Fx.deck, 8);
      k.box(x, 1.911, z + b * 0.171, 0.073, 1.378, 0.061, gold, Fx.lamp);
    }
    k.box(0, 3.839, a * (d / 2 + 0.513), w + 0.667, 0.094, 0.113, orange, Fx.neon);
    k.box(a * (w / 2 + 0.351), 3.844, 0, 0.124, 0.088, d + 1.022, orange, Fx.neon);
    k.box(0, 3.596, a * (d / 2 + 0.449), w + 0.711, 0.055, 0.076, aqua, Fx.lamp);
  }
  k.box(0, 3.879, d * 0.5 + 0.582, 7.219, 1.316, 0.211, green, Fx.lacquer);
  k.box(0, 3.943, d * 0.5 + 0.69, 6.984, 1.229, 0.112, ink, Fx.panel);
  raisedLetters(k, "SUN DECK", 0, 3.992, d * 0.5 + 0.804, 0.617, gold, 1.067, Fx.neon);
  for (const s of [-1, 1]) {
    k.box(0, 3.931 + s * 0.557, d * 0.5 + 0.797, 6.872, 0.051, 0.074, orange, Fx.neon);
    k.box(s * 3.063, 3.921, d * 0.5 + 0.791, 0.061, 1.149, 0.091, orange, Fx.neon);
  }
  for (let j = 0; j < 9; j++) {
    const x = (j - 4) * 1.116;
    k.box(x, 3.497, 0, 0.143, 0.143, d + 0.976, maple, Fx.woodgrain);
    const y = 2.836 + 0.16 * cos(j * 1.774);
    k.post(x, y + 0.181, 0.416, 0.017, 3.481 - y, ink, Fx.chrome, 6);
    k.post(x, y, 0.416, 0.319, 0.251, j % 2 ? cream : brass, Fx.wicker, 14, 0.153);
    k.oval(x, y - 0.014, 0.416, 0.291, 0.201, 0.29, gold, Fx.lamp, 12, 7);
  }
  k.box(0, 0.546, 0.848, 7.984, 1.112, 1.216, green, Fx.panel);
  k.box(0, 1.166, 0.851, 8.214, 0.173, 1.422, maple, Fx.deck);
  k.box(0, 1.055, 0.856, 8.133, 0.061, 1.386, gold, Fx.lamp);
  k.box(0, 0.134, 0.845, 8.098, 0.098, 1.343, brass, Fx.chrome);
  for (let j = -14; j <= 14; j++) k.box(j * 0.273, 0.605, 1.486, 0.149, 0.868, 0.061, oak, Fx.woodgrain);
  for (let j = 0; j < 4; j++) {
    k.box(0, 0.629 + j * 0.628, -2.006, 8.333, 0.112, 0.566, maple, Fx.woodgrain);
    k.box(0, 0.576 + j * 0.628, -1.81, 8.306, 0.026, 0.17, cream, Fx.lamp);
  }
  for (const x of [-3.178, -1.588, 0, 1.588, 3.178]) {
    k.post(x, 0.03, 2.141, 0.289, 0.09, ink, Fx.chrome, 14);
    k.post(x, 0.111, 2.141, 0.051, 0.644, brass, Fx.chrome);
    k.post(x, 0.662, 2.141, 0.323, 0.213, red, Fx.lacquer, 14);
    k.post(x, 0.727, 2.141, 0.341, 0.042, gold, Fx.chrome, 14);
  }
}
function pours(k: Kit) {
  const r = dice(71389);
  for (let j = 0; j < 3; j++)
    for (let i = -13; i <= 13; i++) {
      const x = i * 0.291;
      const c = [green, brass, leaf, blue, ink, red][Math.floor(r() * 6)];
      const h = 0.197 + r() * 0.184;
      const y = 0.687 + j * 0.628;
      k.post(x, y, -1.974, 0.079, h, c, Fx.lacquer, 8);
      k.post(x, y + h, -1.974, 0.077, 0.051, c, Fx.lacquer, 8, 0.036);
      k.post(x, y + h + 0.049, -1.974, 0.036, 0.101, c, Fx.lacquer, 8);
      k.post(x, y + h + 0.114, -1.974, 0.041, 0.044, i % 2 ? cream : gold, Fx.paint, 8);
      k.post(x, y + 0.079, -1.974, 0.083, 0.119, i % 2 ? cream : gold, Fx.paint, 8);
    }
  for (const d of [-1, 1]) {
    k.local(d * 1.394, 0.04, -0.321, PI - d * 0.17, () => person(k, 7483 + d, "serve", false, "agent"));
    for (let i = 0; i < 3; i++) {
      const x = d * (0.386 + i * 1.363);
      stem(k, x, 1.254, 1.14, i ? orange : aqua);
      k.post(x - 0.282, 1.254, 1.074, 0.093, 0.293, cream, Fx.chrome, 12, 0.071);
      k.post(x - 0.282, 1.54, 1.074, 0.091, 0.048, gold, Fx.chrome, 12);
    }
  }
  k.local(-1.588, 0.086, 2.161, 0.062, () => reader(k, 3111));
  k.local(3.178, 0.086, 2.161, -0.232, () => reader(k, 19831));
}

function island(k: Kit, i: number, detail: Kit) {
  const c = [red, green, blue, orange][i];
  k.post(0, 0, 0, 0.367, 0.106, ink, Fx.panel, 12);
  k.post(0, 0.074, 0, 0.086, 0.698, brass, Fx.chrome, 9);
  k.post(0, 0.732, 0, 0.744, 0.114, oak, Fx.wicker, 24);
  k.post(0, 0.839, 0, 0.749, 0.056, maple, Fx.deck, 24);
  k.post(0, 0.889, 0, 0.041, 2.453, oak, Fx.chrome);
  k.post(0, 3.248, 0, 0.108, 0.152, brass, Fx.chrome);
  const point = (j: number, h: number): V => [1.913 * cos((TAU * j) / 16), h, 1.913 * sin((TAU * j) / 16)];
  for (let j = 0; j < 16; j++) {
    const a = point(j, 2.739),
      b = point(j + 1, 2.739),
      t: V = [0, 3.296, 0];
    const color = j % 2 ? cream : c;
    k.tri(a, t, b, color);
    k.tri(a, b, t, color);
    k.quad(a, b, point(j + 1, 2.582), point(j, 2.582), color);
    k.rod([0, 2.617, 0], a, 0.017, oak, Fx.chrome, 5);
    k.oval(a[0], a[1] - 0.147, a[2], 0.094, 0.089, 0.097, gold, Fx.lamp, 7, 4);
  }
  for (const d of [-1, 1]) {
    const x = d * 1.263;
    k.box(x, 0.357, 0, 0.817, 0.471, 0.847, oak, Fx.wicker);
    k.box(x, 0.597, 0, 0.792, 0.157, 0.872, cream, Fx.paint);
    k.box(x + d * 0.417, 0.883, 0, 0.169, 0.821, 0.946, oak, Fx.wicker, 0, 0, -d * 0.141);
    k.box(x + d * 0.342, 0.986, 0, 0.143, 0.549, 0.851, c, Fx.rubber, 0, 0, -d * 0.141);
    for (const v of [-1, 1]) {
      k.box(x, 0.686, v * 0.438, 0.92, 0.293, 0.119, oak, Fx.wicker);
      k.box(x, 0.796, v * 0.438, 0.924, 0.121, 0.157, maple, Fx.deck);
    }
    if ((i !== 1 && d === -1) || (i % 2 && d > 0)) {
      detail.local(x, -0.104, 0, (d * PI) / 2 + 0.097, () => reader(detail, 6619 + d + 3 * i));
    }
    stem(detail, d * 0.443, 0.901, -d * 0.264, i % 2 ? orange : pink);
    detail.post(0.217 * d, 0.898, 0.335 * d, 0.151, 0.029, cream, Fx.porcelain, 11);
    detail.oval(0.224 * d, 0.973, 0.33 * d, 0.173, 0.093, 0.171, gold, Fx.paint, 9, 6);
  }
}
function planters(k: Kit, details: Kit) {
  for (const [j, [x, z, w, d]] of roofBeds.entries()) {
    const a = Math.max(w, d),
      b = Math.min(w, d),
      yaw = d > w ? PI / 2 : 0;
    k.local(x, 0, z, yaw, () => {
      k.box(0, 0.307, 0, a, 0.637, b, oak, Fx.deck);
      k.box(0, 0.174, 0, a + 0.059, 0.076, b + 0.052, brass, Fx.chrome);
      k.box(0, 0.568, 0, a + 0.092, 0.095, b + 0.084, maple, Fx.deck);
      k.box(0, 0.499, 0, a + 0.037, 0.066, b + 0.049, gold, Fx.lamp);
      k.flat(0, 0.631, 0, a - 0.16, b - 0.142, green, Fx.grass);
      const n = Math.floor(a / 0.786);
      for (let i = 0; i < n; i++) {
        const u = (a - 0.514) * ((i + 0.5) / n - 0.5);
        k.oval(u, 0.719, 0.072, 1.106, 0.769 + 0.241 * cos(j + i), 1.261, i % 2 ? green : leaf, Fx.leaf, 8, 5);
        if (i % 3 === 0) {
          k.post(u, 0.642, 0, 0.049, 1.121, ink, Fx.chrome);
          k.post(u, 1.491, 0, 0.134, 0.373, cream, Fx.lamp, 9);
          k.post(u, 1.854, 0, 0.168, 0.044, brass, Fx.chrome, 10);
        }
      }
    });
    details.local(x, 0, z, yaw, () => {
      const n = Math.round(a / 0.496);
      for (let i = 0; i < n; i++) {
        const u = (a - 0.224) * ((i + 0.5) / n - 0.5);
        const color = [red, pink, gold, cream][(j + i) % 4];
        for (let j = -1; j <= 1; j++)
          details.oval(
            u + 0.096 * sin(j * 1.932),
            1.064 + 0.129 * sin(i * 1.423 + j),
            j * 0.342,
            0.216,
            0.221,
            0.217,
            color,
            Fx.leaf,
            8,
            6,
          );
      }
      if (j % 3 !== 2) pot(details, a * 0.199, 0.498, -0.126, 1.974, 1 + j * 82);
    });
  }
}
function lanterns(k: Kit) {
  const string = (x: number, z: number, u: number, v: number, start: number, end: number) => {
    const steps = Math.round(Math.hypot(x - u, z - v) / 0.631);
    const point = (i: number): V => {
      const q = i / steps;
      return [x + (u - x) * q, start + (end - start) * q - 3.868 * q * (1 - q), z + (v - z) * q];
    };
    for (let i = 0; i < steps; i++) {
      const a = point(i);
      k.rod(a, point(i + 1), 0.019, ink, Fx.rubber, 6, 0.019, false);
      if (!i) continue;
      k.post(a[0], a[1] - 0.131, a[2], 0.041, 0.141, ink, Fx.paint, 6);
      k.oval(a[0], a[1] - 0.177, a[2], 0.151, 0.208, 0.151, [orange, gold, cream, aqua, cream][i % 5], Fx.neon, 9, 6);
    }
  };
  const pins = [
    [-14.36, -4.145],
    [-14.36, 6.73],
    [-4.876, 5.732],
    [6.789, 6.048],
    [14.623, 7.452],
    [14.663, -5.726],
  ];
  for (const [x, z] of pins) {
    k.post(x, 0.497, z, 0.068, 4.323, green, Fx.chrome, 9);
    k.post(x, 4.583, z, 0.099, 0.236, brass, Fx.chrome, 8);
    k.oval(x, 4.857, z, 0.177, 0.176, 0.182, gold, Fx.lamp, 8, 6);
  }
  for (let i = 0; i < pins.length - 1; i++) {
    const [x, z] = pins[i],
      [u, v] = pins[i + 1];
    string(x, z, u, v, 4.702, 4.702);
  }
  string(-14.36, -4.145, -0.357, -9.618, 4.702, 3.65);
  string(14.663, -5.726, 8.388, -9.618, 4.702, 3.65);
}

function scope(k: Kit) {
  k.post(0, 0.009, 0, 0.294, 0.086, ink, Fx.chrome, 12);
  k.post(0, 0.071, 0, 0.151, 0.212, oak, Fx.chrome, 12, 0.106);
  k.post(0, 0.234, 0, 0.086, 1.184, green, Fx.chrome, 10);
  k.post(0, 1.283, 0, 0.172, 0.123, brass, Fx.chrome, 12);
  for (const d of [-1, 1]) {
    k.rod([0, 1.306, 0], [d * 0.239, 1.542, 0], 0.043, ink, Fx.chrome, 9);
    k.rod([d * 0.138, 1.472, -0.318], [d * 0.138, 1.607, 0.291], 0.111, brass, Fx.chrome, 16, 0.082);
    k.rod([d * 0.138, 1.461, -0.369], [d * 0.138, 1.489, -0.264], 0.133, ink, Fx.panel, 14);
    k.rod([d * 0.138, 1.455, -0.389], [d * 0.138, 1.476, -0.341], 0.109, blue, Fx.chrome, 14);
    k.rod([d * 0.138, 1.592, 0.231], [d * 0.138, 1.619, 0.376], 0.069, ink, Fx.rubber, 12);
  }
  k.box(0, 1.543, -0.023, 0.414, 0.123, 0.213, green, Fx.panel, 0.122);
}
export function coastLounge(s: Scenery) {
  const { x, z } = coastSite;
  const k = s.kit;
  const detail = new Kit();
  const [u, v] = terraceBar;
  k.local(x, coastTop, z, 0, () => {
    k.local(u, 0, v, 0, () => pergola(k));
    detail.local(u, 0, v, 0, () => pours(detail));
    for (const [i, [a, b]] of lounges.entries()) {
      k.local(a, 0, b, 0, () => detail.local(a, 0, b, 0, () => island(k, i, detail)));
    }
    planters(k, detail);
    lanterns(k);
    for (const [i, [x, z]] of binoculars.entries()) {
      k.local(x, 0, z, [0.911, 0.139, -1.675, 3.349][i], () => scope(k));
    }
  });
  s.flush(328);
  const mesh = s.view.mesh(detail);
  mesh.position.set(x, coastTop, z);
  return () => {
    const camera = s.view.camera.position;
    mesh.visible = camera.y > coastTop - 7 && camera.distanceToSquared(mesh.position) < 86 * 86;
  };
}
