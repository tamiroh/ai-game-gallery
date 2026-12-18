import { glazing } from "./glasshouse";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import { cream, iron, railColor, type Scenery } from "./scenery";
import { person } from "./citizens";
import { controlDeck, desks } from "./control-deck";

const { sin, cos, PI } = Math;
const ink = 0x24334e,
  navy = 0x25406d,
  light = 0xffe8b5,
  ice = 0xb6ecff;
function gallery(g: Grounds) {
  const y = controlDeck.level;
  const panes = new Kit();
  const rim = (n: number, r: number, h: number): V => [
    sin(((n + 0.5) * TAU) / 12) * r,
    y + h,
    cos(((n + 0.5) * TAU) / 12) * r,
  ];
  g.draw((k) => {
    k.post(0, -0.282, 0, 6.549, 0.22, ink, Fx.panel, 12, 6.597);
    k.post(0, -0.102, 0, 6.529, 0.063, cream, Fx.panel, 12);
    k.post(0, -0.052, 0, 6.418, 0.052, 0x637886, Fx.tile, 12);
    k.post(0, 4.834, 0, 8.237, 0.207, iron, Fx.panel, 12);
    k.post(0, 4.637, 0, 6.817, 0.237, ink, Fx.panel, 12);
    k.post(0, 4.361, 0, 4.233, 0.334, navy, Fx.panel, 24, 4.81);
    k.post(0, 4.258, 0, 2.493, 0.123, railColor, Fx.panel, 24);
    k.post(0, 4.127, 0, 1.913, 0.141, iron, Fx.panel, 24);
    k.post(0, 4.076, 0, 1.528, 0.087, light, Fx.lamp, 24);
    for (let i = 0; i < 12; i++) {
      panes.quad(
        rim(i, 6.412, 0.161),
        rim(i + 1, 6.412, 0.161),
        rim(i + 1, 8.326, 5.043),
        rim(i, 8.326, 5.043),
        0xffffff,
        Fx.glass,
      );
      k.local(0, 0, 0, ((i + 1) * TAU) / 12, () => {
        k.box(0, 0.294, 6.191, 3.34, 0.696, 0.171, ink, Fx.panel);
        k.box(0, 0.629, 6.229, 3.409, 0.078, 0.391, railColor, Fx.chrome);
        k.box(0, 4.497, 5.246, 2.249, 0.239, 0.547, iron, Fx.panel);
        k.box(0, 4.368, 5.246, 2.12, 0.063, 0.432, ice, Fx.lamp);
        k.box(0, 4.754, 7.573, 3.992, 0.213, 0.137, ice, Fx.lamp);
      });
    }
  });
  glazing(g, panes);
}
export function towerVisit(s: Scenery) {
  const g = new Grounds(s, controlDeck.x, controlDeck.z, controlDeck.level);
  gallery(g);
  g.finish(917);
  g.detail(0, 0, 112, (k) => {
    scope(k);
    for (const [i, { angle, s, c, occupied }] of desks.entries())
      k.local(5.154 * s, 0, 5.154 * c, angle + PI, () => workstation(k, occupied, 3321 + i * 79));
  });
}

function scope(k: Kit) {
  k.post(0, 0.011, 0, 1.549, 0.12, iron, Fx.rubber, 48);
  k.post(0, 0.124, 0, 1.377, 0.749, navy, Fx.panel, 24, 1.047);
  k.post(0, 0.529, 0, 1.229, 0.04, ice, Fx.lamp, 36);
  k.post(0, 0.742, 0, 1.185, 0.267, ink, Fx.panel, 36, 1.536);
  k.post(0, 0.966, 0, 1.561, 0.075, railColor, Fx.chrome, 48);
  k.post(0, 1.026, 0, 1.551, 0.056, iron, Fx.rubber, 48);
  k.post(0, 1.073, 0, 1.299, 0.026, 0x52dfc1, Fx.lamp, 56);
  k.post(0, 1.097, 0, 1.279, 0.015, 0x081c25, Fx.rubber, 56);
  for (let j = 0; j < 24; j++) {
    k.local(0, 0, 0, (j * TAU) / 24, () => {
      k.box(0, 0.412, 1.265, 0.214, 0.366, 0.083, ink, Fx.panel, 0.41);
      if (j % 6 === 0) {
        k.box(0, 1.094, 1.411, 0.367, 0.039, 0.117, navy, Fx.panel);
        k.box(0, 1.119, 1.411, 0.285, 0.026, 0.063, j === 0 ? 0xff9e33 : light, Fx.lamp);
      } else if (j % 3 === 0) {
        for (let i = -1; i <= 1; i++)
          k.post(0.108 * i, 1.072, 1.406, 0.043, 0.102, i === 1 ? 0xde4a37 : railColor, Fx.chrome, 8);
      } else {
        for (let i = -1; i <= 1; i++)
          k.box(
            0.086 * i,
            1.089,
            1.382,
            0.057,
            0.035,
            0.11,
            i === 0 ? 0x19c5ad : 0x8bbfdb,
            i === 0 ? Fx.lamp : Fx.chrome,
          );
      }
    });
  }
}
function workstation(k: Kit, occupied: boolean, seed: number) {
  const graphite = 0x151e32,
    blue = 0x39668e;
  k.box(0, 0.376, 0, 2.436, 0.747, 1.021, blue, Fx.panel);
  k.box(0, 0.734, 0.033, 2.694, 0.131, 1.204, cream, Fx.panel);
  k.box(0, 0.669, 0.611, 2.631, 0.091, 0.047, ink, Fx.lacquer);
  k.box(0, 0.81, -0.336, 2.51, 0.141, 0.208, ink, Fx.panel);
  k.box(0, 0.377, 0.521, 1.472, 0.533, 0.068, iron, Fx.panel);
  k.box(0, 1.209, -0.133, 0.126, 0.761, 0.108, iron, Fx.panel);
  k.box(0, 1.334, -0.174, 1.434, 0.829, 0.159, graphite, Fx.rubber);
  k.box(0, 1.333, -0.077, 1.344, 0.755, 0.051, 0x152a35, Fx.panel);
  k.box(0, 0.819, 0.342, 0.954, 0.054, 0.314, graphite);
  for (let i = -7; i <= 7; i++)
    for (let j = -1; j <= 1; j++)
      k.box(i * 0.059, 0.863, 0.339 + 0.077 * j, 0.045, 0.026, 0.056, j < 0 ? 0x8ba9ba : 0xc1cfc9);
  k.oval(0.683, 0.863, 0.373, 0.164, 0.129, 0.219, graphite, Fx.rubber, 8, 5);
  for (const d of [-1, 1]) {
    k.box(d * 0.956, 0.887, 0.032, 0.361, 0.267, 0.361, ink, Fx.rubber);
    k.box(d * 0.956, 1.084, -0.028, 0.481, 0.362, 0.123, graphite, Fx.panel, -0.196);
    k.box(d * 0.956, 1.086, 0.032, 0.409, 0.294, 0.047, 0x156775, Fx.lacquer, -0.196);
    for (let j = 0; j < 5; j++)
      k.box(
        d * 0.953 - 0.063 + 0.021 * j,
        1.172 - 0.044 * j,
        0.083 - 0.008 * j,
        0.161 + 0.043 * j,
        0.019,
        0.032,
        j === 1 ? 0xff9d44 : ice,
        Fx.lamp,
      );
    for (let j = -2; j <= 2; j++)
      k.box(d * 0.946 + 0.075 * j, 0.884, 0.235, 0.042, 0.048, 0.044, j % 3 === 0 ? 0xf6553c : 0x75fdaa, Fx.lamp);
  }
  k.rod([-0.725, 0.792, 0.422], [-0.622, 1.026, 0.586], 0.021, graphite, Fx.chrome, 6);
  k.rod([-0.622, 1.026, 0.586], [-0.591, 1.073, 0.646], 0.055, iron, Fx.rubber, 8);
  k.post(1.149, 0.803, 0.391, 0.083, 0.178, 0xede5c9, Fx.porcelain, 11, 0.094);
  k.post(1.149, 0.974, 0.391, 0.082, 0.011, 0x502518, Fx.lacquer, 11);
  k.post(0, 0.069, 1.425, 0.06, 0.446, iron, Fx.chrome, 8);
  k.oval(0, 0.532, 1.433, 0.604, 0.124, 0.553, ink, Fx.rubber, 12, 6, 0, 0, 0, 0.521);
  k.oval(0, 0.931, 1.681, 0.586, 0.723, 0.146, blue, Fx.rubber, 10, 6, 0.117, 0, 0, 0.524);
  for (let i = 0; i < 5; i++) {
    const a = (i * TAU) / 5;
    const x = 0.302 * sin(a),
      z = 1.413 + 0.302 * cos(a);
    k.rod([0, 0.168, 1.413], [x, 0.106, z], 0.04, iron, Fx.chrome, 6);
    k.oval(x, 0.057, z, 0.107, 0.106, 0.093, graphite, Fx.rubber, 6, 4);
  }
  if (occupied)
    k.local(0, -0.24, 1.421, 0, () => {
      person(k, seed, "seated", false, "agent");
      for (const d of [-1, 1]) k.oval(d * 0.198, 1.601, 0, 0.119, 0.161, 0.166, ink, Fx.rubber, 8, 6);
      k.rod([-0.218, 1.575, 0], [-0.199, 1.52, -0.224], 0.017, iron, Fx.chrome, 6);
      k.rod([-0.201, 1.519, -0.221], [-0.091, 1.518, -0.239], 0.021, ink, Fx.rubber, 6);
    });
}
