import type { Scenery } from "./scenery";
import { Grounds } from "./grounds";
import { Kit, Fx } from "./kit";
import { cap } from "./baseball";
import { glassSkin } from "./glasshouse";
import { cabinet } from "./music-repairs";
import { raisedLetters } from "./raised-letters";
import { person } from "./citizens";
import { suits } from "./surfboards";
import { windClub } from "./coast-walk";
import { deckColors, windmark, foilHouse } from "./wind-house";
import { windShark } from "./wind-shark";
import { windPaths } from "./wind-paths";
import { boardLab } from "./board-lab";
import { clearSail, foilSail, foilBoard, stepZ, rigs } from "./foil-kit";

const { PI, cos, sin } = Math;
const { ink, white, honey, cedar, teal, lagoon, lemon, coral, steel } = deckColors;
function crafts(k: Kit) {
  cabinet(k, 0, 0, 6.316);
  k.box(0, 1.799, -0.246, 6.199, 1.599, 0.141, cedar, Fx.deck);
  k.box(0, 2.575, -0.017, 6.231, 0.103, 0.686, honey, Fx.woodgrain);
  for (let i = 0; i < 6; i++) {
    const u = (i - 2.5) * 0.473,
      c = rigs[i % 5].c;
    k.local(u - 1.621, 1.464, -0.15, 0, () => {
      k.box(0, 0.292, 0, 0.079, 0.685, 0.076, ink, Fx.chrome);
      k.box(0, 0.073, 0.037, 0.112, 0.481, 0.118, c, Fx.rubber);
      if (i % 2) {
        k.box(0, 0.759, 0.026, 0.039, 0.283, 0.041, steel, Fx.chrome);
      } else k.box(0, 0.668, 0.025, 0.326, 0.148, 0.168, steel, Fx.chrome);
    });
  }
  k.box(-1.699, 1.593, -0.043, 2.998, 0.046, 0.072, lemon, Fx.lacquer);
  for (let j = 0; j < 5; j++) {
    const x = (j - 2) * 0.603 + 1.629;
    for (let i = 0; i < 2; i++) {
      const y = 1.31 + 0.608 * i;
      k.rod([x, y, -0.191], [x, y, 0.153], 0.036, steel, Fx.chrome, 9);
      for (let h = 0; h < 3; h++)
        k.ring(x, y - 0.047, 0.109 - 0.089 * h, 0.168 + 0.02 * h, 0.051, i % 2 ? white : rigs[j].b, Fx.rubber, 17);
    }
  }
  for (let j = 0; j < 3; j++) {
    k.box(-1.141 + j * 0.561, 1.102, 0.172, 0.516, 0.221, 0.471, rigs[(j + 2) % 5].c, Fx.panel);
    k.box(-1.141 + j * 0.561, 1.13, 0.413, 0.315, 0.074, 0.021, white, Fx.satin);
  }
  for (let j = -4; j <= 4; j++) {
    k.post(j * 0.591, 2.628, 0, 0.186, 0.329, white, Fx.panel, 11);
    k.post(j * 0.591, 2.685, 0, 0.196, 0.132, rigs[4 - Math.abs(j)].c, Fx.satin, 11);
    k.post(j * 0.591, 2.948, 0, 0.114, 0.043, teal, Fx.satin, 10);
  }
}
function counter(k: Kit) {
  k.box(0, 0.532, 0, 5.24, 0.914, 1.077, lagoon, Fx.siding);
  k.box(0, 1.025, 0, 5.497, 0.125, 1.128, honey, Fx.deck);
  k.box(0, 0.141, 0, 5.449, 0.142, 1.194, teal, Fx.panel);
  k.box(0, 0.939, 0.559, 5.263, 0.062, 0.064, lemon, Fx.lamp);
  raisedLetters(k, "SAIL LOFT", 0, 0.56, 0.557, 0.342, white, 1.078, Fx.lamp);
  for (const d of [-1, 1]) windmark(k, 2.194 * d, 0.571, 0.598, 0.293);
  k.local(-1.746, 1.093, 0.071, -0.416, () => {
    k.post(0, 0, 0, 0.174, 0.044, teal, Fx.lacquer, 9);
    k.post(0, 0.021, 0, 0.044, 0.307, steel, Fx.chrome);
    k.box(0, 0.339, 0, 0.544, 0.33, 0.08, ink, Fx.lacquer, -0.176);
    k.box(0, 0.346, 0.041, 0.493, 0.268, 0.037, 0x76d5da, Fx.lamp, -0.176);
    for (let i = -1; i <= 1; i++)
      k.box(-0.081, 0.349 + i * 0.054, 0.071 - i * 0.009, 0.196, 0.017, 0.013, teal, Fx.panel, -0.176);
    k.box(0.139, 0.346, 0.071, 0.119, 0.114, 0.027, coral, Fx.satin, -0.176);
  });
  k.local(0.014, 1.091, 0.202, 0, () => {
    k.box(0, 0.02, 0, 0.647, 0.038, 0.412, teal, Fx.panel);
    k.box(0, 0.042, -0.018, 0.612, 0.012, 0.347, white, Fx.silk);
    for (let i = -2; i < 3; i++) k.flat(0.044, 0.051, i * 0.056, 0.393, 0.009, ink);
    k.box(-0.254, 0.058, 0, 0.021, 0.021, 0.321, coral, Fx.lacquer, 0, 0.179);
  });
  for (const sign of [-1, 1])
    k.local(1.685 + sign * 0.336, 1.219, 0.101, 0.21 * sign, () => cap(k, sign > 0 ? coral : lemon, true));
  k.local(-0.581, 0.069, -0.98, -PI + 0.17, () => person(k, 183397, "serve", false, "crew"));
}
function drying(k: Kit) {
  k.local(1.711, 0, 0, 0, () => suits(k));
  for (let i = 0; i < 3; i++) {
    const v = 0.217 + 0.822 * i;
    k.box(-1.563, v, 0, 3.174, 0.087, 0.773, cedar, Fx.woodgrain);
    for (let j = 0; j < 4; j++) {
      const x = -2.733 + j * 0.798,
        gear = rigs[(j + 2 * i) % 5];
      k.rod([x, v + 0.334, -0.197], [x, v + 0.334, 0.248], 0.222, gear.key, Fx.wicker, 14);
      k.ring(x, v + 0.334, 0.209, 0.223, 0.044, gear.c, Fx.satin, 16);
      k.rod([x, v + 0.334, 0.254], [x, v + 0.334, 0.292], 0.067, ink, Fx.rubber, 12);
      k.box(x, v + 0.078, 0.292, 0.571, 0.169, 0.101, gear.b, Fx.satin);
    }
  }
  for (const u of [-3.056, -0.126]) k.post(u, 0, -0.247, 0.081, 2.28, teal, Fx.chrome);
}
function litSign(k: Kit, name: string, c: number) {
  k.box(0, 0, 0, 5.721, 0.886, 0.211, ink, Fx.panel);
  k.box(0, 0.464, 0, 5.888, 0.047, 0.279, c, Fx.lamp);
  k.box(0, -0.457, 0, 5.885, 0.043, 0.278, c, Fx.lamp);
  raisedLetters(k, name, 0, 0.012, 0.121, 0.434, white, 1.182, Fx.lamp);
  for (const sign of [-1, 1]) k.post(2.219 * sign, 0.483, 0.014, 0.026, 1.534, ink, Fx.chrome);
}
function showFoil(g: Grounds, d: number) {
  const gear = rigs[d > 0 ? 3 : 1];
  const x = 7.886 * d,
    z = 7.42;
  const angle = PI * 0.5 * d * 0.93;
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.box(0, 0.138, 0, 1.527, 0.237, 3.26, teal, Fx.panel);
      k.box(0, 0.279, 0, 1.418, 0.132, 3.162, lemon, Fx.lamp);
      k.box(0, 0.352, 0, 1.291, 0.052, 3.059, ink, Fx.rubber);
      for (const s of [-1, 1]) k.post(0, 0.371, 0.804 * s, 0.043, 1.025, steel, Fx.chrome, 8);
      k.local(0, 1.489, 0, 0, () => foilBoard(k, gear));
      k.local(0, 1.673, stepZ, -d * 0.197, () => foilSail(k, gear));
    }),
  );
  const pane = new Kit();
  clearSail(pane);
  const glass = glassSkin(g.s, pane);
  glass.position.set(g.x + x + sin(angle) * stepZ, 1.673, g.z + z + cos(angle) * stepZ);
  glass.rotation.y = angle - d * 0.197;
  g.s.view.scene.add(glass);
  g.solid(x, z, 3.353, 1.669, 1.684);
  g.solid(x + 0.447 * d, z + 0.299, 2.148, 0.826, 4.973, 1.663);
  g.lamp(x, z, 7.728, 0xffbc61, 0.482);
}
export function sailLoft(s: Scenery) {
  windPaths(s);
  const fly = windShark(s);
  const g = new Grounds(s, windClub.x, windClub.z);
  foilHouse(g);
  for (const d of [-1, 1]) {
    showFoil(g, d);
    g.detail(5.62 * d, 1.518, 149, (k) =>
      k.local(0, 3.483, 0, 0, () => litSign(k, d < 0 ? "BOARD LAB" : "OUTFITTERS", d > 0 ? coral : lemon)),
    );
    g.solid(5.62 * d, 1.518, 5.764, 0.211, 0.951, 3.019);
    g.lamp(5.62 * d, 0.429, 7.89, 0xffce91, 0.516);
  }
  g.detail(-5.664, -4.638, 108, (k) => k.local(0, 0.068, 0, 0, () => crafts(k)));
  g.solid(-5.664, -4.638, 6.384, 1.067, 3.014);
  g.detail(5.641, -4.623, 97, (k) => k.local(0, 0.068, 0, 0, () => drying(k)));
  g.solid(5.641, -4.623, 6.564, 0.887, 2.441);
  g.detail(5.681, -1.491, 119, counter);
  g.solid(5.681, -1.491, 5.479, 1.196, 1.416);
  g.solid(5.112, -2.471, 0.581, 0.565, 1.948);
  g.guest(6.462, -0.179, 0.563, 0.078);
  g.guest(7.574, -0.213, 0.714, 0.078);
  const polish = boardLab(g);
  g.finish(627);
  return (t: number) => {
    polish(t);
    fly(t);
  };
}
