import type { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { TAU } from "./map";
import { cream, iron } from "./scenery";
import { raisedLetters } from "./raised-letters";

const { sin, cos, PI } = Math;
const sea = 0x196b6e,
  oak = 0xa75331,
  ink = 0x1c2953,
  gold = 0xe3a041,
  bulb = 0xffde94;
const colors = [0x128db7, 0xf74135, 0x65bc58, 0x714796, 0xd93669, 0x0ea49d];
function vase(k: Kit, h: number, id: number) {
  const hue = colors[id % colors.length],
    bright = id % 3 === 0 ? bulb : cream,
    neck = id % 4;
  const form = (v: number) => {
    switch (neck) {
      case 0:
        return 0.142 + 0.331 * sin(PI * v) ** 1.23;
      case 1:
        return 0.339 - 0.184 * v + 0.146 * cos(v * TAU - 1.79);
      case 2:
        return 0.122 + 0.286 * sin(PI * v * 0.93) + 0.171 * v ** 6;
      default:
        return 0.319 + 0.098 * sin(v * 2 * PI) + 0.024 * cos(v * PI);
    }
  };
  const edge = (u: number, v: number) => 1 + 0.066 * (neck === 3 ? 1 : 0.225) * cos(TAU * 8 * u) * v ** 3;
  const radius = (u: number, v: number) => form(v) * (1 + 0.043 * cos(u * TAU * 9 + v * 5));
  k.sheet(
    24,
    14,
    (u, v) => {
      const a = u * TAU;
      const r = h * radius(u, v);
      return [sin(a) * r, v * h * edge(u, v), cos(a) * r];
    },
    (u, v) => (v > 0.984 ? gold : (u * 8 + v * 0.887) % 1 < 0.334 ? bright : hue),
    Fx.ivory,
  );
  k.post(0, 0.5 * h, 0, form(0.5) * h * 0.997, 0.018, hue, Fx.glass, 16);
  k.post(0, 0, 0, h * (form(0) + 0.018), 0.052, ink, Fx.lacquer, 14);
}
function lamp(k: Kit, id: number) {
  const tint = colors[id % colors.length];
  const bulbHeight = 3.328 + 0.229 * sin(5.22 * id);
  k.post(0, bulbHeight + 0.563, 0, 0.023, 4.784 - bulbHeight - 0.558, iron, Fx.chrome, 6);
  k.post(0, bulbHeight + 0.497, 0, 0.116, 0.184, gold, Fx.chrome, 9);
  k.sheet(
    24,
    12,
    (u, v) => {
      const a = TAU * u;
      const r = 0.517 * Math.sqrt(Math.max(0.008, 1 - (v - 0.372) ** 2 * 2.511));
      return [r * sin(a), bulbHeight + (v - 0.512) * 1.074, r * cos(a)];
    },
    (u, v) => ((u * 6 - v * 0.83 + 1) % 1 < 0.296 ? bulb : tint),
    Fx.ivory,
  );
  k.oval(0, bulbHeight - 0.474, 0, 0.47, 0.471, 0.47, bulb, Fx.lamp, 12, 7);
  k.post(0, bulbHeight - 0.553, 0, 0.461, 0.037, gold, Fx.chrome, 24);
}
function display(g: Grounds, x: number, z: number, id: number) {
  g.draw((k) => {
    k.box(x, 0.472, z, 3.628, 0.831, 1.478, oak, Fx.woodgrain);
    k.box(x, 0.175, z, 3.665, 0.217, 1.522, ink, Fx.panel);
    k.box(x, 0.861, z, 3.732, 0.097, 1.524, gold, Fx.chrome);
    k.box(x, 0.979, z, 3.772, 0.173, 1.565, sea, Fx.marble);
    k.box(x, 0.384, z, 3.695, 0.079, 1.536, bulb, Fx.lamp);
    for (const d of [-1, 1]) {
      for (const side of [-1, 1]) {
        k.post(x + 1.619 * d, 1.065, z + 0.649 * side, 0.046, 1.236, gold, Fx.chrome, 7);
        k.oval(x + 1.619 * d, 2.337, z + 0.649 * side, 0.153, 0.186, 0.149, gold, Fx.chrome, 8, 6);
      }
      k.box(x, 2.267, z + 0.646 * d, 3.338, 0.069, 0.088, ink, Fx.chrome);
      k.box(x, 2.214, z + 0.646 * d, 3.233, 0.059, 0.088, cream, Fx.lamp);
      k.box(x + d * 1.619, 2.265, z, 0.083, 0.092, 1.291, ink, Fx.chrome);
      k.local(x, 0, z + d * 0.776, d === 1 ? 0 : PI, () =>
        raisedLetters(k, "TIDE", 0, 0.624, 0.02, 0.227, cream, 1.584, Fx.lamp),
      );
    }
    for (let j = -1; j <= 1; j++) k.post(x + j * 0.878, 1.047, z, 0.397, 0.133, ink, Fx.panel, 14);
  });
  g.solid(x, z, 3.759, 1.557, 2.282);
  g.detail(x, z, 69, (k) => {
    for (let j = -1; j <= 1; j++) {
      const u = j * 0.878;
      k.local(u, 1.179, 0, 0, () => vase(k, j === 0 ? 0.976 : 0.612, 3 * id + 1 + j));
      for (const d of [-1, 1]) {
        k.box(u, 1.151, d * 0.682, 0.275, 0.146, 0.074, cream, Fx.panel, 0.267 * d);
        k.box(u, 1.168, d * 0.714, 0.171, 0.031, 0.041, ink, Fx.paint, 0.267 * d);
        if (j === 0) continue;
        k.local(u * 1.493, 1.066, 0.437 * d, 0, () => vase(k, 0.334, 7 * id + j + d + 3));
      }
    }
  });
}
export function glassGallery(g: Grounds) {
  for (const d of [-1, 1]) {
    for (const v of [-1, 1]) {
      const x = d * 4.039,
        z = 8.053 + 3.059 * v;
      display(g, x, z, d + 1 + (v + 1) / 2);
      g.lamp(x, z, 8.245, 0xffb657, 0.474);
    }
    const u = 4.632 * d;
    g.draw((k) => {
      for (let j = 0; j < 5; j++) k.local(u, 0, 4.721 + j * 1.862, 0, () => lamp(k, j + (1 + d) * 2));
    });
    g.guest(3.572 * d, 8.053 + d * 1.946, d === 1 ? PI - 0.149 : 0.219, 0.057);
  }
  g.guest(-2.097, 3.757, -0.593, 0.064, "camera");
  g.guest(2.574, 3.661, 0.229, 0.069, "admire");
  g.draw((k) => {
    k.box(0, 3.992, 4.761, 5.172, 0.942, 0.163, ink, Fx.panel);
    for (const d of [-1, 1]) {
      k.post(2.298 * d, 4.342, 4.762, 0.047, 0.537, gold, Fx.chrome, 6);
      k.local(0, 3.992, 4.761 + d * 0.127, d === 1 ? 0 : PI, () =>
        raisedLetters(k, d === 1 ? "HOT SHOP" : "TIDE GLASS", 0, 0, 0, 0.454, bulb, 1.033, Fx.lamp),
      );
    }
  });
}
