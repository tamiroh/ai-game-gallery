import { coralIsland } from "./coral-island";
import { tireLab } from "./tire-lab";
import type { Point } from "./map";
import { anglerArch } from "./angler-arch";
import { coral, crest, quarter } from "./coral-path";
import { type Kit, Fx, type V } from "./kit";
import { Grounds } from "./grounds";
import type { Scenery } from "./scenery";

const { straight, radius, shoulder } = coral;
const { sin, cos } = Math;
const navy = 0x214366,
  berry = 0xe94254,
  tangerine = 0xff9e2d,
  sea = 0x1cb7b4,
  frost = 0xfff4d6;
function quarterTrack(k: Kit, sx: number, sz: number) {
  const point = (run: number, r: number, y: number): V => {
    const angle = Math.max(0, run - straight) / radius;
    const x = run <= straight ? run : straight + (radius + r) * sin(angle);
    return [sx * x, crest(run, r) + y, sz * (radius + r) * cos(angle)];
  };
  const strip = (a: number, b: number, l: number, r: number, t: number, n: number, c: number, fx = Fx.track, y = 0) => {
    const forward = sx * sz < 0;
    k.sheet(
      t,
      n,
      (u, v) => point(a + (b - a) * u, l + (r - l) * (forward ? v : 1 - v), y),
      () => c,
      fx,
      1,
      0,
      (r - l) * (forward ? 1 : -1),
      0,
      forward ? l : r,
    );
  };
  strip(0, quarter, -2.35, 2.35, 72, 16, 0x415574);
  for (const d of [-1, 1]) {
    const paint = (l: number, r: number, c: number, n = 1, fx = Fx.track, a = 0, b = quarter, t = 72) =>
      strip(a, b, d > 0 ? l : -r, d > 0 ? r : -l, t, n, c, fx);
    paint(2.35, 2.47, frost);
    paint(2.47, 2.583, navy);
    paint(2.976, 3.071, navy);
    paint(3.071, 3.6, d < 0 ? sea : berry, 2);
    paint(3.6, shoulder, navy);
    for (let i = 0; i < 24; i++) {
      const stripe = (i + (sx * sz < 0 ? 1 : 0)) % 2;
      const lamp = i % 2 === 0;
      const c = stripe ? (d > 0 ? tangerine : sea) : frost;
      paint(2.583, 2.976, c, 2, lamp ? Fx.lamp : Fx.track, (i * quarter) / 24, ((i + 1) * quarter) / 24, 3);
    }
  }
  for (let i = 1; i < 10; i++) {
    const s = ((i + 0.5) * quarter) / 10;
    strip(s - 0.724, s + 0.724, -0.061, 0.061, 4, 1, frost, Fx.marking, 0.009);
  }
}
function ribbon(k: Kit) {
  for (const dz of [-1, 1]) {
    for (const dx of [-1, 1]) {
      quarterTrack(k, dx, dz);
      k.flat(1.847 * dx, 0.051, radius * dz, 0.108, 4.69, frost, Fx.marking);
    }
    const count = 10,
      w = 4.69 / count;
    for (let i = -3; i < 3; i++)
      for (let j = 0; j < count; j++) {
        const cream = (i + j) % 2 === 0;
        k.flat((i + 0.5) * w, 0.052, radius * dz + (j - 4.5) * w, w, w, cream ? frost : navy, Fx.marking);
      }
  }
}
export function coralCircuit(s: Scenery) {
  const g = new Grounds(s, coral.x, coral.z);
  g.draw(ribbon);
  const fish = anglerArch(g);
  const lab = tireLab(g);
  coralIsland(g);
  g.finish(658);
  return (t: number, p: Point) => {
    fish(t, p);
    lab(t);
  };
}
