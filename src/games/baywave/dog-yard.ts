import { raisedLetters } from "./raised-letters";
import { Grounds } from "./grounds";
import { valise } from "./apron";
import { person } from "./citizens";
import { Fx, type Kit, type V } from "./kit";
import { cream, type Scenery } from "./scenery";
import { dogYard, hurdleX, trackSide, caseZ, sniffX } from "./dog-course";

const { PI, sin } = Math;
const blue = 0x1661a7,
  amber = 0xf7a42a,
  ink = 0x1e3142,
  red = 0xe45221;
function hurdle(k: Kit, id: number) {
  for (const d of [-1, 1]) {
    k.box(0, 0.123, 1.056 * d, 1.011, 0.113, 0.408, ink, Fx.rubber);
    k.box(0, 0.663, 1.056 * d, 0.188, 1.051, 0.211, id ? blue : red, Fx.lacquer);
    k.box(0, 1.251, 1.056 * d, 0.237, 0.168, 0.231, cream, Fx.chrome);
    k.post(0, 1.332, 1.056 * d, 0.089, 0.093, amber, Fx.lamp, 8);
    for (const y of [0.431, 0.681, 0.951]) k.box(0, y, 1.056 * d, 0.196, 0.069, 0.232, cream, Fx.paint);
  }
  for (let i = 0; i < 9; i++) {
    const x = (i - 4.5) * 0.237;
    k.rod([0, 0.482, x], [0, 0.482, x + 0.238], 0.065, i % 2 ? (id ? blue : red) : cream, Fx.white, 9);
  }
}
function rail(k: Kit, w: number) {
  const n = Math.ceil(w / 2.365);
  for (let j = 0; j <= n; j++) {
    const x = -w * 0.5 + (j * w) / n;
    k.post(x, 0.061, 0, 0.144, 0.088, ink, Fx.rubber, 7, 0.114);
    k.post(x, 0.101, 0, 0.049, 0.632, blue, Fx.panel, 7);
    k.oval(x, 0.736, 0, 0.131, 0.128, 0.139, cream, Fx.paint, 7, 4);
    if (!j) continue;
    const p = (t: number): V => [x - ((1 - t) * w) / n, 0.661 - 0.136 * sin(PI * t), 0];
    for (let i = 0; i < 8; i++)
      k.rod(p(i / 8), p((i + 1) / 8), 0.025, i % 2 ? amber : cream, Fx.paint, 5, 0.026, false);
  }
}
export function dogYardStage(s: Scenery) {
  const { w, d, x, z } = dogYard;
  const g = new Grounds(s, x, z);
  g.draw((k) => {
    k.flat(0, 0.046, 0, w + 0.397, d + 0.494, 0x1b4c59, Fx.rubber);
    k.flat(0, 0.063, 0, w, d, 0x70a648, Fx.grass);
    for (const v of [-1, 1]) {
      k.flat(0, 0.072, (d / 2 - 0.522) * v, w - 0.998, 0.083, cream, Fx.marking);
      k.flat(v * (w / 2 - 0.49), 0.072, 0, 0.08, d - 1.01, cream, Fx.marking);
      k.flat(0, 0.072, v * 0.522, w - 4.833, 0.061, 0xeee2b3, Fx.marking);
    }
    for (const [i, x] of hurdleX.entries()) k.local(x, 0, trackSide, 0, () => hurdle(k, i));
  });
  g.solid(0, 0, w + 0.051, d + 0.097, 0.795);
  g.detail(0, 0, 123, (k) => {
    for (const v of [-1, 1]) {
      k.local(0, 0, (v * d) / 2, 0, () => rail(k, w));
      k.local((v * w) / 2, 0, 0, PI / 2, () => rail(k, d));
    }
    for (const [j, x] of sniffX.entries()) {
      k.local(x, 0.073, caseZ, -0.521 + 0.427 * j, () => valise(k, 0, 0, 0, 3 - j));
      k.local(x - 0.585, 0.075, caseZ - 0.554, -0.474 + 0.19 * j, () => valise(k, 0, 0, 0, 6 - j));
    }
    k.local(-6.221, 0.063, -2.655, 2.349, () => person(k, 4473, "stand", false, "crew"));
    for (const d of [-1, 1]) {
      k.box(7.981 * d, 0.729, 0, 0.224, 1.313, 3.251, ink, Fx.panel);
      k.box(7.981 * d, 1.412, 0, 0.321, 0.091, 3.394, amber, Fx.lamp);
      k.local(8.128 * d, 0.856, 0, (d * PI) / 2, () => {
        raisedLetters(k, "RESCUE", 0, 0.117, 0, 0.276, cream, 1.22);
        raisedLetters(k, "TEAM", 0, -0.261, 0, 0.17, amber, 1.461);
      });
    }
  });
  g.lamp(-5.391, 1.934, 11.441, 0xffdd7a, 0.527);
  g.lamp(4.127, 0.477, 12.713, 0xffefe2, 0.576);
  g.finish(361);
}
