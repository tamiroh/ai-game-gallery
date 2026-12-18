import { Vector3, type Group } from "three";
import { type Kit, Fx } from "./kit";
import { TAU } from "./map";
import { bandColors } from "./blue-shell";
import { type TrioRig, cravat, eye, curve } from "./trio-rig";
import { type TrioPose } from "./tide-swing";
import { star } from "./postcard";

const { PI, sin, cos } = Math;
const { ink, navy, ivory, steel, sky, brass, honey, teal, ruby, vermilion } = bandColors;
const red = 0xe6352b;
function shell(k: Kit) {
  k.oval(0, 0, 0, 2.632, 1.647, 1.483, red, Fx.lacquer, 21, 12, -0.023, 0, 0, 0.823);
  k.oval(0, -0.24, 0.347, 2.297, 1.322, 1.164, vermilion, Fx.porcelain, 18, 10, 0.01);
  for (const d of [-1, 1]) {
    k.post(0.577 * d, 0.361, 0.208, 0.182, 0.858, red, Fx.lacquer, 13, 0.148);
    k.oval(0.577 * d, 1.176, 0.211, 0.749, 0.818, 0.697, vermilion, Fx.lacquer, 15, 10);
    k.local(0.574 * d, 1.199, 0.534, d * 0.077, () => eye(k, 0, 0, 0, 0.285));
    k.oval(d * 0.698, 0.163, 0.694, 0.387, 0.191, 0.15, 0xff9382, Fx.porcelain, 11, 6, 0, 0.526 * d);
    for (let j = 0; j < 3; j++)
      k.oval(d * (0.946 - 0.173 * j), 0.521 + 0.07 * j, 0.328, 0.141, 0.124, 0.169, 0xfe922c, Fx.porcelain, 8, 5);
  }
  k.oval(0, 0.164, 0.874, 0.486, 0.262, 0.089, ink, Fx.lacquer, 14, 9, 0.319);
  k.oval(0, 0.12, 0.908, 0.279, 0.132, 0.051, 0xf67967, Fx.porcelain, 11, 6, 0.227);
  k.box(0, 0.271, 0.892, 0.288, 0.049, 0.058, ivory, Fx.porcelain, 0.21);
  cravat(k, 0, -0.166, 0.959, 0.334, teal);
  k.local(0, 0.676, -0.192, 0, () => {
    k.pitch(0, -0.26, () => {
      k.post(0, 0, 0, 0.619, 0.098, ivory, Fx.lacquer, 22, 0.694);
      k.post(0, 0.092, 0, 0.427, 0.383, ink, Fx.lacquer, 20, 0.493);
      k.post(0, 0.224, 0, 0.463, 0.087, honey, Fx.chrome, 20, 0.479);
      k.post(0, 0.456, 0, 0.504, 0.081, navy, Fx.lacquer, 20);
    });
  });
}
function feet(k: Kit) {
  for (const d of [-1, 1])
    for (let j = 0; j < 3; j++) {
      const x = 1.282 + 0.131 * j,
        z = -1.076 + j * 0.432;
      k.rod([0.647 * d, 1.438, -0.527], [(x + 0.304) * d, 1.292, z], 0.133, ruby, Fx.lacquer, 9, 0.11);
      k.oval((x + 0.304) * d, 1.292, z, 0.314, 0.344, 0.321, vermilion, Fx.lacquer, 10, 6);
      k.rod([(x + 0.304) * d, 1.286, z], [x * d, 0.136, z + 0.221], 0.144, vermilion, Fx.lacquer, 11, 0.087);
      k.oval(x * d, 0.169, z + 0.29, 0.311, 0.344, 0.452, red, Fx.lacquer, 11, 8);
    }
  k.post(0, 0.037, 0, 0.531, 1.201, ink, Fx.chrome, 18, 0.381);
}
const bassY = 0.881,
  bassZ = 1.214;
function barrel(k: Kit, r: number, h: number) {
  k.post(0, -h, 0, r, 2 * h, teal, Fx.lacquer, 24);
  for (const d of [-1, 1]) {
    k.post(0, h * d - 0.046, 0, r + 0.039, 0.09, honey, Fx.chrome, 24);
    k.post(0, h * d * 0.623 - 0.022, 0, r + 0.018, 0.039, sky, Fx.lacquer, 24);
    k.post(0, (h + 0.039) * d - 0.019, 0, r - 0.034, 0.036, ivory, Fx.porcelain, 24);
  }
  for (let j = 0; j < 12; j++) {
    const a = (TAU * j) / 12,
      x = (r + 0.032) * cos(a),
      z = (r + 0.032) * sin(a);
    k.post(x, -h, z, 0.019, 2 * h, steel, Fx.chrome, 7);
    for (const d of [-1, 1]) k.post(x, d * h - 0.075, z, 0.041, 0.133, steel, Fx.chrome, 8);
  }
}
function drumSet(k: Kit) {
  k.local(0, bassY, bassZ, 0, () => k.pitch(0, PI * 0.5, () => barrel(k, 0.844, 0.437)));
  for (const d of [-1, 1]) {
    const x = 1.287 * d;
    k.post(x, 0.144, 1.417, 0.041, d < 0 ? 1.816 : 1.373, steel, Fx.chrome, 9);
    k.post(x, 0.673, 1.417, 0.064, 0.083, ink, Fx.paint, 10);
    for (let j = 0; j < 3; j++) {
      const a = (j * TAU) / 3;
      k.rod([x, 0.641, 1.417], [x + 0.387 * cos(a), 0.077, 1.417 + 0.387 * sin(a)], 0.028, steel, Fx.chrome, 7);
      k.oval(x + 0.387 * cos(a), 0.057, 1.417 + 0.387 * sin(a), 0.114, 0.114, 0.112, ink, Fx.rubber, 7, 4);
    }
  }
  k.local(1.287, 1.312, 1.417, 0, () => barrel(k, 0.532, 0.232));
}
function resonator(k: Kit) {
  k.rod([0, 0, 0], [0, 0, 0.036], 0.743, navy, Fx.lacquer, 21);
  k.ring(0, 0, 0.052, 0.682, 0.014, brass, Fx.chrome, 24);
  for (let i = -1; i <= 1; i++) {
    curve(
      k,
      19,
      (t) => [t * 0.996 - 0.498, 0.083 * i - 0.179 + 0.043 * sin(TAU * t * 2), 0.06],
      0.017,
      i === 0 ? ivory : sky,
      Fx.paint,
    );
  }
  star(k, 0, 0.241, 0.056, 0.279, honey, Fx.lamp, 5);
}
function cymbal(k: Kit) {
  k.post(0, -0.027, 0, 0.667, 0.033, honey, Fx.chrome, 24, 0.588);
  k.post(0, 0, 0, 0.606, 0.071, brass, Fx.chrome, 24, 0.184);
  k.post(0, 0.061, 0, 0.193, 0.067, honey, Fx.chrome, 15, 0.064);
  k.post(0, 0.121, 0, 0.044, 0.11, ink, Fx.lacquer, 10);
}
function pincer(k: Kit, d: number) {
  k.oval(0, 0, -0.066, 0.616, 0.689, 0.634, red, Fx.lacquer, 16, 10, 0.122);
  for (const f of [-1, 1]) {
    k.oval(
      0.113 * d,
      0.181 * f,
      0.143,
      0.427,
      0.292,
      0.539,
      vermilion,
      Fx.lacquer,
      13,
      9,
      0.41 * f,
      d * 0.113,
      -d * 0.323 * f,
    );
    k.oval(0.116 * d, 0.098 * f, 0.282, 0.254, 0.172, 0.219, ivory, Fx.lacquer, 10, 7);
  }
  k.rod([0.063 * d, 0, -0.252], [0, 0, 0.928], 0.046, 0xffbd69, Fx.woodgrain, 10, 0.029);
  k.oval(0, 0, 0.941, 0.159, 0.149, 0.166, ivory, Fx.porcelain, 11, 6);
}

export function crabKit(rig: TrioRig, stage: Group) {
  const root = rig.joint(stage, "Clacker", -4.812, 0, -0.738);
  root.rotation.y = 0.042;
  rig.part(root, (k) => {
    feet(k);
    drumSet(k);
  });
  const body = rig.part(root, shell);
  body.position.y = 1.976;
  body.position.z = -0.317;
  const skin = rig.part(root, resonator);
  skin.name = "Kick head";
  const disc = rig.part(root, cymbal);
  disc.position.set(-1.287, 1.935, 1.417);
  const beaters = [-1, 1].map((d) => {
    const ride = d < 0;
    const claw = rig.part(root, (k) => pincer(k, d));
    claw.name = ride ? "Ride mallet" : "Snare mallet";
    const start = new Vector3(0.876 * d, 1.736, -0.268);
    const bend = new Vector3();
    const arm = rig.link(root, (k) => k.oval(0, 0, 0.494, 0.338, 0.362, 1.32, ruby, Fx.lacquer, 12, 7));
    const wrist = rig.link(root, (k) => {
      k.oval(0, 0, 0.493, 0.314, 0.311, 1.293, vermilion, Fx.lacquer, 12, 7);
      k.rod([0, 0, 0.421], [0, 0, 0.511], 0.162, brass, Fx.chrome, 11);
    });
    return (q: TrioPose) => {
      const beat = ride ? q.ride : q.snare;
      const h = ride ? 2.43 : 2.056;
      claw.position.set(1.287 * d, h + 0.263 * beat.swing, 0.329 - 0.092 * beat.swing);
      claw.rotation.x = (ride ? 0.386 : 0.416) - 0.971 * beat.swing;
      bend.copy(start).lerp(claw.position, 0.419);
      bend.x += d * (0.389 + 0.217 * beat.swing);
      bend.y -= 0.112;
      arm(start, bend);
      wrist(bend, claw.position);
    };
  });
  return (q: TrioPose, t: number) => {
    body.position.y = 1.97 + 0.052 * q.pulse + 0.079 * q.kick;
    body.rotation.set(0.037 * q.kick, 0.146 * sin(t * 1.884956), 0.112 * cos(t * 7.5398));
    disc.rotation.z = 0.129 * q.ride.shake;
    disc.rotation.x = 0.082 * q.ride.shake;
    skin.position.set(0, bassY, bassZ + 0.506 + 0.052 * q.kick);
    for (const beat of beaters) beat(q);
  };
}
