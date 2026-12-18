import { Fx, type Kit } from "./kit";
import type { Grounds } from "./grounds";
import { person } from "./citizens";
import { drawing } from "./foundry-drawing";
import { metal, gear } from "./wind-up";
import { raisedLetters } from "./raised-letters";
import { chick, feathers } from "./tin-canary";
import { cabinet } from "./music-repairs";
import { key } from "./elephant-shell";

const { red, navy, patina, linen, brass, enamel, edge, amber } = metal;
const { PI } = Math;
const oak = 0x80412b;

function lamp(k: Kit) {
  k.post(0, 0, 0, 0.193, 0.064, navy, Fx.chrome, 11, 0.173);
  k.rod([0, 0.047, 0], [0.14, 0.522, -0.091], 0.046, patina, Fx.chrome, 7);
  k.rod([0.14, 0.522, -0.091], [-0.254, 0.818, 0.036], 0.037, brass, Fx.chrome, 7);
  k.oval(0.14, 0.522, -0.091, 0.123, 0.123, 0.123, edge, Fx.chrome);
  k.rod([-0.219, 0.811, 0.021], [-0.392, 0.657, 0.114], 0.061, patina, Fx.lacquer, 12, 0.163);
  k.oval(-0.381, 0.661, 0.112, 0.211, 0.207, 0.213, linen, Fx.lamp, 9, 6);
}
function tools(k: Kit, d: number) {
  cabinet(k, 0, 0, 4.718);
  k.local(0.829, 0.979, -0.216, 0, () => lamp(k));
  k.flat(0, 0.981, 0, 1.196, 0.842, 0x176060);
  for (let i = 0; i < 5; i++) {
    const x = 0.767 + 0.286 * i;
    k.local(x, 0.998, 0.209, 0, () => k.pitch(0, -PI / 2, () => gear(k, 0.114 - i * 0.008, 12, i % 2 ? brass : edge)));
  }
  k.box(-1.673, 1.136, -0.063, 0.82, 0.317, 0.552, red, Fx.lacquer);
  k.box(-1.673, 1.306, -0.063, 0.853, 0.079, 0.573, navy, Fx.chrome);
  k.box(-1.673, 1.143, 0.219, 0.138, 0.184, 0.034, edge, Fx.chrome);
  for (const f of [-1, 1]) k.box(-1.673 + f * 0.177, 1.41, -0.011, 0.033, 0.159, 0.036, brass, Fx.chrome);
  k.box(-1.673, 1.486, -0.011, 0.397, 0.03, 0.056, brass, Fx.chrome);
  k.local(0, 0.047, -0.671, PI, () => person(k, d > 0 ? 18171 : 16393, "dj", false, "agent"));
  if (d > 0) {
    k.local(0, 0.981, -0.034, 0.258, () => k.scale(0.175, () => chick(k, 0)));
    k.rod([0.248, 1.258, -0.254], [0.106, 1.153, -0.071], 0.023, navy, Fx.chrome, 8);
    k.rod([0.248, 1.258, -0.254], [0.172, 1.191, -0.174], 0.039, red, Fx.lacquer, 9);
    k.local(1.783, 0.978, -0.216, -0.481, () =>
      k.scale(0.241, () => {
        chick(k, 1);
        for (const side of [-1, 1]) k.local(0.796 * side, 1.08, 0.11, 0, () => feathers(k, 1, side));
      }),
    );
    k.local(-0.613, 1.102, 0.276, 0.093, () => k.pitch(0, -0.617, () => k.scale(0.176, () => feathers(k, 0, 1))));
  } else {
    k.local(0, 1.188, -0.144, 0, () => gear(k, 0.207, 16, brass));
    k.local(1.294, 1.241, -0.114, 0, () => k.scale(0.182, () => key(k)));
    k.local(-0.794, 1.184, 0.113, 0.11, () => gear(k, 0.217, 16, edge));
  }
}
function parts(k: Kit, d: number) {
  k.box(0, 2.366, 0, 4.861, 4.736, 0.299, oak, Fx.deck);
  for (let i = 0; i < 5; i++) {
    const y = 0.34 + i * 0.747;
    k.box(0, y, 0.417, 4.753, 0.119, 0.871, navy, Fx.panel);
    k.box(0, y + 0.056, 0.416, 4.741, 0.048, 0.883, edge, Fx.chrome);
    for (let j = 0; j < 6; j++) {
      const x = (j - 2.5) * 0.77;
      if (i === 2 || i === 4) {
        k.local(x, y + 0.34, 0.558, 0, () => gear(k, 0.26, 12, j % 2 ? amber : brass));
      } else {
        k.box(x, y + 0.323, 0.48, 0.717, 0.483, 0.573, j % 3 === 0 ? red : j % 3 === 1 ? enamel : patina, Fx.lacquer);
        k.box(x, y + 0.348, 0.773, 0.316, 0.151, 0.047, linen);
        k.box(x, y + 0.348, 0.803, 0.157, 0.043, 0.053, brass, Fx.chrome);
      }
    }
  }
  for (const s of [-1, 1]) k.box(s * 2.38, 2.221, 0.378, 0.109, 4.46, 0.726, oak, Fx.woodgrain);
  k.box(0, 4.251, 0.437, 4.815, 0.891, 0.716, patina, Fx.lacquer);
  raisedLetters(k, d > 0 ? "ASSEMBLY" : "PARTS", 0, 4.251, 0.838, 0.394, linen, 1.12, Fx.lamp);
}
export function clockmakers(g: Grounds) {
  const x = 1674.117 - g.x,
    z = -600.927 - g.z;
  g.detail(x, z, 117, drawing);
  g.solid(x, z, 9.693, 0.381, 5.572);
  g.lamp(x, z + 2.16, 9.711, 0xffd279, 0.534);
  for (const d of [-1, 1]) {
    const u = x + d * 7.311;
    g.detail(u, z, 92, (k) => parts(k, d));
    g.solid(u, z + 0.377, 4.857, 1.058, 4.76);
    g.detail(u, z + 3.473, 66, (k) => tools(k, d));
    g.solid(u, z + 3.473, 4.709, 0.963, 1.174);
    g.solid(u, z + 2.802, 0.562, 0.553, 1.895);
    g.lamp(u, z + 3.197, 6.776, 0xffb748, 0.492);
    g.seat(19.763, -27.61 + d * 7.131, PI / 2);
    g.guest(22.419, -27.61 + d * 7.471, -PI / 2 - d * 0.516, 0.041, d > 0 ? "camera" : "admire");
    g.guest(-23.15 + d * 1.649, -36.097, -d * 0.194);
  }
  g.guest(28.997, -46.187, 0.669, 0.06);
  g.guest(14.316, -20.918, 0.923, 0.035, "camera");
  g.guest(-17.772, -27.61 - 5.391, -1.532, 0.044, "admire");
  g.guest(-18.221, -27.61 - 6.124, -1.666, 0.044, "camera");
}
