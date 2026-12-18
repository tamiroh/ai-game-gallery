import { type Kit, Fx } from "./kit";
import { workshop } from "./walnut-case";
import { raisedLetters } from "./raised-letters";
import { tromboneLine } from "./tide-swing";
import { star } from "./postcard";

const { PI } = Math;
const { light, gold, ivory, pine, fern, oak, walnut, rose, ebony } = workshop;
const colors = [rose, 0x115675, fern, 0xcf733b, 0x723452, 0x394579];
function manuscript(k: Kit, j: number) {
  k.box(0, 0, 0, 0.406, 0.514, 0.037, ivory, Fx.washi);
  k.front(0, 0.207, 0.021, 0.263, 0.018, ebony);
  k.front(0, 0.174, 0.021, 0.155, 0.009, ebony);
  for (let i = 0; i < 4; i++) {
    const y = 0.093 - i * 0.091;
    for (let r = -2; r <= 2; r++) k.front(0, y + 0.013 * r, 0.021, 0.349, 0.0031, walnut);
    for (let n = 0; n < 8; n++) {
      const x = -0.132 + n * 0.039;
      const p = tromboneLine[(8 * i + n + j) % tromboneLine.length];
      const h = y + 0.00331 * (p.key - 60);
      k.front(x, h, 0.026, 0.018, 0.012, ebony);
      k.front(x + 0.006, h + 0.016, 0.025, 0.004, 0.036, ebony);
    }
  }
}
function edition(k: Kit, j: number) {
  k.box(0, 0, 0, 0.411, 0.526, 0.049, colors[j], Fx.satin);
  k.box(-0.168, 0, 0.021, 0.014, 0.518, 0.022, light, Fx.chrome);
  for (const d of [-1, 1]) k.front(0, 0.214 * d, 0.029, 0.313, 0.009, light);
  k.rod([0.007, 0.048, 0.029], [0.007, 0.048, 0.033], 0.123, ivory, Fx.porcelain, 16);
  if (j % 2) star(k, 0.007, 0.046, 0.039, 0.098, colors[j], Fx.satin, 6);
  else {
    k.oval(-0.016, 0.013, 0.037, 0.076, 0.061, 0.012, colors[j], Fx.lacquer, 9, 5, 0, 0, 0.429);
    k.front(0.008, 0.062, 0.041, 0.016, 0.091, colors[j]);
  }
  for (let i = 0; i < 3; i++) k.front(0.009, -0.113 - i * 0.027, 0.034, 0.262 - i * 0.052, i ? 0.013 : 0.023, ivory);
}
function reedShelf(k: Kit, rolls: boolean) {
  k.box(0, 1.146, 0, 4.302, 2.225, 0.143, walnut, Fx.woodgrain);
  k.box(0, 2.482, -0.027, 4.283, 0.397, 0.18, pine, Fx.panel);
  raisedLetters(k, rolls ? "PIANO ROLLS" : "SHEET MUSIC", 0, 2.48, 0.088, 0.213, light, 1.378, Fx.lamp);
  for (const d of [-1, 1]) k.box(2.118 * d, 1.32, 0.124, 0.091, 2.613, 0.526, oak, Fx.woodgrain);
  for (let j = 0; j < 4; j++) {
    const y = 0.264 + 0.647 * j;
    k.box(0, y, 0.149, 4.226, 0.077, 0.509, oak, Fx.woodgrain);
    k.box(0, y + 0.026, 0.394, 4.239, 0.098, 0.041, light, Fx.chrome);
    if (!rolls || j === 1) {
      if (j === 3) break;
      for (let i = 0; i < 8; i++) {
        const n = i + 3 * j;
        const u = (i - 3.5) * 0.509;
        k.local(u, y + 0.328, 0.222, 0, () =>
          k.pitch(0, -0.267, () => {
            if (n % 5 === 2 || n % 5 === 3) manuscript(k, n);
            else edition(k, n % 6);
          }),
        );
      }
    } else {
      for (let i = 0; i < 15; i++) {
        const x = (i - 7) * 0.264;
        const tint = colors[(i + j * 2) % 6];
        k.post(x, y + 0.039, 0.204, 0.099, 0.52, tint, Fx.woodgrain, 11);
        k.post(x, y + 0.191, 0.204, 0.101, 0.173, ivory, Fx.washi, 11);
        k.front(x, y + 0.272, 0.307, 0.071, 0.05, tint);
        for (const h of [0.069, 0.487]) k.post(x, y + h, 0.204, 0.101, 0.039, gold, Fx.chrome, 11);
        k.post(x, y + 0.534, 0.204, 0.109, 0.047, walnut, Fx.woodgrain, 11);
      }
    }
  }
}
function pegs(k: Kit) {
  k.box(0, 1.765, 0, 4.519, 1.796, 0.074, oak, Fx.woodgrain);
  for (const y of [1.001, 2.078, 2.541]) k.box(0, y, 0.064, 4.488, 0.085, 0.087, walnut, Fx.woodgrain);
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.317;
    const c = colors[(i + 6) % 6];
    k.rod([x, 2.071, 0.024], [x, 2.071, 0.226], 0.026, light, Fx.chrome, 7);
    k.ring(x, 2.026, 0.18, 0.061, 0.012, gold, Fx.chrome, 10);
    if (i % 2) {
      k.post(x, 1.756, 0.177, 0.047, 0.221, c, Fx.woodgrain, 8);
      k.post(x, 1.544, 0.177, 0.027, 0.22, 0xcad7d9, Fx.chrome, 8);
      k.box(x, 1.561, 0.177, 0.091, 0.131, 0.023, 0xcad7d9, Fx.chrome);
    } else {
      k.post(x, 1.398, 0.177, 0.023, 0.584, walnut, Fx.woodgrain, 7);
      k.box(x, 1.426, 0.177, 0.239, 0.082, 0.091, ebony, Fx.chrome);
      k.post(x, 1.796, 0.177, 0.036, 0.209, light, Fx.chrome, 8);
    }
  }
}
export function scoreShelves(k: Kit) {
  for (const d of [-1, 1]) k.local(4.92 * d, 0, 3.836, PI, () => reedShelf(k, d > 0));
  k.local(4.68, 0, -5.36, 0, () => pegs(k));
}
