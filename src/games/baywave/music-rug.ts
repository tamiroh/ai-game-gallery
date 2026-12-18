import { Fx, type Kit, type V } from "./kit";
import { workshop } from "./walnut-case";
import { type Grounds } from "./grounds";
import { star } from "./postcard";
import { raisedLetters } from "./raised-letters";

const { sin, cos, PI } = Math;
const { rose, umber, gold, light, ivory, pine, fern, glass } = workshop;
function rug(k: Kit) {
  const width = 3.962;
  k.flat(0, 0.031, 1.101, width, 8.624, umber, Fx.satin);
  k.flat(0, 0.033, 1.101, width - 0.14, 8.496, light, Fx.satin);
  k.flat(0, 0.035, 1.101, width - 0.268, 8.336, rose, Fx.satin);
  k.flat(0, 0.037, 1.101, width - 0.589, 8.067, gold, Fx.satin);
  k.flat(0, 0.04, 1.101, width - 0.663, 7.995, 0x802342, Fx.satin);
  for (const d of [-1, 1]) {
    for (let i = -8; i <= 8; i++) {
      k.local(1.762 * d, 0.042, 1.103 + 0.448 * i, PI * 0.25, () =>
        k.flat(0, 0, 0, 0.126, 0.126, i % 2 ? ivory : light, Fx.satin),
      );
    }
    for (let i = -5; i <= 5; i++) {
      k.local(0.312 * i, 0.042, 1.103 + 4.111 * d, PI * 0.25, () =>
        k.flat(0, 0, 0, 0.116, 0.116, i % 2 ? ivory : light, Fx.satin),
      );
    }
    for (let i = 0; i < 6; i++) {
      k.local(0, 0.043, d * (1.677 + i * 0.331), PI * 0.25, () => k.flat(0, 0, 0, 0.134, 0.134, ivory, Fx.satin));
    }
  }
  k.post(0, 0.039, 0, 1.465, 0.005, gold, Fx.satin, 36);
  k.post(0, 0.043, 0, 1.406, 0.004, pine, Fx.satin, 36);
  for (let i = 0; i < 12; i++) {
    const p = (j: number, r: number): V => [r * cos(((i * 2 + j) * PI) / 12), 0.051, r * sin(((i * 2 + j) * PI) / 12)];
    k.tri(p(0, 1.341), p(-1, 0.65), p(0, 0.37), ivory, Fx.satin);
    k.tri(p(0, 1.341), p(0, 0.37), p(1, 0.65), i % 2 ? rose : gold, Fx.satin);
  }
  k.post(0, 0.048, 0, 0.611, 0.006, light, Fx.satin, 24);
  k.post(0, 0.054, 0, 0.544, 0.004, rose, Fx.satin, 24);
  k.local(0, 0.061, 0, PI / 4, () => k.flat(0, 0, 0, 0.54, 0.54, ivory, Fx.satin));
}
function poster(k: Kit, q: number) {
  const c = [pine, rose, 0x1b4f79, 0x683c69][q];
  const accent = [light, ivory, glass, light][q];
  k.box(0, 0, 0, 1.669, 2.187, 0.094, gold, Fx.chrome);
  k.front(0, 0, 0.054, 1.531, 2.058, c, Fx.panel);
  k.rod([0, -0.046, 0.056], [0, -0.046, 0.078], 0.657, accent, Fx.lacquer, 24);
  k.rod([0, -0.046, 0.075], [0, -0.046, 0.084], 0.593, c, Fx.lacquer, 24);
  for (const d of [-1, 1]) {
    k.oval(0.248 * d - 0.068, -0.29 + 0.073 * d, 0.126, 0.313, 0.224, 0.061, ivory, Fx.porcelain, 11, 6, 0, 0, 0.378);
    k.box(0.248 * d + 0.053, 0.038 + 0.071 * d, 0.126, 0.063, 0.689, 0.039, ivory, Fx.porcelain);
    star(k, 0.546 * d, -0.554, 0.103, 0.147, accent, Fx.lamp);
  }
  k.box(0.053, 0.307, 0.126, 0.542, 0.112, 0.042, ivory, Fx.porcelain, 0, 0, 0.28);
  raisedLetters(k, ["SWING", "TIDE", "MUSIC", "LIVE"][q], 0, 0.804, 0.081, 0.211, ivory, 1.199, Fx.lamp);
  for (let i = 0; i < 3; i++) k.front(0, -0.782 - 0.063 * i, 0.073, 1.089 - 0.114 * i, 0.031, accent);
}
function promenade(k: Kit) {
  k.flat(0, 0.016, 9.068, 3.823, 6.504, pine, Fx.tile);
  k.flat(0, 0.021, 9.068, 3.667, 6.517, 0xeedcb9, Fx.tile);
  for (let i = -4; i <= 4; i++) {
    k.local(0, 0.026, 9.043 + i * 0.674, PI * 0.25, () => k.flat(0, 0, 0, 0.273, 0.273, i % 2 ? fern : rose, Fx.tile));
  }
  for (const d of [-1, 1]) {
    for (const u of [-1, 1]) {
      k.local(7.64 * d, 2.078, u * 4.071, (d * PI) / 2, () => poster(k, u + 1 + (d > 0 ? 1 : 0)));
    }
    for (const u of [1.286, 1.557]) k.flat(u * d, 0.026, 9.067, u > 1.3 ? 0.115 : 0.055, 6.495, fern, Fx.tile);
    k.flat(4.913 * d, 0.012, 6.152, 4.744, 0.866, fern, Fx.tile);
    k.flat(4.913 * d, 0.019, 6.152, 4.513, 0.682, 0xfdce91, Fx.tile);
  }
}
export function instrumentLane(g: Grounds) {
  g.detail(
    0,
    0,
    97,
    (k) => {
      rug(k);
      promenade(k);
    },
    PI * 0.5,
  );
  g.tree(9.336, 9.624, 6.624, 4);
  for (const d of [-1, 1]) {
    g.post(-6.114, 7.531 * d, pine, 0xffb779, 3.24);
    g.post(6.02, 7.365 * d, pine, 0xffd289, 3.912);
    for (const x of [-4.041, 4.041]) g.planter(x, 8.242 * d, 2.393, 0.893, pine, true);
  }
}
