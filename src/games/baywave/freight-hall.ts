import { Kit, Fx } from "./kit";
import { Grounds } from "./grounds";
import { portHalls, smooth } from "./map";
import { iron, cream, type Scenery } from "./scenery";
import { pallet } from "./loading-yard";
import { groundCrew } from "./ground-crew";
import { freight } from "./dock-nine";
import { container, forklift } from "./port";
import { raisedLetters } from "./raised-letters";

const navy = 0x123759,
  honey = 0xffb525,
  red = 0xe44524,
  lake = 0x14657b,
  steel = 0x9fadb3;
const { PI, sin } = Math;
const span = 13.116,
  line = 11.983;
function beam(g: Grounds, z: number) {
  g.draw((k) => {
    k.box(0, 8.913, z, 42.816, 0.832, 1.94, honey, Fx.panel);
    for (const n of [-1, 1]) {
      k.box(0, 8.543, z + n * 0.937, 43.117, 0.265, 0.357, navy, Fx.chrome);
      k.box(0, 9.361, z + n * 0.933, 43.072, 0.133, 0.229, red);
      k.box(n * 20.337, 4.282, z, 1.267, 8.643, 1.752, navy, Fx.panel);
      k.box(n * 20.335, 2.016, z, 1.463, 3.973, 1.843, honey, Fx.panel);
      for (let j = 0; j < 5; j++) k.box(n * 20.336, 0.421 + j * 0.744, z, 1.51, 0.312, 1.921, navy);
      k.box(n * span, 0.188, z, 3.432, 0.273, 3.011, lake, Fx.panel);
      k.box(n * span, 0.358, z, 3.487, 0.126, 3.027, steel, Fx.deck);
      k.box(n * span, 0.159, z, 3.472, 0.12, 3.072, honey, Fx.lamp);
      for (const j of [-1, 1]) k.flat(n * span + j * 1.921, 0.026, z, 0.132, 3.289, honey);
      g.solid(n * 20.335, z, 1.543, 1.963, 9.197);
      g.solid(n * span, z, 3.529, 3.129, 2.519);
    }
  });
  g.detail(0, z, 118, (k) => {
    for (const m of [-1, 1]) {
      k.local(0, 8.988, m * 1.047, m < 0 ? PI : 0, () => {
        k.box(0, 0, 0, 6.871, 0.802, 0.238, navy);
        raisedLetters(k, z > 0 ? "CRANE 2" : "CRANE 1", 0, 0, 0.143, 0.486, cream, 1.278, Fx.lamp);
      });
      for (const e of [-1, 1]) {
        k.box(m * 16.788, 8.587, e * 1.617, 1.026, 0.408, 0.617, iron);
        k.box(m * 16.788, 8.405, e * 1.617, 0.936, 0.12, 0.554, 0xffe489, Fx.lamp);
        for (let i = 0; i <= 8; i++)
          k.box(e * (3.904 + 1.751 * i), 8.994, m, 0.287, 0.517, 0.131, navy, Fx.paint, 0, 0, 0.347);
        k.rod([m * 20.337, 5.631, e * 1.331], [m * 20.344, 8.918, e * 1.447], 0.075, steel, Fx.chrome, 6);
      }
      k.box(m * 20.337, 8.441, 0, 0.541, 0.432, 3.883, iron);
    }
  });
}
function bridge(g: Grounds, d: number) {
  const z = d * line;
  beam(g, z);
  const k = new Kit(),
    view = g.s.view;
  k.box(0, 0, 0, 2.451, 0.538, 2.301, red, Fx.panel);
  k.box(0, -0.331, 0, 2.393, 0.183, 2.358, honey);
  for (const n of [-1, 1]) {
    k.rod([-0.963, 0, n * 1.11], [0.961, 0, n * 1.11], 0.327, iron, Fx.chrome, 10);
    k.box(n * 1.062, -0.427, 0, 0.186, 0.21, 2.05, navy);
    k.post(n * 1.042, -0.674, 0.912, 0.11, 0.192, 0xff851c, Fx.neon, 8);
  }
  const trolley = view.mesh(k);
  for (const a of [-1, 1]) for (const b of [-1, 1]) k.post(a * 0.833, 0, b * 0.644, 0.033, 1, iron, Fx.chrome, 6);
  const cables = view.mesh(k);
  k.local(0, 0.157, 0, 0, () => (d > 0 ? freight(k) : pallet(k, 5)));
  k.box(0, 0.081, 0, 2.092, 0.157, 1.673, navy, Fx.panel);
  k.box(0, 2.081, 0, 2.141, 0.232, 1.687, honey, Fx.lacquer);
  for (const a of [-1, 1]) {
    k.box(a * 0.961, 1.021, 0, 0.116, 2.065, 1.682, honey, Fx.mesh);
    for (const b of [-1, 1]) k.box(a * 0.964, 1.132, b * 0.769, 0.169, 2.146, 0.143, red);
    k.box(0, 0.226, a * 0.788, 2.054, 0.17, 0.153, steel);
    k.box(0, 2.23, a * 0.799, 2.161, 0.136, 0.166, navy);
    for (let i = -3; i <= 3; i++) k.box(0.27 * i, 2.071, 0.849 * a, 0.095, 0.194, 0.054, navy, Fx.paint, 0, 0, 0.514);
  }
  const load = view.mesh(k);
  const site = portHalls[0],
    worldZ = site.z + z;
  return (time: number, near: boolean) => {
    trolley.visible = cables.visible = load.visible = near;
    if (!near) return;
    const t = (time + (d > 0 ? 4 : 0)) % 16;
    const u = t % 8,
      travel = smooth(1.913, 6.071, u);
    const x = site.x + (t < 8 ? 1 : -1) * span * (2 * travel - 1);
    const h = 0.423 + 4.726 * smooth(0.294, 1.984, u) * smooth(7.713, 6.022, u);
    const lean = 0.034 * sin(2 * PI * travel) * (t < 8 ? 1 : -1);
    trolley.position.set(x, 8.109, worldZ);
    load.position.set(x + lean * 3.341, h, worldZ);
    load.rotation.z = lean;
    cables.position.set(x + lean * 1.094, h + 2.121, worldZ);
    cables.scale.y = 5.652 - h;
    cables.rotation.z = lean;
  };
}
function docks(g: Grounds, d: number) {
  const z = d * 20.011;
  for (const n of [-1, 1]) {
    g.draw((k) => {
      k.local(n * span, 0, z, 0, () => {
        for (let i = 0; i < 3; i++) {
          for (const r of [0, 1])
            k.local(0, 0.036 + i * 2.612, 2.633 * (r - 0.5), 0, () =>
              container(k, [lake, red, 0x374762, 0xd99831][(i + r + (d === n ? 2 : 0)) % 4], i + r + 2 + d + n),
            );
        }
      });
    });
    g.solid(n * span, z, 12.377, 5.182, 7.889);
    const x = span * n + 2.93 * n;
    g.detail(x, d * 6.093, 154, (k) => {
      for (let j = 0; j < 4; j++) {
        const u = (j - 1.5) * 2.11;
        k.local(u, 0.032, 0, 0, () => pallet(k, j + 5));
        k.local(u, 2.212, 0, 0, () => freight(k));
        if (j !== 1) k.local(u, 4.128, 0, 0, () => pallet(k, j + 2));
      }
      for (const y of [2.141, 4.046, 6.037]) k.box(0, y, 0, 8.713, 0.157, 1.849, red, Fx.panel);
      for (let j = -2; j <= 2; j++)
        for (const side of [-1, 1]) k.box(2.112 * j, 3.154, 0.868 * side, 0.1, 6.267, 0.148, navy);
    });
    g.solid(x, d * 6.093, 8.712, 1.886, 6.296);
    g.lamp(n * span, d * 14, 11.214, 0xffc374, 0.473);
  }
  g.detail(-d * 8.322, d * 10.292, 151, (k) => k.local(0, 0.059, 0, 0, () => forklift(k)), d > 0 ? 0 : PI);
  g.solid(-d * 8.322, d * 11.317, 1.936, 4.934, 3.389);
  groundCrew(g, -d * 6.421, d * 10.691, d > 0 ? 1.341 : -1.843);
  groundCrew(g, d * 9.716, 13.392 * d, d > 0 ? -1.037 : 2.232);
  g.guest(d * 5.478, 6.006 * d, d > 0 ? -2.462 : 0.639, 0.046, "admire");
  g.draw((k) => {
    for (const n of [-1, 1]) {
      const a = 5.477 * n;
      for (const j of [-1, 1]) {
        const v = d * 11.983 + j * 2.39;
        k.post(a, 0.033, v, 0.125, 1.104, navy, Fx.panel, 7);
        k.post(a, 1.051, v, 0.171, 0.189, honey, Fx.lamp);
        g.solid(a, v, 0.298, 0.317, 1.27);
      }
      for (const y of [0.551, 1.028]) k.box(a, y, d * 11.983, 0.087, 0.082, 4.842, honey);
      g.solid(a, 11.983 * d, 0.159, 4.824, 1.13);
    }
  });
}
export function freightHall(s: Scenery) {
  const { x, z } = portHalls[0];
  const g = new Grounds(s, x, z);
  const cranes = [-1, 1].map((d) => {
    docks(g, d);
    return bridge(g, d);
  });
  g.finish(366);
  return (time: number) => {
    const eye = s.view.camera.position;
    const active = (eye.x - x) ** 2 + (eye.z - z) ** 2 < 141 ** 2;
    for (const move of cranes) move(time, active);
  };
}
