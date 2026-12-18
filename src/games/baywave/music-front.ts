import { type Kit, Fx, type V, tone } from "./kit";
import { type Grounds } from "./grounds";
import { workshop } from "./walnut-case";
import { canopy } from "./timber";
import { crest, windSign } from "./gilded-lyre";
import { raisedLetters } from "./raised-letters";

const { PI, cos } = Math;
const { ebony, oak, walnut, gold, light, pine, fern, glass, apricot, ivory, rose } = workshop;
export const front = 5.367;
const eave = 3.691;
const posts = [-7.431, -2.431, 2.431, 7.431];
function post(k: Kit, x: number, z: number) {
  k.box(x, eave * 0.5, z, 0.369, eave, 0.378, pine, Fx.lacquer);
  k.box(x, 0.412, z, 0.469, 0.786, 0.468, pine, Fx.panel);
  k.box(x, 3.524, z, 0.532, 0.339, 0.543, fern, Fx.lacquer);
  for (const y of [0.151, 0.773, 3.372, 3.621]) k.box(x, y, z, 0.521, 0.073, 0.538, gold, Fx.chrome);
  for (const d of [-1, 1]) k.post(x, 0.827, z + d * 0.193, 0.112, 2.521, fern, Fx.lacquer, 8);
}
function fascia(k: Kit) {
  for (const s of [-1, 1])
    k.local(0, 0, s * 5.726, s < 0 ? PI : 0, () => {
      k.box(0, 4.354, 0, 15.847, 1.434, 0.769, pine, Fx.panel);
      k.box(0, 4.352, 0.396, 15.547, 1.213, 0.041, fern, Fx.lacquer);
      k.box(0, 4.361, 0.425, 15.373, 1.119, 0.052, pine, Fx.lacquer);
      k.box(0, 3.658, 0, 16.15, 0.13, 0.871, walnut, Fx.woodgrain);
      for (const d of [-1, 1]) k.box(0, 4.362 + 0.676 * d, 0, 16.07, 0.084, 0.899, gold, Fx.chrome);
    });
  k.local(0, 0, 0.33, 0, () => canopy(k, 16.437, 12.419, 5.191, 1.757, 0x23706a));
  for (const d of [-1, 1])
    k.local(d * 7.522, 0, 0, (d * PI) / 2, () => {
      k.box(0, 4.342, 0, 11.491, 1.417, 0.412, fern, Fx.lacquer);
      k.box(0, 4.304, 0.205, 10.897, 0.99, 0.109, pine, Fx.woodgrain);
      for (const y of [3.654, 4.909]) k.box(0, y, 0.129, 11.5, 0.115, 0.504, gold, Fx.chrome);
    });
}
function frieze(k: Kit, x: number, z: number, w: number, h: number) {
  k.local(x, h, z, 0, () => {
    for (const d of [-1, 1]) {
      k.box(0, d * 0.318, 0, w, 0.084, 0.149, gold, Fx.chrome);
      k.box(0, d * 0.398, 0, w, 0.079, 0.181, pine, Fx.lacquer);
    }
    k.box(0, 0, 0, w, 0.57, 0.085, fern, Fx.lacquer);
    const n = Math.round(w / 0.517),
      step = w / n;
    for (let i = 0; i < n; i++) {
      const u = (i - 0.5 * (n - 1)) * step;
      k.box(u, 0, 0, 0.381, 0.381, 0.105, i % 2 ? glass : apricot, Fx.lamp, 0, 0, PI / 4);
      k.box(u, 0, 0, 0.252, 0.252, 0.129, i % 2 ? pine : rose, Fx.lacquer, 0, 0, PI / 4);
      k.rod([u, 0, -0.081], [u, 0, 0.081], 0.059, ivory, Fx.lamp, 8);
    }
  });
}
function sunShade(k: Kit) {
  for (const d of [-1, 1]) {
    for (const q of [2.441, 7.411])
      k.rod([q * d, 2.788, front + 0.209], [q * d, 3.201, front + 1.461], 0.047, light, Fx.chrome, 7);
    for (let i = 0; i < 15; i++) {
      const u = d * 4.918 + 0.361 * (i - 7);
      const col = i % 2 ? pine : 0xb23142;
      const pt = (t: number, j: number): V => [u + 0.182 * j, 3.188 + 0.662 * cos(t * 1.473), 5.608 + 1.336 * t];
      k.sheet(
        1,
        6,
        (a, b) => pt(b, a * 2 - 1),
        (_, t) => tone(col, 1.04 - 0.023 * t),
        Fx.satin,
      );
      k.box(u, 3.236, 6.932, 0.363, 0.194, 0.038, col, Fx.satin);
      k.box(u, 3.141, 6.931, 0.361, 0.041, 0.055, gold, Fx.chrome);
      k.oval(u, 3.149, 6.933, 0.355, 0.305, 0.063, col, Fx.satin, 11, 6);
      k.rod([u, 3.102, 6.881], [u, 3.102, 6.984], 0.041, light, Fx.chrome, 8);
    }
  }
}
function cornice(k: Kit) {
  for (const d of [-1, 1]) {
    k.local(0, 4.362, d * 6.183, d < 0 ? PI : 0, () => windSign(k));
    k.local(d * 7.792, 4.327, 0, (d * PI) / 2, () =>
      raisedLetters(k, d < 0 ? "MUSIC SHOP" : "SECOND WIND", 0, 0, 0, 0.594, ivory, 1.221, Fx.lamp),
    );
    frieze(k, d * 4.929, front, 4.794, 3.222);
    k.local(d * 7.491, 0, 0, (d * PI) / 2, () => frieze(k, 0, 0, 5.153, 3.222));
    for (const x of [2.431, 7.431]) {
      k.rod([x * d, 2.251, front + 0.127], [x * d, 2.585, front + 0.473], 0.059, light, Fx.chrome, 8);
      k.post(x * d, 2.404, front + 0.42, 0.079, 0.193, gold, Fx.chrome, 8, 0.159);
      k.oval(x * d, 2.713, front + 0.42, 0.272, 0.36, 0.273, ivory, Fx.lamp, 10, 6);
    }
  }
  sunShade(k);
}
function arcade(k: Kit) {
  fascia(k);
  for (const x of posts) post(k, x, front);
  for (const d of [-1, 1]) {
    for (const z of [-2.618, 2.618]) post(k, d * 7.431, z);
    for (const f of [-1, 1]) {
      k.box(d * 7.439, 1.832, f * 4.036, 0.248, 3.661, 2.762, pine, Fx.panel);
      k.box(d * 7.419, 2.153, f * 4.03, 0.303, 2.426, 2.368, walnut, Fx.woodgrain);
    }
    k.box(d * 4.92, 0.421, 4.714, 4.684, 0.821, 1.456, pine, Fx.panel);
    k.box(d * 4.92, 0.834, 4.694, 4.704, 0.112, 1.523, gold, Fx.chrome);
    k.box(d * 4.92, 0.913, 4.699, 4.713, 0.068, 1.558, oak, Fx.woodgrain);
    k.box(d * 4.92, 0.356, 4.696, 4.539, 0.392, 1.516, fern, Fx.lacquer);
    for (const z of [3.912, 5.472]) k.box(d * 4.92, 0.342, z, 4.172, 0.274, 0.081, pine, Fx.lacquer);
    for (const f of [-1, 1]) k.box(d * 4.92, 0.528 + f * 0.187, 4.698, 4.711, 0.047, 1.548, light, Fx.chrome);
  }
  k.box(0, 4.941, 0, 14.928, 0.135, 11.499, oak, Fx.woodgrain);
  for (let i = -2; i <= 2; i++) k.box(0, 4.682, i * 2.509, 15.019, 0.459, 0.348, walnut, Fx.woodgrain);
  for (const x of [-4.991, 0, 4.991]) {
    k.box(x, 4.503, 0, 0.321, 0.446, 11.474, ebony, Fx.woodgrain);
    for (const z of [-2.511, 2.511]) {
      k.post(x, 3.733, z, 0.062, 0.616, gold, Fx.chrome, 9);
      k.post(x, 3.692, z, 0.535, 0.158, fern, Fx.lacquer, 15, 0.151);
      k.oval(x, 3.641, z, 0.823, 0.268, 0.796, ivory, Fx.lamp, 13, 7);
    }
  }
}
export function musicFront(g: Grounds) {
  g.draw((k) => k.local(0, 0, 0, PI * 0.5, () => arcade(k)));
  g.detail(0, 0, 152, cornice, PI * 0.5);
  g.detail(5.853, 0, 296, (k) => k.local(0, 5.204, 0, 0, () => crest(k)), PI * 0.5);
  g.solid(0, 0, 11.663, 15.617, 2.467, 3.622);
  for (const x of posts) g.solid(front, -x, 0.519, 0.519, 3.627);
  for (const d of [-1, 1]) {
    for (const sign of [-1, 1]) {
      g.solid(sign * 3.757, -7.432 * d, 2.697, 0.461, 3.619);
    }
    g.solid(4.723, d * 4.92, 1.618, 4.427, 2.737);
    g.lamp(5.871, d * 4.887, 9.212, 0xffbd71, 0.469);
    g.lamp(-2.686, d * 4.793, 8.156, 0xffb461, 0.464);
  }
  g.lamp(5.11, 0, 9.372, 0xfec078, 0.452);
}
