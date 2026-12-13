import * as T from "three";
import { Kit, Fx, type V, tone } from "../kit";
import { TAU, clamp, dice, wrap } from "../map";
import { blend, Ink, pose, Stage, weather, fade, cable } from "./stage";
import { watch, iris, ivory, ink, red, teal, butter, pearl, placard } from "./relics";
import { heard } from "./memory";
import { phoneBooth } from "./telephone";
const { sin, cos, PI, abs, hypot, atan2 } = Math;
const lime = 0xb2c333,
  green = 0x42581a,
  stalk = 0x313a27,
  gold = 0xffae19,
  bronze = 0xa05924,
  rose = 0xfa180c,
  peach = 0xfd673a;
const drift = (x: number, z: number) =>
  0.834 * sin(0.112 * x + 0.035 * z) + 0.657 * sin(0.117 * z - 0.044 * x) + 0.519 * cos(0.082 * z + 0.14 * x);
function ground(x: number, z: number) {
  const far = fade(32, 148, hypot(x, z));
  const d = drift(x, z);
  return (d + far * (4 + 3.37 * sin(x * 0.05) + 1.742 * cos(z * 0.083))) * fade(1.161, 24, abs(x));
}
function fields(s: Stage) {
  const r = dice(13775);
  const k = s.k;
  for (let row = -2; row < 2; row++)
    for (let col = -2; col < 2; col++) {
      const u = 77 * col,
        v = 77 * row;
      k.sheet(
        52,
        52,
        (a, b) => {
          const x = u + 77 * a,
            z = v + 77 * (1 - b);
          return [x, ground(x, z) - 0.036, z];
        },
        (a, b) => tone((col + row) % 2 ? lime : 0xb1bd2b, 0.93 + 0.05 * sin(21 * a + 3 * b)),
        Ink.turf,
        1,
      );
    }
  for (let i = 0; i < 228; i++) {
    const z = -76 + i * 0.603;
    const x = r() * 2.79 - 1.4;
    k.flat(x, 0.011, z, 0.112 + r() * 0.194, 0.099 + r() * 0.084, 0x977c47);
  }
  const stems = (k: Kit) => {
    for (let i = 0; i < 13; i++) {
      const x = r() * 1.783 - 0.89,
        z = r() * 2 - 0.96;
      const h = 0.464 + r() * 0.236;
      const q = (t: number, v: number): V => [x + t * 0.184 + v * t * 0.063, h * t, z + t * 0.038 - v * t * 0.061];
      const base: V = [x, -0.167, z];
      const a = q(1, -1),
        b = q(0.863, 1);
      const shade = [0xadc039, 0x798c26, 0xbbd04b, 0xffbd4a][i % 4];
      k.tri(a, b, base, shade, Ink.blades);
      k.tri(a, base, b, shade, Ink.blades);
      if (i % 4 === 1) {
        const tip = q(1.027, -1);
        k.tri(
          [tip[0] - 0.138, tip[1] - 0.123, tip[2]],
          [tip[0] + 0.088, tip[1] - 0.111, tip[2]],
          [tip[0], tip[1] + 0.102, tip[2]],
          i % 3 === 0 ? rose : butter,
          Ink.blades,
        );
      }
    }
  };
  for (let row = -2; row < 2; row++)
    for (let col = -2; col < 2; col++) {
      const placements = [];
      for (let i = 0; i < 737; i++) {
        const x = (col + r()) * 54,
          z = (row + r()) * 54;
        if (
          (abs(x) < 2.56 && z > -86) ||
          (abs(z + 21.1) < 2.14 && x < 57 && x > -11) ||
          (abs(z - 15) < 2.13 && x > -57 && x < 4)
        )
          continue;
        placements.push(pose(x, ground(x, z), z, r() * TAU, 0.69 + r() * 0.824));
      }
      s.copies(stems, placements);
    }
  s.flush();
}
function trumpet(k: Kit, petals: number, col: number) {
  const point = (u: number, v: number): V => {
    const a = TAU * u;
    const bend = sin(petals * 0.5 * a);
    const radius = 0.117 + 0.19 * v + 0.591 * v * v * v + 0.101 * v * v * bend * bend;
    return [radius * sin(a), radius * cos(a), v * 1.264 - 0.117 * v * v * bend * bend];
  };
  k.sheet(petals * 5, 9, point, (u, v) => tone(col, 0.51 + 0.54 * v + 0.114 * sin(TAU * u * petals)), Fx.paint);
  for (let j = 0; j < petals; j++) {
    const a = j / petals,
      b = (j + 1) / petals;
    for (let i = 0; i < 6; i++) {
      k.rod(point(a, i / 6), point(a, (i + 1) / 6), 0.011, gold, Ink.shine, 5, 0.013, false);
      k.rod(
        point(a + ((b - a) * i) / 6, 1),
        point(a + ((b - a) * (i + 1)) / 6, 1),
        0.013,
        butter,
        Fx.paint,
        5,
        0.014,
        false,
      );
    }
  }
  k.rod([0, 0, -0.11], [0, 0, 0.201], 0.117, bronze, Fx.chrome, 10, 0.157);
  k.rod([0, 0, 0.178], [0, 0, 0.275], 0.147, ink, Ink.black, 12, 0.164);
  iris(k, 0, 0, 0.291, 0.151, ivory);
}
function bloom(k: Kit, col: number) {
  const n = 11;
  for (let i = 0; i < n; i++) {
    const a = (TAU * i) / n;
    k.oval(
      0.631 * cos(a),
      0.631 * sin(a),
      0.01,
      0.891,
      0.364,
      0.196,
      i % 3 ? col : tone(col, 0.87),
      Fx.paint,
      8,
      5,
      0.023,
      0.233,
      a,
    );
  }
  k.oval(0, 0, 0.021, 1.039, 1.029, 0.421, ink, Ink.skin, 14, 9);
  iris(k, 0, 0, 0.232, 0.322, butter);
}
function flowers(s: Stage) {
  const rng = dice(3557);
  const instruments = [rose, gold, peach, ivory].map((c, i) => {
    const k = new Kit();
    trumpet(k, 11 + i, c);
    return k.build();
  });
  const blooms = [gold, rose, ivory].map((c) => {
    const k = new Kit();
    bloom(k, c);
    return k.build();
  });
  const sites: V[] = [];
  for (const d of [-1, 1]) {
    for (let i = 0; i < 26; i++) {
      const z = 70.344 - 5.436 * i;
      if (abs(z + 21) < 3) continue;
      sites.push([d * (6.23 + 4.185 * rng()), 5.041 + 2.331 * rng(), z]);
    }
  }
  for (let i = 0; i < 167; i++) {
    const x = (17 + rng() * 88) * (i % 2 ? 1 : -1),
      z = rng() * 194 - 97;
    if (x > 8 && x < 73 && abs(z + 21.2) < 6.471) continue;
    if (x < 0 && x > -66 && abs(z - 14) < 7) continue;
    sites.push([x, 1.772 + 7.83 * rng(), z]);
  }
  const k = s.k;
  sites.forEach(([x, h, z], i) => {
    const base = ground(x, z);
    const dy = 0.218 * h;
    const scale = h * (0.211 + 0.067 * rng());
    const bend = 1.473 * rng() - 0.739;
    const stem = (t: number): V => [x + bend * sin(t * PI), base + (h + 0.513) * t - 0.522, z + 0.423 * t];
    for (let j = 0; j < 8; j++)
      k.rod(stem(j / 8), stem((j + 1) / 8), 0.077 * h * 0.417, green, Fx.paint, 7, 0.077 * h * 0.417, false);
    for (const d of [-1, 1]) {
      const q = stem(0.416 + 0.103 * d);
      k.oval(
        q[0] + d * dy * 0.51,
        q[1] + dy * 0.237,
        q[2],
        dy * 1.614,
        0.14,
        dy * 0.658,
        green,
        Ink.blades,
        7,
        4,
        0,
        0,
        d * 0.436,
      );
    }
    if (abs(x) < 77 && abs(z) < 74) s.post(x, z, 0.149);
    const brass = i % 4 === 0 || i % 7 === 1;
    const geo = brass ? instruments[i % 4] : blooms[i % 3];
    const top = s.add(geo);
    top.position.set(...stem(1));
    top.scale.setScalar(scale);
    top.rotation.order = "YXZ";
    top.rotation.y = (x > 0 ? -0.5 : 0.5) * PI + 0.481 * sin(i);
    top.rotation.x = brass ? 0.41 : 0.682;
    if (brass && i < 46 && i % 2 === 1) s.hum(x, z, 14, 38 + [7, 16, 14, 11, 12][i % 5], "reed", 0.856);
    s.each((a) => {
      const dx = a.p.x - x,
        dz = a.p.z - z,
        d = hypot(dx, dz);
      const attune = (1 - fade(15, 38, d)) * 0.742 + a.focus * 0.269;
      const to = atan2(dx, dz);
      const idle = -0.41 + 0.286 * cos(i * 0.317 + 0.831 * a.t);
      const aim = atan2(top.position.y - a.p.y, d);
      top.rotation.x = blend(top.rotation.x, idle + (aim - idle) * attune, 2.771, a.dt);
      top.rotation.y += wrap(to - top.rotation.y) * clamp(attune * a.dt * 2.871);
      top.rotation.z = 0.219 * sin(a.t * 1.142 + z * 0.117);
      top.scale.z = scale * (1 + 0.073 * attune * cos(a.t * 9.79 - i));
    });
  });
  s.flush();
}
function organ(s: Stage) {
  const k = s.k;
  const x = 0,
    z = -27.284;
  const bell = s.draw(x, 16, z, (k) => trumpet(k, 18, gold));
  bell.scale.setScalar(7.61);
  const head = s.group(x, 16, z, 0);
  const cables = (d: number): V[] => [
    [0.681 * d, 0.147, z - 1.17],
    [2.117 * d, 5.237, z - 2.153],
    [4.821 * d, 7.011, z - 3.711],
    [3.134 * d, 12.447, z - 3.272],
    [0.034, 16, z - 1.411],
    [0, 16, z],
  ];
  const hue = 0xf8bb2d;
  for (const d of [-1, 1]) {
    const path = cables(d);
    k.tube(
      new T.CatmullRomCurve3(path.map((p) => new T.Vector3(...p))),
      (t) => 0.43 + t * 0.161,
      hue,
      Ink.shine,
      42,
      9,
    );
    for (let i = 0; i < 6; i++) {
      const u = x + d * (1.216 + 1.091 * i);
      const h = 5.191 + 4.517 * abs(sin(i * 0.82));
      k.post(u, -0.722, z - 2, 0.471, h, bronze, Ink.grille, 9);
      k.post(u, h - 1.1, z - 2, 0.573, 0.417, gold, Fx.chrome, 10);
      k.post(u, h - 0.79, z - 2, 0.437, 0.152, ink, Ink.black, 10);
    }
    k.post(4.2 * d, -1.627, z - 1.441, 0.576, 6.265, stalk, Fx.paint, 10, 0.316);
  }
  k.box(x, 0.316, z - 1.918, 15.273, 2.581, 5.736, 0x78291d, Fx.deck);
  k.box(x, 1.643, z - 1.918, 15.714, 0.262, 6.112, bronze, Fx.chrome);
  k.post(x, 1.64, z - 1.216, 3.104, 0.249, ink, Ink.shine, 31);
  k.post(x, 1.91, z - 1.216, 1.152, 0.097, peach, Ink.luminous, 24);
  s.wall(x, z - 1.918, 15.421, 5.82);
  const spin = s.draw(x, 1.942, z - 1.216, (k) => {
    for (let j = 0; j < 17; j++) k.oval(0, 0, 0.3 + j * 0.167, 0.086, 0.039, 0.115, gold, Ink.luminous);
  });
  const light = s.light(x, 3.19, z + 2.372, 19.29, gold, 3.96);
  const hum = s.hum(x, z + 1.281, 49, 49, "breath", 1.373);
  s.hum(0, -13, 43, 52, "tube", 0.713);
  s.light(x, 11, z + 7.314, 21.331, butter, 9.757);
  let turn = 0;
  s.each((a) => {
    const u = a.p.x - x,
      v = a.p.z - z;
    const angle = atan2(u, v);
    const pitch = clamp(atan2(14.39, hypot(u, v)), 0.11, 0.723);
    turn += wrap(angle - turn) * clamp(1.544 * a.dt);
    head.rotation.set(pitch - 0.141 * a.focus, turn, 0, "YXZ");
    bell.quaternion.copy(head.quaternion);
    bell.rotateZ(0.166 * sin(a.t * 1.136) + a.focus * 0.35);
    bell.scale.z = 7.64 + 0.271 * sin(5.72 * a.t) * (0.21 + 0.794 * a.focus);
    spin.rotation.y = -2.79 * a.t;
    hum.gain = 0.981 + 0.281 * a.focus;
    light.gain = 3.812 + 1.963 * sin(a.t * 0.856);
  });
  pearl(s, 0, 1.787, -20.714, 0);
}
function grid(s: Stage) {
  const k = s.k;
  for (let d = -1; d <= 1; d += 2) {
    for (let i = -3; i < 4; i++) {
      const x = d * (32.144 + 3.479 * i),
        z = 27.937 * i + 1.477;
      const y = ground(x, z);
      k.post(x, y - 0.15, z, 0.39, 11.21, stalk, Fx.paint, 10, 0.228);
      s.post(x, z, 0.45);
      for (const h of [8.717, 10.29]) {
        k.box(x, y + h, z, 6.742, 0.247, 0.163, ink);
        for (let j = 0; j < 4; j++) {
          const ox = 2.622 - j * 1.752;
          const x1 = x + 3.479 * d,
            z1 = z + 27.937;
          k.post(x + ox, y + h, z, 0.104, 0.382, ivory, Fx.chrome, 5);
          const top = ground(x1, z1) + h;
          cable(k, [x + ox, y + h + 0.326, z], [x1 + ox, top + 0.326, z1], 2.24 + 0.2 * j, 0.039, ink, Fx.paint);
        }
      }
    }
  }
  for (let i = 0; i < 24; i++) {
    const a = (TAU * i) / 24;
    const x = 123 * cos(a),
      z = 123 * sin(a),
      v = 32 + sin(i * 9.721) * 13;
    k.post(x, 0, z, 2.767, v, red, Fx.paint, 6, 1.28);
    k.box(x, v, z, 12.311, 1.738, 2.53, red, Ink.shine);
    for (const d of [-1, 1]) k.post(x + 4.638 * d, v, z, 0.741, 4, ink);
    cable(
      k,
      [x, v, z],
      [123 * cos(a + TAU / 24), 32 + sin((i + 1) * 9.721) * 13, 123 * sin(a + TAU / 24)],
      8.266,
      0.247,
      ink,
    );
  }
  s.flush();
}
function junction(s: Stage) {
  const k = s.k;
  for (let i = 0; i < 28; i++) {
    const z = 44.16 + i * 1.06;
    k.box(0, 0.023, z, 2.474, 0.108, 0.203, stalk, Fx.deck);
  }
  for (const d of [-1, 1]) k.box(0.929 * d, 0.094, 58, 0.115, 0.112, 27.772, 0x6a5d4b, Fx.chrome);
  k.local(0, 0.113, 61.231, PI, () => phoneBooth(k, true));
  s.post(0, 61.231, 1.17);
  s.door(0, 61.23, 2.612, "platform", "orchard");
  placard(s, 0, 3.967, 61.18, 4.34, 1.071, PI, "WEST", "F O O T P A T H", ivory, ink, false);
  for (const d of [-1, 1]) {
    k.post(1.717 * d, -0.274, 61.237, 0.063, 4.267, ink);
    s.post(1.717 * d, 61.237, 0.081);
  }
  const wall = (x: number, z: number, rot: number, color: number) => {
    const y = ground(x, z);
    k.local(x, y, z, rot, () => {
      for (const d of [-1, 1]) {
        k.box(1.558 * d, 2.421, 0, 0.362, 6.123, 0.873, ink);
        k.box(1.423 * d, 2.311, 0.32, 0.212, 5.683, 0.327, color, Ink.luminous);
      }
      k.box(0, 5.107, 0, 3.736, 1.197, 0.861, color);
      k.front(0, 1.788, 0.232, 2.916, 5.679, color, Ink.portal);
      k.local(0, 0, 0, PI, () => k.front(0, 1.777, 0, 2.922, 5.672, color, Ink.portal));
    });
  };
  wall(41.138, -21.16, -PI / 2, teal);
  s.door(41.138, -21.16, 2.724, "pool", "orchard");
  s.arrival("pool", 35.672, -21.16, -PI / 2);
  s.hum(41, -21, 34, 63, "swell", 1.22);
  wall(-47.137, 14.821, PI / 2, rose);
  s.door(-47.137, 14.821, 2.717, "crossing", "orchard");
  s.arrival("crossing", -42.516, 14.821, PI / 2);
  s.hum(-47, 14, 28, 48, "pulse", 1.177);
  s.hum(0, 61, 32, 62, "bell", 1.145);
  s.fence(-76, -72, 76, 74);
}
export function orchard(s: Stage) {
  s.air = weather({
    zenith: 0x3288de,
    horizon: 0xf3d87c,
    fog: 0xf3ac69,
    ground: 0x383214,
    skylight: 0xa6c7fb,
    beam: 0xffcc79,
    sun: 0xffa044,
    tint: gold,
    source: [-0.31, 0.477, -1],
    reach: 181,
    sunSize: 0.151,
    moon: 0.214,
    field: 0.276,
    haze: 0.737,
    grain: 0.723,
    shimmer: 0.198,
    shine: 0.223,
    warmth: 0.588,
    style: 0,
  });
  s.floor = ground;
  s.spawn = { x: 0, z: 42.31, yaw: 0, pitch: 0.112 };
  s.steps = "hush";
  s.stride = 1.216;
  fields(s);
  flowers(s);
  grid(s);
  organ(s);
  junction(s);
  const eye = watch(s, 0, 18, -78.418, 3.364, 0, 0xe03028);
  s.each((a) => {
    const power = heard(s.memory, 0) ? 0.58 + a.focus * 0.42 : a.focus;
    const t = 0.324 * a.t;
    eye.visible = a.focus > 0.611;
    eye.position.y = 18 + 5 * sin(t);
    s.air.source[0] = -0.388 + 0.048 * cos(t);
    s.air.moon = 0.214 + power * 0.653;
    s.air.style = a.focus > 0.841 ? 1 : 0;
    s.air.sunSize = 0.176 + 0.078 * power;
  });
}
