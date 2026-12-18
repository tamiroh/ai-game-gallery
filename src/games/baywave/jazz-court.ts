import { Group } from "three";
import { type Grounds } from "./grounds";
import { Fx, type Kit, type V, tone } from "./kit";
import { person } from "./citizens";
import { type TrioRig } from "./trio-rig";
import { bandColors } from "./blue-shell";
import { tideBeat } from "./tide-swing";

const { sin, cos, PI } = Math;
const { teal, navy, blue, ivory, honey, ruby } = bandColors;
const center = 10.311;
function inlay(k: Kit) {
  const ray = (t: number, r: number, h: number): V => [center - 6.812 * r * cos(t), h, -8.732 * r * sin(t)];
  const edge = (a: number, b: number, c: number, h: number, fx = Fx.porcelain) => {
    k.sheet(
      68,
      1,
      (u, v) => ray((u - 0.5) * PI, a + v * (b - a), h),
      () => c,
      fx,
      1,
    );
  };
  edge(0.002, 1, navy, 0.022);
  edge(0.018, 0.984, 0xeedcc0, 0.026);
  edge(0.047, 0.925, teal, 0.03);
  edge(0.918, 0.944, honey, 0.032);
  edge(0.973, 0.981, ruby, 0.034);
  for (let i = 0; i < 17; i++) {
    const a = PI * ((i + 0.5) / 17 - 0.5);
    const c = i % 2 ? 0x9ad4cc : 0x669ac5;
    const l = Math.PI / 34;
    k.sheet(
      10,
      1,
      (u, v) => ray(a + (2 * u - 1) * l, 0.088 + v * (0.713 + 0.087 * sin(u * PI)), 0.037),
      (u) => (u < 0.5 ? c : tone(c, 0.819)),
      Fx.tile,
      1,
    );
    const p = ray(a, 0.833, 0.042);
    k.local(...p, PI * 0.25 - a, () => k.flat(0, 0, 0, 0.29, 0.29, i % 2 ? ivory : honey, Fx.lamp));
  }
  for (let j = 0; j < 4; j++) {
    const r = 0.413 + j * 0.087;
    edge(r, r + 0.009, ivory, 0.042);
  }
  for (const d of [-1, 1]) {
    k.flat(14.064, 0.023, 8.303 * d, 8.197, 1.372, navy, Fx.tile);
    k.flat(14.067, 0.029, 8.309 * d, 7.98, 1.15, honey, Fx.tile);
    k.flat(14.063, 0.034, 8.304 * d, 7.849, 1.028, teal, Fx.tile);
    for (let i = 0; i < 11; i++)
      k.local(10.726 + i * 0.655, 0.038, 8.305 * d, PI * 0.25, () =>
        k.flat(0, 0, 0, 0.362, 0.362, i % 2 ? ivory : blue, Fx.porcelain),
      );
  }
}
function applause(rig: TrioRig, parent: Group, x: number, z: number, seed: number, turn: number) {
  const spectator = rig.joint(parent, "Listener", x, -0.218, z);
  spectator.rotation.y = -PI * 0.5 + turn;
  let skin = ivory,
    sleeve = navy;
  rig.part(spectator, (k) => {
    const q = person(k, seed, "concert");
    skin = q.skin;
    sleeve = q.sleeve;
  });
  const hands = [-1, 1].map((d) => {
    const arm = rig.part(spectator, (k) => {
      k.rod([0, 0, 0], [0, 0.183, -0.314], 0.067, sleeve, Fx.paint, 9, 0.049);
      if (sleeve !== skin) k.rod([0, 0.136, -0.23], [0, 0.172, -0.298], 0.067, tone(sleeve, 0.779), Fx.paint, 8, 0.064);
      k.oval(0, 0.199, -0.331, 0.083, 0.184, 0.096, skin, Fx.paint, 9, 5, -0.848, -d * 0.733, 0, 0.676);
      k.oval(0.023 * d, 0.245, -0.297, 0.047, 0.099, 0.05, skin, Fx.paint, 7, 4, -0.502);
    });
    arm.position.set(d * 0.268, 1.072, -0.169);
    return arm;
  });
  const delay = (seed % 13) * 0.004;
  return (t: number) => {
    const beat = ((t - delay) * PI) / tideBeat;
    const open = 1 - Math.pow(0.5 - 0.5 * cos(beat), 3);
    const yaw = Math.asin((0.268 - 0.043) / 0.331) - open * (0.827 + (seed % 5) * 0.038);
    hands[0].rotation.y = -yaw;
    hands[1].rotation.y = yaw;
  };
}
export function jazzCourt(g: Grounds, rig: TrioRig) {
  g.draw(inlay);
  const seats = new Group();
  seats.name = "Jazz court";
  seats.position.set(g.x, g.base, g.z);
  g.s.view.scene.add(seats);
  const clap: ((t: number) => void)[] = [];
  for (const d of [-1, 1]) {
    g.tree(4.112, 8.73 * d, 6.923, d < 0 ? 0 : 4);
    g.tree(19.847, 8.153 * d, 7.565, d < 0 ? 3 : 2);
    g.post(4.348, 2.516 * d, navy, 0xffcc87, 3.811);
    g.post(19.874, 4.669 * d, navy, 0xffd88a, 4.057);
    g.seat(5.438, d * 4.139, PI * 0.5);
    g.seat(5.438, d * 6.846, PI * 0.5);
    g.planter(4.367, 5.326 * d, 1.048, 4.731, teal, true);
    g.planter(19.901, d * 6.428, 1.277, 2.671, navy, true);
    clap.push(applause(rig, seats, 5.448, d * 3.78, 4832 + 163 * d, -d * 0.179));
    clap.push(applause(rig, seats, 5.441, d * 4.674, 537 + 68 * d, -d * 0.209));
    clap.push(applause(rig, seats, 5.435, d * 6.422, 6143 + 73 * d, -d * 0.242));
    for (const z of [3.787, 4.674, 6.422]) g.solid(6.022, z * d, 0.356, 0.52, 1.013);
  }
  g.guest(19.884, -3.218, 2.532, 0.026, "camera");
  return (t: number) => {
    seats.visible = g.s.view.camera.position.distanceToSquared(seats.position) < 78 ** 2;
    if (seats.visible) for (const update of clap) update(t);
  };
}
