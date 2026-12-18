import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { festivalGuest } from "./dance";
import { cream, type Scenery } from "./scenery";
import { TAU } from "./map";

const { sin, cos, PI } = Math;
const red = 0xbc2025,
  gold = 0xfbaa37,
  blue = 0x183857,
  pine = 0x145452;
function andon(k: Kit, col: number) {
  k.box(0, 0.137, 0, 0.733, 0.271, 0.733, blue, Fx.stone);
  k.box(0, 0.286, 0, 0.757, 0.087, 0.75, col, Fx.lacquer);
  k.box(0, 0.838, 0, 0.521, 1.015, 0.521, 0xffbd75, Fx.ricePaper);
  for (const d of [-1, 1]) {
    for (const q of [-1, 1]) k.box(d * 0.281, 0.816, q * 0.281, 0.051, 1.017, 0.053, blue, Fx.woodgrain);
    k.box(0, 0.791 + d * 0.333, 0, 0.619, 0.039, 0.623, col, Fx.lacquer);
  }
  for (let j = 0; j < 4; j++) {
    k.local(0, 0.78, 0, (j * PI) / 2, () => {
      k.box(0, 0, 0.271, 0.229, 0.229, 0.03, col, Fx.lacquer, 0, 0, PI * 0.25);
      k.box(0, 0, 0.286, 0.127, 0.127, 0.033, cream, Fx.ricePaper, 0, 0, PI * 0.25);
    });
  }
  k.box(0, 1.311, 0, 0.731, 0.073, 0.737, red, Fx.lacquer);
  k.post(0, 1.341, 0, 0.577, 0.186, blue, Fx.roof, 4, 0.131);
  k.oval(0, 1.563, 0, 0.167, 0.167, 0.167, gold, Fx.chrome, 7, 4);
}
function crest(k: Kit) {
  const p = (t: number, r: number, y: number): V => [r * sin(t), y, r * cos(t)];
  k.post(0, 0.083, 0, 3.432, 0.011, 0x9a4036, Fx.cobble, 48);
  k.post(0, 0.094, 0, 3.116, 0.012, pine, Fx.porcelain, 48);
  for (let i = 0; i < 16; i++) {
    const a = (TAU * i) / 16;
    const m = (j: number, r: number) => p(a + (TAU * j) / 16, r, 0.112);
    k.quad(m(0, 0.394), m(-0.453, 2.112), m(0, 2.893), m(0.453, 2.112), i % 2 ? 0xea6a45 : gold, Fx.marking);
    for (let j = 0; j < 2; j++) {
      const b = a + (j * PI) / 16;
      k.quad(
        p(b, 3.248, 0.116),
        p(b + PI / 16, 3.248, 0.116),
        p(b + PI / 16, 3.328, 0.116),
        p(b, 3.328, 0.116),
        cream,
        Fx.marking,
      );
    }
  }
  k.post(0, 0.112, 0, 0.632, 0.011, cream, Fx.marking, 20);
  k.post(0, 0.123, 0, 0.464, 0.012, red, Fx.marking, 20);
}
export function festivalEdge(s: Scenery) {
  const g = new Grounds(s, 0, 1383.193);
  for (const [i, x] of [-153.7, -134.51, -117.252, -107.588, -84.412, -75.036, -60.715, -48.318].entries()) {
    const d = i % 2 ? -1 : 1;
    const seat = i < 3 || i > 4;
    const col = i % 3 === 1 ? pine : red;
    const side = seat ? 2.962 : 1.549;
    g.draw((k) => {
      k.flat(x, 0.021, 0, side * 2 + 1.336, 2.479, 0xc3936a, Fx.deck);
      for (const j of [-1, 1]) {
        k.local(x + j * side, 0, 0, 0, () => andon(k, col));
        g.solid(x + j * side, 0, 0.746, 0.747, 1.553);
      }
    });
    g.lamp(x, -0.668, 6.904, 0xffb36a, 0.588);
    if (!seat) {
      g.planter(x, 0, 2.116, 1.317, col, true);
      continue;
    }
    g.seat(x, 0.42);
    g.planter(x, -0.617, 4.421, 0.953, col, true);
    if (i % 3) g.sitter(x + d * 0.491, 0.421);
    if (i === 2 || i === 5) {
      const u = x + d * 4.563;
      g.detail(u, 0, 93, (k) => k.local(0, 0.021, 0, 0, () => festivalGuest(k, i === 2 ? 0 : 2)), PI - d * 0.71);
      g.solid(u, 0, 0.548, 0.581, 1.864);
    }
  }
  g.draw((k) => {
    k.local(-96, 0, -9.183, 0, () => crest(k));
    for (const d of [-1, 1]) {
      k.flat(-96 + 2.53 * d, 0.079, -9.202, 0.101, 20.86, gold, Fx.marking);
      k.flat(-96 + 2.301 * d, 0.079, -9.202, 0.059, 20.86, cream, Fx.marking);
    }
  });
  g.guest(-100.247, -0.131, -0.447, 0.032, "camera");
  g.guest(-91.63, 0.204, 0.517, 0.031, "admire");
  g.finish(341);
}
