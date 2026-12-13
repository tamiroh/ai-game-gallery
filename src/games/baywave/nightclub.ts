import * as T from "three";
import { brassLogo } from "./jazzfront";
import { Fx, type Kit, type V, pick, tone } from "./kit";
import { TAU, dice } from "./map";
import { type Scenery } from "./scenery";
import { concertMaterial, ConcertKit } from "./concert-light";
import { jazzOrigin } from "./bluehour";
import { quartet } from "./smallband";
import { lower, tuxedo } from "./musicians";

const red = 0xbf2148,
  velvet = 0x9c1136,
  coral = 0xf55940,
  night = 0x1c1931,
  ink = 0x111122,
  gold = 0xd79a43,
  brass = 0x8c511e;
const oak = 0x7f3727,
  honey = 0xffad4d,
  lemon = 0xffdc72,
  cyan = 0x32edff,
  teal = 0x177475,
  cherry = 0x731f24;
const { sin, cos, PI } = Math;
function fan(k: Kit, x: number, y: number, z: number, scale: number, c: number) {
  k.local(x, y, z, 0, () => {
    const polar = (theta: number, r: number, d = 0): V => [sin(theta) * r * scale, cos(theta) * r * scale, d];
    for (let j = -10; j <= 10; j++) {
      const a = j * 0.125;
      const r = (j % 2 ? 0.921 : 1) - 0.097 * Math.abs(a);
      k.tri(polar(a - 0.064, r), polar(a + 0.064, r), polar(0, 0), j % 2 ? c : tone(c, 0.713));
      k.rod(polar(a, 0.071, 0.019), polar(a, r, 0.019), scale * 0.0083, gold, Fx.chrome, 6);
      k.oval(...polar(a, r - 0.051, 0.037), 0.034 * scale, 0.034 * scale, 0.034 * scale, honey, Fx.lamp, 7, 4);
    }
    for (let i = 0; i < 3; i++) k.ring(0, 0, 0.04, scale * (0.094 + 0.061 * i), 0.009 * scale, gold, Fx.chrome, 24);
  });
}
function proscenium(k: Kit) {
  k.sheet(
    368,
    21,
    (u, v) => {
      const x = 17.3 * (u - 0.5),
        y = v * 7.7;
      const folds =
        (1.1 - 0.072 * y) *
        (0.168 * cos(17.23 * x - 0.7 * v) + 0.063 * sin(35.03 * x) + 0.077 * sin(8.9 * x - 0.71 * y));
      return [x, y, -6.623 + folds];
    },
    (u, v) => tone(velvet, 0.869 + 0.131 * sin(51 * u + v)),
    Fx.paint,
  );
  k.box(0, 3.359, -5.978, 6.625, 2.145, 0.216, night, Fx.panel);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      k.box(side * (3.318 + 0.149 * i), 3.36, -5.979, 0.252, 1.883 - 0.342 * i, 0.215, night, Fx.panel);
      k.box(
        side * (3.277 + 0.149 * i),
        3.36,
        -5.814,
        0.044,
        1.823 - 0.342 * i,
        0.036,
        i === 1 ? honey : gold,
        i === 1 ? Fx.lamp : Fx.chrome,
      );
      k.box(0, 3.36 + side * (1.05 - 0.077 * i), -5.836, 6.458, 0.033, 0.044, i === 1 ? gold : brass, Fx.chrome);
    }
    fan(k, side * 5.433, 1.715, -6.185, 1.831, teal);
    for (let i = 0; i < 3; i++) {
      const x = side * (7.42 + i * 0.223);
      k.post(x, -0.14, -6.011, 0.147, 7.599, gold, Fx.chrome, 13);
      k.post(x, 0.227, -5.857, 0.036, 6.37, i === 1 ? coral : honey, Fx.lamp, 9);
    }
  }
  fan(k, 0, 4.121, -6.246, 2.703, teal);
  k.local(0, 3.36, -5.758, 0, () => brassLogo(k, 0.909, lemon));
  for (let i = -11; i <= 11; i++) {
    const x = i * 0.623;
    k.oval(x, 0.247, -5.713, 0.154, 0.162, 0.167, honey, Fx.neon, 8, 5);
    k.post(x, 0.0, -5.713, 0.132, 0.211, brass, Fx.chrome, 10, 0.087);
  }
  for (const x of [-7.896, 7.896]) {
    k.sheet(
      88,
      23,
      (u, v) => {
        const y = v * 7.3;
        const bunch = 1 - 0.631 * Math.exp(-0.41 * (y - 2.188) ** 2);
        return [x + (u - 0.5) * 1.826 * bunch, y, -3.966 + (0.205 * sin(55 * u) + 0.314 * cos(17 * u)) * bunch];
      },
      (u, v) => tone(red, 0.946 + 0.173 * sin(u * 32 + v)),
    );
    k.oval(x, 2.21, -3.948, 0.967, 0.216, 0.746, gold, Fx.chrome, 14, 6);
  }
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 70; j++) {
      const t = (PI * (j + 0.5)) / 70;
      const x = (8.32 - 0.223 * i) * cos(t);
      const y = 2.918 + (4.105 - 0.216 * i) * sin(t);
      const l = (Math.hypot(8.32 * sin(t), 4.105 * cos(t)) * PI) / 70;
      k.box(
        x,
        y,
        -3.798,
        l + 0.025,
        0.126,
        0.231,
        i === 1 ? brass : gold,
        Fx.chrome,
        0,
        0,
        Math.atan2(-3.985 * cos(t), 8.06 * sin(t)),
      );
      if (i === 1 && j % 2 === 0) k.oval(x, y, -3.657, 0.121, 0.115, 0.13, honey, Fx.neon, 8, 5);
    }
  }
}
function platform(k: Kit) {
  k.box(0, -0.758, 3, 22, 0.296, 34, 0x4c2139, Fx.panel);
  k.box(0, -0.367, -2.143, 16.757, 0.508, 9.658, cherry, Fx.panel);
  for (let j = 0; j < 54; j++) {
    const c = tone(0xbb6d41, 0.853 + 0.153 * Math.abs(sin(j * 342.412)));
    k.box(0, -0.059, 2.723 - (j + 0.5) * 0.181, 16.837, 0.117, 0.179, c, Fx.deck);
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 3; j++)
      k.box(side * 8.448, -0.526 + j * 0.203, 3.62 - j * 0.309, 1.831, 0.184, 1.8, oak, Fx.deck);
  }
  for (const [y, h, c, fx] of [
    [-0.087, 0.043, gold, Fx.chrome],
    [-0.156, 0.026, honey, Fx.lamp],
    [-0.517, 0.032, brass, Fx.chrome],
  ]) {
    k.box(0, y, 2.724, 16.846, h, 0.061, c, fx);
  }
  k.post(0.924, 0, -3.97, 1.69, 0.33, 0x361a2c, Fx.panel, 64);
  k.post(0.924, 0.27, -3.97, 1.718, 0.021, honey, Fx.lamp, 64);
  k.post(0.924, 0.138, -3.97, 1.709, 0.03, brass, Fx.chrome, 64);
  k.post(0.924, 0.329, -3.97, 1.704, 0.006, 0x8d1337, Fx.paint, 64);
  const mat = (j: number, r: number): V => [-0.44 + r * sin((TAU * j) / 96), 0.007, 0.043 + r * cos((TAU * j) / 96)];
  for (let j = 0; j < 96; j++) {
    for (let i = 0; i < 3; i++) {
      const r = 1.975 - 0.081 * i,
        q = r - 0.081;
      k.quad(mat(j, r), mat(j + 1, r), mat(j + 1, q), mat(j, q), i === 1 ? velvet : gold);
    }
    k.tri(mat(j, 1.732), mat(j + 1, 1.732), mat(0, 0), velvet);
  }
  for (let i = 0; i < 48; i++) {
    const t = (TAU * i) / 48;
    k.box(-0.44 + 1.66 * sin(t), 0.01, 0.043 + 1.66 * cos(t), 0.068, 0.002, 0.123, gold, Fx.chrome, 0, t + PI * 0.25);
  }
  for (const s of [-1, 1])
    k.local(5.73 * s, 0, 0.522, -s * 0.414, () => {
      k.oval(0, 0.548, 0, 0.813, 1.093, 0.684, ink, Fx.paint, 14, 9, 0, 0, 0, 0.265);
      k.box(0, 0.547, 0.329, 0.727, 0.988, 0.062, night, Fx.panel);
      for (const [y, r] of [
        [0.36, 0.247],
        [0.833, 0.128],
      ]) {
        k.ring(0, y, 0.383, r, 0.027, ink, Fx.paint, 25);
        k.ring(0, y, 0.377, r + 0.028, 0.006, gold, Fx.chrome, 25);
        k.rod([0, y, 0.365], [0, y, 0.391], r, 0x292334, Fx.paint, 21, r * 0.327);
        k.oval(0, y, 0.421, r * 0.602, r * 0.612, 0.062, ink, Fx.chrome, 12, 6);
      }
      k.oval(-0.276, 0.943, 0.382, 0.019, 0.019, 0.017, coral, Fx.neon, 6, 4);
    });
  for (const [x, z] of [
    [-1.152, 0.989],
    [-3.417, -1.273],
    [3.204, -1.009],
  ]) {
    const sign = x < 0 ? 1 : -1;
    k.post(x, 0.001, z, 0.108, 0.036, ink, Fx.chrome, 12, 0.073);
    k.post(x, 0.024, z, 0.012, 0.916, ink, Fx.chrome, 8);
    const hit: V = [x + 0.361 * sign, 0.786, z - 0.261];
    k.rod([x - sign * 0.133, 1, z + 0.098], hit, 0.0097, 0x524555, Fx.chrome, 7);
    k.rod(hit, [hit[0] + sign * 0.117, 0.749, hit[2] - 0.091], 0.023, ink, Fx.chrome, 8);
    k.oval(hit[0] + sign * 0.114, 0.75, hit[2] - 0.088, 0.074, 0.067, 0.072, 0xc3b9b3, Fx.chrome, 10, 7);
    k.tube(
      new T.CatmullRomCurve3(
        [
          [x, 0.121, z],
          [x, 0.024, z - 0.255],
          [x - 0.549, 0.029, z - 0.277],
          [x - 0.43, 0.029, z - 0.495],
          [x + 0.917, 0.029, z - 0.649],
          [x + sign * 1.648, 0.016, z - 0.917],
          [x + sign * 1.046, 0.016, z - 2.536],
          [x - sign * 1.201, 0.023, -5.416],
        ].map((p) => new T.Vector3(...p)),
      ),
      () => 0.009,
      ink,
      Fx.paint,
      55,
      6,
    );
  }
}
function room(k: Kit) {
  platform(k);
  proscenium(k);
  k.box(0, 7.432, 4.5, 22, 0.26, 32, 0x22243d, Fx.panel);
  for (const side of [-1, 1]) {
    k.box(0, 3.223, 4.758 + side * 13.722, 21, 8.311, 0.332, night, Fx.panel);
    for (let j = -2; j <= 4; j++) {
      k.local(j * 3.153 - 3.096, 0, side * 13.467 + 4.757, side < 0 ? 0 : PI, () => fan(k, 0, 1.632, 0, 1.595, teal));
    }
    k.local(side * 10.169, 0, 4.451, -side * PI * 0.5, () => {
      k.box(0, 3.446, 0, 29, 8.201, 0.346, night, Fx.panel);
      for (let j = -4; j <= 4; j++) {
        const x = j * 3.061;
        k.box(x, 0.629, 0.221, 3.032, 2.511, 0.22, cherry, Fx.panel);
        k.box(x, 1.851, 0.387, 3.053, 0.081, 0.141, brass, Fx.chrome);
        fan(k, x, 2.021, 0.246, 1.553, teal);
        k.post(x - 1.52, -0.702, 0.426, 0.112, 8.023, oak, Fx.panel, 10);
        for (const y of [2.599, 5.676]) {
          k.post(x - 1.52, y - 0.527, 0.561, 0.067, 1.09, honey, Fx.lamp, 9);
          for (const s of [-1, 1])
            k.post(x - 1.52, y + 0.491 * s - 0.117, 0.561, 0.143, 0.191, gold, Fx.chrome, 9, 0.098);
        }
      }
      k.box(0, 4.159, 0.881, 28, 0.771, 1.41, velvet, Fx.panel);
      k.box(0, 3.821, 1.616, 28, 0.047, 0.129, gold, Fx.chrome);
      k.box(0, 4.324, 1.595, 28, 0.036, 0.132, honey, Fx.lamp);
    });
  }
  k.box(0, 3.906, 15.964, 19.481, 0.599, 7.181, cherry, Fx.panel);
  k.box(0, 4.24, 12.349, 19.48, 0.088, 0.144, gold, Fx.chrome);
  for (const [x, y, z] of [
    [-6.241, 6.42, 0.267],
    [6.241, 6.42, 0.267],
    [-1.779, 6.53, 3.191],
    [3.673, 6.26, -5.111],
  ]) {
    k.post(x, y, z, 0.246, 0.59, ink, Fx.chrome, 14, 0.18);
    k.post(x, y + 0.456, z, 0.041, 7.345 - y - 0.456, ink, Fx.chrome, 9);
    k.oval(x, y, z, 0.423, 0.052, 0.414, x < 0 ? lemon : cyan, Fx.neon, 12, 6);
  }
}
function supper(k: Kit) {
  k.post(0, 0.641, 0, 0.703, 0.079, cherry, Fx.panel, 24);
  k.post(0, 0.684, 0, 0.709, 0.018, gold, Fx.chrome, 24);
  k.post(0, 0.023, 0, 0.047, 0.621, brass, Fx.chrome, 9);
  k.post(0, 0, 0, 0.311, 0.067, brass, Fx.chrome, 12, 0.207);
  k.post(0, 0.721, 0, 0.123, 0.046, brass, Fx.chrome, 11, 0.059);
  k.post(0, 0.761, 0, 0.016, 0.231, gold, Fx.chrome, 8);
  k.post(0, 0.934, 0, 0.166, 0.182, 0xff8738, Fx.lamp, 16, 0.107);
  k.post(0, 0.928, 0, 0.169, 0.016, gold, Fx.chrome, 16);
  k.post(0, 1.106, 0, 0.112, 0.017, gold, Fx.chrome, 16);
  k.oval(0, 0.928, 0, 0.129, 0.091, 0.118, honey, Fx.neon, 8, 5);
  for (const s of [-1, 1]) {
    k.local(s * 0.392, 0.721, 0.264, 0, () => {
      k.post(0, 0, 0, 0.055, 0.007, 0xefe2c1, Fx.chrome, 9);
      k.post(0, 0, 0, 0.009, 0.093, 0xcbbbae, Fx.chrome, 7);
      k.post(0, 0.083, 0, 0.023, 0.096, s === 1 ? teal : red, Fx.chrome, 11, 0.061);
      k.post(0, 0.179, 0, 0.062, 0.011, 0xffefd4, Fx.chrome, 11);
      k.oval(0.051, 0.189, 0, 0.063, 0.071, 0.022, s === 1 ? 0x70c069 : 0xff9944, Fx.paint, 7, 4, 0, 0, -0.136);
    });
    k.box(0.462 * s, 0.726, -0.044, 0.183, 0.012, 0.261, 0xefc699, Fx.paint, 0, -s * 0.661);
  }
}
function audience(stage: T.Group, parts: ConcertKit) {
  const r = dice(129119);
  const patrons: T.Mesh[] = [];
  const tones = [0x30203b, 0x223866, 0x6c3257, 0x244847, 0x351e47, 0x14667c, 0x663242];
  const props: T.Mesh[] = [];
  const setup = (build: (k: Kit) => void) => {
    const obj = parts.part(stage, build, false);
    stage.remove(obj);
    props.push(obj);
    return obj;
  };
  const table = setup(supper);
  for (let i = 0; i < 8; i++) {
    const hair = pick(r, [0x2e1525, 0x5c2322, 0xb56f33, ink, 0x242337]),
      skin = pick(r, [0xa1522c, 0xffb976, 0xf49e67, 0xffc9a4]);
    const c = pick(r, tones);
    patrons.push(
      setup((k) => {
        lower(k, night, false, false);
        k.local(0, 0.516, 0, 0, () => tuxedo(k, c, skin, hair, 38633 + i * 6716, false));
        for (const s of [-1, 1]) {
          k.rod([s * 0.207, 0.901, 0], [s * 0.245, 0.631, -0.097], 0.091, c, Fx.paint, 8, 0.079);
          k.rod([s * 0.245, 0.631, -0.097], [s * 0.208, 0.749, -0.398], 0.079, c, Fx.paint, 8, 0.052);
          k.oval(s * 0.208, 0.745, -0.407, 0.131, 0.107, 0.163, skin, Fx.paint, 8, 5);
        }
      }),
    );
  }
  const seats = new Map<T.Mesh, T.Matrix4[]>();
  function place(mesh: T.Mesh, x: number, z: number, yaw = 0) {
    if (!seats.has(mesh)) seats.set(mesh, []);
    seats.get(mesh)!.push(new T.Matrix4().makeRotationY(yaw).setPosition(x, -0.605, z));
  }
  for (let j = 0; j < 4; j++) {
    for (const s of [-1, 1]) {
      const z = 4.013 + 3.429 * j;
      for (const u of [1.939, 5.035, 8.067]) {
        const x = s * u;
        place(table, x, z);
        for (const v of [-1, 1]) {
          const yaw = v * 1.053 + s * r() * 0.31;
          place(pick(r, patrons), x + 0.989 * sin(yaw), z + 0.989 * cos(yaw), yaw * 0.567 + s * 0.174);
        }
        if (r() > 0.54) place(pick(r, patrons), x, z + 0.937, 0.228 * s);
      }
    }
  }
  for (const obj of props) {
    const matrices = seats.get(obj);
    if (!matrices) {
      obj.geometry.dispose();
      continue;
    }
    const block = new T.InstancedMesh(obj.geometry, obj.material, matrices.length);
    matrices.forEach((m, i) => block.setMatrixAt(i, m));
    block.layers.set(2);
    stage.add(block);
  }
}
export function club(s: Scenery) {
  let stage: T.Group | undefined;
  let play: ReturnType<typeof quartet>;
  return (active: boolean, time: number) => {
    s.view.club = active;
    if (!active) {
      if (stage) stage.visible = false;
      return;
    }
    s.view.concert = true;
    s.view.light.rhythm.value = time;
    if (!stage) {
      stage = new T.Group();
      const parts = new ConcertKit(concertMaterial(s.view.light, true));
      stage.position.set(jazzOrigin.x, jazzOrigin.y, jazzOrigin.z);
      parts.part(stage, room, false);
      audience(stage, parts);
      play = quartet(stage, parts);
      s.view.scene.add(stage);
    }
    stage.visible = true;
    play(time);
  };
}
