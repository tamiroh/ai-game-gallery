import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { raisedLetters } from "./raised-letters";
import { cream, iron, railColor, type Scenery } from "./scenery";
import { person } from "./citizens";

const { PI } = Math;
export const planeViews = [
  { x: 906, z: -662.752, side: -1 },
  { x: 928.928, z: -7.382, side: 1 },
];
const navy = 0x203455,
  teal = 0x257880,
  red = 0xe35935,
  brass = 0xdf993d,
  ash = 0xa38266,
  silver = 0xb7c5c6;
const bulb = 0xffce82;

export function telescope(k: Kit, d: number, pitch = 0) {
  k.post(0, 0.071, 0, 0.417, 0.149, navy, Fx.chrome, 11, 0.289);
  k.post(0, 0.167, 0, 0.149, 1.043, teal, Fx.panel, 9, 0.081);
  k.post(0, 1.065, 0, 0.117, 0.292, silver, Fx.chrome, 8);
  k.rod([-0.333, 1.488, 0], [0.335, 1.488, 0], 0.084, silver, Fx.chrome, 9);
  k.box(0, 1.361, 0, 0.643, 0.195, 0.267, navy, Fx.panel);
  for (const side of [-1, 1]) {
    k.box(side * 0.293, 1.512, 0, 0.066, 0.317, 0.144, teal, Fx.panel);
    const lenses = () => {
      const x = side * 0.119;
      k.rod([x, 1.605, -0.36], [x, 1.782, 0.333], 0.087, ash, Fx.chrome, 10, 0.151);
      k.rod([x, 1.78, 0.325], [x, 1.814, 0.455], 0.153, d === 1 ? brass : railColor, Fx.chrome, 12);
      k.rod([x, 1.813, 0.448], [x, 1.822, 0.474], 0.127, 0x243551, Fx.glass, 12);
      k.rod([x, 1.602, -0.366], [x, 1.576, -0.457], 0.082, iron, Fx.rubber, 8);
    };
    if (pitch) k.pitch(1.681, pitch, lenses);
    else lenses();
  }
}
function observation(g: Grounds, d: number) {
  const viewing = d === 1 ? PI : 0;
  const w = d > 0 ? 48.632 : 34.564,
    depth = d === 1 ? 6.241 : 13.952;
  const t = d === 1 ? 1.89 : 5.379;
  const a = d === 1 ? 0 : PI;
  g.draw((k) => {
    k.flat(0, 0.052, 0, w, depth, 0xaa794f, Fx.deck);
    for (const u of [-1, 1]) {
      k.flat(0, 0.068, u * (depth * 0.5 - 0.217), w - 0.226, 0.157, brass);
      k.flat(u * (w * 0.5 - 0.231), 0.069, 0, 0.121, depth - 0.096, cream);
      k.flat(0, 0.071, d * (0.61 + u * 0.158), w - 0.287, 0.083, navy);
    }
    for (let i = -3; i <= 3; i++) k.flat(i * 3.746, 0.076, -0.674 * d, 1.147, 0.152, cream);
  });
  const trackSide = d === 1 ? -2.077 : 5.326;
  for (const [i, x] of (d === 1
    ? [-20.114, -11.54, -0.622, 10.776, 20.619]
    : [-13.476, -6.236, 0.811, 8.117, 14.291]
  ).entries()) {
    g.solid(x, trackSide, 0.548, 0.552, 1.783);
    g.detail(x, trackSide, 111, (k) => telescope(k, d), viewing + (i - 2) * 0.172);
    if (i % 2 === 1) {
      g.guest(x + d * 0.763, trackSide + d * 0.943, (d === 1 ? 0 : PI) - 0.43, 0.051);
    }
  }
  for (const x of d === 1
    ? [-19.827, -15.921, -10.214, 4.146, 8.114, 17.277, 20.887]
    : [-13.609, -9.912, 1.347, 5.174, 13.911]) {
    const lane = d * t - (d > 0 ? 0.388 : 0);
    g.seat(x, lane, viewing);
    if (Math.floor(x * 12) % 3 !== 0) g.sitter(x + 0.49, lane, viewing);
  }
  for (const x of d === 1 ? [-22.458, -7.747, 12.171, 22.97] : [-15.98, 8.973, 15.94])
    g.post(x, d * t - (d > 0 ? 0.419 : 0), teal, bulb, 4.54);
  const bx = -3.937;
  const bz = d * t;
  g.solid(bx, bz, 5.583, 0.713, 3.551);
  g.draw((k) =>
    k.local(bx, 0, bz, a, () => {
      for (const side of [-1, 1]) {
        k.post(side * 2.151, 0.026, 0, 0.134, 2.421, teal, Fx.panel, 8);
        k.post(side * 2.151, 0.046, 0, 0.207, 0.516, railColor, Fx.chrome, 8);
        k.box(side * 2.729, 2.153, 0, 0.152, 2.328, 0.586, brass, Fx.chrome);
      }
      k.box(0, 2.107, 0, 5.401, 2.352, 0.64, navy, Fx.panel);
      k.box(0, 3.21, 0, 5.717, 0.234, 0.917, teal, Fx.panel);
      k.box(0, 1.053, 0, 5.681, 0.197, 0.73, railColor, Fx.chrome);
      for (const side of [-1, 1])
        k.local(0, 0, 0.331 * side, side === 1 ? 0 : PI, () => {
          k.box(0, 1.231, 0.044, 5.393, 0.184, 0.063, red);
          k.box(0, 3.069, 0.029, 5.054, 0.064, 0.179, bulb, Fx.lamp);
        });
    }),
  );
  g.lamp(bx, bz, 10.871, 0xffdb9c, 0.517);
  if (d > 0) return;
  g.draw((k) => {
    k.flat(0, 0.046, -8.177, 6.113, 4.912, 0xb59778, Fx.deck);
    for (const x of [-14.194, 10.682]) {
      k.local(x, 0, 0.193, 0, () => {
        for (const side of [-1, 1]) {
          k.box(side * 1.631, 0.61, 0, 0.189, 1.146, 0.799, teal, Fx.panel);
          k.box(side * 1.623, 0.173, 0, 0.441, 0.221, 1.444, iron);
          k.rod([side * 1.625, 0.653, 0.019], [side * 1.625, 1.387, 0.776], 0.067, navy, Fx.chrome, 7);
        }
        k.box(0, 1.265, 0.147, 4.455, 0.177, 1.281, teal, Fx.panel, -0.213);
        k.box(0, 1.366, 0.099, 4.216, 0.091, 1.087, 0x426687, Fx.glass, -0.213);
      });
    }
  });
  for (const x of [-14.194, 10.682]) g.solid(x, 0.341, 4.457, 1.224, 1.393);
  g.detail(0, 0.171, 89, (k) => {
    for (const x of [-14.194, 10.682])
      for (let i = -2; i <= 2; i++) {
        k.post(x + i * 0.731, 1.446, -0.022, 0.093, 0.131, i % 2 ? brass : red, Fx.lamp, 7);
      }
    k.local(-11.629, 0.059, -0.171, -1.334, () => person(k, 479, "stand"));
  });
  g.solid(-11.629, 0, 0.559, 0.546, 1.822);
  g.detail(0, 7.273, 108, (k) => {
    for (const x of [-9.31, 10.776]) {
      k.box(x, 2.567, 0, 5.632, 1.217, 0.194, navy, Fx.panel);
      for (const side of [-1, 1]) k.post(x + side * 2.246, 0.032, 0, 0.094, 2.689, railColor, Fx.panel, 6);
      k.local(x, 2.539, -0.153, PI, () => raisedLetters(k, "RUNWAY", 0, 0, 0, 0.59, bulb, 1.158, Fx.lamp));
    }
  });
  for (const x of [-9.31, 10.776]) g.solid(x, 7.273, 5.544, 0.233, 3.161);
}
export function planeSpotting(s: Scenery) {
  for (const site of planeViews) {
    const g = new Grounds(s, site.x, site.z);
    observation(g, site.side);
    g.finish(572);
  }
}
