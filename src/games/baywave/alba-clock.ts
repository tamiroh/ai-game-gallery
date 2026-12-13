import { arch, fanlight } from "./arcades";
import { clockFace, timepiece } from "./carillon";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V, tone } from "./kit";
import { TAU } from "./map";
import { badge } from "./signs";
import type { Scenery } from "./scenery";

const { sin, cos, PI, pow } = Math;
const ivory = 0xfff0cf,
  rust = 0xbd4d2e,
  yellow = 0xffb947,
  teal = 0x127c79,
  bronze = 0x996542;
const ochre = 0xdc7c3b,
  apricot = 0xf49b4f,
  sand = 0xd9b77f,
  marine = 0x164468,
  iron = 0x263544;
const site = { x: 2941.38, z: 1346.84 };
const dial = 25.641,
  radius = 2.792,
  edge = 4.841;
function band(k: Kit, y: number, size: number, c: number) {
  k.box(0, y - 0.292, 0, size - 0.121, 0.321, size - 0.121, c, Fx.stone);
  k.box(0, y, 0, size + 0.138, 0.28, size + 0.138, ivory, Fx.marble);
  k.box(0, y + 0.194, 0, size + 0.35, 0.133, size + 0.35, rust, Fx.stone);
}

function crown(k: Kit) {
  k.post(0, 39.674, 0, 5.692, 0.441, ivory, Fx.marble, 8, 5.543);
  k.post(0, 40.061, 0, 5.576, 0.337, teal, Fx.azulejo, 8, 5.821);
  const point = (u: number, v: number, r: number): V => {
    const t = TAU * u,
      h = 40.381 + v * 11.635;
    const w = r * (0.069 + 5.784 * pow(1 - v, 1.432) * (0.989 + 0.064 * cos(v * 11)));
    return [sin(t) * w, h, cos(t) * w];
  };
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) / 8,
      b = (i + 1.5) / 8;
    k.sheet(
      6,
      17,
      (u, v) => {
        const p = point(a, v, 1),
          q = point(b, v, 1);
        return [p[0] + (q[0] - p[0]) * u, p[1], p[2] + (q[2] - p[2]) * u];
      },
      (_, v) => tone(teal, 0.951 + 0.121 * sin(v * 7.924)),
      Fx.azulejo,
    );
    for (let j = 0; j < 18; j++)
      k.rod(
        point(a, j / 18, 1.001),
        point(a, (j + 1) / 18, 1.001),
        0.099,
        j < 6 ? ivory : yellow,
        Fx.chrome,
        6,
        0.091,
        false,
      );
  }
  for (const [h, r] of [
    [40.512, 5.813],
    [46.72, 2.074],
    [49.826, 0.811],
  ]) {
    k.local(0, h, 0, PI / 8, () => k.post(0, 0, 0, r, 0.193, yellow, Fx.chrome, 8, r - 0.043));
  }
  k.post(0, 51.38, 0, 0.131, 4.641, bronze, Fx.chrome, 8);
  k.oval(0, 52.631, 0, 1.516, 1.727, 1.524, 0xf7b247, Fx.chrome, 16, 10);
  k.oval(0, 55.969, 0, 0.374, 0.431, 0.367, 0xffd766, Fx.lamp, 10, 6);
  k.rod([-1.671, 54.668, 0], [1.933, 54.668, 0], 0.067, yellow, Fx.chrome);
  k.tri([1.921, 54.289, 0], [2.711, 54.635, 0], [1.921, 54.949, 0], yellow, Fx.lamp);
  k.tri([1.921, 54.949, 0], [2.711, 54.635, 0], [1.921, 54.289, 0], yellow, Fx.lamp);
  k.box(-1.576, 54.681, 0, 1.133, 0.693, 0.061, yellow, Fx.chrome);
}

function bells(k: Kit) {
  for (let n = 0; n < 4; n++) {
    k.local(0, 30.282, 0, (n * PI) / 2, () => {
      for (const d of [-1, 1]) {
        k.local(2.232 * d, 0, 4.079, 0, () => arch(k, 1.833, 5.913, 0.652, 0.411, ivory, apricot, Fx.limewash));
        k.post(4.271 * d, -0.317, 4.33, 0.397, 8.861, ivory, Fx.marble, 8, 0.352);
      }
      k.box(0, 0.257, 3.988, 9.221, 0.478, 1.279, ivory, Fx.stone);
      k.box(0, 1.406, 4.214, 8.523, 0.143, 0.302, ivory, Fx.stone);
      for (let j = -9; j <= 9; j++) k.post(j * 0.444, 0.49, 4.209, 0.12, 0.946, ivory, Fx.marble, 6, 0.162);
      k.box(0, 8.813, 4.239, 9.527, 0.875, 0.846, apricot, Fx.limewash);
    });
  }
  k.box(0, 37.384, 0, 8.946, 0.432, 0.542, bronze, Fx.deck);
  k.box(0, 37.368, 0, 0.541, 0.423, 8.928, bronze, Fx.deck);
  for (const d of [-1, 1])
    for (const t of [-1, 1]) {
      const x = d * 1.937,
        z = t * 1.972,
        h = d === t ? 33.118 : 33.887;
      k.post(x, h + 1.977, z, 0.158, 37.177 - h - 1.968, iron, Fx.chrome);
      k.post(x, h, z, 1.23, 0.379, bronze, Fx.chrome, 16, 0.821);
      k.post(x, h + 0.335, z, 0.833, 1.457, bronze, Fx.bronze, 16, 0.581);
      k.oval(x, h + 1.819, z, 1.127, 0.876, 1.127, bronze, Fx.bronze, 11, 8);
      k.oval(x, h - 0.011, z, 0.571, 0.956, 0.567, iron, Fx.chrome);
    }
  band(k, 39.522, 10.094, ochre);
  crown(k);
}

export function harborClock(s: Scenery) {
  const g = new Grounds(s, site.x, site.z);
  g.draw((k) => {
    k.box(0, 3.721, 0, 10.638, 9.994, 10.673, rust, Fx.limewash);
    k.box(0, 17.742, 0, 9.64, 24.134, 9.64, apricot, Fx.limewash);
    band(k, 8.717, 10.863, sand);
    band(k, 19.551, 10.457, ochre);
    band(k, 30.03, 10.387, rust);
    for (let i = 0; i < 4; i++) {
      k.local(0, 0, 0, (i * PI) / 2, () => {
        for (let j = -1; j <= 1; j++) {
          const x = j * 2.168;
          fanlight(k, x, 11.172, 4.844, 1.376, 4.187, marine, ivory, teal, true);
          k.box(x, 10.983, 4.972, 1.889, 0.251, 0.474, sand, Fx.marble);
          k.oval(x, 17.688, 4.838, 1.316, 1.332, 0.192, teal, Fx.azulejo, 16, 8);
          k.oval(x, 17.688, 4.954, 0.791, 0.777, 0.163, ivory, Fx.lamp, 14, 8);
        }
        k.local(0, dial, edge, 0, () => clockFace(k, radius));
        for (const d of [-1, 1]) {
          k.box(4.264 * d, 19.477, 4.798, 0.842, 21.641, 0.452, ivory, Fx.stone);
          k.box(4.238 * d, 19.512, 5.043, 0.401, 20.974, 0.087, sand, Fx.limewash);
          k.box(3.777 * d, 4.217, 5.412, 0.632, 8.316, 0.498, ivory, Fx.stone);
          k.box(4.806 * d, 4.206, 5.332, 0.429, 8.547, 0.644, sand, Fx.stone);
        }
        k.box(0, 20.683, 4.856, 7.771, 0.801, 0.093, marine, Fx.azulejo);
        if (i === 0) {
          k.local(0, 0.147, 5.746, 0, () => arch(k, 2.174, 3.241, 0.436, 0.347, ivory, rust, Fx.limewash, 24));
          k.box(0, 1.783, 5.427, 4.617, 3.422, 0.147, teal, Fx.shutter);
          k.box(0, 0.122, 5.871, 5.967, 0.334, 1.203, ivory, Fx.marble);
          k.rod([0, 3.192, 5.35], [0, 3.192, 5.452], 2.228, marine, Fx.glass, 28);
          k.box(0, 1.797, 5.552, 0.099, 3.671, 0.147, bronze, Fx.chrome);
          for (const d of [-1, 1]) k.oval(d * 0.263, 1.67, 5.581, 0.211, 0.232, 0.198, yellow, Fx.chrome, 8, 6);
          k.box(0, 7.253, 5.531, 6.271, 1.933, 0.289, marine);
          badge(k, 0, 7.247, 5.698, 6.181, 1.768, "porto");
        } else
          for (let j = -1; j <= 1; j++) fanlight(k, j * 2.421, 4.239, 5.401, 1.275, 2.857, marine, ivory, bronze, true);
      });
    }
    bells(k);
  });
  g.solid(0, 0, 11.163, 11.271, 40.511);
  g.solid(0, 5.589, 5.71, 1.27, 6.181);
  g.s.city.footprints.push({ ...site, w: 10.942, d: 10.942 });
  for (const d of [-1, 1]) {
    g.lamp(d * 4.338, 7.424, 10.966, 0xffc573, 0.718);
    g.planter(d * 4.723, 6.784, 2.247, 1.214, marine, true);
  }
  g.finish(1803);
  return timepiece(s, dial, radius, edge, site);
}
