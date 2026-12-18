import { bayModel } from "./hibiki-model";
import { regattaCups } from "./regatta-cups";
import { clubhouse } from "./skipper-cafe";
import { mistral } from "./mistral";
import { compass } from "./beacon-quay";
import { glazing } from "./glasshouse";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { lifering } from "./portside";
import { raisedLetters } from "./raised-letters";
import { cream, iron, railColor, type Scenery } from "./scenery";

const { PI, sin, cos } = Math;
const chalk = 0xfffbe2,
  sea = 0x067586,
  aqua = 0x08ada8,
  navy = 0x184062,
  warm = 0xffde84,
  teak = 0x99532b,
  red = 0xe94529;
function facade(k: Kit, glass: Kit, span: number, n: number, depth: number, front: boolean, label: string) {
  const opening = front ? 2.928 : 2.616,
    step = (span - opening) / n;
  k.box(0, 4.594, depth, span * 2 + 0.876, 0.46, 0.976, sea, Fx.panel);
  k.box(0, 4.862, depth, span * 2 + 1.353, 0.153, 1.173, chalk, Fx.white);
  k.box(0, 8.658, depth, span * 2 + 0.317, 0.551, 0.514, navy);
  k.box(0, 4.183, depth, span * 2 + 1.167, 0.163, 0.749, railColor, Fx.chrome);
  for (const d of [-1, 1]) {
    const a = (opening + span) * 0.5 * d;
    k.box(a, 0.427, depth, span - opening, 0.79, 0.459, sea, Fx.panel);
    k.box(a, 0.809, depth, span - opening, 0.14, 0.571, chalk);
    k.box(a, 3.207, depth, span - opening, 0.089, 0.243, aqua);
    k.box(a, 1.154, depth, span - opening, 0.064, 0.311, red, Fx.lacquer);
    glass.front(a, 2.491, depth, span - opening, 3.448, 0xffffff, Fx.glass, n, 1);
    for (let j = 0; j <= n; j++) {
      const x = d * (opening + step * j);
      k.box(x, 4.356, depth, j % 3 ? 0.139 : 0.238, 8.637, j % 3 ? 0.212 : 0.459, chalk);
      k.box(x, 4.486, depth + 0.342, 0.275, 0.739, 0.377, sea);
      if (!j) {
        k.box(x, 2.263, depth, 0.447, 4.338, 0.942, navy, Fx.panel);
        for (const p of [-1, 1]) {
          k.box(x, 2.211, depth + p * 0.498, 0.246, 4.191, 0.114, p === 1 ? aqua : sea);
          k.box(x, 2.211, depth + p * 0.591, 0.154, 3.875, 0.084, warm, Fx.lamp);
        }
      }
    }
  }
  glass.front(0, 6.678, depth, span * 2, 3.652, 0xffffff, Fx.glass, 2 * n + 2, 1);
  k.box(0, 6.796, depth, 0.118, 3.618, 0.252, chalk);
  for (const d of [-1, 1]) {
    k.box(0, 4.33, depth + d * 1.257, span * 2 + 2.912, 0.177, 0.128, sea);
    k.box(0, 4.614, depth + d * 1.256, span * 2 + 2.699, 0.489, 0.121, chalk);
    k.box(0, 4.307, depth + d * 1.274, span * 2 + 2.759, 0.046, 0.173, warm, Fx.lamp);
    for (let i = -n; i <= n; i++) k.box((i * span) / n, 4.633, depth + d * 0.614, 0.118, 0.214, 1.429, navy);
  }
  for (const side of [1, -1])
    k.local(0, 0, depth + 1.791 * side, side < 0 ? PI : 0, () => {
      const outside = side === 1,
        width = outside && front ? 13.784 : 7.186;
      k.box(0, 5.684, 0, width, 2.168, 0.364, navy, Fx.panel);
      for (const d of [-1, 1]) {
        k.box(0, 5.643 + d * 1.101, 0, width + 0.183, 0.101, 0.429, sea, Fx.lacquer);
        k.box(0, 5.643 + d * 1.035, 0.198, width + 0.044, 0.072, 0.111, 0x67fff3, Fx.lamp);
      }
      if (outside && front) k.front(0, 5.702, 0.214, 13.554, 2.014, 0xffffff, Fx.directory + 14);
      else {
        raisedLetters(k, outside ? "YACHT CLUB" : label, 0, 5.911, 0.218, 0.457, cream, 1.158, Fx.lamp);
        for (const side of [-1, 1]) lifering(k, side * 3.099, 5.632, 0.241, 0.313);
        k.box(0, 5.203, 0.201, 4.134, 0.068, 0.116, warm, Fx.lamp);
      }
    });
}
function envelope(g: Grounds) {
  const glass = new Kit();
  g.draw((k) => {
    for (let i = 0; i < 4; i++) {
      const front = i % 2 === 0,
        half = front ? 17.411 : 11.235,
        depth = front ? 11.235 : 17.411;
      const paint = () =>
        facade(
          k,
          glass,
          half,
          front ? 6 : 4,
          depth,
          front,
          ["WAVE PLAZA", "MARINE PARK", "MARINE AIR", "PARK PIER"][i],
        );
      k.local(0, 0, 0, (i * PI) / 2, () => glass.local(0, 0, 0, (i * PI) / 2, paint));
      const start = front ? 2.719 : 2.412;
      for (const side of [-1, 1]) {
        const w = half - start,
          u = (start + w * 0.5) * side,
          v = depth * (i < 2 ? 1 : -1);
        if (front) g.solid(u, v, w, 0.572, 8.78);
        else g.solid(v, u, 0.572, w, 8.78);
      }
    }
    k.flat(0, 0.091, 0, 34.958, 22.421, 0xc68c54, Fx.deck);
    k.flat(0, 0.098, 0, 34.666, 4.217, 0x7cb9ba, Fx.tile);
    k.flat(0, 0.103, 0, 4.292, 22.689, 0x7cb9ba, Fx.tile);
    for (let j = 0; j < 4; j++)
      k.local(0, 0, 0, j * PI * 0.5, () => {
        const length = j % 2 ? 17.299 : 11.242;
        for (const d of [-1, 1]) {
          k.flat(d * 1.814, 0.109, (length + 3.98) * 0.5, 0.346, length - 3.98, navy);
          k.flat(d * 1.604, 0.111, (length + 3.98) * 0.5, 0.046, length - 3.98, cream);
          for (let i = 0; i < (j % 2 ? 11 : 6); i++) {
            const z = 4.773 + 1.178 * i;
            k.box(d * 1.814, 0.115, z, 0.177, 0.014, 0.177, warm, Fx.paint, 0, PI * 0.25);
            if (i > 0) k.flat(d * 1.814, 0.118, z - 0.589, 0.043, 0.793, chalk);
          }
        }
      });
    compass(k, 0, 0, 4.508, 0.134);
    for (const d of [-1, 1]) {
      k.flat(0, 0.127, d * 2.11, 34.975, 0.091, sea);
      k.flat(2.146 * d, 0.124, 0, 0.09, 22.819, sea);
      k.flat(0, 0.113, d * 2.031, 34.946, 0.047, red);
      k.flat(2.071 * d, 0.114, 0, 0.041, 22.897, red);
      k.box(d * 12.077, 8.963, 0, 13.561, 0.64, 24.887, chalk);
      k.box(0, 8.959, d * 8.837, 10.694, 0.611, 7.18, chalk);
      k.box(5.377 * d, 8.759, 0, 0.154, 0.392, 10.493, teak, Fx.woodgrain);
      k.box(0, 8.759, 5.29 * d, 10.917, 0.393, 0.168, teak, Fx.woodgrain);
      k.box(5.343 * d, 8.518, 0, 0.261, 0.126, 10.611, warm, Fx.lamp);
      k.box(0, 8.513, 5.296 * d, 10.742, 0.117, 0.241, warm, Fx.lamp);
      for (const m of [-1, 1]) {
        const x = d * 12.619,
          z = m * 7.054;
        k.box(x, 8.567, z, 9.298, 0.187, 1.414, 0xc98052, Fx.woodgrain);
        k.box(x, 8.463, z, 8.751, 0.08, 0.114, warm, Fx.lamp);
        k.box(d * 11.31, 8.655, m * 1.216, 12.014, 0.27, 0.184, navy);
      }
    }
    for (let j = 0; j < 24; j++) {
      const p = (t: number, y: number): V => [5.047 * sin((t * PI) / 12), y, 5.047 * cos((t * PI) / 12)];
      k.rod(p(j, 7.369), p(j + 1, 7.369), 0.134, teak, Fx.woodgrain, 8, 0.134, false);
      k.rod(p(j, 7.256), p(j + 1, 7.256), 0.042, warm, Fx.lamp, 6, 0.042, false);
      if (j % 3 === 0) {
        const [x, y, z] = p(j, 8.867),
          r = j % 6 === 0 ? 1.097 : 1.536;
        k.rod(p(j, 7.367), [x * r, y, z * r], 0.037, iron, Fx.chrome, 5);
      }
    }
  });
  for (const d of [-1, 1]) {
    const p = (u: number, h: number): V => [5.353 * d, h, u];
    glass.quad(p(-5.38, 8.961), p(5.38, 8.961), p(5.38, 10.196), p(-5.38, 10.196), 0xffffff, Fx.glass, 6, 1);
    glass.front(0, 9.575, 5.353 * d, 10.71, 1.242, 0xffffff, Fx.glass, 6, 1);
    g.draw((k) => {
      for (let j = -3; j <= 3; j++) {
        k.post(d * 5.353, 8.955, j * 1.787, 0.048, 1.338, iron, Fx.chrome);
        k.post(j * 1.787, 8.955, d * 5.353, 0.048, 1.338, iron, Fx.chrome);
      }
      k.box(5.352 * d, 10.228, 0, 0.171, 0.171, 10.921, iron, Fx.chrome);
      k.box(0, 10.224, 5.353 * d, 10.812, 0.171, 0.176, iron, Fx.chrome);
      k.rod([d * 5.33, 10.219, 0], [0, 13.173, 0], 0.114, railColor, Fx.chrome, 8);
      k.rod([0, 10.223, d * 5.37], [0, 13.173, 0], 0.129, railColor, Fx.chrome, 8);
    });
    for (let j = 0; j < 2; j++) {
      g.draw((k) =>
        k.local(0, 0, 0, (j * PI) / 2, () =>
          k.rod([-d * 5.355, 10.229, d * 5.357], [0, 13.184, 0], 0.082, iron, Fx.chrome, 8),
        ),
      );
      glass.local(0, 0, 0, (j * PI) / 2, () =>
        glass.tri([-5.355, 10.229, d * 5.357], [0, 13.184, 0], [5.355, 10.229, d * 5.357], 0xffffff, Fx.glass),
      );
    }
  }
  glazing(g, glass);
  g.s.city.promenade(g.x - 24.677, g.z, g.x + 24.644, g.z, 3.082);
  g.s.city.promenade(g.x, 199.781, g.x, 240.972, 3.172);
}
export function yachtClub(s: Scenery, x: number, z: number) {
  const g = new Grounds(s, x, z);
  envelope(g);
  regattaCups(g);
  clubhouse(g);
  g.lamp(0, 0, 17.618, 0xffcf81, 0.866);
  const turn = mistral(g),
    model = bayModel(g);
  g.finish(852);
  return (t: number, px: number) => {
    turn(t);
    model(t, px);
  };
}
