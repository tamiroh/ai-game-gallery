import { Fx, type Kit } from "./kit";
import {
  cornerCenter,
  cornerRadius,
  halfWidth as half,
  inner,
  outerEdge as outer,
  passageAxis as lane,
  unitWidth,
  type PrismSite,
} from "./prism-plan";
import { raisedLetters } from "./raised-letters";
import { type Scenery } from "./scenery";
import { person } from "./citizens";

const { PI, sin, cos } = Math;
const pearl = 0xffebc9;
export class PrismHall {
  constructor(
    readonly s: Scenery,
    readonly site: PrismSite,
  ) {}
  draw(build: (k: Kit) => void) {
    const { x, z, angle } = this.site;
    this.s.kit.local(x, 0, z, angle, () => build(this.s.kit));
  }
  detail(u: number, v: number, range: number, build: (k: Kit) => void, yaw = 0) {
    const { x, z } = this.site.point(u, v);
    this.s.detail(x, z, range, (k) => k.local(x, 0, z, this.site.angle + yaw, () => build(k)));
  }
  solid(u: number, v: number, w: number, d: number, h = 4.5, base = 0) {
    const { x, z } = this.site.point(u, v);
    const a = this.site.sin ? d : w,
      b = this.site.sin ? w : d;
    this.s.city.solid(x, z, a, b, h, base);
    if (h > 4 && a > 1.43 && b > 1.43) this.s.sight.add(x, z, a - 0.17, b - 0.17, base + h - 0.08, base);
  }
  block(x0: number, z0: number, x1: number, z1: number) {
    this.solid((x0 + x1) * 0.5, (z0 + z1) * 0.5, x1 - x0, z1 - z0, this.site.high);
  }
  lamp(u: number, v: number, reach: number, color: number, gain = 0.586) {
    const { x, z } = this.site.point(u, v);
    this.s.view.lamps.lamp(x, z, reach, color, gain);
  }
  path(u: number, v: number, a: number, b: number, width: number) {
    const q = this.site.point(u, v),
      p = this.site.point(a, b);
    this.s.city.promenade(q.x, q.z, p.x, p.z, width, 1.32);
  }
  pendant(beam: (k: Kit, i: number, j: number) => void) {
    this.draw((k) => {
      for (let i = 0; i < 5; i++)
        for (const [j, z] of [-8.317, -12.236, -16.233].entries()) {
          k.local(6.513 + i * 2.711, 3.217, z, 0, () => beam(k, i, j));
        }
    });
  }
  guest(x: number, z: number, yaw: number, seed: number, pose: "stand" | "camera" | "admire" = "stand") {
    this.solid(x, z, 0.556, 0.548, 1.782);
    this.detail(x, z, 62, (k) => k.local(0, 0.043, 0, 0, () => person(k, seed, pose)), yaw);
  }
}
function walls(g: PrismHall) {
  const back = half + 0.172;
  g.block(-back, -back, inner, -outer);
  g.block(outer, -inner, back, back);
  g.block(-back, -inner, inner, cornerCenter);
  g.block(-cornerCenter, cornerCenter, inner, back);
  const r = cornerRadius + 0.187;
  for (let j = 0; j < 18; j++) {
    const a = (PI * j) / 36,
      b = (PI * (j + 1)) / 36;
    g.block(-cornerCenter - r * cos(a), cornerCenter + r * sin(a), -cornerCenter, cornerCenter + r * sin(b));
  }
  for (let i = 1; i < 6; i++) {
    const a = (i * PI) / 12,
      radius = cornerRadius + 1.28;
    g.solid(-cornerCenter - radius * cos(a), cornerCenter + radius * sin(a), 0.332, 0.332);
  }
  g.block(outer, -back, back, -half + 0.162);
  g.block(half - 0.162, -half, back, -outer);
  g.solid(0, -6.232, 37.913, 25.461, g.site.high - 4.425, 4.425);
  g.solid(5.771, 12.733, 26.454, 12.656, g.site.high - 4.425, 4.425);
  for (const d of [-1, 1]) {
    for (const e of [-1, 1]) {
      const s = lane + d * (unitWidth / 2 - 0.105);
      g.solid(s, e * half, 0.281, 0.624);
      g.solid(e * half, -s, 0.624, 0.281);
    }
  }
  g.path(lane, -25.67, lane, 24.157, 4.656);
  g.path(-24.157, -lane, 25.67, -lane, 4.656);
}

function portal(k: Kit, q: PrismSite, back: boolean) {
  const { ink, trim, light, name } = q;
  const w = unitWidth;
  k.box(0, 3.852, 0.01, w + 0.14, 1.193, 0.63, ink, Fx.panel);
  k.box(0, 3.376, 0.011, w + 0.204, 0.079, 0.72, trim, Fx.chrome);
  k.box(0, 3.239, 0.057, w - 0.34, 0.067, 0.596, light, Fx.lamp);
  k.box(0, 4.301, 0.079, w + 0.21, 0.056, 0.584, q.neon, Fx.neon);
  if (back) {
    k.box(0, 4.532, 0.891, w + 0.913, 0.186, 2.714, ink, Fx.panel);
    k.box(0, 4.546, 2.218, w + 0.947, 0.128, 0.085, light, Fx.neon);
    for (const d of [-1, 1]) k.rod([d * 2.916, 4.58, 2.008], [d * 2.916, 5.911, 0.007], 0.048, trim, Fx.chrome);
  }
  for (const d of [-1, 1]) {
    const x = d * (w / 2 - 0.105);
    k.box(x, 2.219, 0, 0.312, 4.5, 0.631, ink, Fx.panel);
    k.box(x, 1.726, 0.297, 0.17, 3.453, 0.09, trim, Fx.bronze);
    k.box(x - d * 0.157, 1.651, -0.007, 0.053, 3.268, 0.095, light, Fx.lamp);
    k.box(x, 0.314, -0.009, 0.327, 0.638, 0.703, trim, Fx.chrome);
    k.box(x, 1.459, 0.334, 0.347, 0.618, 0.077, ink);
    k.box(x, 1.681, 0.379, 0.166, 0.041, 0.021, 0x6affa8, Fx.neon);
    for (let j = 0; j < 4; j++) k.box(x, 1.481 - j * 0.051, 0.382, 0.163, 0.014, 0.015, pearl);
  }
  raisedLetters(k, name, 0, 3.836, 0.351, 0.659, light, 0.934, Fx.neon);
  k.local(0, 0, 0, PI, () => {
    raisedLetters(k, "EXIT", 0, 3.797, 0.352, 0.409, pearl, 1.083, Fx.lamp);
    for (const d of [-1, 1]) {
      k.box(2 * d, 3.84, 0.353, 0.069, 0.401, 0.05, light, Fx.lamp);
      for (const sign of [-1, 1])
        k.box(2 * d + sign * 0.101, 3.719, 0.357, 0.069, 0.286, 0.052, light, Fx.lamp, 0, 0, -sign * 0.749);
    }
  });
  k.flat(0, 0.065, -0.815, 5.788, 1.942, ink, Fx.rubber);
  for (let j = 0; j < 6; j++) k.flat(0, 0.073, 0.138 - j * 0.117, 5.899, 0.039, trim, Fx.chrome);
}
function plinth(k: Kit, q: PrismSite) {
  for (let j = 0; j < 4; j++) {
    const sign = j === 0 || j === 3 ? 1 : -1;
    k.local(0, 0, 0, (-j * PI) / 2, () => {
      k.local(sign * lane, 0, half, 0, () => portal(k, q, j >= 2));
      if (j < 2) return;
      for (const d of [-1, 1]) {
        const x0 = d < 0 ? -half : sign * lane + unitWidth / 2,
          x1 = d < 0 ? sign * lane - unitWidth / 2 : half;
        const x = (x0 + x1) / 2,
          w = x1 - x0;
        k.box(x, 2.25, half, w, 4.528, 0.263, q.ink, Fx.panel);
        k.front(
          x,
          2.137,
          half + 0.15,
          w - 0.19,
          3.76,
          0xffffff,
          Fx.shop + q.index,
          Math.round(w / 5.42),
          1,
          0,
          1 + [20, 4, 16, d > 0 ? 17 : 2][q.index],
        );
        k.box(x, 0.156, half + 0.11, w, 0.299, 0.241, q.trim, Fx.bronze);
        k.box(x, 4.137, half + 0.164, w, 0.081, 0.227, q.light, Fx.lamp);
        const n = Math.round(w / 2.682);
        for (let i = 0; i <= n; i++)
          k.box(x0 + (i * w) / n, 2.245, half + 0.141, 0.107, 4.487, 0.191, q.trim, Fx.chrome);
      }
      k.box(0, 4.781, half + 0.102, 2 * half + 0.389, 0.539, 0.549, q.ink, Fx.panel);
      k.box(0, 4.968, half + 0.393, 2 * half + 0.458, 0.085, 0.081, q.neon, Fx.neon);
    });
  }
}
function route(k: Kit, q: PrismSite, length: number) {
  for (const d of [-1, 1]) {
    k.flat(2.81 * d, 0.057, length / 2, 0.225, length, q.ink, Fx.marble);
    k.flat(2.588 * d, 0.058, length / 2, 0.07, length, q.trim, Fx.bronze);
    k.box(2.683 * d, 4.276, length / 2, 0.377, 0.112, length, q.ink, Fx.panel);
    k.box(2.683 * d, 4.207, length / 2, 0.114, 0.022, length, q.light, Fx.lamp);
  }
  const steps = Math.round(length / 3.114);
  for (let i = 0; i < steps; i++) {
    const z = (length * (i + 0.5)) / steps;
    k.box(0, 4.363, z, 4.712, 0.168, 0.354, q.ink);
    for (const d of [-1, 1]) k.box(1.281 * d, 4.274, z, 1.594, 0.03, 0.207, pearl, Fx.lamp);
    k.flat(0, 0.052, z, 1.06, 1.06, q.trim, Fx.marble);
    k.flat(0, 0.056, z, 0.938, 0.938, q.ink, Fx.marble);
    k.local(0, 0, z, PI / 4, () => k.flat(0, 0.062, 0, 0.585, 0.585, pearl, Fx.marble));
  }
}

function galleries(k: Kit, q: PrismSite) {
  const { ink, light, trim } = q;
  const floor = [0xd9ada7, 0xbd8663, 0x819da8, 0xdcbc8a][q.index];
  const chamber = (x0: number, z0: number, x1: number, z1: number) => {
    const width = x1 - x0,
      d = z1 - z0;
    const x = (x0 + x1) * 0.5,
      z = (z0 + z1) * 0.5;
    k.flat(x, 0.044, z, width, d, floor, q.index === 1 ? Fx.deck : Fx.marble);
    k.box(x, 4.524, z, width, 0.237, d, ink, Fx.panel);
  };
  chamber(inner, -half, half, -inner);
  chamber(-half, -outer, inner, -inner);
  chamber(inner, -inner, outer, half);
  k.local(lane, 0, -lane, 0, () => {
    for (let i = 0; i < 4; i++)
      k.local(0, 0, 0, (-i * PI) / 2, () =>
        k.local(0, 0, unitWidth / 2, 0, () => route(k, q, (i < 2 ? half + inner : half - outer) - 0.2)),
      );
    for (const [r, y, c] of [
      [3.093, 0.052, ink],
      [2.887, 0.055, trim],
      [2.79, 0.061, ink],
      [2.321, 0.066, floor],
    ]) {
      k.post(0, y - 0.054, 0, r, 0.054, c, Fx.marble, 48);
    }
    for (const [r, y, c] of [
      [3.187, 4.142, trim],
      [3.109, 4.094, light],
      [2.916, 4.061, ink],
      [2.736, 4.013, light],
      [2.622, 3.961, ink],
    ]) {
      k.post(0, y, 0, r, 0.418, c, c === light ? Fx.lamp : Fx.panel, 48);
    }
    for (let i = 0; i < 12; i++)
      k.local(0, 0, 0, (i * PI) / 6, () => {
        k.flat(0, 0.071, 2.522, 0.091, 0.288, light, Fx.lamp);
        k.post(0, 3.859, 2.405, 0.112, 0.177, pearl, Fx.lamp, 9);
      });
  });
  const wall = (x: number, z: number, angle: number, length: number, offset: number) => {
    k.local(x, 0, z, angle, () => {
      const n = Math.round(length / 5.218),
        w = length / n;
      k.box(0, 2.193, -0.181, length, 4.501, 0.298, ink, Fx.panel);
      k.box(0, 0.15, 0.022, length, 0.278, 0.104, trim, Fx.bronze);
      k.box(0, 3.471, 0.049, length, 0.156, 0.222, trim, Fx.chrome);
      k.box(0, 3.391, 0.127, length, 0.042, 0.079, light, Fx.lamp);
      for (let i = 0; i < n; i++) {
        const xx = -length / 2 + w * (i + 0.5);
        const id = (q.index * 7 + i + offset) % 24;
        k.front(xx, 1.846, 0.015, w - 0.112, 3.144, 0xffffff, Fx.shop, 1, 1, 0, id + 1);
        k.front(xx, 3.962, 0.018, w - 0.261, 0.79, 0xffffff, Fx.sign + id);
        for (const side of [-1, 1]) {
          k.box(xx + (w / 2) * side, 2.233, 0.052, 0.178, 4.441, 0.158, ink);
          k.box(xx + (w / 2) * side, 2.206, 0.146, 0.068, 4.417, 0.047, trim, Fx.chrome);
          k.box(xx + 1.067 * side, 1.771, 0.028, 0.052, 2.961, 0.072, trim, Fx.chrome);
        }
      }
    });
  };
  const long = half + inner,
    short = half - outer;
  const a = half - long / 2,
    b = half - short / 2;
  wall(inner, a, PI / 2, long, 0);
  wall(outer, a, -PI / 2, long, 3);
  wall(-a, -outer, 0, long, 6);
  wall(-a, -inner, PI, long, 9);
  wall(inner, -b, PI / 2, short, 12);
  wall(b, -inner, PI, short, 15);
}
export function prismHall(s: Scenery, site: PrismSite) {
  const g = new PrismHall(s, site);
  walls(g);
  g.draw((k) => {
    plinth(k, site);
    galleries(k, site);
  });
  for (const d of [-1, 1]) {
    g.lamp(lane, half * d, 8.27, site.light);
    g.lamp(half * d, -lane, 8.27, site.light);
  }
  g.lamp(lane, -lane, 13.67, site.light, 0.724);
  s.flush(318);
}
