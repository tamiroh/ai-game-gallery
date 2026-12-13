import * as T from "three";
import { type ConcertKit } from "./concert-light";
import { Fx, type Kit, type V, tone } from "./kit";
import { TAU } from "./map";
import { positionInSong, compPattern, split, shellBeats, soloAt } from "./bluehour";
import { lower, arm, tuxedo } from "./musicians";
import { fiddle } from "./luthier";
import { brassLogo } from "./jazzfront";

const { sin, cos, PI } = Math;
const black = 0x141424,
  gold = 0xe8a443,
  lemon = 0xffdb85,
  metal = 0xc2c6d5,
  wine = 0xb4213f;
const keys = 0xfff4dc,
  wood = 0xa14227,
  teal = 0x118995;
const up = new T.Vector3(0, 1, 0);
type Parts = ConcertKit;
function musician(
  stage: T.Group,
  parts: Parts,
  seed: number,
  pos: V,
  angle: number,
  stands: boolean,
  jacket: number,
  skin: number,
  hair: number,
  hat = 0,
) {
  const root = new T.Group(),
    body = new T.Group();
  root.position.set(...pos);
  root.rotation.y = angle;
  root.add(body);
  stage.add(root);
  body.position.y = stands ? 0.878 : 0.514;
  parts.part(root, (k) => lower(k, jacket === wine || hat ? black : 0x262640, stands, true));
  parts.part(body, (k) => {
    tuxedo(k, jacket, skin, hair, seed, false);
    if (hat) {
      k.oval(0.006, 0.881, -0.02, 0.599, 0.049, 0.588, hat, Fx.paint, 19, 6, 0.121, 0, 0.061);
      k.oval(0, 0.952, 0.006, 0.396, 0.24, 0.398, hat, Fx.paint, 15, 8, 0.037, 0, 0, 0.561);
      k.post(0, 0.909, -0.002, 0.202, 0.053, hat === black ? teal : wine, Fx.paint, 18, 0.197);
      k.oval(-0.186, 0.947, -0.091, 0.033, 0.169, 0.047, lemon, Fx.chrome, 8, 5, 0.228, 0.15, -0.102);
    }
  });
  const left = arm(parts, body, -1, jacket, skin),
    right = arm(parts, body, 1, jacket, skin);
  const inverse = new T.Matrix4(),
    v = new T.Vector3();
  const pose = (x: number, y: number, z: number) => {
    body.rotation.set(x, y, z, "YXZ");
    body.updateMatrix();
    inverse.copy(body.matrix).invert();
  };
  const reach = (side: number, point: T.Vector3) => {
    (side === 1 ? right : left)(v.copy(point).applyMatrix4(inverse));
  };
  return { root, body, pose, reach, left, right };
}
function sax(k: Kit) {
  const path = new T.CatmullRomCurve3(
    [
      [0, 0, 0],
      [0, 0.027, -0.108],
      [0.005, 0.004, -0.164],
      [0.021, -0.106, -0.182],
      [0.081, -0.304, -0.216],
      [0.142, -0.536, -0.263],
      [0.164, -0.709, -0.288],
      [0.159, -0.781, -0.321],
      [0.128, -0.813, -0.381],
      [0.097, -0.792, -0.451],
      [0.047, -0.664, -0.512],
      [0.018, -0.536, -0.59],
    ].map((p) => new T.Vector3(...p)),
  );
  const bore = (t: number) => 0.013 + 0.047 * t + 0.051 * Math.pow(t, 23);
  k.tube(path, bore, gold, Fx.chrome, 73, 18);
  k.rod([0, 0, 0], [0, 0.021, -0.084], 0.015, black, Fx.paint, 12, 0.021);
  k.rod([0, 0.019, -0.076], [0, 0.026, -0.104], 0.022, lemon, Fx.chrome, 10);
  for (const t of [0.182, 0.194, 0.573, 0.621, 0.734, 0.887, 0.97, 0.996]) {
    const begin = path.getPointAt(t - 0.005),
      end = path.getPointAt(t + 0.004);
    k.rod(
      begin.toArray(),
      end.toArray(),
      bore(t) + 0.005,
      t === 0.97 ? wood : lemon,
      Fx.chrome,
      22,
      bore(t + 0.004) + 0.006,
    );
  }
  const center = path.getPointAt(1),
    tangent = path.getTangentAt(1);
  const rim = center.clone().addScaledVector(tangent, 0.002);
  k.rod(center.toArray(), rim.toArray(), 0.102, 0x833413, Fx.paint, 22);
  k.rod(rim.toArray(), rim.clone().addScaledVector(tangent, 0.001).toArray(), 0.091, 0x4e1e16, Fx.paint, 22);
  k.rod([0.048, -0.127, -0.169], [0.194, -0.691, -0.263], 0.007, lemon, Fx.chrome, 7);
  for (let i = 0; i < 13; i++) {
    const t = 0.22 + 0.0296 * i;
    const a = path.getPointAt(t),
      q = bore(t);
    const side = i < 6 ? -1 : 1;
    const b = a.clone().add(new T.Vector3(q * side * 0.715, 0, -q * 0.91));
    k.rod(a.toArray(), b.toArray(), 0.019, wood, Fx.chrome, 9);
    k.oval(
      b.x,
      b.y,
      b.z,
      0.052,
      0.039,
      0.017,
      i % 3 === 0 ? keys : lemon,
      Fx.chrome,
      9,
      5,
      0.201,
      -side * 0.432,
      -0.176,
    );
    k.rod([a.x + q, a.y + 0.007, a.z + 0.006], b.toArray(), 0.0057, gold, Fx.chrome, 6);
  }
  for (const s of [-1, 1]) k.rod([0, -0.546, -0.249], [s * 0.146, -0.481, -0.285], 0.0065, lemon, Fx.chrome, 5);
  k.rod([0.147, -0.478, -0.272], [0.066, -0.649, -0.483], 0.012, lemon, Fx.chrome);
  return path;
}
function saxophonist(stage: T.Group, parts: Parts) {
  const a = musician(stage, parts, 7312, [-0.424, 0, 0.066], PI + 0.183, true, 0x238292, 0xc97846, black, black);
  let tube: T.CatmullRomCurve3;
  const saxophone = parts.part(a.body, (k) => {
    tube = sax(k);
  });
  saxophone.position.set(0, 0.633, -0.182);
  const left = tube!.getPointAt(0.291),
    right = tube!.getPointAt(0.455);
  const v = new T.Vector3();
  parts.part(a.body, (k) => {
    for (const s of [-1, 1]) k.rod([0.132 * s, 0.461, -0.129], [0.068, 0.214, -0.365], 0.012, black, Fx.paint);
    k.oval(0.065, 0.214, -0.367, 0.045, 0.051, 0.036, gold, Fx.chrome, 8, 5);
  });
  return (time: number) => {
    const q = soloAt(time);
    const pulse = time * TAU;
    const swing = 0.667 * sin(pulse * 0.498) + 0.333 * sin(pulse);
    const lift = q.active ? 0.105 + 0.008 * (q.key - 57) : 0;
    const trill = q.active ? 0.018 * cos(pulse * 6) : 0;
    a.pose(-0.089 + 0.047 * sin(2 * pulse) + 0.029 * swing, 0.181 * sin(0.236 * pulse), 0.076 * swing);
    saxophone.rotation.set(-0.147 + lift + 0.079 * sin(pulse * 0.5), 0.083 * sin(pulse * 0.25), 0.063 * swing, "YXZ");
    saxophone.updateMatrix();
    v.copy(left);
    v.x -= 0.061;
    v.z -= 0.022 + trill;
    a.left(v.applyMatrix4(saxophone.matrix));
    v.copy(right);
    v.x += 0.067;
    v.z -= 0.016 - trill;
    a.right(v.applyMatrix4(saxophone.matrix));
  };
}
function playerBass(stage: T.Group, parts: Parts) {
  const a = musician(stage, parts, 1593, [3.978, 0, -1.656], PI - 0.611, true, wine, 0xffc493, 0x422635);
  const bass = parts.part(a.root, (k) => {
    fiddle(k, 0xc65925, true);
    k.rod([0, -0.216, 0], [0, -0.29, 0], 0.006, metal, Fx.chrome, 7);
    k.oval(0, -0.291, 0, 0.03, 0.013, 0.03, black, Fx.paint, 8, 5);
  });
  bass.scale.setScalar(2.621);
  const v = new T.Vector3();
  return (time: number) => {
    const { measure, beat, dt } = positionInSong(time);
    const velocity = beat % 1;
    const n = measure.bass[Math.floor(dt * 2)];
    const stroke = Math.exp(-velocity * 8),
      pluck = sin(velocity * PI);
    const swing = 0.037 * sin(time * PI) + 0.012 * stroke;
    a.pose(-0.121 + 0.047 * cos(beat * TAU), -0.19 - 0.031 * pluck, -0.091 + swing);
    bass.rotation.set(0.048, PI + 0.18, 0.216 + swing, "ZXY");
    bass.position.set(-0.217 - 0.77 * swing, 0.754, -0.338);
    bass.updateMatrix();
    v.set(0.013, 0.331 - (n - 34) * 0.011, 0.052 + (n - 34) * 0.0016).applyMatrix4(bass.matrix);
    v.x -= 0.031;
    v.z -= 0.044;
    a.reach(-1, v);
    v.set(-0.009 - 0.016 * pluck, 0.091 + 0.008 * stroke, 0.081).applyMatrix4(bass.matrix);
    v.x += 0.028 + 0.07 * stroke;
    v.z -= 0.023 + 0.062 * pluck;
    a.reach(1, v);
  };
}
function electric(k: Kit) {
  k.oval(0, 0.622, -0.699, 1.534, 0.152, 0.617, black, Fx.paint, 18, 8, 0, 0, 0, 0.283);
  k.oval(0, 0.754, -0.784, 1.508, 0.225, 0.439, 0x273346, Fx.paint, 16, 8, 0, 0, 0, 0.327);
  k.box(0, 0.692, -0.693, 1.519, 0.032, 0.602, metal, Fx.chrome);
  k.box(0, 0.778, -0.578, 1.504, 0.081, 0.038, metal, Fx.chrome);
  k.box(0, 0.655, -0.395, 1.383, 0.044, 0.036, wine);
  for (const s of [-1, 1]) {
    k.oval(s * 0.721, 0.711, -0.691, 0.094, 0.241, 0.607, wood, Fx.panel, 11, 7, 0, 0, 0, 0.323);
    for (const d of [-1, 1]) {
      const p: V = [0.763 * s, 0.044, -0.713 + d * 0.29];
      const q: V = [0.638 * s, 0.621, -0.713 + d * 0.171];
      k.rod(p, q, 0.017, metal, Fx.chrome, 9, 0.022);
      k.rod(p, [p[0], 0, p[2]], 0.027, black, Fx.paint);
    }
    k.rod([0.151 * s, 0.503, -0.691], [0.719 * s, 0.128, -0.89], 0.009, metal, Fx.chrome);
  }
  k.post(0.113, 0.052, -0.59, 0.011, 0.543, metal, Fx.chrome);
  k.box(0.112, 0.04, -0.518, 0.077, 0.065, 0.284, black);
  for (let i = 0; i < 6; i++) {
    const x = -0.607 + i * 0.084;
    k.rod([x, 0.774, -0.591], [x, 0.774, -0.539], 0.023, black, Fx.chrome, 11);
    k.box(x, 0.786, -0.538, 0.005, 0.023, 0.005, keys);
  }
  k.box(0.491, 0.791, -0.553, 0.273, 0.012, 0.013, black);
  k.box(0.413, 0.762, -0.553, 0.119, 0.014, 0.014, black);
  k.box(-0.196, 0.774, -0.558, 0.023, 0.022, 0.016, 0xff542a, Fx.neon);
  k.box(0, 0.764, -1.004, 0.636, 0.134, 0.027, black);
  k.local(0, 0.766, -1.028, PI, () => brassLogo(k, 0.083));
}
const ebony = [-1, 0.5, -1, 1.5, -1, -1, 3.5, -1, 4.5, -1, 5.5, -1];
let iWhite = 0;
const pianoMap = ebony.map((v) => (v < 0 ? iWhite++ : v));
const keyX = (n: number) => ((Math.floor(n / 12) - 5) * 7 + pianoMap[n % 12]) * 0.031;
function pianist(stage: T.Group, parts: Parts) {
  const a = musician(stage, parts, 3623, [-4.112, 0, -1.791], -1.994, false, 0xf7cf91, 0x964226, 0x281a2a);
  parts.part(a.root, electric);
  const board = new Map<number, T.Mesh>();
  for (let n = 24; n <= 98; n++) {
    const flat = ebony[n % 12] === -1;
    const key = parts.part(a.root, (k) =>
      k.box(
        0,
        0,
        flat ? 0.09 : 0.058,
        flat ? 0.0289 : 0.017,
        flat ? 0.044 : 0.039,
        flat ? 0.181 : 0.112,
        flat ? keys : black,
      ),
    );
    key.position.set(keyX(n), flat ? 0.697 : 0.738, -0.568);
    board.set(n, key);
  }
  const v = new T.Vector3();
  return (time: number) => {
    const { bar, dt, beat, measure } = positionInSong(time);
    const taps = compPattern[bar % 4];
    const next = taps.find((n) => split(n) > dt);
    const tick = taps.filter((n) => split(n) <= dt).at(-1);
    const note = tick ?? next ?? 0;
    const chord = measure.chord[note < 6 ? 0 : measure.chord.length - 1];
    const age = dt - split(note),
      press = age >= 0 && age < 0.189;
    a.pose(-0.132 + 0.049 * sin(beat * TAU), -0.068 + 0.112 * sin(time * PI * 0.5), 0.041 * sin(time * PI + 0.5));
    for (const [n, key] of board) key.rotation.x = press && chord.includes(n) ? 0.057 : 0;
    for (const s of [-1, 1]) {
      const k = s === 1 ? chord.length - 1 : 0;
      const x = keyX(chord[k]);
      const prep = next === undefined ? 1 : Math.min(1, (split(next) - dt) * 6.71);
      const h = press ? 0.016 * sin(17 * age) : 0.079 + 0.093 * (1 - prep);
      v.set(x + s * 0.017, 0.779 + h, -0.489 + 0.019 * cos(beat * TAU + s));
      a.reach(s, v);
    }
  };
}
function rimDrum(k: Kit, x: number, y: number, z: number, r: number, h: number, c: number, kick = false) {
  const p = (w: number, v: number, t: number): V => (kick ? [x + w, y + t, z - v] : [x + w, y + v, z + t]);
  const rod = (a: number, b: number, radius: number, col: number, fx = Fx.chrome) =>
    k.rod(p(0, a, 0), p(0, b, 0), radius, col, fx, 28);
  rod(-h, h, r, c, Fx.panel);
  for (const s of [-1, 1]) {
    rod(s * (h - 0.009), s * (h + 0.012), r + 0.008, metal);
    rod(s * (h + 0.012), s * (h + 0.014), r - 0.012, kick ? black : keys, Fx.paint);
    rod(s * (h - 0.039), s * (h - 0.028), r + 0.001, tone(c, 1.34), Fx.panel);
  }
  for (let i = 0; i < 10; i++) {
    const q = TAU * i * 0.1,
      w = (r + 0.009) * sin(q),
      t = (r + 0.009) * cos(q);
    k.rod(p(w, -h, t), p(w, h, t), 0.0051, metal, Fx.chrome, 6);
    for (const s of [-1, 1]) k.rod(p(w, s * (h - 0.024), t), p(w, s * (h + 0.015), t), 0.0097, metal, Fx.chrome, 6);
  }
  if (kick) {
    k.local(x, y, z - h - 0.017, PI, () => {
      k.ring(0, 0, 0, 0.244, 0.0043, metal, Fx.chrome, 36);
      brassLogo(k, 0.074);
      k.oval(0, -0.138, 0, 0.061, 0.061, 0.02, 0x050813, Fx.paint, 12, 6);
    });
  }
}
function brace(k: Kit, x: number, z: number, h: number) {
  k.post(x, 0.093, z, 0.012, h, metal, Fx.chrome, 8);
  k.post(x, 0.109, z, 0.02, h * 0.438, black, Fx.chrome, 8);
  for (let j = 0; j < 3; j++) {
    const t = (TAU * j) / 3,
      c = cos(t),
      s = sin(t);
    k.rod([x, 0.246, z], [x + 0.238 * c, 0.014, z + 0.238 * s], 0.009, metal, Fx.chrome, 6);
    k.rod([x, 0.103, z], [x + 0.179 * c, 0.079, z + 0.179 * s], 0.006, metal, Fx.chrome, 6);
    k.oval(x + 0.238 * c, 0.017, z + 0.238 * s, 0.047, 0.029, 0.047, black, Fx.paint, 6, 4);
  }
}
function cymbal(k: Kit, r: number) {
  k.post(0, -0.006, 0, r, 0.027, gold, Fx.chrome, 32, r * 0.296);
  k.post(0, 0.021, 0, r * 0.296, 0.037, lemon, Fx.chrome, 25, 0.036);
  k.post(0, 0.052, 0, 0.02, 0.039, black, Fx.chrome, 9);
  k.post(0, -0.011, 0, r, 0.006, lemon, Fx.chrome, 32);
}
function drummer(stage: T.Group, parts: Parts) {
  const a = musician(
    stage,
    parts,
    2926,
    [0.926, 0.33, -4.013],
    PI + 0.121,
    false,
    0x5a457e,
    0xe6995f,
    0x51232a,
    0xecbd78,
  );
  parts.part(a.root, (k) => {
    rimDrum(k, 0.092, 0.292, -0.653, 0.28, 0.212, teal, true);
    rimDrum(k, -0.214, 0.57, -0.416, 0.177, 0.068, 0xbb4649);
    rimDrum(k, 0.529, 0.422, -0.287, 0.207, 0.176, teal);
    rimDrum(k, 0.221, 0.723, -0.719, 0.17, 0.122, teal);
    rimDrum(k, -0.077, 0.736, -0.739, 0.136, 0.114, teal);
    brace(k, -0.219, -0.419, 0.463);
    brace(k, 0.529, -0.287, 0.219);
    brace(k, 0.699, -0.649, 1.01);
    brace(k, -0.692, -0.724, 1.121);
    brace(k, -0.571, -0.274, 0.791);
    k.local(-0.571, 0.812, -0.274, 0, () => cymbal(k, 0.172));
    k.post(0.109, 0.495, -0.727, 0.022, 0.203, metal, Fx.chrome);
    k.rod([-0.14, 0.672, -0.701], [0.327, 0.672, -0.701], 0.02, metal, Fx.chrome);
  });
  const disks = [
    [0.699, 1.051, -0.649, 0.273],
    [-0.692, 1.192, -0.724, 0.247],
    [-0.571, 0.845, -0.274, 0.176],
  ].map(([x, y, z, r]) => {
    const mesh = parts.part(a.root, (k) => cymbal(k, r));
    mesh.position.set(x, y, z);
    return mesh;
  });
  const sticks = [-1, 1].map((side) => {
    const stick = parts.part(a.root, (k) => {
      if (side === -1) {
        k.post(0, -0.069, 0, 0.013, 0.206, black, Fx.paint, 8);
        for (let j = -6; j <= 6; j++)
          k.rod([0, 0.131, 0], [j * 0.01, 0.381 - Math.abs(j) * 0.0027, 0], 0.0021, metal, Fx.chrome, 5);
      } else {
        k.post(0, -0.073, 0, 0.01, 0.438, 0xe8a167, Fx.paint, 8, 0.006);
        k.oval(0, 0.369, 0, 0.021, 0.027, 0.022, lemon, Fx.paint, 8, 6);
      }
    });
    const aim = new T.Vector3(),
      hand = new T.Vector3();
    return (x: number, y: number, z: number, h: number) => {
      hand.set(side * 0.358, 0.881 + 0.121 * h, z + 0.274);
      if (side === -1) hand.set(-0.319, 0.883 + 0.073 * h, -0.258);
      a.reach(side, hand);
      stick.position.copy(hand);
      aim.set(x, y + 0.393 * h, z).sub(hand);
      stick.scale.y = aim.length() / 0.379;
      stick.quaternion.setFromUnitVectors(up, aim.normalize());
    };
  });
  return (time: number) => {
    const { beat, dt } = positionInSong(time);
    const phase = beat % 2;
    const next = shellBeats.find((n) => split(n) > dt) ?? 12;
    const last = shellBeats.filter((n) => split(n) <= dt).at(-1) ?? 0;
    const age = dt - split(last),
      run = age / (split(next) - split(last));
    const tap = Math.pow(Math.abs(cos(phase * 0.5 * PI)), 3);
    const pulse = sin(PI * run);
    a.pose(-0.108 + 0.053 * cos(beat * TAU), 0.113 * sin(PI * beat), 0.049 * cos(PI * beat));
    disks[0].rotation.set(0.162, 0.038, 0.118 + sin(age * 49) * 0.126 * Math.exp(-age * 9));
    disks[1].rotation.set(0.132, 0, -0.122 + 0.046 * cos(beat * PI));
    disks[2].position.y = 0.845 + 0.026 * tap;
    sticks[0](-0.224 + 0.092 * cos(beat * TAU), 0.665, -0.414 + 0.083 * sin(beat * TAU), tap * 0.482);
    sticks[1](0.529, 1.027, -0.523, pulse * 0.593);
  };
}
export function quartet(stage: T.Group, parts: Parts) {
  const players = [saxophonist, playerBass, pianist, drummer].map((player) => player(stage, parts));
  return (t: number) => {
    for (const play of players) play(t);
  };
}
