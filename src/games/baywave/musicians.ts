import * as T from "three";
import { type ConcertKit } from "./concert-light";
import { tierHeight } from "./auditorium";
import { type Kit, type V, pick, Fx, tone } from "./kit";
import { face } from "./citizens";
import { dice, TAU } from "./map";
import { orchestraBeat } from "./waltz";
import { fiddle, horsehair, harp, winds, brassWind } from "./luthier";

type Role =
  | "violin"
  | "viola"
  | "cello"
  | "bass"
  | "harp"
  | "flute"
  | "oboe"
  | "horn"
  | "trumpet"
  | "timpani"
  | "baton"
  | "cymbals";
type Pulse = ReturnType<typeof orchestraBeat>;
const ink = 0x181528,
  black = 0x141425,
  white = 0xfff1dd,
  brass = 0xc68939,
  gold = 0xf3b658;
const tux = [0x171729, 0x17223b, 0x272134, 0x291d36, 0x122233];
const palette = [0x9e573c, 0xb77251, 0xf0a268, 0xf3b787, 0xffc596, 0xffd4ac];
const locks = [0x201525, 0x251623, 0x4d2b25, 0x39232d, 0x914627, 0x594442];
const { sin, cos } = Math;
const up = new T.Vector3(0, 1, 0);
function chair(k: Kit) {
  k.oval(0, 0.453, 0.011, 0.581, 0.119, 0.597, 0x751933, Fx.paint, 10, 6, 0, 0, 0, 0.576);
  k.oval(0, 0.77, 0.253, 0.553, 0.433, 0.116, 0x851c41, Fx.paint, 10, 6, 0.178, 0, 0, 0.641);
  for (const side of [-1, 1]) {
    k.rod([side * 0.179, 0.057, -0.234], [side * 0.182, 0.426, -0.188], 0.027, ink, Fx.chrome);
    k.rod([side * 0.179, 0.018, 0.204], [side * 0.176, 0.89, 0.289], 0.024, brass, Fx.chrome);
    k.rod([side * 0.179, 0.057, -0.234], [side * 0.179, 0.168, 0.224], 0.021, brass, Fx.chrome);
  }
}
export function tuxedo(k: Kit, c: number, skin: number, hair: number, seed: number, conductor: boolean) {
  const r = dice(seed);
  const gown = !conductor && r() > 0.62;
  const lapel = tone(c, 1.387);
  k.oval(0, 0.206, 0.014, 0.474, 0.666, 0.323, c, Fx.paint, 12, 8, 0.034, 0, 0, 0.633);
  k.oval(0, 0.322, -0.097, 0.276, 0.387, 0.164, white, Fx.paint, 10, 6, 0.13);
  for (const sign of [-1, 1]) {
    k.oval(0.129 * sign, 0.306, -0.147, 0.099, 0.384, 0.071, lapel, Fx.paint, 8, 5, 0, 0, -0.467 * sign, 0.729);
    k.oval(
      0.047 * sign,
      0.423,
      -0.178,
      0.109,
      0.071,
      0.057,
      conductor ? white : 0x641d35,
      Fx.paint,
      7,
      4,
      0.1,
      0,
      sign * 0.247,
    );
    k.oval(0.193 * sign, 0.411, -0.007, 0.178, 0.195, 0.212, c, Fx.paint, 8, 6);
  }
  k.oval(0, 0.431, -0.216, 0.056, 0.046, 0.041, brass, Fx.chrome, 6, 4);
  for (let i = 0; i < 3; i++) k.oval(0, 0.295 - i * 0.087, -0.17, 0.023, 0.027, 0.022, ink, Fx.chrome, 6, 4);
  k.box(-0.155, 0.314, -0.159, 0.113, 0.028, 0.023, white, Fx.paint, 0, 0, -0.174);
  if (conductor) {
    k.oval(0, 0.463, 0, 0.344, 0.138, 0.3, white, Fx.paint, 9, 5);
    for (const s of [-1, 1]) {
      k.oval(s * 0.113, -0.138, 0.147, 0.226, 0.578, 0.069, c, Fx.paint, 9, 6, -0.03, 0.022, -s * 0.039, 0.65);
      k.oval(s * 0.082, 0.051, 0.173, 0.036, 0.039, 0.029, brass, Fx.chrome, 6, 4);
    }
  }
  k.local(0, -0.862, 0, 0, () => face(k, r, skin, hair, gown, false, "stand"));
}
export function lower(k: Kit, c: number, standing: boolean, spread: boolean) {
  if (!standing) chair(k);
  for (const side of [-1, 1]) {
    const width = spread ? 0.213 : 0.141;
    const knee: V = [side * width, standing ? 0.486 : 0.476, standing ? -0.048 : -0.338];
    const ankle: V = [side * (width + 0.026), 0.135, standing ? 0.039 * side : -0.382];
    k.rod([side * 0.124, standing ? 0.892 : 0.508, 0], knee, 0.119, c, Fx.paint, 9, 0.089);
    k.oval(...knee, 0.178, 0.178, 0.181, c, Fx.paint, 9, 5);
    k.rod(knee, ankle, 0.091, c, Fx.paint, 9, 0.062);
    k.oval(
      ankle[0],
      0.081,
      ankle[2] - 0.057,
      0.153,
      0.158,
      0.337,
      black,
      Fx.chrome,
      9,
      5,
      -0.041,
      -0.201 * side,
      0,
      0.682,
    );
  }
}
function musicStand(k: Kit, x: number, h: number, z: number) {
  const r = dice(Math.floor((x + 1.32) * 4113));
  k.post(x, 0, z, 0.124, 0.057, ink, Fx.chrome, 7, 0.061);
  k.post(x, 0.035, z, 0.017, h - 0.031, ink, Fx.paint, 7);
  k.post(x, h - 0.176, z, 0.03, 0.166, brass, Fx.chrome, 6);
  k.local(x, h, z, 0, () => {
    k.box(0, 0, 0, 0.562, 0.362, 0.038, black, Fx.paint, -0.461);
    k.box(0, -0.149, 0.109, 0.57, 0.047, 0.144, ink, Fx.paint);
    for (const s of [-1, 1]) {
      k.local(s * 0.129, 0.034, 0.029, -s * 0.079, () => {
        k.box(0, 0, 0, 0.248, 0.32, 0.023, white, Fx.paint, -0.461);
        for (let i = 0; i < 5; i++) {
          const y = (i - 2) * 0.051;
          k.box(0, y, -y * 0.493 + 0.017, 0.192, 0.004, 0.006, 0x584853, Fx.paint);
          for (let j = 0; j < 6; j++) {
            const b = y + 0.031 * (r() - 0.5);
            k.box((j - 2.51) * 0.029, b, -b * 0.493 + 0.018, 0.012, 0.014, 0.006, ink);
          }
        }
      });
    }
  });
}
export function arm(parts: Pick<ConcertKit, "part">, parent: T.Group, side: number, color: number, skin: number) {
  const upper = parts.part(parent, (k) => {
    k.post(0, -0.021, 0, 0.097, 1.028, color, Fx.paint, 9, 0.077);
    k.oval(0, 0.972, 0, 0.152, 0.441, 0.157, color, Fx.paint, 8, 5);
  });
  const lower = parts.part(parent, (k) => {
    k.post(0, 0, 0, 0.078, 0.797, color, Fx.paint, 9, 0.057);
    k.post(0, 0.711, 0, 0.061, 0.123, white, Fx.paint, 8, 0.052);
    k.oval(0, 0.966, 0, 0.119, 0.521, 0.128, skin, Fx.paint, 8, 5, -0.04, 0, 0, 0.788);
    k.oval(-side * 0.042, 0.952, -0.031, 0.057, 0.315, 0.076, skin, Fx.paint, 6, 4);
  });
  const shoulder = upper.position.set(0.209 * side, 0.407, -0.047);
  const vector = new T.Vector3(),
    pole = new T.Vector3(),
    delta = new T.Vector3();
  return (hand: T.Vector3) => {
    const d = vector.subVectors(hand, shoulder).length();
    vector.normalize();
    pole.set(side * 0.552, -0.941, 0.362);
    pole.addScaledVector(vector, -pole.dot(vector)).normalize();
    const half = d * 0.506;
    const lift = Math.sqrt(Math.max(0.0027, 0.307 ** 2 - half ** 2));
    lower.position.copy(shoulder).addScaledVector(vector, half).addScaledVector(pole, lift);
    delta.subVectors(lower.position, shoulder);
    upper.scale.y = delta.length();
    upper.quaternion.setFromUnitVectors(up, delta.normalize());
    delta.subVectors(hand, lower.position);
    lower.scale.y = delta.length();
    lower.quaternion.setFromUnitVectors(up, delta.normalize());
  };
}
class Player {
  root = new T.Group();
  torso = new T.Group();
  left = new T.Vector3();
  right = new T.Vector3();
  private followLeft;
  private followRight;
  offset: number;
  constructor(
    readonly parts: ConcertKit,
    readonly role: Role,
    id: number,
    pos: V,
    rotation: number,
  ) {
    const r = dice(83291 + id * 8879);
    const baton = role === "baton",
      bass = role === "bass",
      large = bass || role === "cello";
    const standing = baton || bass || role === "timpani" || role === "cymbals";
    const color = baton ? ink : pick(r, tux),
      skin = baton ? 0xfcbc89 : pick(r, palette);
    const hair = baton ? 0x54404a : pick(r, locks);
    this.root.position.set(...pos);
    this.root.rotation.y = rotation;
    this.torso.position.y = standing ? 0.878 : 0.514;
    this.root.add(this.torso);
    parts.part(this.root, (k) => {
      lower(k, color, standing, large);
      if (baton) musicStand(k, 0, 0.955, -0.614);
      else if (!standing && role !== "harp") musicStand(k, large ? 0.534 : 0.24, 0.798, -0.744);
    });
    parts.part(this.torso, (k) => tuxedo(k, color, skin, hair, id * 7363 + 78, baton));
    this.followLeft = arm(parts, this.torso, -1, color, skin);
    this.followRight = arm(parts, this.torso, 1, color, skin);
    this.offset = r() * TAU;
  }
  update(t: number, p: Pulse) {
    const strength = this.role === "baton" ? 0.173 : 0.054;
    this.torso.rotation.x =
      -0.061 + strength * (0.414 * cos(p.beat * TAU + this.offset * 0.14) + 0.482 * sin((p.beat * TAU) / 3));
    this.torso.rotation.z = strength * 0.406 * sin(t * Math.PI + this.offset);
    this.followLeft(this.left);
    this.followRight(this.right);
  }
}
type Move = (t: number, p: Pulse) => void;
function baton(a: Player): Move {
  const wand = a.parts.part(a.torso, (k) => {
    k.rod([-0.094, 0, 0], [0.043, 0, 0], 0.017, ink, Fx.chrome, 7, 0.012);
    k.rod([0, 0, 0], [0.464, 0, 0], 0.012, white, Fx.paint, 7, 0.004);
    k.oval(0.465, 0, 0, 0.014, 0.014, 0.014, cream, Fx.lamp, 6, 4);
  });
  return (t, p) => {
    const phase = p.beat * TAU,
      arc = phase / 3;
    const power = p.solo ? 0.65 : p.bar >= 12 ? 1.117 : 0.997;
    const contact = (0.5 + 0.5 * cos(phase)) ** 2;
    const lift = 0.191 + 0.312 * power * (1 - contact) + 0.183 * Math.sin(arc - 1.332);
    a.right.set(0.276 + 0.23 * power * sin(arc + 0.127), lift, -0.365 - 0.119 * contact);
    a.left.set(
      -0.369 - 0.239 * power * (0.5 + 0.5 * sin(arc - 0.283)),
      0.247 + 0.142 * sin(arc - 0.72) + 0.168 * (0.5 + 0.5 * sin(t * Math.PI * 0.49)),
      -0.379 + 0.124 * Math.cos(arc),
    );
    wand.position.copy(a.right);
    wand.rotation.set(0, 1.05 - 0.839 * sin(arc - 0.66), 0.83 - contact * 1.021 + 0.323 * sin(arc - 2.18), "YXZ");
  };
}
const cream = 0xfff2cd;

function strings(a: Player): Move {
  const bass = a.role === "bass",
    large = bass || a.role === "cello",
    lead = a.role === "violin";
  const scale = bass ? 2.267 : large ? 1.904 : lead ? 0.994 : 1.138;
  const kit = a.parts;
  const craft = kit.part(a.torso, (k) =>
    fiddle(k, bass ? 0x914521 : large ? 0xb4491b : lead ? 0xe16620 : 0xaf3517, large),
  );
  const bow = kit.part(a.torso, (k) => horsehair(k, large));
  const longitudinal = large
    ? new T.Vector3(bass ? -0.421 : -0.309, 0.951, 0.219)
    : new T.Vector3(-0.61, 0.047, -0.793);
  longitudinal.normalize();
  const toward = large ? new T.Vector3(0.171, 0.342, -1) : new T.Vector3(-0.112, 1, -0.234);
  const cross = new T.Vector3().crossVectors(longitudinal, toward).normalize();
  toward.crossVectors(cross, longitudinal).normalize();
  craft.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(cross, longitudinal, toward));
  if (large) craft.position.set(bass ? 0.151 : 0, bass ? -0.181 : 0.081, -0.437);
  else craft.position.set(-0.143, 0.431, -0.251);
  craft.scale.setScalar(scale);
  if (large) {
    const pin = kit.part(a.torso, (k) => k.post(0, -0.265, 0, 0.012, 0.315, ink, Fx.chrome, 6));
    pin.position.copy(craft.position).addScaledVector(longitudinal, -0.182 * scale);
  }
  const bowTilt = new T.Quaternion(),
    axis = new T.Vector3(0, 1, 0);
  return (t, p) => {
    const angle = lead ? p.stroke : bass ? p.beat + 3 * p.bar : (p.beat + 3 * p.bar) * 0.667;
    const bowing = cos(Math.PI * angle + 0.112 * sin(a.offset));
    const pluck = p.solo ? 1 : 0;
    const length = 0.191 * bowing * (1 - 0.625 * pluck);
    const travel = large ? 0.281 + length : 0.252 + length * 0.863;
    const tilt = 0.113 * sin((p.beat * TAU) / 3 + a.offset) + 0.147 * sin(t * 3);
    a.left
      .copy(craft.position)
      .addScaledVector(longitudinal, (0.248 + 0.036 * sin(p.note + 1.26 * a.offset) + 0.004 * sin(t * 34)) * scale)
      .addScaledVector(toward, 0.003 * scale)
      .addScaledVector(cross, large ? 0.044 : -0.054);
    a.right
      .copy(craft.position)
      .addScaledVector(longitudinal, (0.037 + 0.012 * bowing) * scale)
      .addScaledVector(toward, (large ? 0.098 : 0.073) * scale)
      .addScaledVector(cross, large ? -travel : travel);
    a.right.addScaledVector(toward, Math.sin(tilt) * (large ? travel : -travel));
    bow.quaternion.copy(craft.quaternion).multiply(bowTilt.setFromAxisAngle(axis, tilt));
    bow.position.copy(a.right);
  };
}
function wind(a: Player): Move {
  const flute = a.role === "flute",
    horn = a.role === "horn",
    reed = a.role === "oboe";
  const pipe = a.parts.part(a.torso, (k) => {
    if (flute || reed) winds(k, flute);
    else brassWind(k, horn);
  });
  const lip = new T.Vector3(0, 0.639, -0.214);
  return (t, p) => {
    const v = sin((p.beat * TAU) / 3 + a.offset);
    const lowering = flute || reed ? (p.solo ? 0 : 0.137) : Math.sin((Math.PI * p.beat) / 3) ** 2 * 0.19;
    if (flute) {
      pipe.rotation.set(0.022, 0.438, -0.111 + 0.076 * v - lowering);
      pipe.position.copy(lip);
      a.left.set(0.077, -0.016, -0.016);
      a.right.set(0.413, 0.012, -0.014);
    } else if (reed) {
      pipe.rotation.set(0.566 - lowering + 0.038 * v, 0.016, 0.126);
      pipe.position.copy(lip);
      a.left.set(-0.028, -0.244, 0.006);
      a.right.set(0.009, -0.461, 0);
    } else {
      pipe.rotation.set(-0.163 + 0.142 * sin(t * 3 + a.offset) - lowering, -0.017, 0.132, "YXZ");
      pipe.position.set(0, 0, -0.155).applyQuaternion(pipe.quaternion).add(lip);
      a.left.set(-0.015, horn ? -0.121 : -0.076, -0.152);
      a.right.set(horn ? 0.198 : 0.098, horn ? -0.293 : 0.016, -0.114);
    }
    a.left.applyQuaternion(pipe.quaternion).add(pipe.position);
    a.right.applyQuaternion(pipe.quaternion).add(pipe.position);
  };
}
function pluck(a: Player): Move {
  const instrument = a.parts.part(a.root, harp);
  instrument.position.set(-0.104, 0, -0.56);
  instrument.rotation.y = 1.366;
  return (t, p) => {
    const note = p.tick * 0.5;
    a.left.set(-0.186 + 0.087 * cos(note * TAU), 0.387 + 0.129 * sin(t * 2.619), -0.428);
    a.right.set(0.083 + 0.1 * sin(note * TAU), 0.51 + 0.112 * sin(t * 3.177), -0.539);
  };
}
function percussion(a: Player): Move {
  const crash = a.role === "cymbals";
  if (!crash)
    a.parts.part(a.root, (k) => {
      for (const d of [-1, 1]) {
        const x = 0.497 * d,
          z = -0.686,
          r = d < 0 ? 0.447 : 0.386;
        k.sheet(
          18,
          8,
          (u, v) => [
            x + r * sin(TAU * u) * sin(v * Math.PI * 0.48),
            0.937 - 0.647 * cos(v * Math.PI * 0.48),
            z + r * cos(TAU * u) * sin(v * Math.PI * 0.48),
          ],
          () => 0xc46730,
          Fx.chrome,
        );
        k.post(x, 0.88, z, r + 0.037, 0.088, 0xbc672e, Fx.chrome, 16);
        k.post(x, 0.907, z, r + 0.064, 0.062, black, Fx.paint, 16);
        k.post(x, 0.915, z, r + 0.069, 0.078, white, Fx.paint, 16);
        for (let i = 0; i < 9; i++) {
          const angle = (TAU * i) / 9;
          const u = x + Math.sin(angle) * (r + 0.024),
            v = z + Math.cos(angle) * (r + 0.024);
          k.post(u, 0.337, v, 0.021, 0.53, brass, Fx.chrome, 6);
          if (i % 3 === 0)
            k.rod(
              [u, 0.688, v],
              [u + Math.sin(angle) * 0.075, 0.027, v + Math.cos(angle) * 0.075],
              0.016,
              black,
              Fx.paint,
              6,
            );
        }
      }
    });
  const mallets = [-1, 1].map((d) =>
    a.parts.part(a.torso, (k) => {
      if (crash) {
        k.rod([0.026 * d, 0, 0], [-0.013 * d, 0, 0], 0.059, brass, Fx.chrome, 24, 0.311);
        k.rod([-0.012 * d, 0, 0], [-0.021 * d, 0, 0], 0.313, gold, Fx.chrome, 24);
      } else {
        k.rod([0, 0, 0.099], [0, 0, -0.384], 0.012, 0xdf9261, Fx.chrome, 6, 0.013);
        k.oval(0, 0, -0.37, 0.087, 0.092, 0.099, white, Fx.paint, 8, 6);
      }
    }),
  );
  return (t, p) => {
    const roll = (p.bar === 6 || p.bar === 11 || p.bar === 14) && p.tick > 6;
    const hit = p.bar === 0 || p.bar === 12 || p.bar === 15;
    for (let j = 0; j < 2; j++) {
      const side = j === 0 ? -1 : 1;
      const m = mallets[j];
      const hand = j === 0 ? a.left : a.right;
      if (crash) {
        const clap = hit ? Math.exp(-p.tick * 0.667) : 0;
        hand.set(
          side * (0.277 + 0.067 * cos(t * 5)) * (1 - clap) + 0.023 * side,
          0.191 + 0.048 * sin(t * 4) + 0.168 * clap,
          -0.491,
        );
        m.rotation.set(0.112 * sin(t), side * (0.593 - 0.532 * clap), -0.081);
      } else {
        const impact = roll
          ? 0.5 + 0.5 * side * cos(p.tick * Math.PI * 1.5)
          : (0.5 + 0.5 * cos(p.beat * TAU - j * 1.15)) ** 7;
        const level = 0.316 * (1 - impact);
        hand.set(side * 0.345, 0.249 + level * 0.5, -0.374);
        m.rotation.set(-0.376 + level * 1.89, -0.284 * side, 0);
      }
      m.position.copy(hand);
    }
  };
}
export function ensemble(group: T.Group, parts: ConcertKit) {
  const players: Move[] = [];
  const add = (x: number, z: number, tier: number, role: Role, angle = Math.PI - Math.atan2(x, 4.156 - z)) => {
    const y = tierHeight(tier) + (role === "baton" ? 0.299 : 0.008);
    const player = new Player(parts, role, players.length + 1, [x, y, z], angle);
    const move =
      role === "baton"
        ? baton(player)
        : role === "harp"
          ? pluck(player)
          : role === "violin" || role === "viola" || role === "cello" || role === "bass"
            ? strings(player)
            : role === "timpani" || role === "cymbals"
              ? percussion(player)
              : wind(player);
    group.add(player.root);
    players.push((time, p) => {
      move(time, p);
      player.update(time, p);
    });
  };
  add(0, 3.794, 0, "baton", 0);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const x = 1.672 + 1.439 * i;
      add(x * side, 1.559 + 0.0816 * x * x, 0, side < 0 ? "violin" : "cello");
    }
    for (let i = 0; i < 5; i++) {
      const x = 0.719 + i * 1.404;
      add(x * side, -1.199 - 0.0147 * x * x, 1, side < 0 ? "violin" : "viola");
    }
    for (let i = 0; i < 3; i++) {
      const x = 0.744 + i * 1.363;
      add(x * side, -3.322, 2, side < 0 ? "flute" : "oboe");
    }
    for (let i = 0; i < 3; i++) add((1.853 + i * 1.469) * side, -5.362, 3, side > 0 ? "horn" : "trumpet");
    add(5.139 * side, -3.588, 2, side > 0 ? "bass" : "harp");
  }
  add(0.147, -5.721, 3, "timpani");
  add(-2.783, -7.019, 4, "cymbals");
  return (time: number) => {
    const p = orchestraBeat(time);
    for (const perform of players) perform(time, p);
  };
}
